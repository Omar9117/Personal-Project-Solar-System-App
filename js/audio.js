// Audio controller for Solar System Explorer
// Reads data-audio from <body>, plays it looped, and drives the
// slide control (mute toggle + volume slider).

(function () {
  const body = document.querySelector('body');
  if (!body) return;

  const audioSrc = body.getAttribute('data-audio');
  if (!audioSrc) return;

  const audio = new Audio(audioSrc);
  audio.loop = true;
  audio.volume = 0.6;
  audio.muted = false;

  let lastVolume = 0.6;

  const playPromise = audio.play();
  if (playPromise !== undefined) {
    playPromise.catch(() => {
      // Browsers block autoplay until the user interacts with the page.
      const start = () => {
        audio.play().catch(() => {});
        document.removeEventListener('click', start);
        document.removeEventListener('keydown', start);
      };
      document.addEventListener('click', start, { once: true });
      document.addEventListener('keydown', start, { once: true });
    });
  }

  // Controls
  const muteBtn = document.getElementById('audio-mute');
  const volumeSlider = document.getElementById('audio-volume');

  const updateIcon = () => {
    if (!muteBtn) return;
    const vol = audio.muted ? 0 : audio.volume;
    if (vol === 0) muteBtn.textContent = '🔇';
    else if (vol < 0.5) muteBtn.textContent = '🔉';
    else muteBtn.textContent = '🔊';
    muteBtn.setAttribute('aria-label', (audio.muted || vol === 0) ? 'Unmute audio' : 'Mute audio');
  };

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      if (audio.muted || audio.volume === 0) {
        audio.muted = false;
        audio.volume = lastVolume > 0 ? lastVolume : 0.6;
        if (volumeSlider) volumeSlider.value = audio.volume;
      } else {
        lastVolume = audio.volume;
        audio.volume = 0;
        audio.muted = true;
        if (volumeSlider) volumeSlider.value = 0;
      }
      updateIcon();
    });
  }

  if (volumeSlider) {
    volumeSlider.value = audio.volume;
    volumeSlider.addEventListener('input', () => {
      const val = parseFloat(volumeSlider.value);
      audio.volume = val;
      audio.muted = val === 0;
      if (val > 0) lastVolume = val;
      updateIcon();
    });
  }

  updateIcon();

  window.pageAudio = audio;
})();
