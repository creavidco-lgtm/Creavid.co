
// ===== 01. DATA PORTOFOLIO — ubah video: setelah link tersedia =====
// EDIT DI SINI: PORTOFOLIO — video: URL YouTube; image: foto fallback jika thumbnail YouTube gagal.
// Satu objek = satu kartu. Tambah salinan objek untuk proyek baru.
// Isi dengan YouTube Data API v3 key yang dibatasi ke domain website.
const YOUTUBE_DATA_API_KEY = '';
const baseProjects = [
  {
    title: 'CHOVEGRANT',
    category: 'documentary',
    label: 'Graduation Documentary',
    school: 'By Creavid.co',
    duration: '15:40',
    image: 'FOTO_HALAMAN 2/1.jpg.jpeg',
    description: 'Satu tujuan, sejuta impian. Sebuah cerita tentang perjalanan dan perpisahan angkatan.',
    video: 'https://youtu.be/JuPBRQ8KS3c'
  },
  {
    title: 'The Story Begins Here',
    category: 'aftermovie',
    label: 'Aftermovie & Teaser',
    school: 'By Creavid.co',
    duration: '03:25',
    image: 'FOTO_HALAMAN 2/2.jpg.jpeg',
    description: 'Prolog perjalanan satu masa, dikemas dalam visual sinematik.',
    video: 'https://youtu.be/8XdoSkAkOPE'
  },
  {
    title: 'Our Journey — Our Story',
    category: 'yearbook',
    label: 'Yearbook Film',
    school: 'By Creavid.co',
    duration: '08:50',
    image: 'FOTO_HALAMAN 2/3.jpg.jpeg',
    description: 'Jejak langkah tiga tahun bersama dalam sebuah film yearbook.',
    video: 'https://youtu.be/Baxx_Ba1moQ'
  },
  {
    title: 'ASTRA 2026: Beyond Horizon',
    category: 'yearbook',
    label: 'Yearbook Film',
    school: 'By Creavid.co',
    duration: '06:15',
    image: 'FOTO_HALAMAN 2/4.jpg.jpeg',
    description: 'Cinematic yearbook motion yang merayakan kebersamaan.',
    video: 'https://youtu.be/EhAEoYCD9K0'
  },
  {
    title: 'A Night to Remember',
    category: 'aftermovie',
    label: 'Aftermovie & Teaser',
    school: 'By Creavid.co',
    duration: '02:45',
    image: 'FOTO_HALAMAN 2/6.jpg.jpeg',
    description: 'Energi malam puncak kelulusan dan momen yang layak dikenang.',
    video: 'https://www.youtube.com/watch?v=n_ljPQxiEEI'
  },
  {
    title: 'A Night to Remember',
    category: 'aftermovie',
    label: 'Aftermovie & Teaser',
    school: 'By Creavid.co',
    duration: '02:45',
    image: 'FOTO_HALAMAN 2/6.jpg.jpeg',
    description: 'Energi malam puncak kelulusan dan momen yang layak dikenang.',
    video: 'https://www.youtube.com/watch?v=yRhlsYdbym8'
  },
{
    title: 'A Night to Remember',
    category: 'aftermovie',
    label: 'Aftermovie & Teaser',
    school: 'By Creavid.co',
    duration: '02:45',
    image: 'FOTO_HALAMAN 2/6.jpg.jpeg',
    description: 'Energi malam puncak kelulusan dan momen yang layak dikenang.',
    video: 'https://www.youtube.com/watch?v=kI3fHLCN3N4'
  },
  {
    title: 'A Night to Remember',
    category: 'aftermovie',
    label: 'Aftermovie & Teaser',
    school: 'By Creavid.co',
    duration: '02:45',
    image: 'FOTO_HALAMAN 2/6.jpg.jpeg',
    description: 'Energi malam puncak kelulusan dan momen yang layak dikenang.',
    video: 'https://www.youtube.com/watch?v=uhvpUADr1ng'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/H0AlWWkN-xI'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/1eE2kkdjlL8'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/b_EB2lfr8-U'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/yg1MTRuWUXE'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/asLNDoMglDU'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/0R7nuvbEGz8'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/QucnGuZOEHU'
  },
  {
    title: 'Video Creavid.co',
    category: 'channel',
    label: 'YouTube Channel',
    school: 'By Creavid.co',
    duration: '',
    image: '',
    description: '',
    video: 'https://youtu.be/Q0TRHSnVmdg'
  }
];
let projects = baseProjects.slice();
async function loadYouTubeChannel() {
  try {
    const [channelResponse, manualResponse] = await Promise.all([
      fetch('youtube-channel.json?v=' + Date.now(), { cache: 'no-store' }),
      fetch('youtube-links.json?v=' + Date.now(), { cache: 'no-store' })
    ]);
    if (!channelResponse.ok) throw new Error('HTTP ' + channelResponse.status);
    const channelData = await channelResponse.json();
    const manualData = manualResponse.ok ? await manualResponse.json() : { videos: [] };
    const channelEntries = Array.isArray(channelData?.videos) ? channelData.videos : [];
    const manualEntries = Array.isArray(manualData?.videos) ? manualData.videos : [];
    const featureVideoId = youtubeVideoId($('.cve-feature-film')?.dataset.videoSrc || '');
    const existingIds = new Set([
      ...baseProjects.map(project => youtubeVideoId(project.video)),
      featureVideoId
    ].filter(Boolean));
    const channelProjects = channelEntries
      .filter(entry => /^[\w-]{11}$/.test(entry?.videoId || ''))
      .filter(entry => !existingIds.has(entry.videoId))
      .map(entry => ({
        title: entry.title || 'Video Creavid.co',
        category: 'channel',
        label: 'YouTube Channel',
        school: 'By Creavid.co',
        duration: '',
        image: entry.thumbnail || '',
        description: entry.description || '',
        video: 'https://www.youtube.com/watch?v=' + entry.videoId,
        publishedAt: entry.publishedAt || ''
      }));
    const manualProjects = manualEntries
      .filter(entry => /^[\w-]{11}$/.test(entry?.videoId || ''))
      .filter(entry => !existingIds.has(entry.videoId))
      .map(entry => ({
        title: entry.title || 'Video Creavid.co',
        category: 'channel',
        label: 'YouTube Channel',
        school: 'By Creavid.co',
        duration: '',
        image: entry.thumbnail || '',
        description: entry.description || '',
        video: 'https://www.youtube.com/watch?v=' + entry.videoId,
        publishedAt: entry.publishedAt || ''
      }));
    manualEntries.forEach(entry => {
      const existing = baseProjects.find(project =>
        youtubeVideoId(project.video) === entry.videoId
      );
      if (!existing) return;
      if (entry.title) existing.title = entry.title;
      if (entry.thumbnail) existing.image = entry.thumbnail;
      if (entry.description) existing.description = entry.description;
    });
    projects = [...channelProjects, ...manualProjects, ...baseProjects];
  } catch (error) {
    projects = baseProjects.slice();
    console.warn('Video terbaru channel YouTube belum dapat dimuat.', error);
  }
  renderWorkFilters();
  renderProjects();
}
const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const compactMotion = matchMedia('(max-width:650px), (pointer:coarse)');
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
// ===== PORTOFOLIO: proyek utama, filter, dan strip kartu =====
let installCinematicReveals = () => { };
function observe() { installCinematicReveals(); }
const workGrid = $('#workGrid'), dialog = $('#projectDialog');
const workFilters = $('#workFilters');
const viewAllVideos = $('#viewAllVideos');
let selectedWorkFilter = 'all';
let workExpanded = false;
let lastTrigger;
let currentVideoIndex = 0;
let activeProjectDetails = null;
function youtubeVideoId(url) {
  const parsed = new URL(url, location.href);
  const hostname = parsed.hostname.toLowerCase();
  if (hostname !== 'youtu.be' && hostname !== 'youtube.com' &&
    hostname !== 'youtube-nocookie.com' && !hostname.endsWith('.youtube.com') &&
    !hostname.endsWith('.youtube-nocookie.com')) return '';
  const videoId = parsed.searchParams.get('v') || parsed.pathname.split('/').filter(Boolean).pop();
  return /^[\w-]{11}$/.test(videoId || '') ? videoId : '';
}
function leadingDescriptionCategories(description) {
  const text = String(description || '');
  return [...text.matchAll(/#([\p{L}\p{N}_-]+)/gu)].map(match => match[1]);
}
function categoryLabel(value) {
  return value
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, letter => letter.toUpperCase());
}
function renderWorkFilters() {
  if (!workFilters) return;
  const categories = new Map();
  projects.forEach(project => {
    leadingDescriptionCategories(project.description).forEach(category => {
      const key = category.toLowerCase();
      if (!categories.has(key)) categories.set(key, category);
    });
  });
  workFilters.replaceChildren();
  if (!categories.size) {
    workFilters.hidden = true;
    return;
  }
  workFilters.hidden = false;
  const filterLabel = document.createElement('span');
  filterLabel.className = 'cve-work-filter-label';
  filterLabel.textContent = 'FILTER';
  workFilters.append(filterLabel);
  const makeButton = (value, label, count) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'cve-work-filter-button';
    button.dataset.workFilter = value;
    button.textContent = label + ' ' + count;
    button.setAttribute('aria-pressed', String(selectedWorkFilter === value));
    button.addEventListener('click', () => {
      selectedWorkFilter = value;
      workExpanded = value !== 'all' || workExpanded;
      renderWorkFilters();
      renderProjects(value);
    });
    workFilters.append(button);
  };
  makeButton('all', 'ALL', projects.length);
  categories.forEach((category, key) => {
    const count = projects.filter(project =>
      leadingDescriptionCategories(project.description).some(item => item.toLowerCase() === key)
    ).length;
    makeButton(key, '#' + categoryLabel(category), count);
  });
}
function youtubeEmbedURL(url, autoplay = true) {
  const videoId = youtubeVideoId(url);
  if (!videoId) throw new Error('URL YouTube tidak berisi ID video.');
  return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) +
    '?autoplay=' + (autoplay ? '1' : '0') + '&controls=1&rel=0&playsinline=1&enablejsapi=1';
}
let youtubeIframeApiPromise;
const youtubePlayers = new Map();
const youtubePlayerReady = new Map();
const activeDurationRequests = new Map();
function loadYouTubeIframeAPI() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeIframeApiPromise) {
    youtubeIframeApiPromise = new Promise((resolve, reject) => {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        try { previousReady?.(); }
        finally { resolve(window.YT); }
      };
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.addEventListener('error', () => {
        youtubeIframeApiPromise = null;
        reject(new Error('Gagal memuat YouTube IFrame Player API.'));
      }, { once: true });
      document.head.append(script);
    });
  }
  return youtubeIframeApiPromise;
}
function formatVideoDuration(seconds) {
  const totalSeconds = Math.floor(seconds);
  const minutes = Math.floor(totalSeconds / 60);
  const secondsPart = String(totalSeconds % 60).padStart(2, '0');
  const hours = Math.floor(minutes / 60);
  return hours
    ? hours + ':' + String(minutes % 60).padStart(2, '0') + ':' + secondsPart
    : String(minutes).padStart(2, '0') + ':' + secondsPart;
}
const youtubeTitleCache = new Map();
function updateYouTubeTitle(videoId, title) {
  if (!videoId || !title) return;
  youtubeTitleCache.set(videoId, title);
  const matchingProjects = projects.filter(project => youtubeVideoId(project.video) === videoId);
  projects.forEach(project => {
    if (youtubeVideoId(project.video) !== videoId) return;
    project.title = title;
    if (project.titleElement) project.titleElement.textContent = title;
    project.cardElement?.setAttribute('aria-label', 'Putar video ' + title);
    if (project.imageElement) project.imageElement.alt = 'Pratinjau ' + title;
  });
  const feature = $('.cve-feature-film');
  if (feature?.dataset.videoSrc && youtubeVideoId(feature.dataset.videoSrc) === videoId) {
    const featureTitle = $('.cve-feature-meta strong', feature);
    const featureButton = $('.cve-feature-play', feature);
    if (featureTitle) featureTitle.textContent = title;
    if (featureButton) featureButton.setAttribute('aria-label', 'Putar film ' + title);
    const featureFrame = $('.cve-feature-iframe', feature);
    if (featureFrame) featureFrame.title = title;
  }
  if ($('#videoDialog')?.open) {
    const activeProject = projects[currentVideoIndex];
    if (activeProject && youtubeVideoId(activeProject.video) === videoId) {
      $('#videoTitle').textContent = title;
    }
  }
  if (dialog?.open) {
    const dialogTitle = $('#dialogTitle');
    if (dialogTitle && matchingProjects.includes(activeProjectDetails)) {
      dialogTitle.textContent = title;
    }
  }
}
async function loadYouTubeTitle(videoURL) {
  const videoId = youtubeVideoId(videoURL);
  if (!videoId) return '';
  if (youtubeTitleCache.has(videoId)) {
    updateYouTubeTitle(videoId, youtubeTitleCache.get(videoId));
    return youtubeTitleCache.get(videoId);
  }
  try {
    const response = await fetch(
      'https://www.youtube.com/oembed?url=' +
      encodeURIComponent('https://www.youtube.com/watch?v=' + videoId) +
      '&format=json'
    );
    if (!response.ok) return '';
    const data = await response.json();
    if (typeof data.title !== 'string' || !data.title.trim()) return '';
    const title = data.title.trim();
    updateYouTubeTitle(videoId, title);
    return title;
  } catch (error) {
    console.warn('Judul video YouTube tidak dapat diperbarui.', error);
    return '';
  }
}
const youtubeDescriptionCache = new Map();
const youtubeDescriptionRequests = new Map();
function updateYouTubeDescription(videoId, description) {
  const matchingProjects = projects.filter(project => youtubeVideoId(project.video) === videoId);
  matchingProjects.forEach(project => {
    project.description = description;
  });
  renderWorkFilters();
  if ($('#videoDialog')?.open && matchingProjects.includes(projects[currentVideoIndex])) {
    const videoDescription = $('#videoDescription');
    videoDescription.textContent = description;
    videoDescription.hidden = !description;
  }
  if (dialog?.open && matchingProjects.includes(activeProjectDetails)) {
    const descriptionElement = $('#dialogDescription');
    descriptionElement.textContent = description;
    descriptionElement.hidden = !description;
  }
}
function loadYouTubeDescription(videoURL) {
  const videoId = youtubeVideoId(videoURL);
  if (!videoId || !YOUTUBE_DATA_API_KEY) return Promise.resolve('');
  if (youtubeDescriptionCache.has(videoId)) {
    const description = youtubeDescriptionCache.get(videoId);
    updateYouTubeDescription(videoId, description);
    return Promise.resolve(description);
  }
  if (youtubeDescriptionRequests.has(videoId)) return youtubeDescriptionRequests.get(videoId);

  const request = (async () => {
    try {
      const params = new URLSearchParams({
        part: 'snippet',
        id: videoId,
        key: YOUTUBE_DATA_API_KEY
      });
      const response = await fetch('https://www.googleapis.com/youtube/v3/videos?' + params);
      if (!response.ok) throw new Error('YouTube Data API returned HTTP ' + response.status + '.');
      const data = await response.json();
      const snippet = data.items?.[0]?.snippet;
      const title = typeof snippet?.title === 'string' ? snippet.title.trim() : '';
      const description = typeof snippet?.description === 'string' ? snippet.description.trim() : '';
      if (title) updateYouTubeTitle(videoId, title);
      youtubeDescriptionCache.set(videoId, description);
      updateYouTubeDescription(videoId, description);
      return description;
    } catch (error) {
      console.warn('Deskripsi video YouTube tidak dapat diperbarui.', error);
      return '';
    }
  })();
  youtubeDescriptionRequests.set(videoId, request);
  return request;
}
const youtubeDurationCache = new Map();
function updateVideoDuration(videoId, seconds) {
  const formatted = formatVideoDuration(seconds);
  youtubeDurationCache.set(videoId, formatted);
  projects.forEach(project => {
    if (youtubeVideoId(project.video) !== videoId) return;
    project.duration = formatted;
  });
  $$('.project-duration').forEach(element => {
    if (element.dataset.videoId === videoId) element.textContent = formatted;
  });
  const feature = $('.cve-feature-film');
  const featureDuration = feature && $('.cve-feature-duration', feature);
  if (feature?.dataset.videoSrc && youtubeVideoId(feature.dataset.videoSrc) === videoId && featureDuration) {
    featureDuration.textContent = formatted;
    featureDuration.hidden = false;
  }
  const activeProject = projects.find(project => youtubeVideoId(project.video) === videoId);
  if (dialog?.open && activeProject && $('#dialogTitle')?.textContent === activeProject.title) {
    $('#dialogCategory').textContent = [activeProject.label, formatted].filter(Boolean).join(' / ');
  }
}
function readVideoDuration(player, key, request, attempt = 0, onDuration) {
  if (request.completed) return;
  if (activeDurationRequests.get(key) !== request) return;
  if (youtubeVideoId(player.getVideoUrl()) !== request.videoId) {
    if (attempt < 40) setTimeout(() => readVideoDuration(player, key, request, attempt + 1, onDuration), 250);
    return;
  }
  const videoData = typeof player.getVideoData === 'function' ? player.getVideoData() : null;
  if (videoData?.title) updateYouTubeTitle(request.videoId, videoData.title);
  const seconds = player.getDuration();
  if (seconds > 0) {
    updateVideoDuration(request.videoId, seconds);
    if (onDuration) {
      request.completed = true;
      onDuration();
    }
    return;
  }
  if (attempt < 40) setTimeout(() => readVideoDuration(player, key, request, attempt + 1, onDuration), 250);
}
let youtubeMetadataPlayerPromise;
function loadProjectDurations() {
  if (youtubeMetadataPlayerPromise) return youtubeMetadataPlayerPromise;
  const key = 'youtube-metadata-player';
  youtubeMetadataPlayerPromise = loadYouTubeIframeAPI().then(YT => new Promise(resolve => {
    const feature = $('.cve-feature-film');
    const videoIds = [youtubeVideoId(feature?.dataset.videoSrc || ''),
      ...projects.map(project => youtubeVideoId(project.video))]
      .filter((videoId, index, ids) => videoId && ids.indexOf(videoId) === index);
    const host = document.createElement('div');
    host.setAttribute('aria-hidden', 'true');
    host.style.cssText = 'position:fixed;left:-10000px;top:0;width:1px;height:1px;overflow:hidden;pointer-events:none';
    document.body.append(host);

    let player;
    let projectIndex = 0;
    let timeout;
    const cueNextProject = () => {
      clearTimeout(timeout);
      while (projectIndex < videoIds.length && youtubeDurationCache.has(videoIds[projectIndex])) {
        projectIndex++;
      }
      if (projectIndex >= videoIds.length) {
        activeDurationRequests.delete(key);
        resolve();
        return;
      }

      const request = { videoId: videoIds[projectIndex], completed: false };
      activeDurationRequests.set(key, request);
      timeout = setTimeout(() => {
        if (activeDurationRequests.get(key) !== request) return;
        request.completed = true;
        console.warn('Durasi video YouTube tidak dapat diperbarui:', request.videoId);
        projectIndex++;
        cueNextProject();
      }, 11000);
      player.cueVideoById(request.videoId);
    };
    const readCurrentDuration = event => {
      const request = activeDurationRequests.get(key);
      if (!request) return;
      readVideoDuration(event.target, key, request, 0, () => {
        clearTimeout(timeout);
        projectIndex++;
        cueNextProject();
      });
    };

    player = new YT.Player(host, {
      height: '1',
      width: '1',
      playerVars: { autoplay: 0, controls: 0, playsinline: 1 },
      events: {
        onReady: cueNextProject,
        onStateChange: readCurrentDuration,
        onError: event => {
          const request = activeDurationRequests.get(key);
          if (!request) return;
          request.completed = true;
          clearTimeout(timeout);
          console.warn('Durasi video YouTube tidak dapat diperbarui:', event.data);
          projectIndex++;
          cueNextProject();
        }
      }
    });
  })).catch(error => {
    youtubeMetadataPlayerPromise = null;
    console.warn('Durasi video YouTube tidak dapat diperbarui.', error);
  });
  return youtubeMetadataPlayerPromise;
}
function setVideoMusicDucking(frame, active) {
  document.dispatchEvent(new CustomEvent('cve:video-playback', {
    detail: { source: frame.id || frame.className, active }
  }));
}
function openYouTubeVideo(frame, url) {
  const videoId = youtubeVideoId(url);
  if (!videoId) throw new Error('URL YouTube tidak berisi ID video.');
  setVideoMusicDucking(frame, true);
  const key = frame.id || frame.className;
  const request = { videoId };
  activeDurationRequests.set(key, request);
  const player = youtubePlayers.get(key);
  if (player) {
    if (youtubePlayerReady.get(key)) {
      player.loadVideoById(videoId);
      setTimeout(() => readVideoDuration(player, key, request), 250);
    }
    return;
  }
  frame.src = youtubeEmbedURL(url);
  loadYouTubeIframeAPI().then(YT => {
    if (activeDurationRequests.get(key) !== request || !frame.isConnected) return;
    const currentPlayer = youtubePlayers.get(key);
    if (currentPlayer) {
      currentPlayer.loadVideoById(videoId);
      return;
    }
    const newPlayer = new YT.Player(frame, {
      events: {
        onReady: event => {
          youtubePlayers.set(key, event.target);
          youtubePlayerReady.set(key, true);
          const currentRequest = activeDurationRequests.get(key);
          if (!currentRequest) return;
          if (youtubeVideoId(event.target.getVideoUrl()) !== currentRequest.videoId) {
            event.target.loadVideoById(currentRequest.videoId);
            return;
          }
          readVideoDuration(event.target, key, currentRequest);
        },
        onStateChange: event => {
          const currentRequest = activeDurationRequests.get(key);
          if (currentRequest && youtubeVideoId(event.target.getVideoUrl()) === currentRequest.videoId) {
            readVideoDuration(event.target, key, currentRequest);
            if (event.data === YT.PlayerState.PLAYING) setVideoMusicDucking(frame, true);
            else if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
              setVideoMusicDucking(frame, false);
            }
          }
        },
        onError: event => {
          const currentRequest = activeDurationRequests.get(key);
          if (currentRequest && youtubeVideoId(event.target.getVideoUrl()) === currentRequest.videoId) {
            setVideoMusicDucking(frame, false);
          }
        }
      }
    });
    youtubePlayers.set(key, newPlayer);
  }).catch(error => {
    if (activeDurationRequests.get(key) === request) setVideoMusicDucking(frame, false);
    console.error('Durasi video YouTube tidak dapat diperbarui.', error);
  });
}
function loadYoutubeThumbnail(image, videoURL, fallback = '', onLoad) {
  const videoId = youtubeVideoId(videoURL);
  if (!videoId) { if (fallback) image.src = fallback; return; }
  const qualities = ['maxresdefault', 'hqdefault'];
  let qualityIndex = 0;
  const loadNext = () => {
    if (qualityIndex >= qualities.length) {
      image.onload = null;
      image.onerror = null;
      if (fallback) image.src = fallback;
      return;
    }
    const quality = qualities[qualityIndex++];
    image.onload = () => {
      if (quality === 'maxresdefault' && image.naturalWidth <= 200) loadNext();
      else onLoad?.(image.src);
    };
    image.onerror = loadNext;
    image.src = 'https://img.youtube.com/vi/' + encodeURIComponent(videoId) + '/' + quality + '.jpg';
  };
  loadNext();
}
function loadProjectThumbnail(image, project) {
  loadYoutubeThumbnail(image, project.video, project.image);
}
function loadVideoProject(index) {
  const project = projects[index];
  const frame = $('#videoFrame');
  if (!project || !frame) return;
  currentVideoIndex = index;
  openYouTubeVideo(frame, project.video || projects[0].video);
  loadYouTubeTitle(project.video);
  $('#videoCounter').textContent = String(index + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0');
  $('#videoTitle').textContent = project.title;
  const school = project.school || '';
  $('#videoSchool').textContent = school;
  $('#videoSchool').hidden = !school;
  const description = project.description || '';
  $('#videoDescription').textContent = description;
  $('#videoDescription').hidden = !description;
  $('.cve-video-prev').disabled = index === 0;
  $('.cve-video-next').disabled = index === projects.length - 1;
}
function openVideo(project, trigger) {
  const videoDialog = $('#videoDialog');
  const index = projects.indexOf(project);
  if (!videoDialog || index < 0) return;
  lastTrigger = trigger;
  loadVideoProject(index);
  videoDialog.showModal();
}
function openProject(project, trigger) {
  lastTrigger = trigger;
  activeProjectDetails = project;
  $('#dialogImage').style.backgroundImage = `url("${project.image}")`;
  $('#dialogCategory').textContent = [project.label, project.duration].filter(Boolean).join(' / ');
  $('#dialogTitle').textContent = project.title;
  const school = project.school || '';
  $('#dialogSchool').textContent = school;
  $('#dialogSchool').hidden = !school;
  const description = project.description || '';
  $('#dialogDescription').textContent = description;
  $('#dialogDescription').hidden = !description;
  const link = $('#dialogVideo');
  link.hidden = !project.video;
  $('#videoNote').hidden = !!project.video;
  dialog.showModal();
}
function renderProjects(filter = 'all') {
  workGrid.replaceChildren();
  workGrid.classList.toggle('is-expanded', workExpanded);
  const chosen = projects.filter(project =>
    filter === 'all' ||
    leadingDescriptionCategories(project.description).some(category =>
      category.toLowerCase() === filter
    )
  );
  const visible = filter === 'all' && !workExpanded
    ? chosen.slice(0, 5)
    : chosen;
  selectedWorkFilter = filter;
  visible.forEach(project => {
    const card = document.createElement('button');
    card.type = 'button'; card.className = 'project reveal';
    card.setAttribute('aria-label', 'Putar video ' + project.title);
    const photo = document.createElement('div'); photo.className = 'project-image';
    const image = document.createElement('img');
    image.alt = 'Pratinjau ' + project.title; image.loading = 'lazy'; image.decoding = 'async';
    loadProjectThumbnail(image, project);
    project.cardElement = card;
    project.imageElement = image;
    // The entire thumbnail/card remains clickable; no overlays cover the footage.
    photo.append(image);
    const info = document.createElement('div'); info.className = 'project-info';
    const copy = document.createElement('div');
    const h = document.createElement('h3'); h.textContent = project.title;
    project.titleElement = h;
    const school = document.createElement('p');
    school.textContent = project.school || '';
    school.hidden = !project.school;
    copy.append(h, school);
    const duration = document.createElement('span');
    duration.className = 'project-duration';
    duration.dataset.videoId = youtubeVideoId(project.video);
    duration.textContent = project.duration;
    info.append(copy, duration); card.append(photo, info);
    card.addEventListener('click', () => openVideo(project, card));
    workGrid.append(card);
    loadYouTubeTitle(project.video);
    loadYouTubeDescription(project.video);
  });
  loadProjectDurations();
  workGrid.scrollLeft = 0;
  if (viewAllVideos) {
    const hasMore = filter === 'all' && !workExpanded && chosen.length > 5;
    viewAllVideos.hidden = !hasMore;
    viewAllVideos.textContent = hasMore ? 'VIEW ALL ' + chosen.length : 'VIEW ALL';
  }
  updateExpandedGridHeight();
  observe();
}
function updateExpandedGridHeight() {
  if (!workExpanded || !workGrid.children.length) return;
  const firstCard = workGrid.children[0];
  const rowHeight = firstCard.getBoundingClientRect().height;
  const rowGap = parseFloat(getComputedStyle(workGrid).rowGap) || 0;
  workGrid.style.setProperty('--cve-grid-scroll-height',
    (rowHeight * 6 + rowGap * 5) + 'px');
}
$$('button[data-filter]').forEach(btn => btn.addEventListener('click', () => {
  $$('button[data-filter]').forEach(b => {
    b.classList.toggle('active', b === btn);
    b.setAttribute('aria-pressed', String(b === btn));
  });
  renderProjects(btn.dataset.filter);
}));
viewAllVideos?.addEventListener('click', () => {
  const oldRects = [...workGrid.querySelectorAll('.project')].map(card => card.getBoundingClientRect());
  workExpanded = true;
  workGrid.classList.add('is-expanded');
  renderProjects('all');
  updateExpandedGridHeight();
  const newCards = [...workGrid.children];
  newCards.forEach((card, index) => {
    const oldRect = oldRects[index];
    if (!oldRect) {
      card.animate([
        { opacity: 0, transform: 'translateY(18px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ], { duration: 480, delay: Math.min(index * 35, 280), easing: 'cubic-bezier(.22,1,.36,1)' });
      return;
    }
    const newRect = card.getBoundingClientRect();
    const dx = oldRect.left - newRect.left;
    const dy = oldRect.top - newRect.top;
    const scaleX = oldRect.width / newRect.width;
    const scaleY = oldRect.height / newRect.height;
    card.style.transformOrigin = 'top left';
    card.animate([
      { transform: `translate(${dx}px, ${dy}px) scale(${scaleX}, ${scaleY})` },
      { transform: 'translate(0, 0) scale(1, 1)' }
    ], { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' });
  });
});
window.addEventListener('resize', () => requestAnimationFrame(updateExpandedGridHeight));
workGrid.addEventListener('wheel', event => {
  if (!workExpanded || workGrid.scrollHeight <= workGrid.clientHeight) return;
  const gridBottomReached = workGrid.getBoundingClientRect().bottom <= window.innerHeight - 12;
  const atGridEnd = workGrid.scrollTop >= workGrid.scrollHeight - workGrid.clientHeight - 1;
  if (event.deltaY > 0) {
    if (!gridBottomReached || atGridEnd) return;
  } else if (event.deltaY < 0) {
    if (workGrid.scrollTop <= 0) return;
  } else return;
  event.preventDefault();
  workGrid.scrollTop += event.deltaY;
}, { passive: false });
loadYouTubeChannel();
$('#dialogVideo')?.addEventListener('click', () => {
  const project = activeProjectDetails;
  if (!project?.video) return;
  dialog.close();
  openVideo(project, lastTrigger);
});
$$('dialog').forEach(d => {
  $('.dialog-close', d)?.addEventListener('click', () => d.close());
  d.addEventListener('click', e => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  });
  d.addEventListener('close', () => {
    if (lastTrigger) lastTrigger.focus();
    if (d.id === 'videoDialog') {
      const frame = $('#videoFrame');
      setVideoMusicDucking(frame, false);
      activeDurationRequests.delete(frame.id);
      const player = youtubePlayers.get(frame.id);
      if (typeof player?.stopVideo === 'function') player.stopVideo();
      else frame.src = '';
    }
  });
});
$('.cve-video-prev')?.addEventListener('click', () => loadVideoProject(currentVideoIndex - 1));
$('.cve-video-next')?.addEventListener('click', () => loadVideoProject(currentVideoIndex + 1));
// ===== 02. NAVIGASI DAN RESPONSIVE MENU =====
const menu = $('.menu-toggle'), nav = $('#navLinks');
const phoneNav = $('#cve-mobile-nav'), phoneClose = $('.cve-mobile-close');
const phoneMode = matchMedia('(max-width:650px)');
function closeMenu(restoreFocus = false) {
  const wasOpen = menu.getAttribute('aria-expanded') === 'true';
  nav.classList.remove('open');
  // Set inert after moving focus out of the folding panel.
  if (wasOpen && (restoreFocus === true || phoneNav.contains(document.activeElement))) menu.focus({ preventScroll: true });
  phoneNav.classList.remove('is-open');
  phoneNav.inert = true;
  phoneNav.setAttribute('aria-hidden', 'true');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', 'Buka menu');
}
function syncMenuMode() {
  closeMenu();
  menu.setAttribute('aria-controls', phoneMode.matches ? 'cve-mobile-nav' : 'navLinks');
}
menu.addEventListener('click', () => {
  if (menu.getAttribute('aria-expanded') === 'true') { closeMenu(true); return; }
  if (phoneMode.matches) {
    phoneNav.inert = false;
    phoneNav.setAttribute('aria-hidden', 'false');
    phoneNav.classList.add('is-open');
    // Focus from keyboard; taps do not force scroll or activate a link.
    phoneClose.focus({ preventScroll: true });
  } else nav.classList.add('open');
  menu.setAttribute('aria-expanded', 'true');
  menu.setAttribute('aria-label', 'Tutup menu');
});
phoneClose.addEventListener('click', () => closeMenu(true));
$$('#navLinks a,#cve-mobile-nav a').forEach(a => a.addEventListener('click', () => closeMenu()));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(true); });
document.addEventListener('pointerdown', e => {
  if (phoneMode.matches && phoneNav.classList.contains('is-open') && !e.target.closest('#cve-mobile-nav,.menu-toggle')) closeMenu();
}, { passive: true });
phoneMode.addEventListener?.('change', syncMenuMode);
syncMenuMode();
const header = $('#header'), progress = $('.scroll-progress');
const navSections = $$('main section[id]'), navAnchors = $$('#navLinks a,#cve-mobile-nav a:not(.cve-mobile-booking)');
let ticking = false, activeSection = '', scrollRange = 0, sectionOffsets = [];
function measureNavigation() {
  scrollRange = Math.max(0, document.documentElement.scrollHeight - innerHeight);
  sectionOffsets = navSections.map(section => ({ id: section.id, top: section.getBoundingClientRect().top + scrollY }));
  scheduleNavigation();
}
function scrollUpdate() {
  ticking = false;
  const y = Math.max(0, scrollY);
  progress.style.transform = 'scaleX(' + Math.min(1, scrollRange ? y / scrollRange : 0) + ')';
  header.classList.toggle('scrolled', y > 16);
  let current = 'home';
  for (const section of sectionOffsets) {
    if (section.top <= y + 150) current = section.id === 'cve-morph-scene' ? 'home' : section.id === 'partners' ? 'services' : section.id === 'behind-the-scenes' || section.id === 'final-contact' ? 'final-contact' : section.id;
  }
  if (current === activeSection) return;
  activeSection = current;
  navAnchors.forEach(a => {
    const active = a.hash === '#' + current;
    a.classList.toggle('active', active);
    if (a.closest('#cve-mobile-nav')) { if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); }
  });
}
function scheduleNavigation() { if (!ticking) { ticking = true; requestAnimationFrame(scrollUpdate); } }
addEventListener('scroll', scheduleNavigation, { passive: true });
addEventListener('resize', measureNavigation, { passive: true });
if ('ResizeObserver' in window) new ResizeObserver(measureNavigation).observe(document.querySelector('main'));
document.fonts?.ready.then(measureNavigation);
measureNavigation();
// ===== 03. TAUTAN INFORMASI FOOTER =====
$$('[data-info-dialog]').forEach(button => button.addEventListener('click', () => {
  document.getElementById(button.dataset.infoDialog)?.showModal();
}));

/* ================================================================
   MEDIA LOGO HERO KANAN — konfigurasi file di index.html,
   cari penanda: EDIT DI SINI: LOGO ANIMASI HERO.
   Jika data-animated-src kosong, tampilkan logo PNG.
   ================================================================ */
(() => {
  const media = document.getElementById('cve-logo-media');
  if (!media) return;
  const img = media.querySelector('.cve-logo-image'), video = media.querySelector('.cve-logo-video');
  const fallback = img.getAttribute('src'), motion = matchMedia('(prefers-reduced-motion: reduce)');
  const source = media.dataset.animatedSrc?.trim();
  const restore = () => { video.pause(); video.hidden = true; img.hidden = false; img.src = fallback; };
  const configure = () => {
    if (!source || motion.matches) { restore(); return; }
    if (/\.(mp4|webm|ogg)(?:[?#]|$)/i.test(source)) {
      video.src = source; video.muted = true; video.loop = true; video.playsInline = true;
      video.addEventListener('loadeddata', () => { if (!motion.matches) { video.hidden = false; img.hidden = true; } }, { once: true });
      video.addEventListener('error', restore, { once: true }); video.play().catch(restore);
    } else {
      video.hidden = true; img.hidden = false; img.addEventListener('error', restore, { once: true }); img.src = source;
    }
  };
  motion.addEventListener?.('change', configure);
  if (source) configure();
  const wa = document.querySelector('.cve-whatsapp');
  const digits = wa?.dataset.whatsapp?.replace(/\D/g, '');
  if (digits?.length >= 9) { [wa, $('.cve-mobile-booking')].filter(Boolean).forEach(link => { link.href = 'https://wa.me/' + digits; link.target = '_blank'; link.rel = 'noopener noreferrer'; }); }
})();

/* REV15: slightly slower document scroll, without a CDN or section-specific timing.
   Wheel: brief time-based easing. Touch, scrollbar, keyboard and reduced
   motion remain native. The actual scroll position is the morph timeline. */
(() => {
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const morphScene = document.getElementById('cve-morph-scene');
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  // Distance per input is reduced rather than imposing a fixed scroll time.
  const scrollTuning = { wheelDistance: .78, trackpadDistance: .90, wheelEase: 74, trackpadEase: 40 };
  let frame = 0, goal = 0, pos = 0, lastTime = 0, lastApplied = 0, direction = 0, tau = scrollTuning.wheelEase;
  function cancel() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0; lastTime = 0; direction = 0;
  }
  function maxScroll() { return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
  function tick(now) {
    frame = 0;
    const morphRect = morphScene?.getBoundingClientRect();
    const insideMorph = morphRect && morphRect.top < innerHeight * .75 && morphRect.bottom > innerHeight * .25;
    if (pref.matches || compactMotion.matches || insideMorph || document.hidden || document.querySelector('dialog[open]')) { cancel(); return; }
    // A scrollbar drag, native navigation or a keyboard jump wins immediately.
    if (Math.abs(scrollY - lastApplied) > 3) { cancel(); return; }
    const dt = lastTime ? clamp(now - lastTime, 1, 42) : 16.667;
    lastTime = now; goal = clamp(goal, 0, maxScroll());
    const delta = goal - pos;
    // Finish at the precise requested position, avoiding a long easing tail.
    const settled = Math.abs(delta) < 2;
    pos = settled ? goal : pos + delta * (1 - Math.exp(-dt / tau));
    window.scrollTo({ top: pos, left: 0, behavior: 'instant' });
    lastApplied = scrollY;
    if (settled) { cancel(); return; }
    frame = requestAnimationFrame(tick);
  }
  function nestedScroller(target) {
    for (let el = target; el && el !== document.body; el = el.parentElement) {
      if (el.matches?.('dialog,textarea,select,input,[contenteditable],[data-lenis-prevent]')) return true;
      if (el.scrollHeight > el.clientHeight + 3 && /auto|scroll/.test(getComputedStyle(el).overflowY)) return true;
    }
    return false;
  }
  addEventListener('wheel', e => {
    const morphRect = morphScene?.getBoundingClientRect();
    const insideMorph = morphRect && morphRect.top < innerHeight * .75 && morphRect.bottom > innerHeight * .25;
    if (pref.matches || compactMotion.matches || insideMorph || !e.cancelable || e.defaultPrevented ||
      e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
      document.querySelector('dialog[open]') || nestedScroller(e.target)) {
      cancel(); return;
    }
    const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    const input = e.deltaY * unit; if (!input) return;
    const fine = e.deltaMode === 0 && Math.abs(input) < 45;
    const delta = input * (fine ? scrollTuning.trackpadDistance : scrollTuning.wheelDistance);
    const sign = Math.sign(delta), y = scrollY, max = maxScroll();
    if ((y <= 0 && sign < 0) || (y >= max - 1 && sign > 0)) { cancel(); return; }
    e.preventDefault();
    if (!frame || Math.abs(y - lastApplied) > 3) {
      cancel(); pos = goal = lastApplied = y;
    }
    // Reverse direction from the current position, not an old queued target.
    if (direction && sign !== direction) { pos = goal = y; }
    direction = sign;
    // Fine trackpad input gets a shorter response; mouse wheel steps glide.
    tau = fine ? scrollTuning.trackpadEase : scrollTuning.wheelEase;
    goal = clamp(goal + delta, 0, max);
    if (!frame) frame = requestAnimationFrame(tick);
  }, { passive: false });
  // Native gesture/navigation/modal always interrupts the wheel ease.
  ['pointerdown', 'touchstart', 'keydown', 'resize', 'blur', 'popstate', 'hashchange'].forEach(type => addEventListener(type, cancel, { passive: true }));
  document.addEventListener('visibilitychange', cancel);
  pref.addEventListener?.('change', cancel); compactMotion.addEventListener?.('change', cancel);
})();
/* ================================================================
   EDIT DI SINI: PENGATURAN CAROUSEL STUDIO EDGE
   Media diatur melalui template #cve-studio-media-list di index.html.
   Entrance: tempo sedikit lebih tinggi, turun halus ke kecepatan tetap.
   Continuous flow: tanpa delay / stop antar-card. Loop tanpa reset visual.
   ================================================================ */
(() => {
  'use strict';
  const root = document.getElementById('cve-studio-carousel');
  const list = document.getElementById('cve-studio-media-list');
  if (!root || !list?.content) return;
  const viewport = root.querySelector('.cve-studio-window');
  const track = root.querySelector('.cve-studio-track');
  const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
  const settings = {
    // EDIT KECEPATAN DI SINI: makin kecil makin lambat.
    flowSpeed: 0.16,       // card/detik (1 card lewat setiap 6,25 detik)
    introSpeed: 0.45,      // card/detik saat awal section masuk (kemudian melambat)
    introDuration: 1.8,    // detik perlambatan dari intro ke flowSpeed
    // Tidak ada delay atau holdDuration. Carousel selalu bergerak.
    cardWidth: 0.60,       // lebar card utama dibanding container
    sideOpacity: 0.50,    // opacity media di samping
    sideScale: 0.90,      // skala media di samping
    sideBlur: 2.1         // blur samping dalam px
  };
  const media = [...list.content.querySelectorAll('[data-src]')].map(el => {
    const src = el.dataset.src?.trim();
    return {
      src,
      type: el.dataset.type === 'video' || (!el.dataset.type && /\.(mp4|webm|ogv)([?#]|$)/i.test(src)) ? 'video' : 'image',
      poster: el.dataset.poster?.trim() || '',
      alt: el.dataset.alt?.trim() || 'Cuplikan produksi Creavid'
    };
  }).filter(item => item.src);
  if (!media.length) return; // fallback statis tetap terlihat bila daftar kosong

  const count = media.length;
  const many = count > 1;
  const CENTER = many ? 4 : 0;
  const SLOT_COUNT = many ? 9 : 1;
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const mod = n => ((n % count) + count) % count;
  let absoluteIndex = 0;
  // Integrasi profil kecepatan intro (quadratic ease-out): tidak ada snap.
  const introDistance = settings.introDuration * (settings.flowSpeed + (settings.introSpeed - settings.flowSpeed) / 3);
  let position = many && !prefersReduced.matches ? CENTER - introDistance : CENTER;
  let phase = 'waiting', elapsed = 0, lastTime = 0, raf = 0;
  let visible = false, userPaused = false, hasEntered = false;
  let w = 0, cardW = 0, gap = 0, step = 0;
  let activeFrame = null;
  const playingFrames = new Set();
  root.dataset.studioCount = String(count);
  root.dataset.studioIndex = '0';
  root.dataset.studioPhase = phase;
  root.dataset.studioCycles = '0';
  root.dataset.studioPaused = 'false';
  root.dataset.studioReveal = prefersReduced.matches ? 'complete' : 'waiting';
  viewport.addEventListener('animationend', event => {
    if (event.target === viewport && event.animationName === 'cve-studio-entrance') root.dataset.studioReveal = 'complete';
  });

  function createFrame(index) {
    const item = media[mod(index)];
    const card = document.createElement('figure');
    card.className = 'cve-studio-frame';
    card.dataset.mediaIndex = String(mod(index));
    card.setAttribute('role', 'group');
    card.setAttribute('aria-roledescription', 'slide');
    card.setAttribute('aria-label', `${mod(index) + 1} dari ${count} — ${item.alt}`);
    card.setAttribute('aria-hidden', 'true');
    const placeholder = document.createElement('span');
    placeholder.className = 'cve-video-placeholder';
    placeholder.textContent = item.type === 'video' ? 'Video' : 'Foto';
    card.append(placeholder);
    const posterSrc = item.type === 'video' ? item.poster : item.src;
    if (posterSrc) {
      const img = new Image();
      img.alt = item.alt; img.decoding = 'async';
      img.addEventListener('load', () => card.classList.add('has-media'), { once: true });
      img.addEventListener('error', () => { img.hidden = true; }, { once: true });
      img.src = posterSrc; card.append(img);
    }
    if (item.type === 'video') {
      const video = document.createElement('video');
      video.muted = true; video.defaultMuted = true; video.loop = true;
      video.playsInline = true; video.preload = 'none';
      video.setAttribute('playsinline', '');
      video.setAttribute('aria-label', item.alt);
      if (item.poster) video.poster = item.poster;
      video.addEventListener('loadeddata', () => {
        card.classList.add('has-media', 'video-ready');
      });
      video.addEventListener('playing', () => card.classList.add('has-media', 'video-ready'));
      video.addEventListener('error', () => {
        card.classList.remove('video-ready');
        if (!card.querySelector('img') || card.querySelector('img').hidden) card.classList.remove('has-media');
      });
      card.append(video);
    }
    return card;
  }

  // Ring of nine slides. Even two input files can wrap endlessly.
  // Extra cells are outside viewport, never shown as empty blank slots.
  track.replaceChildren(...Array.from({ length: SLOT_COUNT }, (_, i) => createFrame(i - CENTER)));
  function measure() {
    w = viewport.clientWidth;
    if (!w) return;
    cardW = w * settings.cardWidth;
    root.style.setProperty('--studio-card-width', cardW + 'px');
    gap = parseFloat(getComputedStyle(track).columnGap) || 12;
    step = cardW + gap;
    render(position);
  }
  function render(value) {
    position = value;
    if (!step) return;
    const x = (w - cardW) / 2 - position * step;
    track.style.transform = 'translate3d(' + x.toFixed(3) + 'px,0,0)';
    // Side frames become blurred and dimmed based on their distance from center.
    [...track.children].forEach((card, i) => {
      const proximity = 1 - clamp(Math.abs(i - position), 0, 1);
      const focus = proximity * proximity * (3 - 2 * proximity);
      if (Math.abs(i - position) > 2.5 && card.dataset.side === '1') return;
      card.dataset.side = Math.abs(i - position) > 2.5 ? '1' : '0';
      card.style.setProperty('--studio-opacity', (settings.sideOpacity + (1 - settings.sideOpacity) * focus).toFixed(3));
      card.style.setProperty('--studio-scale', (settings.sideScale + (1 - settings.sideScale) * focus).toFixed(3));
      if (!compactMotion.matches) card.style.setProperty('--studio-blur', (settings.sideBlur * (1 - focus)).toFixed(2) + 'px');
    });
    root.dataset.studioPosition = position.toFixed(3);
    root.dataset.studioTotalPosition = (absoluteIndex + position - CENTER).toFixed(4);
  }
  function prepare(card) {
    if (!card) return;
    const video = card.querySelector('video');
    if (!video || video.hasAttribute('src') || prefersReduced.matches) return;
    const item = media[Number(card.dataset.mediaIndex)];
    video.preload = 'metadata'; video.src = item.src;
  }
  function pauseVideos() {
    track.querySelectorAll('video').forEach(v => v.pause());
    playingFrames.clear();
  }
  function playVisible() {
    if (!visible || document.hidden || userPaused || prefersReduced.matches) return;
    // Video mulai saat masuk area pandang; poster/first frame sudah disiapkan.
    // Maksimal 2–3 video terlihat diputar; media lain dipause untuk performa.
    const reach = step ? (w + cardW) / (2 * step) : 1.25;
    [...track.children].forEach((card, i) => {
      const v = card.querySelector('video');
      if (!v) return;
      const distance = Math.abs(i - position);
      if (distance < reach + 1.0) prepare(card);
      if (distance < reach) {
        if (!playingFrames.has(card)) {
          playingFrames.add(card);
          prepare(card);
          if (v.readyState >= 2) card.classList.add('has-media', 'video-ready');
          v.play().catch(() => { }); // autoplay diblokir: poster tetap terlihat
        }
      } else if (playingFrames.has(card)) {
        playingFrames.delete(card);
        v.pause();
      }
    });
  }
  function activateNearest() {
    // Aksesibilitas: satu kartu paling dekat pusat adalah kartu aktif.
    // Perubahan kartu aktif tidak mengubah laju track.
    const nearest = clamp(Math.round(position), 0, SLOT_COUNT - 1);
    const next = track.children[nearest];
    if (next !== activeFrame) {
      activeFrame = next;
      [...track.children].forEach(card => {
        const active = card === activeFrame;
        card.setAttribute('aria-hidden', String(!active));
        card.classList.toggle('is-current', active);
      });
    }
    root.dataset.studioIndex = String(mod(absoluteIndex + nearest - CENTER));
    root.dataset.studioCycles = String(Math.floor(absoluteIndex / count));
  }
  function changePhase(next) { phase = next; elapsed = 0; root.dataset.studioPhase = next; }
  function recycle() {
    // Daur ulang di luar viewport. Simpan overshoot pada frame yang sama
    // supaya posisi, arah, dan kecepatan tetap kontinu tanpa loncatan.
    const outbound = track.firstElementChild;
    playingFrames.delete(outbound);
    outbound?.querySelector('video')?.pause();
    outbound?.remove();
    absoluteIndex++;
    track.append(createFrame(absoluteIndex + CENTER));
    position -= 1;
  }
  function startEntrance(animate = true) {
    if (hasEntered) return;
    hasEntered = true;
    // EDIT ANIMASI MASUK: keyframes cve-studio-entrance di style.css.
    root.dataset.studioReveal = animate ? 'entered' : 'complete';
    if (!many) {
      render(CENTER); activateNearest(); changePhase('single'); return;
    }
    if (!animate) { render(CENTER); changePhase('flowing'); return; }
    changePhase('entering');
  }
  function tick(now) {
    raf = 0;
    if (!visible || document.hidden || userPaused || prefersReduced.matches) { lastTime = 0; return; }
    const dt = lastTime ? Math.min((now - lastTime) / 1000, .10) : 0;
    lastTime = now;
    if (phase === 'entering') {
      // Integral kecepatan v(t)=vFlow+(vIntro-vFlow)*(1-t/T)^2.
      // Memakai selisih integral menjaga posisi dan velocity tetap mulus.
      const duration = Math.max(.01, settings.introDuration);
      const t0 = clamp(elapsed / duration, 0, 1);
      elapsed += dt;
      const t1 = clamp(elapsed / duration, 0, 1);
      const area = t => settings.flowSpeed * t + (settings.introSpeed - settings.flowSpeed) * (t - t * t + t * t * t / 3);
      position += duration * (area(t1) - area(t0)) + settings.flowSpeed * Math.max(0, elapsed - duration);
      if (elapsed >= duration) changePhase('flowing');
    } else if (phase === 'flowing') {
      position += settings.flowSpeed * dt;
    }
    while (position >= CENTER + 1) recycle();
    render(position);
    activateNearest();
    playVisible();
    if (many) raf = requestAnimationFrame(tick);
  }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; lastTime = 0; pauseVideos(); }
  function sync() {
    root.dataset.studioPaused = String(userPaused || prefersReduced.matches);
    updateMotionControl();
    if (!visible || document.hidden || userPaused || prefersReduced.matches) { stop(); return; }
    updateStudioReveal();
    activateNearest();
    playVisible();
    if (many && !raf) { lastTime = 0; raf = requestAnimationFrame(tick); }
  }
  // Tidak ada tombol play/pause yang terlihat. Aksesibilitas tetap tersedia
  // lewat klik/tap di area media dan keyboard Space/Enter.
  function canControl() { return !prefersReduced.matches && (many || media[0].type === 'video'); }
  function updateMotionControl() {
    if (!canControl()) {
      root.removeAttribute('tabindex');
      root.removeAttribute('aria-describedby');
      root.removeAttribute('aria-keyshortcuts');
      viewport.removeAttribute('title');
      return;
    }
    root.setAttribute('tabindex', '0');
    root.setAttribute('aria-describedby', 'studio-motion-help');
    root.setAttribute('aria-keyshortcuts', 'Space Enter');
    viewport.setAttribute('title', userPaused ? 'Klik untuk melanjutkan animasi' : 'Klik untuk menjeda animasi');
  }
  function toggleMotion() {
    if (!canControl()) return;
    userPaused = !userPaused;
    sync();
  }
  viewport.addEventListener('click', toggleMotion);
  root.addEventListener('keydown', event => {
    if (event.target === root && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      if (!event.repeat) toggleMotion();
    }
  });
  // Entrance diulang hanya ketika viewport masuk lagi dari arah bawah.
  // Loop track tidak pernah direset; setelah entrance, posisi video/foto tetap kontinu.
  let studioArmed = true, studioScrollFrame = 0;
  function updateStudioReveal() {
    if (prefersReduced.matches) return;
    const r = viewport.getBoundingClientRect();
    if (r.top >= innerHeight + 120) {
      if (!studioArmed && root.dataset.studioReveal !== 'entered') { studioArmed = true; root.dataset.studioReveal = 'waiting'; }
      return;
    }
    if (r.bottom <= 0) {
      studioArmed = false; root.dataset.studioReveal = 'complete';
      if (!hasEntered) startEntrance(false);
      return;
    }
    if (studioArmed && r.top < innerHeight + 80) {
      studioArmed = false;
      if (!hasEntered) startEntrance(true);
      else {
        root.dataset.studioReveal = 'entered';
        if (many && phase === 'flowing') changePhase('entering');
      }
    }
  }
  addEventListener('scroll', () => {
    if (!studioScrollFrame) studioScrollFrame = requestAnimationFrame(() => { studioScrollFrame = 0; updateStudioReveal(); });
  }, { passive: true });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(records => {
      const r = records[0];
      visible = r.isIntersecting && r.intersectionRatio >= .10;
      sync();
    }, { threshold: [0, .10, .25] });
    observer.observe(viewport);
  } else {
    visible = true; sync();
  }
  document.addEventListener('visibilitychange', sync);
  prefersReduced.addEventListener?.('change', () => {
    if (prefersReduced.matches) {
      stop(); hasEntered = true; root.dataset.studioReveal = 'complete'; render(CENTER); activateNearest(); changePhase('still');
    } else if (phase === 'still') { changePhase(many ? 'flowing' : 'single'); }
    sync();
  });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(viewport);
  addEventListener('resize', measure, { passive: true });
  measure();
  if (prefersReduced.matches) { hasEntered = true; render(CENTER); activateNearest(); changePhase('still'); }
  updateMotionControl();
})();

/* ================================================================
   EDIT DI SINI: VIDEO UTAMA SHOWREEL (tetap manual-play)
   Isi data-video-src / data-poster-src pada .cve-feature-film.
   ================================================================ */
(() => {
  const feature = $('.cve-feature-film');
  if (!feature) return;
  const btn = $('.cve-feature-play', feature), frame = $('.cve-feature-iframe', feature);
  const poster = feature.dataset.posterSrc?.trim();
  if (poster) {
    feature.style.backgroundImage = 'url(' + JSON.stringify(poster) + ')';
    feature.classList.add('has-poster');
  } else {
    const thumbnail = new Image();
    loadYoutubeThumbnail(thumbnail, feature.dataset.videoSrc?.trim(), '', src => {
      feature.style.backgroundImage = 'url(' + JSON.stringify(src) + ')';
      feature.classList.add('has-poster');
    });
  }
  loadYouTubeTitle(feature.dataset.videoSrc?.trim());
  btn.addEventListener('click', () => {
    const src = feature.dataset.videoSrc?.trim();
    if (!src) {
      btn.setAttribute('aria-label', 'Tambahkan sumber video pada data-video-src');
      return;
    }
    openYouTubeVideo(frame, src);
    frame.hidden = false;
    btn.hidden = true;
    feature.classList.add('is-playing');
  });
})();

/* ================================================================
   EDIT DI SINI: ANIMASI MASUK CINEMATIC SCROLL
   Replay setelah elemen benar-benar keluar ke bawah viewport.
   IntersectionObserver + CSS; animasi berjalan sampai selesai.
   ================================================================ */
(() => {
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  let openingPending = document.documentElement.classList.contains('cve-opening-pending');
  const config = {
    duration: .68, cardDuration: .62, cardStagger: .085,
    itemStagger: .075, titleDuration: .66, titleStagger: .055,
    titleMaxStagger: .28, offset: 15, scale: .995
  };
  const registry = new Map();
  const titleSelector = '.cve-studio-copy h2,.cve-showreel-title,.cve-production-heading h2,.cve-partners-heading h2,.cve-bts-heading h2,.cve-closing h2';
  const cardSelector = '.project,.cve-production-item,.cve-partner-cell,.cve-bts-card,.cve-bts-service';
  const targetSelector = [
    '.cve-studio-copy .cve-section-kicker', '.cve-studio-copy p',
    '.cve-showreel-heading .cve-section-kicker', '.cve-showreel-heading p',
    '.cve-feature-film', '.work-toolbar', '.project',
    '.cve-production-kicker', '.cve-production-subtitle', '.cve-production-item',
    '.cve-partners-description', '.cve-partner-cell',
    '.cve-bts-kicker', '.cve-bts-heading-note', '.cve-bts-card', '.cve-bts-story p', '.cve-bts-services h3', '.cve-bts-service',
    '.cve-closing-kicker', '.cve-closing-copy', '.cve-closing-actions .btn'
  ].join(',');
  let frame = 0;
  function splitTitle(el) {
    if (el.querySelector('.cve-reveal-word')) return;
    el.setAttribute('aria-label', el.innerText.trim().replace(/\s+/g, ' '));
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    let i = 0;
    for (const node of nodes) {
      if (!node.textContent.trim()) continue;
      const frag = document.createDocumentFragment();
      for (const word of node.textContent.split(/(\s+)/).filter(Boolean)) {
        if (/^\s+$/.test(word)) { frag.append(document.createTextNode(word)); continue; }
        const span = document.createElement('span'); span.className = 'cve-reveal-word'; span.setAttribute('aria-hidden', 'true');
        span.style.setProperty('--cve-word-delay', Math.min(i++ * config.titleStagger, config.titleMaxStagger) + 's');
        span.textContent = word; frag.append(span);
      }
      node.replaceWith(frag);
    }
  }
  function setState(item, state) {
    if (item.state === state) return;
    clearTimeout(item.timer);
    item.state = state;
    item.el.dataset[item.key] = state;
  }
  function enter(item) {
    if (openingPending || item.state !== 'pending') return;
    if (pref.matches) { setState(item, 'complete'); return; }
    setState(item, 'entered');
    // A reveal runs to completion, independent of speed/direction of scroll.
    item.timer = setTimeout(() => {
      setState(item, 'complete');
      if (item.el.getBoundingClientRect().top > innerHeight + 180) setState(item, 'pending');
    }, Math.ceil((item.title
      ? config.titleDuration + config.titleMaxStagger
      : item.card ? config.cardDuration : config.duration) * 1000 + item.delay * 1000 + 70));
  }
  function reconcile(item, r, H) {
    if (pref.matches) { setState(item, 'complete'); return; }
    if (!r.height) return;
    if (r.top >= H + 180) { if (item.state !== 'entered') setState(item, 'pending'); return; }
    if (r.bottom <= 0) { if (item.state === 'pending') setState(item, 'complete'); return; }
    if (r.top <= H + 100) enter(item);
  }
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    const H = innerHeight;
    for (const entry of entries) {
      const item = registry.get(entry.target); if (!item) continue;
      if (entry.isIntersecting) enter(item);
      else if (entry.boundingClientRect.top >= H + 98 && item.state !== 'entered') setState(item, 'pending');
      else if (entry.boundingClientRect.bottom <= 0 && item.state === 'pending') setState(item, 'complete');
    }
  }, { rootMargin: '0px 0px 100px 0px', threshold: 0 }) : null;
  function update() {
    frame = 0; const H = innerHeight;
    // Read all geometry first, then write state to avoid forced layout loops.
    const readings = [...registry.values()].map(item => [item, item.el.getBoundingClientRect()]);
    for (const [item, r] of readings) reconcile(item, r, H);
  }
  function schedule() { if (!frame) frame = requestAnimationFrame(update); }
  document.addEventListener('cve:opening-complete', () => {
    openingPending = false;
    update();
  }, { once: true });
  function register(el, title) {
    if (registry.has(el)) return;
    if (title) splitTitle(el);
    const card = el.matches(cardSelector);
    const siblings = card ? [...el.parentElement.children].filter(n => n.matches(cardSelector)) : [];
    const sequence = [...el.parentElement.children].filter(sibling =>
      sibling.matches(targetSelector) || sibling.matches(titleSelector));
    const delay = card
      ? (siblings.indexOf(el) % 6) * config.cardStagger
      : Math.min(Math.max(0, sequence.indexOf(el)) * config.itemStagger, config.titleMaxStagger);
    el.style.setProperty('--cve-reveal-delay', delay + 's');
    el.style.setProperty('--cve-reveal-time', (card ? config.cardDuration : config.duration) + 's');
    el.style.setProperty('--cve-reveal-y', config.offset + 'px');
    el.style.setProperty('--cve-reveal-scale', config.scale);
    const item = { el, title, card, key: title ? 'cveTitle' : 'cveReveal', delay, state: '', timer: 0 };
    registry.set(el, item);
    setState(item, pref.matches ? 'complete' : 'pending');
    observer?.observe(el);
  }
  installCinematicReveals = () => {
    for (const [el, item] of registry) if (!el.isConnected) { setState(item, 'complete'); observer?.unobserve(el); registry.delete(el); }
    document.querySelectorAll(titleSelector).forEach(el => register(el, true));
    document.querySelectorAll(targetSelector).forEach(el => register(el, false));
    schedule();
  };
  if (!observer) addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule, { passive: true });
  pref.addEventListener?.('change', schedule);
  document.addEventListener('focusin', e => { const el = e.target.closest?.('[data-cve-reveal],[data-cve-title]'); const item = registry.get(el); if (!openingPending && item && item.state !== 'complete') setState(item, 'complete'); });
  installCinematicReveals();
})();

/* ================================================================
   PARTIKEL — INTRO ASSEMBLY / IDLE / HOVER / SCROLL MORPH
   Satu identitas titik angka; label punya kanvas lokal terpisah.
   ================================================================ */
(() => {
  'use strict';
  const source = document.getElementById('cve-hero-stats');
  const scene = document.getElementById('cve-morph-scene'), stage = document.getElementById('cve-morph-stage'), number = document.getElementById('cve-morph-number');
  if (!source || !scene || !stage || !number) return;
  const glyphs = Array.from(source.querySelectorAll('.cve-stat-glyph'));
  const captions = Array.from(source.querySelectorAll('.cve-stat-caption')).map(el => ({ el, points: [] }));
  if (glyphs.length !== 3) return;
  const orbits = Array.from(stage.querySelectorAll('.cve-morph-orbit')).map((el, i) => ({ el, i, points: [] }));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let openingPending = document.documentElement.classList.contains('cve-opening-pending');
  // ================================================================
  // EDIT DI SINI : PENGATURAN UTAMA EFEK PARTIKEL
  // ================================================================
  const cfg = Object.freeze({
    desktopCount: 7000,
    mobileCount: 2300,
    maxDpr: 2,
    mobileDpr: 1.25,
    sourceRadius: .59,
    targetRadius: .70,
    // Animasi masuk: susun titik dari area sekitar menjadi angka.
    introDuration: 2.15,         // detik, termasuk stagger
    introSpread: 145,            // jarak titik awal (px desktop)
    introStagger: .34,           // bagian durasi yang dipakai untuk jeda
    // Gerak idle: lebih terlihat, tetapi bentuk angka tetap terbaca.
    idleAmplitude: 0,            // idle dimatikan agar partikel tidak bergetar
    idleSpeed: 0,
    idleWave: 0,
    // Hover: pembesaran titik maksimum 10% dan tarikan ringan.
    hoverScale: .10,
    magnetMax: 2.6,
    hoverRadius: 140,
    cursorRadius: 240,
    cursorEase: .16,
    // Transisi scroll dan pembentukan mask.
    morphAnchor: .50,         // posisi tengah layar (di bawah header)
    captionDrift: 10,      // gerak mikro titik, dalam px
    captionMorphLead: 260,
    morphStagger: .36,     // jeda titik saat morph agar gerakan tetap rapat
    alphaThreshold: 128
  });
  // ================================================================
  // END : PENGATURAN PARTIKEL
  // ================================================================
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / Math.max(.000001, b - a)); return t * t * (3 - 2 * t); };
  // Mirror overflow back into the field instead of piling dots on its edge.
  const reflect = (v, lo, hi) => {
    const span = Math.max(1, hi - lo);
    const n = ((v - lo) % (2 * span) + 2 * span) % (2 * span);
    return lo + (n <= span ? n : 2 * span - n);
  };
  let seed = 1308;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  function canvas(id, host) { const el = document.createElement('canvas'); el.id = id; el.className = 'cve-particle-canvas'; el.setAttribute('aria-hidden', 'true'); el.hidden = true; host.append(el); return { el, ctx: el.getContext('2d', { alpha: true }), w: 0, h: 0 }; }
  const initial = canvas('cve-stats-canvas', source), destination = canvas('cve-resolution-canvas', stage), flight = canvas('cve-flight-canvas', document.body);
  if (!initial.ctx || !destination.ctx || !flight.ctx) return;
  const pointer = { x: 0, y: 0, mx: 0, my: 0, seen: false, strength: 0, target: 0 };
  let W = 0, H = 0, resizeTimer = 0, maskSize = '', frame = 0, last = 0, lastScroll = -1, idleTime = 0, introAge = 0, introStarted = false, introDone = false, particles = [], sourceMasks = [], targetMask = [], resolutionPoints = [], resolutionAspect = 6.5, ready = false;
  function off(w, h) { const c = document.createElement('canvas'); c.width = Math.max(1, Math.ceil(w)); c.height = Math.max(1, Math.ceil(h)); return c; }
  function sample(c, kind = 0) {
    const d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data, pts = [];
    for (let y = 0; y < c.height; y += 2)for (let x = 0; x < c.width; x += 2) {
      const sx = Math.min(c.width - 1, x + (rand() > .5 ? 1 : 0)), sy = Math.min(c.height - 1, y + (rand() > .5 ? 1 : 0));
      if (d[(sy * c.width + sx) * 4 + 3] > cfg.alphaThreshold) pts.push({ u: (sx + .5) / c.width, v: (sy + .5) / c.height, kind });
    } return pts;
  }
  function raster(text, font = '800 240px Arial, sans-serif') {
    const probe = off(1, 1).getContext('2d'); probe.font = font;
    const m = probe.measureText(text), asc = m.actualBoundingBoxAscent || 180, des = m.actualBoundingBoxDescent || 4, left = m.actualBoundingBoxLeft || 0, right = m.actualBoundingBoxRight || m.width;
    const c = off(left + right + 4, asc + des + 4), ctx = c.getContext('2d'); ctx.font = font; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#fff'; ctx.fillText(text, left + 2, asc + 2);
    return c;
  }
  function buildMasks() {
    sourceMasks = glyphs.map((el, i) => { const c = raster(el.dataset.glyph || el.textContent); return { pts: sample(c, i), aspect: c.width / c.height }; });
    // "1080 - 2K" letter geometry intentionally proportional to the supplied frame.
    const slots = [['1', .0, .085, 0], ['0', .113, .136, 0], ['8', .258, .117, 1], ['0', .386, .116, 1], ['-', .567, .072, 1], ['2', .688, .129, 2], ['K', .842, .158, 2]];
    targetMask = [];
    for (const [letter, x, w, kind] of slots) {
      let c;
      if (letter === '1') {
        c = off(180, 500); const q = c.getContext('2d'); q.fillStyle = '#fff'; q.beginPath();
        [[113, 0], [180, 0], [180, 499], [111, 499], [111, 140], [0, 218], [0, 145], [58, 97], [89, 54]].forEach(([xx, yy], i) => i ? q.lineTo(xx, yy) : q.moveTo(xx, yy)); q.closePath(); q.fill();
      } else c = raster(letter);
      // Normalize glyph rasters to a common physical scale before sampling,
      // so a wider letter receives proportionally more particles.
      const height = letter === '-' ? .18 : 1;
      const normalized = off(1740 * w, 400 * height);
      normalized.getContext('2d').drawImage(c, 0, 0, normalized.width, normalized.height);
      for (const p of sample(normalized, kind)) {
        const vertical = letter === '-' ? (.535 + p.v * .18) : p.v;
        targetMask.push({ u: x + p.u * w, v: vertical, kind });
      }
    }
    if (sourceMasks.some(s => !s.pts.length) || !targetMask.length) throw Error('Particle mask is empty');
  }
  const sort = (a, b) => Math.floor(a.u * 32) - Math.floor(b.u * 32) || a.v - b.v || a.u - b.u;
  function select(mask, count) { const copy = mask.slice(); for (let i = copy.length - 1; i > 0; i--) { const j = rand() * (i + 1) | 0;[copy[i], copy[j]] = [copy[j], copy[i]]; } return Array.from({ length: count }, (_, i) => copy[i % copy.length]); }
  function buildParticles(count) {
    seed = 1309;
    // Match a spatially ordered starting set to a spatially ordered destination set.
    // Every particle survives the morph with its own stagger and spiral trajectory.
    const shares = [.26, .335, .405]; const a = [];
    for (let i = 0; i < 3; i++) {
      const n = i === 2 ? count - a.length : Math.round(count * shares[i]);
      const pts = select(sourceMasks[i].pts, n).sort(sort);
      a.push(...pts);
    }
    const b = select(targetMask, count).sort(sort);
    particles = a.map((p, i) => ({
      a: p, b: b[i],
      r: .72 + rand() * .58,
      phase: rand() * Math.PI * 2,
      delay: rand() * .09,
      shade: rand(),
      drift: .60 + rand() * .40,
      speed: .72 + rand() * .70,
      // Stable individual trajectories: one particle identity across intro,
      // idle, hover, and the existing scroll morph.
      introAngle: rand() * Math.PI * 2,
      introRadius: .38 + rand() * .62,
      introDelay: rand() * .82 + p.kind * .09,
      introBend: (rand() - .5) * 28
    }));
    source.dataset.cveParticleCount = String(count);
  }
  function resizeSurface(s, w, h) {
    if (w <= 0 || h <= 0) return; const dpr = Math.min(compactMotion.matches ? cfg.mobileDpr : cfg.maxDpr, devicePixelRatio || 1), pw = Math.round(w * dpr), ph = Math.round(h * dpr);
    if (s.el.width !== pw || s.el.height !== ph) { s.el.width = pw; s.el.height = ph; } s.w = w; s.h = h;
  }
  function makeOrbitPoints() {
    for (const o of orbits) {
      const r = o.el.getBoundingClientRect(); if (!r.width || !r.height) continue;
      const mask = off(r.width * 2, r.height * 2), m = mask.getContext('2d'); m.scale(2, 2); m.strokeStyle = '#fff'; m.fillStyle = '#fff';
      const svg = o.el.querySelector('svg'), sr = svg.getBoundingClientRect(), vb = svg.viewBox.baseVal;
      m.save(); m.translate(sr.left - r.left, sr.top - r.top); m.scale(sr.width / vb.width, sr.height / vb.height);
      for (const shape of svg.querySelectorAll('path,rect,circle,line,polyline,polygon')) {
        try {
          const length = shape.getTotalLength(); m.lineWidth = 1.5; m.lineCap = 'round'; m.lineJoin = 'round'; m.beginPath();
          for (let i = 0; i <= Math.ceil(length); i++) { const p = shape.getPointAtLength(Math.min(i, length)); i ? m.lineTo(p.x, p.y) : m.moveTo(p.x, p.y); } m.stroke();
        } catch { }
      } m.restore();
      const walker = document.createTreeWalker(o.el.querySelector('span'), NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode; if (!node.textContent.trim()) continue; const range = document.createRange(); range.selectNodeContents(node);
        const b = range.getBoundingClientRect(), cs = getComputedStyle(node.parentElement);
        m.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; m.textBaseline = 'middle'; m.fillText(node.textContent, b.left - r.left, b.top - r.top + b.height * .52, b.width);
      }
      const pts = sample(mask); if (pts.length) o.points = select(pts, W < 650 ? 120 : 200).map(p => ({ ...p, delay: rand() * .19, arc: rand() * 5, source: rand(), r: .35 + rand() * .5, shade: rand() }));
    }
  }
  // Raster teks di posisi DOM aktual, termasuk jika label membungkus di HP.
  // Titik tidak pernah dipindahkan ke flight canvas atau posisi anchor.
  function makeCaptionPoints() {
    for (const item of captions) {
      const r = item.el.getBoundingClientRect(), cs = getComputedStyle(item.el);
      if (!r.width || !r.height) continue;
      const mask = off(r.width * 2, r.height * 2), m = mask.getContext('2d');
      m.scale(2, 2); m.fillStyle = '#fff'; m.textBaseline = 'middle';
      m.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily;
      if ('letterSpacing' in m) m.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const walker = document.createTreeWalker(item.el, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const node = walker.currentNode;
        for (const word of node.textContent.matchAll(/\S+/g)) {
          const range = document.createRange(); range.setStart(node, word.index); range.setEnd(node, word.index + word[0].length);
          const b = range.getBoundingClientRect();
          if (b.width) m.fillText(word[0], b.left - r.left, b.top - r.top + b.height * .51, b.width);
        }
      }
      const pts = sample(mask);
      item.points = select(pts, Math.min(pts.length, W < 650 ? 300 : 560)).map(p => ({
        ...p, dx: (rand() - .5) * cfg.captionDrift * 1.4, dy: -2 - rand() * cfg.captionDrift,
        phase: rand() * Math.PI * 2, mergeU: rand(), mergeV: rand(),
        r: .38 + rand() * .36, alpha: .55 + rand() * .4
      }));
    }
  }
  function makeResolutionPoints() {
    const font = W < 650 ? '400 18px Arial' : '400 27px Arial';
    const base = raster('Resolusi Video', font);
    const mask = off(base.width * 3, base.height * 3);
    mask.getContext('2d').drawImage(base, 0, 0, mask.width, mask.height);
    resolutionAspect = mask.width / mask.height;
    resolutionPoints = select(sample(mask), Math.min(3200, W < 650 ? 1200 : 2800)).map(p => ({
      u: p.u, v: p.v,
      r: .35 + rand() * .3,
      shade: rand()
    }));
  }
  function drawPersistentTextParticles(ctx, sourceBoxes, raw, captionReveal, sourceShift) {
    const merge = smooth(.02, .48, raw);
    for (let itemIndex = 0; itemIndex < captions.length; itemIndex++) {
      const item = captions[itemIndex];
      const r = item.el.getBoundingClientRect();
      const box = sourceBoxes[itemIndex];
      const tint = [[82, 142, 255], [194, 196, 226], [178, 128, 255]][itemIndex];
      const red = Math.round(mix(225, tint[0], merge));
      const green = Math.round(mix(224, tint[1], merge));
      const blue = Math.round(mix(255, tint[2], merge));
      ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ')';
      for (let i = 0; i < item.points.length; i++) {
        const p = item.points[i];
        const sx = r.left + r.width * .5 + (p.u - .5) * r.width * (1 + .12 * captionReveal);
        const sy = r.top + p.v * r.height + sourceShift;
        const tx = box.x + p.mergeU * box.w;
        const ty = box.y + p.mergeV * box.h;
        const x = mix(sx, tx, merge);
        const y = mix(sy, ty, merge);
        ctx.globalAlpha = p.alpha * captionReveal * (1 - smooth(.20, .56, raw));
        ctx.beginPath(); ctx.arc(x, y, p.r * (W < 650 ? .86 : 1), 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  function drawResolutionTextParticles(ctx, numberRect, points) {
    const subtitleReveal = smooth(.02, .72, points);
    const targetWidth = Math.min(numberRect.w * .34, W < 650 ? 135 : 250);
    const targetHeight = Math.min(W < 650 ? 20 : 34, targetWidth / resolutionAspect);
    const targetX = numberRect.x + numberRect.w * .5;
    const targetY = numberRect.y + numberRect.h + (W < 650 ? 32 : 38);
    if (subtitleReveal > .001 && resolutionPoints.length) {
      ctx.fillStyle = '#f1efff';
      for (const p of resolutionPoints) {
        const tx = targetX + (p.u - .5) * targetWidth;
        const ty = targetY + (p.v - .5) * targetHeight;
        const fallDistance = (W < 650 ? 48 : 78) + p.shade * (W < 650 ? 28 : 42);
        const sx = tx;
        const sy = ty - fallDistance;
        const x = tx;
        const y = mix(sy, ty, subtitleReveal);
        ctx.globalAlpha = (.72 + p.shade * .28) * subtitleReveal;
        ctx.beginPath(); ctx.arc(x, y, p.r * (W < 650 ? .82 : 1), 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
  }
  function resize() {
    W = document.documentElement.clientWidth; H = innerHeight; if (!W || !H) return;
    const sr = source.getBoundingClientRect(), dr = stage.getBoundingClientRect();
    resizeSurface(initial, sr.width, sr.height); resizeSurface(destination, dr.width, dr.height); resizeSurface(flight, W, H);
    const count = compactMotion.matches ? cfg.mobileCount : cfg.desktopCount; if (particles.length !== count) buildParticles(count);
    const nextSize = [W, sr.width, sr.height, dr.width, dr.height].map(Math.round).join(':');
    if (nextSize !== maskSize) { maskSize = nextSize; makeOrbitPoints(); makeCaptionPoints(); makeResolutionPoints(); }
    wake();
  }
  function scheduleResize() { clearTimeout(resizeTimer); resizeTimer = setTimeout(resize, 110); }
  function fit(rect, aspect, scale = 1) { const w = Math.min(rect.width, rect.height * aspect) * scale, h = w / aspect; return { x: rect.left + (rect.width - w) / 2, y: rect.top + (rect.height - h) / 2, w, h }; }
  // EDIT DI SINI: POSISI MORPH TERKUNCI.
  // Start ketika center statistik menyentuh anchor viewport; finish ketika
  // center resolusi menyentuh anchor yang sama. Kedua mask memakai center
  // identik selama scroll. Tidak ada interpolasi posisi dokumen / lemparan.
  function bounds() {
    const header = document.querySelector('header')?.getBoundingClientRect().height || 0;
    const a = glyphs[0].getBoundingClientRect(), b = number.getBoundingClientRect();
    // HP: komposisi 50+ di atas 6M+ & 100%; gunakan pusat seluruh kelompok.
    // Desktop: formula asli tetap persis sama.
    const mobileGlyphRects = W <= 650 ? glyphs.map(el => el.getBoundingClientRect()) : null;
    const sourceCenter = mobileGlyphRects ? (Math.min(...mobileGlyphRects.map(r => r.top)) + Math.max(...mobileGlyphRects.map(r => r.bottom))) / 2 : a.top + a.height / 2;
    const targetCenter = b.top + b.height / 2;
    const sourceDoc = scrollY + sourceCenter, targetDoc = scrollY + targetCenter;
    const anchor = Math.min(sourceDoc, header + Math.max(1, innerHeight - header) * cfg.morphAnchor);
    const start = Math.max(0, sourceDoc - anchor);
    const naturalEnd = Math.max(start + 1, targetDoc - anchor);
    const maxMorphDistance = Math.max(120, innerHeight * (W <= 650 ? .22 : .26));
    const end = start + Math.min(naturalEnd - start, maxMorphDistance);
    return { start, end, targetPassY: targetDoc - anchor, anchor, header, sourceCenter, targetCenter };
  }
  // Rev9: release the viewport lock gradually. The center accelerates
  // smoothly from 0 to the document scroll velocity (-1px per scroll px).
  // At the end of the release, both position AND speed match the DOM.
  // This is entirely scroll-driven, so forward/reverse are identical.
  function morphRelease(b, y) {
    const half = Math.max(1, Math.min((b.end - b.start) * .12, innerHeight * .075, 72));
    const begin = Math.max(b.end, b.targetPassY), finish = begin + half;
    const progress = smooth(0, 1, (y - begin) / Math.max(1, finish - begin));
    const center = y >= finish ? b.targetCenter : y <= begin ? b.anchor : mix(b.anchor, b.targetCenter, progress);
    return { begin, finish, center };
  }
  // Native scroll owns the timeline; no input capture, queue or minimum duration.
  function wake() { if (ready && !openingPending && !frame && !document.hidden && !reduced.matches) frame = requestAnimationFrame(tick); }
  addEventListener('scroll', wake, { passive: true });
  document.addEventListener('cve:opening-complete', () => {
    openingPending = false;
    wake();
  }, { once: true });
  function prepare(surface, ox, oy) {
    const ctx = surface.ctx; ctx.setTransform(surface.el.width / surface.w, 0, 0, surface.el.height / surface.h, 0, 0); ctx.clearRect(0, 0, surface.w, surface.h); ctx.translate(-ox, -oy); return ctx;
  }
  // EDIT DI SINI: PALET WARNA PARTIKEL CREAVID (RGB).
  // Biru & ungu mengikuti gradasi tombol utama; putih sebagai highlight.
  const particleColors = {
    heroFrom: [72, 132, 255],
    heroTo: [184, 142, 255],
    resolutionBlueDark: [48, 100, 230],
    resolutionBlueLight: [111, 169, 255],
    resolutionNeutralDark: [175, 179, 204],
    resolutionNeutralLight: [255, 255, 255],
    resolutionPurpleDark: [113, 53, 222],
    resolutionPurpleLight: [208, 181, 255],
    hoverFrom: [105, 155, 255],
    hoverTo: [220, 188, 255],
    glow: 'rgba(120,91,255,.32)',
    orbit: '#e3deff'
  };
  const color = (a, b, t) => Math.round(mix(a, b, t));
  const rgb = (a, b, t) => [color(a[0], b[0], t), color(a[1], b[1], t), color(a[2], b[2], t)];
  // Quantized RGB for fast batched paths; keep the prior cursor-following color gradient.
  function getTint(p, blend, x, y) {
    const C = particleColors;
    if (!p.startColor) {
      p.startColor = rgb(C.heroFrom, C.heroTo, smooth(0, 1, p.a.u));
      p.finishColor = p.b.kind === 0 ? rgb(C.resolutionBlueDark, C.resolutionBlueLight, p.shade * .93) :
        p.b.kind === 1 ? rgb(C.resolutionNeutralDark, C.resolutionNeutralLight, p.shade) : rgb(C.resolutionPurpleDark, C.resolutionPurpleLight, p.shade);
    }
    const base = blend === 0 ? p.startColor : blend === 1 ? p.finishColor : rgb(p.startColor, p.finishColor, blend);
    if (pointer.strength < .005) return base;
    const d = Math.hypot(x - pointer.mx, y - pointer.my);
    const influence = pointer.strength * Math.exp(-Math.pow(d / (W < 650 ? 115 : cfg.cursorRadius), 2) * 1.6);
    const phase = .5 + .5 * Math.sin((x - pointer.mx) * .018 + (y - pointer.my) * .007);
    const hover = rgb(C.hoverFrom, C.hoverTo, phase);
    return rgb(base, hover, influence * (1 - blend * .45));
  }
  // Opacity levels are quantized to keep drawing batches small.
  function quantizedEntry(q, done, blend) {
    if (done) return 1;
    return mix(mix(.28, 1, smooth(0, .57, q)), 1, blend);
  }
  // Reusable buckets with 16-level color channels and quantized opacity.
  const buckets = new Map(), activeBuckets = [];
  function addPoint(x, y, r, c, alpha) {
    const red = Math.round(c[0] / 17) * 17, green = Math.round(c[1] / 17) * 17, blue = Math.round(c[2] / 17) * 17;
    const key = (((red / 17) * 16 + green / 17) * 16 + blue / 17) * 11 + Math.round(alpha * 10);
    let bucket = buckets.get(key); if (!bucket) { bucket = { color: 'rgb(' + red + ',' + green + ',' + blue + ')', alpha, data: [] }; buckets.set(key, bucket); } if (!bucket.data.length) activeBuckets.push(bucket); bucket.data.push(x, y, r);
  }
  function flush(ctx, softGlow) {
    // A short shadow pass creates the glow from image 1 without blurring the shape.
    ctx.shadowBlur = softGlow ? 2 : 0; ctx.shadowColor = particleColors.glow;
    for (const bucket of activeBuckets) {
      ctx.fillStyle = bucket.color; ctx.globalAlpha = bucket.alpha; ctx.beginPath();
      for (let i = 0; i < bucket.data.length; i += 3) { const x = bucket.data[i], y = bucket.data[i + 1], r = bucket.data[i + 2]; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2); }
      ctx.fill(); bucket.data.length = 0;
    }
    ctx.shadowBlur = 0; ctx.globalAlpha = 1; activeBuckets.length = 0;
  }
  function drawOrbits(ctx, nb, phase) {
    for (const o of orbits) {
      // Stage 2 starts only after the number is fully formed.
      // Upper points settle first so they remain in view during natural scrolling.
      const start = [.04, .12, .29, .39][o.i], end = [.38, .47, .76, .90][o.i];
      const opacity = smooth(end - .09, end + .08, phase);
      o.el.style.setProperty('--cve-orbit-opacity', opacity.toFixed(3));
      if (phase <= start || phase >= end + .08 || !ctx || !o.points.length) continue;
      const r = o.el.getBoundingClientRect(), left = o.i % 2 === 0, top = o.i < 2;
      ctx.fillStyle = particleColors.orbit;
      for (const p of o.points) {
        const q = smooth(0, 1, (phase - start - p.delay * (end - start)) / ((end - start) * (1 - p.delay)));
        if (q <= 0) continue; const arc = Math.sin(Math.PI * q);
        const fx = nb.x + nb.w * (left ? .12 : .88), fy = nb.y + nb.h * (top ? .2 : .8) + (p.source - .5) * nb.h * .3;
        const x = mix(fx, r.left + p.u * r.width, q), y = mix(fy, r.top + p.v * r.height, q) + arc * (top ? -1 : 1) * p.arc;
        ctx.globalAlpha = smooth(0, .18, q) * (1 - opacity) * (.35 + p.shade * .5);
        ctx.beginPath(); ctx.arc(x, y, p.r * (W < 650 ? .78 : 1), 0, Math.PI * 2); ctx.fill();
      }
    }
    if (ctx) ctx.globalAlpha = 1;
  }
  function tick(now) {
    frame = 0; if (!ready || reduced.matches || document.hidden) return;
    // Limit the steady idle loop to roughly 35–40 fps; during scrolling allow
    // the full animation's refresh rate. Pause completely offscreen.
    if (last && now - last < (compactMotion.matches ? 32 : 26) && scrollY === lastScroll) { wake(); return; }
    const elapsed = last ? Math.min(.15, Math.max(0, (now - last) / 1000)) : 1 / 60;
    const dt = last ? clamp((now - last) / 16.667, .25, 3) : 1;
    const moving = scrollY !== lastScroll;
    last = now; lastScroll = scrollY; idleTime += elapsed;
    const b = bounds(), release = morphRelease(b, scrollY);
    // Complete the number before the existing smooth release starts.
    // This gives the four services a separate scroll-driven phase while
    // the composition travels back into its natural document position.
    const numberFinish = Math.max(b.start + 1, b.end);
    const raw = clamp((scrollY - b.start) / Math.max(1, numberFinish - b.start));
    const blend = smooth(0, 1, raw), sr = source.getBoundingClientRect(), dr = stage.getBoundingClientRect(), header = b.header;
    // The second phase shares the continuous release range, with no timed
    // pause. All four points finish while the number is still in view.
    const points = clamp((scrollY - numberFinish) / Math.max(1, release.finish - numberFinish));
    scene.dataset.cvePointsProgress = points.toFixed(3);
    const onStart = raw <= 0, onEnd = scrollY >= release.finish, locked = !onStart && !onEnd;
    // Exact viewport center during the morph. After the morph finishes,
    // release the fixed flight canvas smoothly to the natural section position.
    const sourceShift = locked ? release.center - b.sourceCenter : 0;
    const targetShift = locked ? release.center - b.targetCenter : 0;
    scene.style.setProperty('--cve-target-lock-y', targetShift.toFixed(2) + 'px');
    scene.dataset.cveMorphAnchor = (locked ? release.center : b.anchor).toFixed(2);
    scene.dataset.cveReleaseProgress = clamp((scrollY - release.begin) / (release.finish - release.begin)).toFixed(3);
    scene.dataset.cveMorphLocked = String(locked);
    scene.dataset.cveMorphSourceCenter = (b.sourceCenter + sourceShift).toFixed(2);
    scene.dataset.cveMorphTargetCenter = (b.targetCenter + targetShift).toFixed(2);
    const mobileStatsRects = W <= 650 ? glyphs.map(el => el.getBoundingClientRect()) : null;
    const statsTop = mobileStatsRects ? Math.min(...mobileStatsRects.map(r => r.top)) : sr.top;
    const statsBottom = mobileStatsRects ? Math.max(...mobileStatsRects.map(r => r.bottom)) : sr.bottom;
    const sourceVisible = W <= 650 ? statsBottom > 0 && statsTop < H : statsBottom > header && statsTop < H;
    const destVisible = dr.bottom > header && dr.top < H;
    const introTriggerVisible = sourceVisible;
    const mode = onStart ? 'source' : onEnd ? 'section' : 'transition';
    source.dataset.cveMorph = scene.dataset.cveMorph = blend.toFixed(3); scene.dataset.cveSurface = mode;
    // On mobile, keep the stats intact until their center reaches the lower viewport threshold.
    // Skip the entrance when the browser restores a deep scroll position.
    if (!introStarted && !introDone) {
      if (raw > .35) { introDone = true; introAge = cfg.introDuration; }
      else if (introTriggerVisible) { introStarted = true; introAge = 0; }
    }
    if (introStarted && !introDone && (sourceVisible || locked)) {
      introAge = Math.min(cfg.introDuration, introAge + elapsed);
      if (introAge >= cfg.introDuration) introDone = true;
    }
    if (raw >= 1) { introDone = true; introAge = cfg.introDuration; }
    const introPending = W <= 650 && !introStarted && !introDone;
    source.classList.toggle('cve-intro-pending', introPending);
    const introProgress = introDone ? 1 : W <= 650
      ? clamp(introAge / cfg.introDuration)
      : Math.max(clamp(introAge / cfg.introDuration), smooth(0, .12, raw));
    // Caption stays in the hero's document flow until it becomes particles.
    source.dataset.cveIntro = introProgress.toFixed(3);
    const captionReveal = introPending ? 0 : smooth(Math.max(0, b.start - cfg.captionMorphLead), Math.max(1, b.start - 40), scrollY);
    source.style.setProperty('--cve-caption-opacity', (1 - captionReveal).toFixed(3));
    source.dataset.cveCaptionDissolve = captionReveal.toFixed(3);
    source.dataset.cveCaptionParticles = String(captions.reduce((sum, item) => sum + item.points.length, 0));
    scene.style.setProperty('--cve-resolution-opacity', smooth(.05, .35, points).toFixed(3));
    // Number assembly ends first; services then appear during the release.
    // Position and velocity match the native section canvas at handoff.
    initial.el.hidden = !(onStart && sourceVisible && !introPending);
    destination.el.hidden = !(onEnd && destVisible);
    flight.el.hidden = !(locked && !introPending);
    const surface = onStart ? initial : onEnd ? destination : flight;
    const active = !surface.el.hidden;
    if (!active) { drawOrbits(null, { x: 0, y: 0, w: 0, h: 0 }, points); last = 0; return; }
    const inside = r => pointer.seen && pointer.x >= r.left && pointer.x <= r.right && pointer.y >= Math.max(header, r.top) && pointer.y <= Math.min(H, r.bottom);
    pointer.target = (locked ? pointer.seen && pointer.y >= Math.max(header, release.center - H * .27) && pointer.y <= release.center + H * .27 : (inside(sr) && !onEnd || inside(dr) && !onStart)) ? 1 : 0;
    if (document.querySelector('dialog[open]')) pointer.target = 0;
    const ease = 1 - Math.pow(1 - cfg.cursorEase, dt); pointer.mx = mix(pointer.mx, pointer.x, ease); pointer.my = mix(pointer.my, pointer.y, ease); pointer.strength = mix(pointer.strength, pointer.target, ease);
    const origin = onStart ? sr : onEnd ? dr : { left: 0, top: 0 }, ctx = prepare(surface, origin.left, origin.top);
    // Source boxes are independent; target rectangle is fitted to the exact in-flow slot.
    const sourceBoxes = glyphs.map((el, i) => {
      const box = fit(el.getBoundingClientRect(), sourceMasks[i].aspect, .83); box.y += sourceShift; return box;
    });
    const nb = fit(number.getBoundingClientRect(), 4.35, .99); nb.y += targetShift;
    drawPersistentTextParticles(ctx, sourceBoxes, raw, captionReveal, sourceShift);
    drawResolutionTextParticles(ctx, nb, points);
    const dotScale = compactMotion.matches ? .94 : 1;
    let maxHoverScale = 1, maxMagnet = 0;
    scene.dataset.cveMorphPhase = onStart ? 'ready' : onEnd ? 'settled' : raw >= 1 ? 'points' : 'moving';
    for (const p of particles) {
      const a = sourceBoxes[p.a.kind];
      const sx = a.x + p.a.u * a.w, sy = a.y + p.a.v * a.h, tx = nb.x + p.b.u * nb.w, ty = nb.y + p.b.v * nb.h;
      const stagger = p.delay * cfg.morphStagger;
      const linear = onStart ? 0 : onEnd ? 1 : clamp((raw - stagger) / (1 - stagger));
      const travel = clamp(linear);
      const t = smooth(0, 1, travel);
      let x = mix(sx, tx, t), y = mix(sy, ty, t);
      const amp = cfg.idleAmplitude * dotScale * p.drift * (1 - .48 * Math.sin(Math.PI * t));
      const time = idleTime * p.speed * cfg.idleSpeed;
      const ripple = Math.sin(idleTime * .85 + p.a.u * 8 + p.a.kind * .7) * cfg.idleWave * dotScale;
      x += Math.sin(time * 1.38 + p.phase) * amp;
      y += Math.cos(time * 1.13 + p.phase * 1.71) * amp * .78 + ripple;

      // === ENTRY ASSEMBLY: draw each point from a loose, curved field ===
      // Keep the scattered points inside the hero canvas to avoid hard cuts.
      // Fade intro displacement out as scroll morph takes over.
      const delay = p.introDelay * cfg.introStagger;
      const q = clamp((introProgress - delay) / (1 - delay));
      const assemble = 1 - Math.pow(1 - q, 3);
      const entryMix = (1 - assemble) * (1 - blend) * (introDone ? 0 : 1);
      if (entryMix > .0001) {
        const spread = cfg.introSpread * (W < 650 ? .43 : 1) * p.introRadius;
        const startX = reflect(sx + Math.cos(p.introAngle) * spread,
          sr.left + 5, sr.right - 5);
        const startY = reflect(sy + Math.sin(p.introAngle) * spread * .59,
          sr.top + sourceShift + 5, sr.bottom + sourceShift - 5);
        const curve = Math.sin(q * Math.PI) * p.introBend * dotScale * (1 - blend);
        x += (startX - sx) * entryMix + curve * .34;
        y += (startY - sy) * entryMix + curve;
      }
      // A compact, eased cursor lens. Radius increases by at most exactly 10%;
      // the same gentle 10% influence attracts nearby dots, capped at 2.6px.
      let zoom = 1, shift = 0;
      if (pointer.strength > .005) {
        const dx = pointer.mx - x, dy = pointer.my - y, dist = Math.hypot(dx, dy);
        const local = pointer.strength * (1 - smooth(0, 1, dist / (W < 650 ? 84 : cfg.hoverRadius)));
        zoom = 1 + cfg.hoverScale * local;
        shift = Math.min(cfg.magnetMax * dotScale, dist * cfg.hoverScale * local);
        if (dist > .01) { x += dx / dist * shift; y += dy / dist * shift; }
      }
      maxHoverScale = Math.max(maxHoverScale, zoom); maxMagnet = Math.max(maxMagnet, shift);
      const tint = getTint(p, blend, x, y), radius = p.r * dotScale * mix(cfg.sourceRadius, cfg.targetRadius, blend) * zoom;
      const shimmer = .5;
      const bright = p.shade * .77 + shimmer * .23;
      const steadyAlpha = bright < .28 ? .64 : bright < .65 ? .80 : .96;
      // Leave sparse seeds visible, then build brightness as points settle.
      const entryAlpha = quantizedEntry(q, introDone, blend);
      const alpha = Math.round(steadyAlpha * entryAlpha * 10) / 10;
      if (x < origin.left - 4 || x > origin.left + surface.w + 4 || y < origin.top - 4 || y > origin.top + surface.h + 4) continue;
      addPoint(x, y, radius, tint, alpha);
    }
    flush(ctx, !compactMotion.matches && onStart && !moving);
    drawOrbits(ctx, nb, points);
    source.dataset.cveCursorDisplacement = maxMagnet.toFixed(2); source.dataset.cveColorStrength = pointer.strength.toFixed(3);
    source.dataset.cveHoverScale = maxHoverScale.toFixed(3);
    source.dataset.cveIdleMotion = idleTime.toFixed(2);
    // Keep the field alive while any relevant canvas is visible, rather than
    // freezing when the pointer stops. Existing visibility / reduced-motion
    // guards stop unnecessary background animation.
    wake();
  }
  function move(e) {
    if (e.pointerType === 'touch' || !finePointer.matches) return;
    if (!pointer.seen) { pointer.mx = e.clientX; pointer.my = e.clientY; pointer.seen = true; }
    pointer.x = e.clientX; pointer.y = e.clientY; wake();
  }
  function leave() { pointer.seen = false; pointer.target = 0; wake(); }
  function preference() {
    if (reduced.matches) { source.style.removeProperty('--cve-source-lock-y'); source.style.removeProperty('--cve-caption-opacity'); scene.style.removeProperty('--cve-target-lock-y'); cancelAnimationFrame(frame); frame = 0;[initial, destination, flight].forEach(s => s.el.hidden = true); source.classList.remove('cve-particles-ready'); scene.classList.remove('cve-particles-ready'); }
    else { source.classList.add('cve-particles-ready'); scene.classList.add('cve-particles-ready'); resize(); wake(); }
  }
  function start() {
    try {
      buildMasks(); ready = true; preference();
      if ('ResizeObserver' in window) { const ro = new ResizeObserver(scheduleResize); ro.observe(source); ro.observe(stage); glyphs.forEach(g => ro.observe(g)); captions.forEach(c => ro.observe(c.el)); orbits.forEach(o => ro.observe(o.el)); }
      addEventListener('resize', scheduleResize, { passive: true }); addEventListener('scroll', wake, { passive: true });
      document.addEventListener('pointermove', move, { passive: true }); document.addEventListener('pointerout', e => { if (!e.relatedTarget) leave(); }, { passive: true }); addEventListener('blur', leave);
      document.addEventListener('visibilitychange', () => { if (document.hidden) { leave(); cancelAnimationFrame(frame); frame = 0; last = 0; } else wake(); });
      reduced.addEventListener?.('change', preference);
      document.fonts?.ready.then(() => { maskSize = ''; scheduleResize(); }); wake();
    } catch (e) { ready = false; source.classList.remove('cve-particles-ready'); scene.classList.remove('cve-particles-ready');[initial, destination, flight].forEach(s => s.el.remove()); console.warn('Particle fallback', e); }
  }
  start();
})();

/* ================================================================
   EDIT DI SINI: GALERI BTS — INTERAKSI HOVER / TAP / KEYBOARD
   Ganti foto, tanggal dan nama kegiatan langsung di index.html.
   Mouse: hover menampilkan warna dan informasi; keluar kembali monokrom.
   Touch/keyboard: tap/Enter/Space untuk membuka atau menutup informasi.
   ================================================================ */
(() => {
  const cards = [...document.querySelectorAll('.cve-bts-card')];
  const fine = matchMedia('(hover:hover) and (pointer:fine)');
  cards.forEach(card => {
    let inputType = 'mouse';
    card.addEventListener('pointerdown', e => { inputType = e.pointerType; }, { passive: true });
    card.addEventListener('click', e => {
      if (e.detail !== 0 && inputType === 'mouse' && fine.matches) return;
      const next = card.getAttribute('aria-expanded') !== 'true';
      cards.forEach(other => other.setAttribute('aria-expanded', 'false'));
      card.setAttribute('aria-expanded', String(next));
    });
  });
  document.addEventListener('pointerdown', e => {
    if (!e.target.closest?.('.cve-bts-card')) cards.forEach(card => card.setAttribute('aria-expanded', 'false'));
  }, { passive: true });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') cards.forEach(card => card.setAttribute('aria-expanded', 'false'));
  });
  const talk = document.getElementById('cve-closing-talk');
  const wa = document.querySelector('.cve-whatsapp');
  const number = wa?.dataset.whatsapp?.replace(/\D/g, '');
  if (number?.length >= 9) {
    const url = 'https://wa.me/' + number;
    [talk, document.querySelector('.cve-footer-whatsapp')].forEach(link => {
      if (link) { link.href = url; link.target = '_blank'; link.rel = 'noopener'; link.removeAttribute('title'); }
    });
    const brief = document.querySelector('.cve-closing-brief');
    if (brief) brief.href = url + '?text=' + encodeURIComponent('Halo Creavid.co! Saya ingin mengirim brief proyek.');
  }
})();

/* ================================================================
   EDIT DI SINI: CAMERA AUTOFOCUS + PARALLAX LOGO HERO
   File original: audio/focus-beep.wav (index.html).
   Suara hanya diputar setelah click langsung, bukan otomatis saat hover.
   ================================================================ */
(() => {
  const reticle = document.getElementById('cve-af-cursor');
  const beep = document.getElementById('cve-focus-beep');
  const media = document.getElementById('cve-logo-media');
  const hero = document.getElementById('home');
  if (!reticle || !beep) return;
  const config = {
    cursorEase: .32,         // halus, tetap responsif pada pointer
    focusDuration: 490,      // milidetik indikator focus lock
    beepVolume: .10,         // 10% dari versi audible
    parallaxX: 10,           // batas perpindahan logo horizontal (px)
    parallaxY: 8,            // batas perpindahan logo vertikal (px)
    parallaxEase: .10        // gerak logo lebih lembut
  };
  const supported = matchMedia('(hover:hover) and (pointer:fine)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  let seen = false, x = 0, y = 0, px = 0, py = 0, ax = 0, ay = 0, tx = 0, ty = 0, frame = 0, locked = 0;
  let lastBeep = -Infinity;
  const root = document.documentElement;
  const interactive = 'a,button,[role="button"],.cve-logo-media,.cve-stat-glyph,.cve-morph-number,.cve-studio-carousel,.cve-bts-card';
  const editing = 'input,select,textarea,[contenteditable="true"],iframe';
  const dialogOpen = () => !!document.querySelector('dialog[open]');
  const isEditing = el => !!el?.closest?.(editing);
  function wake() { if (!frame) frame = requestAnimationFrame(draw); }
  function hide() {
    seen = false; root.classList.remove('cve-af-active');
    reticle.classList.remove('cve-af-visible', 'cve-af-target', 'cve-af-locked');
    tx = ty = 0; wake();
  }
  function draw() {
    frame = 0;
    if (seen) {
      const ease = reducedMotion.matches ? 1 : config.cursorEase;
      x += (px - x) * ease; y += (py - y) * ease;
      reticle.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)';
      if (dialogOpen()) { hide(); return; }
    }
    if (media) {
      const e = reducedMotion.matches ? 1 : config.parallaxEase;
      ax += (tx - ax) * e; ay += (ty - ay) * e;
      if (Math.abs(ax - tx) < .025) ax = tx; if (Math.abs(ay - ty) < .025) ay = ty;
      media.style.setProperty('--cve-logo-parallax-x', ax.toFixed(2) + 'px');
      media.style.setProperty('--cve-logo-parallax-y', ay.toFixed(2) + 'px');
    }
    if ((seen && Math.hypot(px - x, py - y) > .15) || Math.abs(tx - ax) > .025 || Math.abs(ty - ay) > .025) wake();
  }
  document.addEventListener('pointermove', e => {
    if (!supported.matches || e.pointerType === 'touch') return;
    if (isEditing(e.target) || dialogOpen()) { hide(); return; }
    px = e.clientX; py = e.clientY;
    if (!seen) { x = px; y = py; seen = true; reticle.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; }
    root.classList.add('cve-af-active'); reticle.classList.add('cve-af-visible');
    reticle.classList.toggle('cve-af-target', !!e.target.closest?.(interactive));
    if (hero && media && !reducedMotion.matches) {
      const r = hero.getBoundingClientRect();
      if (px >= r.left && px <= r.right && py >= r.top && py <= r.bottom && r.width > 0 && r.height > 0) {
        tx = clamp((px - (r.left + r.width / 2)) / (r.width / 2), -1, 1) * config.parallaxX;
        ty = clamp((py - (r.top + r.height / 2)) / (r.height / 2), -1, 1) * config.parallaxY;
      } else tx = ty = 0;
    } else tx = ty = 0;
    wake();
  }, { passive: true });
  // Click/tap langsung mengaktifkan bunyi AF; preferensi OFF lama tidak berlaku.
  // Waveform soft-30 sudah diperkecil agar volume konsisten di perangkat mobile.
  document.addEventListener('click', e => {
    if (e.target.closest?.('.cve-opening-intro')) return;
    if (!e.isTrusted || e.detail === 0 || e.button !== 0) return;
    if (performance.now() - lastBeep > 110) {
      lastBeep = performance.now();
      beep.volume = clamp(config.beepVolume / .30, 0, 1); // file sudah 30%; jangan attenuasi dua kali
      try { beep.currentTime = 0; beep.play().catch(err => console.debug('AF audio:', err.name)); } catch { }
    }
    if (!supported.matches || isEditing(e.target) || dialogOpen()) return;
    seen = true; x = px = e.clientX; y = py = e.clientY;
    root.classList.add('cve-af-active'); reticle.classList.add('cve-af-visible');
    reticle.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
    reticle.classList.remove('cve-af-locked');
    void reticle.offsetWidth; reticle.classList.add('cve-af-locked');
    clearTimeout(locked); locked = setTimeout(() => reticle.classList.remove('cve-af-locked'), config.focusDuration);
  }, true);
  document.addEventListener('pointerout', e => { if (!e.relatedTarget) hide(); }, { passive: true });
  addEventListener('blur', hide);
  addEventListener('scroll', () => {
    if (!supported.matches) return;
    tx = ty = 0;
    if (seen) {
      const target = document.elementFromPoint(px, py);
      if (isEditing(target) || dialogOpen()) { hide(); return; }
      reticle.classList.toggle('cve-af-target', !!target?.closest?.(interactive));
    }
    wake();
  }, { passive: true });
  document.addEventListener('keydown', e => { if (e.key === 'Tab' || e.key === 'Escape') hide(); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  supported.addEventListener?.('change', hide); reducedMotion.addEventListener?.('change', hide);
  if ('MutationObserver' in window) {
    const mo = new MutationObserver(() => { if (dialogOpen()) hide(); });
    document.querySelectorAll('dialog').forEach(dialog => mo.observe(dialog, { attributes: true, attributeFilter: ['open'] }));
  }
})();

/* Pause decorative layers and optional hero video outside the viewport. */
(() => {
  if (!('IntersectionObserver' in window)) return;
  const closing = document.querySelector('.cve-closing');
  if (closing) {
    closing.classList.add('cve-motion-offscreen');
    new IntersectionObserver(([entry]) => closing.classList.toggle('cve-motion-offscreen', !entry.isIntersecting), { rootMargin: '80px' }).observe(closing);
  }
  const heroVideo = document.querySelector('.cve-logo-video');
  if (heroVideo) new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) heroVideo.pause();
    else if (!heroVideo.hidden && !document.hidden && !matchMedia('(prefers-reduced-motion: reduce)').matches) heroVideo.play().catch(() => { });
  }).observe(heroVideo.parentElement);
})();
