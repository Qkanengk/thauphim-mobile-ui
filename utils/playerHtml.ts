/**
 * Tạo HTML embed cho HLS player (giống Web VideoPlayer cockpit style)
 * Dùng trong WebView trên mobile
 */

export function buildPlayerHtml(m3u8Src: string, embedSrc: string, title?: string): string {
  if (!m3u8Src && !embedSrc) return '';

  // Nếu chỉ có embed (iframe) → return đơn giản
  if (!m3u8Src && embedSrc) {
    return `<!DOCTYPE html><html><head>
      <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
      <style>*{margin:0;padding:0;background:#000}iframe{width:100%;height:100%;border:0}</style>
    </head><body>
      <iframe src="${embedSrc}" allowfullscreen></iframe>
    </body></html>`;
  }

  // Custom HLS.js player with cockpit-style controls
  return `<!DOCTYPE html>
<html><head>
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<script src="https://cdn.jsdelivr.net/npm/hls.js@latest"></script>
<style>
  :root { --accent: #fec93d; --bg: #0a0a0a; --surface: rgba(255,255,255,0.08); }
  * { margin:0; padding:0; box-sizing:border-box; -webkit-tap-highlight-color:transparent; }
  html, body { width:100%; height:100%; overflow:hidden; background: var(--bg); font-family: -apple-system, system-ui, sans-serif; }

  .container { position:relative; width:100%; height:100%; }

  video { width:100%; height:100%; object-fit:contain; background:#000; }

  /* Cockpit corner brackets */
  .bracket { position:absolute; width:14px; height:14px; z-index:50; pointer-events:none; opacity:0.5; }
  .bracket.tl { top:0; left:0; border-top:2px solid var(--accent); border-left:2px solid var(--accent); }
  .bracket.tr { top:0; right:0; border-top:2px solid var(--accent); border-right:2px solid var(--accent); }
  .bracket.bl { bottom:0; left:0; border-bottom:2px solid var(--accent); border-left:2px solid var(--accent); }
  .bracket.br { bottom:0; right:0; border-bottom:2px solid var(--accent); border-right:2px solid var(--accent); }

  /* Loading spinner */
  .loader { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; z-index:30; background:rgba(0,0,0,0.5); }
  .loader.hidden { display:none; }
  .spinner { width:40px; height:40px; border:3px solid rgba(254,201,61,0.2); border-top-color:var(--accent); border-radius:50%; animation:spin 0.8s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* Controls overlay */
  .controls { position:absolute; bottom:0; left:0; right:0; z-index:40; padding:12px 14px 10px;
    background: linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 60%, transparent 100%);
    transition: opacity 0.3s, transform 0.3s; }
  .controls.hidden { opacity:0; transform:translateY(10px); pointer-events:none; }

  /* Top bar (title) */
  .top-bar { position:absolute; top:0; left:0; right:0; z-index:40; padding:10px 14px;
    background: linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, transparent 100%);
    transition: opacity 0.3s; display:flex; align-items:center; gap:6px; }
  .top-bar.hidden { opacity:0; pointer-events:none; }
  .top-bar .accent-line { width:3px; height:14px; background:var(--accent); border-radius:1px; }
  .top-bar .title { color:#fff; font-size:11px; font-weight:700; text-transform:uppercase; letter-spacing:1.5px; opacity:0.9; 
    white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }

  /* Seek bar */
  .seek-row { display:flex; align-items:center; gap:8px; margin-bottom:8px; }
  .time-label { color:rgba(255,255,255,0.6); font-size:10px; font-family:monospace; min-width:32px; }
  .time-label.right { text-align:right; }
  .seek-track { flex:1; height:3px; background:rgba(255,255,255,0.15); border-radius:3px; position:relative; cursor:pointer; }
  .seek-track:active { height:5px; }
  .seek-fill { height:100%; background:var(--accent); border-radius:3px; box-shadow:0 0 8px rgba(254,201,61,0.4); position:relative; transition:width 0.1s; }
  .seek-fill::after { content:''; position:absolute; right:-5px; top:50%; transform:translateY(-50%); width:10px; height:10px;
    background:var(--accent); border-radius:50%; opacity:0; transition:opacity 0.2s; }
  .seek-track:active .seek-fill::after { opacity:1; }
  .seek-input { position:absolute; inset:0; width:100%; height:100%; opacity:0; cursor:pointer; -webkit-appearance:none; }

  /* Button row */
  .btn-row { display:flex; align-items:center; justify-content:space-between; }
  .btn-group { display:flex; align-items:center; gap:16px; }
  
  button { background:none; border:none; cursor:pointer; padding:4px; display:flex; align-items:center; justify-content:center; }
  button svg { transition: transform 0.15s; }
  button:active svg { transform: scale(0.85); }
  
  .play-btn svg { color:var(--accent); }
  .ctrl-btn svg { color:rgba(255,255,255,0.7); }
  .ctrl-btn:active svg { color:#fff; }
  
  /* Speed badge */
  .speed-badge { background: var(--surface); border:1px solid rgba(255,255,255,0.1); padding:2px 6px; border-radius:4px;
    font-size:9px; font-family:monospace; color:rgba(255,255,255,0.4); font-weight:700; cursor:pointer; }

  /* Fullscreen button */
  .fs-btn svg { color:rgba(255,255,255,0.7); }
  .fs-btn:active svg { color:var(--accent); }

  /* Center play overlay */
  .center-play { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; z-index:25; cursor:pointer; }
  .center-play.hidden { display:none; }
  .center-play-icon { width:60px; height:60px; background:rgba(0,0,0,0.5); backdrop-filter:blur(8px); border:2px solid var(--accent);
    border-radius:50%; display:flex; align-items:center; justify-content:center; }
  .center-play-icon svg { color:var(--accent); margin-left:3px; }
</style>
</head>
<body>
<div class="container" id="container">
  <!-- Cockpit brackets -->
  <div class="bracket tl"></div><div class="bracket tr"></div>
  <div class="bracket bl"></div><div class="bracket br"></div>

  <!-- Video -->
  <video id="video" playsinline></video>

  <!-- Loading -->
  <div class="loader" id="loader"><div class="spinner"></div></div>

  <!-- Center play button (shown when paused) -->
  <div class="center-play hidden" id="centerPlay" onclick="togglePlay()">
    <div class="center-play-icon">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21"/></svg>
    </div>
  </div>

  <!-- Top bar -->
  <div class="top-bar" id="topBar">
    <div class="accent-line"></div>
    <span class="title">${title ? title.replace(/'/g, "\\'") : ''}</span>
  </div>

  <!-- Controls -->
  <div class="controls" id="controls">
    <!-- Seek bar -->
    <div class="seek-row">
      <span class="time-label" id="timeCurrent">0:00</span>
      <div class="seek-track" id="seekTrack">
        <div class="seek-fill" id="seekFill" style="width:0%"></div>
        <input type="range" class="seek-input" id="seekInput" min="0" max="100" step="0.5" value="0">
      </div>
      <span class="time-label right" id="timeDuration">0:00</span>
    </div>

    <!-- Button row -->
    <div class="btn-row">
      <div class="btn-group">
        <!-- Skip back 10s -->
        <button class="ctrl-btn" onclick="skip(-10)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/><text x="12" y="16" fill="currentColor" stroke="none" font-size="8" text-anchor="middle" font-weight="bold">10</text></svg>
        </button>
        <!-- Play/Pause -->
        <button class="play-btn" id="playBtn" onclick="togglePlay()">
          <svg id="playIcon" width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21"/></svg>
          <svg id="pauseIcon" width="26" height="26" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
        </button>
        <!-- Skip forward 10s -->
        <button class="ctrl-btn" onclick="skip(10)">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/><text x="12" y="16" fill="currentColor" stroke="none" font-size="8" text-anchor="middle" font-weight="bold">10</text></svg>
        </button>
      </div>

      <div class="btn-group">
        <span class="speed-badge" id="speedBadge" onclick="cycleSpeed()">1.0x</span>
        <!-- Fullscreen -->
        <button class="fs-btn" id="fsBtn" onclick="toggleFullscreen()">
          <svg id="fsMaxIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
          <svg id="fsMinIcon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>
        </button>
      </div>
    </div>
  </div>
</div>

<script>
const v = document.getElementById('video');
const loader = document.getElementById('loader');
const controls = document.getElementById('controls');
const topBar = document.getElementById('topBar');
const centerPlay = document.getElementById('centerPlay');
const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');
const seekFill = document.getElementById('seekFill');
const seekInput = document.getElementById('seekInput');
const timeCurrent = document.getElementById('timeCurrent');
const timeDuration = document.getElementById('timeDuration');
const speedBadge = document.getElementById('speedBadge');

let hideTimer = null;
let playing = false;
let speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
let speedIdx = 2;

// Init HLS
if (Hls.isSupported()) {
  const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
  hls.loadSource('${m3u8Src}');
  hls.attachMedia(v);
  hls.on(Hls.Events.MANIFEST_PARSED, () => { v.play().catch(()=>{}); });
  hls.on(Hls.Events.ERROR, (e, data) => {
    if (data.fatal && data.type === Hls.ErrorTypes.NETWORK_ERROR) hls.startLoad();
  });
} else if (v.canPlayType('application/vnd.apple.mpegurl')) {
  v.src = '${m3u8Src}';
  v.addEventListener('loadedmetadata', () => v.play().catch(()=>{}));
}

// Events
v.addEventListener('play', () => { playing=true; updateIcons(); hideTimer=setTimeout(hideControls, 3000); });
v.addEventListener('pause', () => { playing=false; updateIcons(); showAllControls(); });
v.addEventListener('waiting', () => loader.classList.remove('hidden'));
v.addEventListener('canplay', () => loader.classList.add('hidden'));
v.addEventListener('loadeddata', () => loader.classList.add('hidden'));
v.addEventListener('timeupdate', updateProgress);
v.addEventListener('loadedmetadata', () => { seekInput.max = v.duration; timeDuration.textContent = fmt(v.duration); });
v.addEventListener('ended', () => { playing=false; updateIcons(); });

// Tap to toggle controls
document.getElementById('container').addEventListener('click', (e) => {
  if (e.target.closest('button') || e.target.closest('.seek-track') || e.target.closest('input') || e.target.closest('.speed-badge')) return;
  if (controls.classList.contains('hidden')) { showAllControls(); resetHide(); } 
  else if (playing) { hideControls(); }
});

seekInput.addEventListener('input', (e) => {
  v.currentTime = parseFloat(e.target.value);
  updateProgress();
});

function togglePlay() { if (v.paused) v.play().catch(()=>{}); else v.pause(); }
function skip(sec) { v.currentTime = Math.max(0, Math.min(v.duration||0, v.currentTime + sec)); updateProgress(); resetHide(); }
function cycleSpeed() { speedIdx = (speedIdx+1) % speeds.length; v.playbackRate = speeds[speedIdx]; speedBadge.textContent = speeds[speedIdx].toFixed(1)+'x'; resetHide(); }

function toggleFullscreen() {
  const c = document.getElementById('container');
  const fsMax = document.getElementById('fsMaxIcon');
  const fsMin = document.getElementById('fsMinIcon');
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    (c.requestFullscreen || c.webkitRequestFullscreen || c.webkitEnterFullscreen || function(){}).call(c);
    fsMax.style.display='none'; fsMin.style.display='block';
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({type:'fullscreen',value:true}));
  } else {
    (document.exitFullscreen || document.webkitExitFullscreen || function(){}).call(document);
    fsMax.style.display='block'; fsMin.style.display='none';
    if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({type:'fullscreen',value:false}));
  }
  resetHide();
}
document.addEventListener('fullscreenchange', () => {
  const fs = !!document.fullscreenElement;
  document.getElementById('fsMaxIcon').style.display = fs ? 'none' : 'block';
  document.getElementById('fsMinIcon').style.display = fs ? 'block' : 'none';
  if (window.ReactNativeWebView) window.ReactNativeWebView.postMessage(JSON.stringify({type:'fullscreen',value:fs}));
});

function updateIcons() {
  playIcon.style.display = playing ? 'none' : 'block';
  pauseIcon.style.display = playing ? 'block' : 'none';
  centerPlay.classList.toggle('hidden', playing);
}

function updateProgress() {
  if (!v.duration) return;
  const pct = (v.currentTime / v.duration) * 100;
  seekFill.style.width = pct + '%';
  seekInput.value = v.currentTime;
  seekInput.max = v.duration;
  timeCurrent.textContent = fmt(v.currentTime);
  timeDuration.textContent = fmt(v.duration);
}

function fmt(s) {
  if (isNaN(s)||!isFinite(s)) return '0:00';
  const h=Math.floor(s/3600), m=Math.floor((s%3600)/60), sec=Math.floor(s%60);
  return h>0 ? h+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0') : m+':'+String(sec).padStart(2,'0');
}

function showAllControls() { controls.classList.remove('hidden'); topBar.classList.remove('hidden'); }
function hideControls() { if(playing){ controls.classList.add('hidden'); topBar.classList.add('hidden'); } }
function resetHide() { clearTimeout(hideTimer); if(playing) hideTimer = setTimeout(hideControls, 3500); }
</script>
</body></html>`;
}
