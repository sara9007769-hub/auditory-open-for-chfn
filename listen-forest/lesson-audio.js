// Both games share the same output policy. No lesson samples or gain settings
// pass through this helper. Let the OS select its input route during capture.
(() => {
  'use strict';
  const inputs = new Set();
  const appleMobile = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let bridge, bridgeURL, primed = false, idleTimer;
  const playing = new Set();

  function request(type) {
    try {
      const session = navigator.audioSession;
      if (!session || !('type' in session)) return false;
      if (session.type !== type) session.type = type;
      return session.type === type;
    } catch { return false; }
  }
  function playback() {
    if (inputs.size || document.hidden) return false;
    return request('playback');
  }
  function beginInput(owner) {
    if (!owner) return;
    inputs.add(owner);
    stop();
    if (bridge) bridge.pause();
    request('auto');
  }
  function endInput(owner) {
    if (inputs.delete(owner)) playback();
  }

  // Older iOS has no Audio Session API. Unlock a short, silent media element
  // on a gesture, and keep it active only while Web Audio or speech is playing.
  // Ordinary media elements already use the media route.
  function fallback() {
    return !playback() && appleMobile && !inputs.size && !document.hidden;
  }
  function prepareBridge() {
    if (bridge) return bridge;
    const wav = new Uint8Array(44 + 4000); // 250 ms mono signed 16-bit PCM
    const data = new DataView(wav.buffer);
    const tag = (at, s) => { for (const c of s) wav[at++] = c.charCodeAt(0); };
    tag(0, 'RIFF'); data.setUint32(4, wav.length - 8, true);
    tag(8, 'WAVEfmt '); data.setUint32(16, 16, true);
    data.setUint16(20, 1, true); data.setUint16(22, 1, true);
    data.setUint32(24, 8000, true); data.setUint32(28, 16000, true);
    data.setUint16(32, 2, true); data.setUint16(34, 16, true);
    tag(36, 'data'); data.setUint32(40, wav.length - 44, true);
    const el = new Audio();
    el.setAttribute('playsinline', '');
    el.src = bridgeURL = URL.createObjectURL(new Blob([wav], { type: 'audio/wav' }));
    bridge = el;
    return el;
  }
  function runBridge(loop) {
    try {
      const el = prepareBridge();
      el.loop = loop;
      if (el.paused || el.ended) {
        el.currentTime = 0;
        Promise.resolve(el.play()).then(() => {
          if (bridge === el) primed = true;
        }, () => { if (bridge === el) primed = false; });
      }
    } catch { primed = false; }
  }
  function prime() {
    if (fallback() && !primed && !playing.size) runBridge(false);
  }
  function stop() {
    clearTimeout(idleTimer);
    playing.clear();
    if (bridge?.loop) { bridge.loop = false; bridge.pause(); }
  }
  function follow(source) {
    if (!fallback() || !source?.addEventListener) return;
    const release = () => {
      if (playing.delete(source) && !playing.size) stop();
    };
    playing.add(source);
    for (const event of ['ended', 'end', 'error']) {
      source.addEventListener(event, release, { once: true });
    }
    clearTimeout(idleTimer);
    // The two-device interview can loop until explicitly stopped.
    if (!source.loop) idleTimer = setTimeout(stop, 70000);
    runBridge(true);
    return release;
  }
  function leave() {
    stop();
    if (bridge) {
      bridge.pause();
      bridge.removeAttribute('src');
      URL.revokeObjectURL(bridgeURL);
      bridge = bridgeURL = null;
      primed = false;
    }
  }
  window.LessonAudio = { playback, prime, follow, stop, beginInput, endInput };
  playback();
  window.addEventListener('pageshow', playback);
  window.addEventListener('pagehide', leave);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) leave();
    else playback();
  });
  document.addEventListener('click', playback, true);
})();
