// Keep iPhone / iPad home-screen apps off the live Web Audio output route.
// WebKit can report "running" and "playback" while the speaker is silent.
(() => {
  'use strict';
  const apple = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const installed = navigator.standalone === true || !!window.matchMedia?.('(display-mode: standalone)').matches;
  const direct = !!(window.Audio && (apple || installed));
  const base = document.currentScript?.src;
  const inputs = new Set();
  let player, current, url, unlocked = false, priming = false, check, resumeButton;
  let recorded = direct;
  const key = 'lesson.audio.useClips';
  try {
    const value = localStorage.getItem(key);
    if (value !== null) recorded = value === 'yes';
  } catch {}
  function preferClips(value) {
    recorded = !!value;
    try { localStorage.setItem(key, recorded ? 'yes' : 'no'); } catch {}
    if (check) check.querySelector('input').checked = recorded;
  }
  function request(type) {
    try {
      const session = navigator.audioSession;
      if (session && session.type !== type) session.type = type;
      return session?.type === type;
    } catch { return false; }
  }
  function playback() {
    return !inputs.size && !document.hidden && request('playback');
  }
  function beginInput(owner) {
    if (!owner) return;
    inputs.add(owner);
    stop();
    request('auto');
  }
  function endInput(owner) {
    if (inputs.delete(owner)) playback();
  }

  // Mono PCM. Do not normalize, compress or change the speech/background mix.
  function wav(samples, rate) {
    const buffer = new ArrayBuffer(44 + samples.length * 2);
    const view = new DataView(buffer);
    const tag = (at, s) => { for (const c of s) view.setUint8(at++, c.charCodeAt(0)); };
    tag(0,'RIFF'); view.setUint32(4,buffer.byteLength - 8,true);
    tag(8,'WAVEfmt '); view.setUint32(16,16,true);
    view.setUint16(20,1,true); view.setUint16(22,1,true);
    view.setUint32(24,rate,true); view.setUint32(28,rate * 2,true);
    view.setUint16(32,2,true); view.setUint16(34,16,true);
    tag(36,'data'); view.setUint32(40,samples.length * 2,true);
    for (let i=0; i<samples.length; i++) {
      view.setInt16(44 + i*2,Math.max(-32768,Math.min(32767,Math.round(samples[i]*32768))),true);
    }
    return new Blob([buffer],{type:'audio/wav'});
  }
  function element() {
    if (!player) {
      player = new Audio();
      player.setAttribute('playsinline','');
      player.setAttribute('aria-label','練習聲音');
      player.preload = 'auto';
      player.hidden = true;
      document.body.appendChild(player);
    }
    return player;
  }
  function hideRetry() {
    resumeButton?.remove();
    resumeButton = null;
  }
  function reset() {
    const old = current;
    current = null;
    clearTimeout(old?.timer);
    hideRetry();
    if (player) {
      player.onplaying = player.onended = player.onerror = null;
      player.loop = false;
      player.pause();
      player.removeAttribute('src');
      player.load();
    }
    if (url) { URL.revokeObjectURL(url); url = null; }
    priming = false;
  }
  function stop() {
    if (current && !priming) reset();
    if (inputs.size) { reset(); unlocked = false; }
  }

  // Reuse the same actual media element for taps, countdowns, recordings,
  // replay and the sound check. A rejected delayed play can be resumed by tap.
  function play(source, options = {}) {
    const el = element();
    reset();
    playback();
    const task = current = {timer:0,started:false};
    const active = () => current === task;
    const fail = () => {
      if (!active()) return;
      reset();
      options.error?.();
    };
    function retry() {
      if (!active()) return;
      unlocked = false;
      clearTimeout(task.timer);
      if (options.prime || options.bridge) return fail();
      if (el.controls) return; // built-in controls are already visible
      if (resumeButton) return;
      const b = resumeButton = document.createElement('button');
      b.type = 'button';
      b.textContent = '▶ 點一下播放聲音';
      b.style.cssText='position:fixed;left:50%;bottom:max(28px,env(safe-area-inset-bottom));transform:translateX(-50%);background:#175749;color:white;padding:14px 22px;border:2px solid white;border-radius:30px;font:bold 17px system-ui;z-index:99999;white-space:nowrap;box-shadow:0 4px 16px #0003';
      b.onclick = () => { hideRetry(); if (active()) start(); };
      (document.querySelector('dialog[open]') || document.body).appendChild(b);
      task.timer = setTimeout(fail, 18000);
    }
    function start() {
      playback();
      clearTimeout(task.timer);
      task.timer = setTimeout(fail, options.prime ? 1600 : 10500);
      try {
        Promise.resolve(el.play()).catch(e => e?.name === 'NotAllowedError' ? retry() : fail());
      } catch { retry(); }
    }
    el.onerror = fail;
    el.onplaying = () => {
      if (!active()) return;
      hideRetry();
      clearTimeout(task.timer);
      unlocked = true;
      if (!options.loop && !el.controls) {
        const ms = (el.duration || 30) * 1000 / (options.speed || 1);
        task.timer = setTimeout(fail, ms + 5000);
      }
      if (!task.started) options.started?.();
      task.started = true;
    };
    el.onended = () => {
      if (!active()) return;
      if (options.loop || !task.started) return fail();
      clearTimeout(task.timer);
      if (!el.controls) reset();
      options.done?.();
    };
    try {
      priming = !!options.prime;
      el.muted = false;
      el.loop = !!options.loop;
      el.preservesPitch = true;
      el.defaultPlaybackRate = options.speed || 1;
      el.src = typeof source === 'string' ? source : (url = URL.createObjectURL(source));
      el.playbackRate = options.speed || 1;
      start();
    } catch { fail(); }
    return () => { if (active()) reset(); };
  }
  function prime() {
    playback();
    if (direct && !inputs.size && !document.hidden && !current && !unlocked) {
      play(wav(new Float32Array(1200),8000),{prime:true});
    }
  }
  // Only for device voices that cannot be rendered from the local recordings.
  function follow(source) {
    playback();
    if (!direct || inputs.size || document.hidden || !source?.addEventListener || (current && !priming)) return;
    const cancel = play(wav(new Float32Array(2400),8000),{bridge:true,loop:true});
    const timer = setTimeout(cancel,60000);
    const release = () => { clearTimeout(timer); cancel(); };
    for (const event of ['ended','end','error']) source.addEventListener(event,release,{once:true});
    return release;
  }
  function soundCheck() {
    if (!check) {
      check = document.createElement('dialog');
      check.setAttribute('aria-label','試音');
      check.style.cssText='width:min(90vw,370px);padding:22px;background:#fffef6;color:#17483e;border:3px solid white;border-radius:24px;box-shadow:0 8px 44px #082a2538;text-align:left;line-height:1.6;margin:auto';
      check.innerHTML = `<h2 style="margin:0;font-size:1.35rem">試音</h2>
        <div role="status" style="margin:10px 0">試聽「答對了，真棒！」</div>
        <div class="soundPlayer"></div>
        <p style="font-size:.93rem;margin:12px 0">沒聽到時，請按播放器的播放鍵，並在控制中心確認媒體音量和聲音輸出裝置。</p>
        <label style="display:flex;align-items:center;gap:8px;font-weight:bold"><input type="checkbox" style="width:22px;height:22px;margin:0"> 靜音相容朗讀</label>
        <p style="font-size:.9rem;margin:6px 0 16px">優先用內建真人單音拼讀。爸媽錄音和聽能合播維持原樣。關閉可沿用原本的朗讀設定。</p>
        <button type="button" style="background:#17634b;color:white;padding:12px;border:0;width:100%;border-radius:16px;font-weight:bold;font-size:1rem">完成</button>`;
      document.body.appendChild(check);
      check.querySelector('button').onclick = () => check.close();
      check.querySelector('input').onchange = e => preferClips(e.target.checked);
      check.onclose = () => {
        reset(); player.controls = false; player.hidden = true;
        document.body.appendChild(player);
      };
    }
    reset();
    const el = element();
    check.querySelector('input').checked = recorded;
    check.querySelector('.soundPlayer').appendChild(el);
    el.controls = true; el.hidden = false; el.style.width = '100%';
    const status = check.querySelector('[role=status]');
    status.textContent = '試聽「答對了，真棒！」';
    check.showModal();
    play(new URL('bravo.mp3?v=20270104k',base).href,{
      error:()=>{status.textContent='試音未能播放，請確認連線後再試。'}
    });
  }
  function leave() {
    reset();
    unlocked = false;
    if (check?.open) check.close();
  }
  window.LessonAudio = { playback, prime, follow, stop, beginInput, endInput, play, wav, direct,
    soundCheck, preferClips, get recorded(){return recorded;} };
  playback();
  window.addEventListener('pageshow',playback);
  window.addEventListener('pagehide',leave);
  document.addEventListener('visibilitychange',() => { if(document.hidden) leave(); else playback(); });
  document.addEventListener('click',e => {
    if (e.isTrusted && e.target.closest?.('button') && !check?.open) prime();
  },true);
})();
