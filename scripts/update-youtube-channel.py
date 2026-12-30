from datetime import datetime, timezone
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen
import json
import os
import xml.etree.ElementTree as ET


CHANNEL_ID = "UC2c-hGufV9TZ2JNHDGbz1PA"
FEED_URL = "https://www.youtube.com/feeds/videos.xml?channel_id=" + CHANNEL_ID
OUTPUT = Path(__file__).resolve().parents[1] / "youtube-channel.json"
ATOM = "{http://www.w3.org/2005/Atom}"
YT = "{http://www.youtube.com/xml/schemas/2015}"
MEDIA = "{http://search.yahoo.com/mrss/}"


def fetch_feed():
    request = Request(FEED_URL, headers={"User-Agent": "Creavid.co channel updater"})
    with urlopen(request, timeout=30) as response:
        return response.read()


def fetch_json(url):
    request = Request(url, headers={"User-Agent": "Creavid.co channel updater"})
    with urlopen(request, timeout=30) as response:
        return json.loads(response.read().decode("utf-8"))


def parse_feed(xml_data):
    root = ET.fromstring(xml_data)
    videos = []
    for entry in root.findall(ATOM + "entry"):
        video_id = (entry.findtext(YT + "videoId") or "").strip()
        title = (entry.findtext(ATOM + "title") or "").strip()
        published = (entry.findtext(ATOM + "published") or "").strip()
        if not video_id or not title:
            continue
        media_group = entry.find(MEDIA + "group")
        description = ""
        if media_group is not None:
            description = (media_group.findtext(MEDIA + "description") or "").strip()
        videos.append({
            "videoId": video_id,
            "title": title,
            "description": description,
            "publishedAt": published,
            "url": "https://www.youtube.com/watch?v=" + video_id,
            "thumbnail": "https://i.ytimg.com/vi/" + video_id + "/maxresdefault.jpg"
        })
    return videos


def fetch_all_channel_videos(api_key):
    channel_params = urlencode({
        "part": "contentDetails",
        "id": CHANNEL_ID,
        "key": api_key
    })
    channel_data = fetch_json("https://www.googleapis.com/youtube/v3/channels?" + channel_params)
    uploads_id = channel_data["items"][0]["contentDetails"]["relatedPlaylists"]["uploads"]
    videos = []
    page_token = ""
    while True:
        playlist_params = {
            "part": "snippet",
            "playlistId": uploads_id,
            "maxResults": "50",
            "key": api_key
        }
        if page_token:
            playlist_params["pageToken"] = page_token
        playlist_data = fetch_json(
            "https://www.googleapis.com/youtube/v3/playlistItems?" +
            urlencode(playlist_params)
        )
        for item in playlist_data.get("items", []):
            snippet = item.get("snippet", {})
            video_id = snippet.get("resourceId", {}).get("videoId", "")
            if not video_id:
                continue
            thumbnails = snippet.get("thumbnails", {})
            thumbnail = (
                thumbnails.get("maxres", {}).get("url")
                or thumbnails.get("high", {}).get("url")
                or thumbnails.get("medium", {}).get("url")
                or ""
            )
            videos.append({
                "videoId": video_id,
                "title": snippet.get("title", "").strip(),
                "description": snippet.get("description", "").strip(),
                "publishedAt": snippet.get("publishedAt", "").strip(),
                "url": "https://www.youtube.com/watch?v=" + video_id,
                "thumbnail": thumbnail
            })
        page_token = playlist_data.get("nextPageToken", "")
        if not page_token:
            break
    return videos


def main():
    api_key = os.environ.get("YOUTUBE_API_KEY", "").strip()
    videos = fetch_all_channel_videos(api_key) if api_key else parse_feed(fetch_feed())
    payload = {
        "channelId": CHANNEL_ID,
        "channelUrl": "https://www.youtube.com/@creavidco",
        "updatedAt": datetime.now(timezone.utc).isoformat(),
        "videos": videos
    }
    OUTPUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
