(() => {
  const intro = document.getElementById('cve-opening-intro');
  const canvas = document.getElementById('cve-opening-canvas');
  const audio = document.getElementById('cve-opening-audio');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let startOpeningAudio = () => {};

  const releasePageAnimations = () => {
    const root = document.documentElement;
    if (!root.classList.contains('cve-opening-pending')) return;
    root.classList.remove('cve-opening-pending');
    if (reducedMotion.matches) {
      document.dispatchEvent(new Event('cve:opening-complete'));
      return;
    }
    root.classList.add('cve-opening-revealing');
    requestAnimationFrame(() => document.dispatchEvent(new Event('cve:opening-complete')));
    setTimeout(() => root.classList.remove('cve-opening-revealing'), 1600);
  };

  if (audio) {
    let volumeTimer = 0;
    let volumeLowered = false;
    let autoplayNeedsGesture = false;
    let audioStarted = false;
    let fadeFrame = 0;
    let fadeTimer = 0;
    const activeVideos = new Set();
    let backgroundVolume = 1;
    audio.loop = true;
    audio.autoplay = false;
    audio.volume = 1;

    startOpeningAudio = () => {
      if (audioStarted) return;
      audioStarted = true;
      clearTimeout(volumeTimer);
      volumeLowered = false;
      backgroundVolume = 1;
      audio.volume = 1;
      if (audio.readyState > 0) audio.currentTime = 0;
      else audio.addEventListener('loadedmetadata', () => { audio.currentTime = 0; }, { once: true });
      audio.play().catch(error => {
        autoplayNeedsGesture = error.name === 'NotAllowedError';
        if (error.name !== 'NotAllowedError') console.warn('Musik latar tidak dapat diputar otomatis.', error);
      });
    };

    const fadeTo = (target, duration = 700) => {
      cancelAnimationFrame(fadeFrame);
      clearTimeout(fadeTimer);
      const startVolume = audio.volume;
      const startTime = performance.now();
      const finish = () => {
        cancelAnimationFrame(fadeFrame);
        fadeFrame = 0;
        fadeTimer = 0;
        audio.volume = target;
      };
      const animate = now => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = progress * progress * (3 - 2 * progress);
        audio.volume = startVolume + (target - startVolume) * eased;
        if (progress < 1) fadeFrame = requestAnimationFrame(animate);
        else finish();
      };
      if (!duration) {
        finish();
      } else {
        fadeTimer = setTimeout(finish, duration + 100);
        fadeFrame = requestAnimationFrame(animate);
      }
    };

    const scheduleVolumeDrop = () => {
      clearTimeout(volumeTimer);
      if (audio.paused || volumeLowered) return;
      const remaining = 3 - audio.currentTime;
      if (remaining <= 0) {
        backgroundVolume = 0.5;
        volumeLowered = true;
        if (!activeVideos.size) fadeTo(backgroundVolume, 0);
        return;
      }
      volumeTimer = setTimeout(scheduleVolumeDrop, Math.max(20, remaining * 1000));
    };

    audio.addEventListener('play', scheduleVolumeDrop);
    audio.addEventListener('playing', scheduleVolumeDrop);
    audio.addEventListener('play', () => { autoplayNeedsGesture = false; });
    audio.addEventListener('pause', () => clearTimeout(volumeTimer));
    audio.addEventListener('seeked', scheduleVolumeDrop);
    audio.addEventListener('error', () => {
      console.warn('Audio opening tidak dapat dimuat.');
    });

    document.addEventListener('cve:video-playback', event => {
      const { source, active } = event.detail || {};
      if (!source) return;
      if (active === activeVideos.has(source)) return;
      if (active) activeVideos.add(source);
      else activeVideos.delete(source);
      fadeTo(activeVideos.size ? 0 : backgroundVolume);
    });

    const resumeAfterGesture = async event => {
      if (!autoplayNeedsGesture) return;
      try {
        await audio.play();
        autoplayNeedsGesture = false;
      } catch (error) {
        if (error.name !== 'NotAllowedError') console.warn('Musik latar tidak dapat diputar setelah interaksi.', error);
      }
    };
    document.addEventListener('pointerdown', resumeAfterGesture, true);
    document.addEventListener('keydown', resumeAfterGesture, true);

  }

  if (!intro || !canvas || reducedMotion.matches) {
    startOpeningAudio();
    intro?.remove();
    releasePageAnimations();
    return;
  }

  const context = canvas.getContext('2d', { alpha: true, desynchronized: true });
  if (!context) {
    startOpeningAudio();
    intro.remove();
    releasePageAnimations();
    return;
  }

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const smoothstep = (from, to, value) => {
    const t = clamp((value - from) / (to - from));
    return t * t * (3 - 2 * t);
  };
  const random = Math.random;
  const logo = new Image();
  const mask = document.createElement('canvas');
  const maskContext = mask.getContext('2d', { willReadFrequently: true });
  if (!maskContext) {
    startOpeningAudio();
    intro.remove();
    releasePageAnimations();
    return;
  }
  let particles = [];
  let frame = 0;
  let startedAt = 0;
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let logoX = 0;
  let logoY = 0;
  let logoWidth = 0;
  let logoHeight = 0;
  let finished = false;

  const finish = (pageRevealDelay = 0) => {
    if (finished) return;
    finished = true;
    cancelAnimationFrame(frame);
    removeEventListener('resize', resize);
    reducedMotion.removeEventListener?.('change', onMotionPreferenceChange);
    intro.remove();
    if (pageRevealDelay) setTimeout(releasePageAnimations, pageRevealDelay);
    else releasePageAnimations();
    canvas.width = 0;
    canvas.height = 0;
    mask.width = 0;
    mask.height = 0;
    particles = [];
  };

  const onMotionPreferenceChange = () => {
    if (reducedMotion.matches) {
      startOpeningAudio();
      finish();
    }
  };

  const makeParticles = () => {
    const sampleWidth = Math.max(1, Math.round(logoWidth));
    const sampleHeight = Math.max(1, Math.round(logoHeight));
    mask.width = sampleWidth;
    mask.height = sampleHeight;
    maskContext.clearRect(0, 0, sampleWidth, sampleHeight);
    maskContext.drawImage(logo, 0, 0, sampleWidth, sampleHeight);
    const pixels = maskContext.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const lowPower = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 4);
    let budget = Math.round(clamp(width * height / 460, 700, 3600));
    if (lowPower) budget = Math.max(600, Math.round(budget * 0.68));
    const samples = [];
    let seen = 0;

    for (let y = 0; y < sampleHeight; y += 2) {
      for (let x = 0; x < sampleWidth; x += 2) {
        const index = (y * sampleWidth + x) * 4;
        const alpha = pixels[index + 3];
        if (alpha < 36) continue;
        const sample = {
          x,
          y,
          r: pixels[index],
          g: pixels[index + 1],
          b: pixels[index + 2],
          alpha: alpha / 255
        };
        if (samples.length < budget) samples.push(sample);
        else {
          const replacement = Math.floor(random() * (seen + 1));
          if (replacement < budget) samples[replacement] = sample;
        }
        seen++;
      }
    }

    particles = samples.map(sample => {
      const depth = 0.35 + random() * 0.9;
      return {
        startX: random() * width,
        startY: random() * height,
        targetX: logoX + sample.x,
        targetY: logoY + sample.y,
        r: sample.r,
        g: sample.g,
        b: sample.b,
        alpha: sample.alpha,
        depth,
        radius: 0.45 + depth * 1.15,
        delay: random() * 0.14,
        phase: random() * Math.PI * 2,
        angle: random() * Math.PI * 2,
        orbit: 12 + random() * Math.min(width, height) * 0.12,
        shade: 165 + Math.floor(random() * 76)
      };
    });
  };

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    logoWidth = Math.min(width * 0.72, 760, height * 1.35);
    logoHeight = logoWidth * logo.naturalHeight / logo.naturalWidth;
    logoX = (width - logoWidth) / 2;
    logoY = (height - logoHeight) / 2;
    makeParticles();
  }

  const drawLogoReveal = blend => {
    if (blend <= 0) return;
    context.save();
    context.globalAlpha = blend;
    context.shadowColor = 'rgba(145, 190, 255, .18)';
    context.shadowBlur = 7 * blend;
    context.drawImage(logo, logoX, logoY, logoWidth, logoHeight);
    context.restore();
  };

  const draw = now => {
    const elapsed = (now - startedAt) / 1000;
    if (elapsed >= 3) {
      intro.style.opacity = '0';
      finish(500);
      return;
    }

    const exit = smoothstep(2.56, 3, elapsed);
    const logoBlend = smoothstep(2.5, 2.9, elapsed);
    const formation = clamp((elapsed - 0.6) / 1.2);
    intro.style.opacity = String(1 - exit);
    canvas.style.transform = 'scale(' + (1 + exit * 0.012) + ')';
    canvas.style.filter = 'blur(' + (exit * 1.6).toFixed(2) + 'px)';
    context.clearRect(0, 0, width, height);

    for (const particle of particles) {
      const arrival = clamp((formation - particle.delay) / (1 - particle.delay));
      const assembled = 1 - Math.pow(1 - arrival, 3.2);
      const orbit = Math.sin(arrival * Math.PI * 3 + particle.phase) *
        particle.orbit * (1 - assembled);
      const float = Math.sin(elapsed * 1.7 + particle.phase) * 2.2 * (1 - assembled * 0.8);
      const x = particle.startX + (particle.targetX - particle.startX) * assembled +
        Math.cos(particle.angle) * orbit + float;
      const y = particle.startY + (particle.targetY - particle.startY) * assembled +
        Math.sin(particle.angle) * orbit + float * 0.65;
      const horizontalPosition = clamp((particle.targetX - logoX) / logoWidth);
      const colorStart = 1.82 + horizontalPosition * 0.32;
      const colorProgress = smoothstep(colorStart, colorStart + 0.48, elapsed);
      const gray = particle.shade;
      const r = Math.round(gray + (particle.r - gray) * colorProgress);
      const g = Math.round(gray + (particle.g - gray) * colorProgress);
      const b = Math.round(gray + (particle.b - gray) * colorProgress);
      const alpha = (0.2 + assembled * 0.74) * particle.alpha * (0.5 + particle.depth * 0.45) * (1 - logoBlend);
      const radius = particle.radius * (0.72 + assembled * 0.28);
      context.fillStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + alpha.toFixed(3) + ')';
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }

    drawLogoReveal(logoBlend);
    frame = requestAnimationFrame(draw);
  };

  reducedMotion.addEventListener?.('change', onMotionPreferenceChange);
  logo.addEventListener('load', () => {
    if (finished) return;
    resize();
    intro.hidden = false;
    startOpeningAudio();
    startedAt = performance.now();
    addEventListener('resize', resize, { passive: true });
    frame = requestAnimationFrame(draw);
  }, { once: true });
  logo.addEventListener('error', () => {
    console.warn('Logo intro tidak dapat dimuat; intro dilewati.');
    startOpeningAudio();
    finish();
  }, { once: true });
  logo.src = 'assets/intro/creavid-logo.png';
})();
