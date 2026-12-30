from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlparse
from urllib.request import Request, urlopen
import json
import re


ROOT = Path(__file__).resolve().parents[1]
LINKS_FILE = ROOT / "youtube-links.txt"
OUTPUT = ROOT / "youtube-links.json"


def video_id(url):
    parsed = urlparse(url.strip())
    host = parsed.hostname or ""
    if host == "youtu.be":
        value = parsed.path.strip("/").split("/")[0]
    elif host.endswith("youtube.com"):
        value = parse_qs(parsed.query).get("v", [""])[0]
        if not value:
            value = parsed.path.strip("/").split("/")[-1]
    else:
        return ""
    return value if re.fullmatch(r"[\w-]{11}", value) else ""


def fetch_json(url):
    request = Request(url, headers={"User-Agent": "Creavid.co manual updater"})
    with urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def fetch_page(video_id):
    url = "https://www.youtube.com/watch?" + urlencode({"v": video_id, "hl": "en"})
    request = Request(url, headers={
        "User-Agent": "Mozilla/5.0",
        "Accept-Language": "en-US,en;q=0.9"
    })
    with urlopen(request, timeout=30) as response:
        return response.read().decode("utf-8", errors="replace")


def description_from_page(html):
    patterns = [
        r'"shortDescription":"((?:\\.|[^"\\])*)"',
        r'"description":"((?:\\.|[^"\\])*)"'
    ]
    for pattern in patterns:
        match = re.search(pattern, html)
        if match:
            try:
                return json.loads('"' + match.group(1) + '"')
            except json.JSONDecodeError:
                continue
    return ""


def description_from_innertube(html, video_id):
    key_match = re.search(r'"INNERTUBE_API_KEY":"([^"]+)"', html)
    version_match = re.search(r'"INNERTUBE_CLIENT_VERSION":"([^"]+)"', html)
    if not key_match:
        return ""
    payload = {
        "videoId": video_id,
        "context": {
            "client": {
                "clientName": "WEB",
                "clientVersion": version_match.group(1) if version_match else "2.20240101"
            }
        }
    }
    request = Request(
        "https://www.youtube.com/youtubei/v1/player?key=" + key_match.group(1),
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "User-Agent": "Mozilla/5.0",
            "Content-Type": "application/json",
            "Accept-Language": "en-US,en;q=0.9"
        },
        method="POST"
    )
    with urlopen(request, timeout=30) as response:
        data = json.loads(response.read().decode("utf-8"))
    return data.get("videoDetails", {}).get("shortDescription", "").strip()


def update():
    lines = [line.strip() for line in LINKS_FILE.read_text(encoding="utf-8").splitlines()
             if line.strip() and not line.lstrip().startswith("#")]
    videos = []
    for line in lines:
        link, separator, category_text = line.partition("|")
        link = link.strip()
        vid = video_id(link)
        if not vid:
            print("SKIP invalid YouTube link:", link)
            continue
        try:
            oembed = fetch_json(
                "https://www.youtube.com/oembed?" +
                urlencode({"url": "https://www.youtube.com/watch?v=" + vid, "format": "json"})
            )
            title = oembed.get("title", "").strip()
        except Exception as error:
            title = "Video Creavid.co"
            print("WARN oEmbed failed:", vid, error)
        try:
            page_html = fetch_page(vid)
            description = description_from_page(page_html)
            if not description:
                description = description_from_innertube(page_html, vid)
        except Exception as error:
            description = ""
            print("WARN page description failed:", vid, error)
        if not description:
            print("WARN no description/hashtags read:", vid)
        manual_categories = []
        if separator:
            manual_categories = re.findall(r"#([A-Za-z0-9_-]+)", category_text)
        manual_categories = [tag for tag in manual_categories if tag.upper() != "KATEGORI_DISINI"]
        if manual_categories:
            manual_description = " ".join("#" + tag for tag in manual_categories)
            description = (manual_description + "\n" + description).strip()
        videos.append({
            "videoId": vid,
            "title": title or "Video Creavid.co",
            "description": description,
            "publishedAt": "",
            "url": "https://www.youtube.com/watch?v=" + vid,
            "thumbnail": "https://i.ytimg.com/vi/" + vid + "/maxresdefault.jpg"
        })
    payload = {
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "videos": videos
    }
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Updated", len(videos), "manual YouTube links.")


if __name__ == "__main__":
    update()
