const previewContainer = document.getElementById('previewContainer');
const canvas = document.getElementById('reelsCanvas');
const ctx = canvas.getContext('2d');

const presetMinimalBtn = document.getElementById('presetMinimalBtn');
const presetCinematicBtn = document.getElementById('presetCinematicBtn');
const presetRetroBtn = document.getElementById('presetRetroBtn');
const aspectSelect = document.getElementById('aspectSelect');
const visualModeSelect = document.getElementById('visualModeSelect');
const subThemeGroup = document.getElementById('subThemeGroup');
const subThemeLabel = document.getElementById('subThemeLabel');
const subThemeSelect = document.getElementById('subThemeSelect');
const paletteSelect = document.getElementById('paletteSelect');
const fontSelect = document.getElementById('fontSelect');
const alignSelect = document.getElementById('alignSelect');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeVal = document.getElementById('fontSizeVal');
const posYSlider = document.getElementById('posYSlider');
const posYVal = document.getElementById('posYVal');
const lineSpacingSlider = document.getElementById('lineSpacingSlider');
const lineSpacingVal = document.getElementById('lineSpacingVal');
const darknessSlider = document.getElementById('darknessSlider');
const darknessVal = document.getElementById('darknessVal');
const crossfadeSlider = document.getElementById('crossfadeSlider');
const crossfadeVal = document.getElementById('crossfadeVal');
const headlineInput = document.getElementById('headlineInput');
const quoteInput = document.getElementById('quoteInput');
const subtextInput = document.getElementById('subtextInput');
const randomQuoteBtn = document.getElementById('randomQuoteBtn');
const textAnimSelect = document.getElementById('textAnimSelect');
const watermarkInput = document.getElementById('watermarkInput');
const rainAudio = document.getElementById('rainAudio');
const rainVolSlider = document.getElementById('rainVolSlider');
const rainVolVal = document.getElementById('rainVolVal');
const autoSwapScene = document.getElementById('autoSwapScene');
const textBackdrop = document.getElementById('textBackdrop');
const cameraSway = document.getElementById('cameraSway');
const pixelRainRow = document.getElementById('pixelRainRow');
const pixelRain = document.getElementById('pixelRain');
const filmGrain = document.getElementById('filmGrain');
const loopFadeOut = document.getElementById('loopFadeOut');
const showDivider = document.getElementById('showDivider');
const showText = document.getElementById('showText');
const safeZone = document.getElementById('safeZone');
const durationSelect = document.getElementById('durationSelect');
const replayBtn = document.getElementById('replayBtn');
const pngBtn = document.getElementById('pngBtn');
const recordBtn = document.getElementById('recordBtn');
const resetAllBtn = document.getElementById('resetAllBtn');
const codecHint = document.getElementById('codecHint');

const SUB_THEMES_BY_MODE = {
  pixel: {
    label: 'Template Latar (15 Scene)',
    groups: [
      {
        label: 'Tempat & Siluet Aktivitas',
        options: [
          ['cafe', '1. Kafe Pojok Jalan Malam'],
          ['overpass', '2. Jembatan Penyeberangan'],
          ['library', '3. Sudut Baca Perpustakaan'],
          ['platform', '4. Peron Stasiun Sepi'],
          ['balcony', '5. Balkon & Tanaman Malam'],
          ['busstop', '6. Halte Bus Malam'],
          ['room', '7. Kamar Malam & Laptop'],
          ['rooftop', '8. Atap Kota & Siluet'],
          ['train', '9. Jendela Kereta Malam'],
          ['kos', '10. Kamar Kos & Lampu Tidur'],
          ['alley', '11. Gang Malam & Lampu Jalan']
        ]
      },
      {
        label: 'Pemandangan Alam & Pesisir',
        options: [
          ['lighthouse', '12. Pantai & Mercusuar'],
          ['pier', '13. Dermaga Tepi Laut'],
          ['forest', '14. Hutan Pinus & Kunang'],
          ['lake', '15. Danau & Perbukitan']
        ]
      }
    ]
  },
  hd_mono_grain: {
    label: 'Tema Deep Monochrome',
    options: [
      ['pendulum_time', '1. Pendulum & Garis Waktu'],
      ['pulse_wave', '2. Gelombang Detak Pelan'],
      ['drift_lines', '3. Garis Hujan Tipis & Titik']
    ]
  },
  hd_cinematic_light: {
    label: 'Tema Cinematic Light',
    options: [
      ['window_foliage', '1. Cahaya Jendela & Bayangan Ranting'],
      ['night_lantern', '2. Lentera Gantung & Sorot Cahaya'],
      ['horizon_tide', '3. Cakrawala & Ombak Pelan']
    ]
  },
  hd_mesh_gradient: {
    label: 'Tema Abstract Gradient',
    options: [
      ['orbit_rings', '1. Orbit Cincin Cahaya'],
      ['flowing_ribbons', '2. Pita Gradasi Mengalir'],
      ['floating_orbs', '3. Butiran Cahaya Mengambang']
    ]
  },
  hd_editorial: {
    label: 'Tema Editorial Minimalist',
    options: [
      ['dual_frame', '1. Bingkai Ganda & Garis Ukur'],
      ['reading_cursor', '2. Penanda Halaman & Garis'],
      ['horizon_ticks', '3. Skala Garis & Poros Tengah']
    ]
  },
  hd_retro_film: {
    label: 'Tema Retro Film / Analog',
    options: [
      ['camcorder_hud', '1. Timecode & Frame Counter'],
      ['film_splice', '2. Light Leak & Garis Film'],
      ['viewfinder_focus', '3. Bidik Lensa & Fokus Manual']
    ]
  }
};

function getSubThemeListForMode(mode) {
  const cfg = SUB_THEMES_BY_MODE[mode] || SUB_THEMES_BY_MODE.pixel;
  const list = [];
  if (cfg.groups) {
    cfg.groups.forEach(g => g.options.forEach(([val]) => list.push(val)));
  } else if (cfg.options) {
    cfg.options.forEach(([val]) => list.push(val));
  }
  return list;
}

function populateSubThemeSelect(mode, preferredValue = null) {
  const cfg = SUB_THEMES_BY_MODE[mode] || SUB_THEMES_BY_MODE.pixel;
  subThemeLabel.textContent = cfg.label;
  subThemeSelect.innerHTML = '';

  if (cfg.groups) {
    cfg.groups.forEach(g => {
      const optGroup = document.createElement('optgroup');
      optGroup.label = g.label;
      g.options.forEach(([val, text]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = text;
        optGroup.appendChild(opt);
      });
      subThemeSelect.appendChild(optGroup);
    });
  } else if (cfg.options) {
    cfg.options.forEach(([val, text]) => {
      const opt = document.createElement('option');
      opt.value = val;
      opt.textContent = text;
      subThemeSelect.appendChild(opt);
    });
  }

  const validValues = getSubThemeListForMode(mode);
  if (preferredValue && validValues.includes(preferredValue)) {
    subThemeSelect.value = preferredValue;
  } else if (validValues.length > 0) {
    subThemeSelect.value = validValues[0];
  }
}

const ASPECT_CONFIGS = {
  '9:16': { width: 1080, height: 1920, recordWidth: 1440, recordHeight: 2560, cssRatio: '9 / 16', fileTag: '9x16' },
  '4:5':  { width: 1080, height: 1350, recordWidth: 1440, recordHeight: 1800, cssRatio: '4 / 5',  fileTag: '4x5'  },
  '1:1':  { width: 1080, height: 1080, recordWidth: 1440, recordHeight: 1440, cssRatio: '1 / 1',  fileTag: '1x1'  }
};

const STYLE_PRESETS = {
  minimal: {
    btn: presetMinimalBtn,
    palette: 'mono',
    font: 'sans',
    fontSize: 40,
    lineSpacing: '1.50',
    darkness: 30,
    textAnim: 'stagger',
    cameraSway: false,
    filmGrain: false,
    showDivider: true,
    loopFadeOut: true
  },
  cinematic: {
    btn: presetCinematicBtn,
    palette: 'navy',
    font: 'sans',
    fontSize: 44,
    lineSpacing: '1.55',
    darkness: 52,
    textAnim: 'stagger',
    cameraSway: true,
    filmGrain: true,
    showDivider: true,
    loopFadeOut: true
  },
  retro: {
    btn: presetRetroBtn,
    palette: 'dusk',
    font: 'mono',
    fontSize: 40,
    lineSpacing: '1.45',
    darkness: 42,
    textAnim: 'typewriter',
    cameraSway: true,
    filmGrain: true,
    showDivider: false,
    loopFadeOut: true
  }
};

let activePresetKey = null;

function syncVisualModeUi() {
  const isPixel = visualModeSelect.value === 'pixel';
  pixelRain.disabled = !isPixel;
  pixelRainRow.style.opacity = isPixel ? '1' : '0.45';
  subThemeGroup.style.opacity = '1';
}

function refreshPresetButtons() {
  Object.entries(STYLE_PRESETS).forEach(([key, cfg]) => {
    cfg.btn.classList.toggle('active', activePresetKey === key);
  });
}

function applyStylePreset(key) {
  const preset = STYLE_PRESETS[key];
  if (!preset) return;

  paletteSelect.value = preset.palette;
  fontSelect.value = preset.font;
  fontSizeSlider.value = preset.fontSize;
  lineSpacingSlider.value = preset.lineSpacing;
  darknessSlider.value = preset.darkness;
  textAnimSelect.value = preset.textAnim;
  cameraSway.checked = preset.cameraSway;
  filmGrain.checked = preset.filmGrain;
  showDivider.checked = preset.showDivider;
  loopFadeOut.checked = preset.loopFadeOut;

  activePresetKey = key;
  refreshPresetButtons();
  syncAllLabels();
  resetTextAnimation(true);
  saveSettings();
}

let W = 1080;
let H = 1920;
let renderScale = 1;

const PW = 135;
const PH = 240;
const pCanvas = document.createElement('canvas');
pCanvas.width = PW;
pCanvas.height = PH;
const pCtx = pCanvas.getContext('2d');

const crossfadeBufferCanvas = document.createElement('canvas');
crossfadeBufferCanvas.width = W;
crossfadeBufferCanvas.height = H;
const crossfadeBufferCtx = crossfadeBufferCanvas.getContext('2d');

function getCrossfadeDurationMs() {
  const sec = parseFloat(crossfadeSlider.value);
  return Math.round((Number.isFinite(sec) ? sec : 0.65) * 1000);
}

let crossfadeState = {
  active: false,
  fromMode: null,
  fromSubTheme: null,
  toMode: null,
  toSubTheme: null,
  startTime: 0,
  durationMs: getCrossfadeDurationMs()
};

let frame = 0;
let animStartTime = performance.now();
let isRecording = false;
let previewLoopOnce = false;
let isExportingPng = false;
let activeMoonOffsetY = 0;

let swapTimerId = null;
let originalModeBeforeSwap = null;
let originalSubThemeBeforeSwap = null;
let swappedMidway = false;

function clearMidRecordSwapState(restoreOriginal = false) {
  if (swapTimerId !== null) {
    clearTimeout(swapTimerId);
    swapTimerId = null;
  }
  if (restoreOriginal) {
    if (originalModeBeforeSwap) {
      visualModeSelect.value = originalModeBeforeSwap;
      populateSubThemeSelect(originalModeBeforeSwap, originalSubThemeBeforeSwap);
    }
    syncVisualModeUi();
  }
  originalModeBeforeSwap = null;
  originalSubThemeBeforeSwap = null;
  swappedMidway = false;
  crossfadeState.active = false;
  crossfadeState.fromMode = null;
  crossfadeState.fromSubTheme = null;
  crossfadeState.toMode = null;
  crossfadeState.toSubTheme = null;
}

function getNextSubThemeInMode(mode, currentVal) {
  const list = getSubThemeListForMode(mode);
  if (list.length === 0) return currentVal;
  const idx = list.indexOf(currentVal);
  if (idx === -1) return list[0];
  return list[(idx + 1) % list.length];
}

function triggerVisualCrossfade(fromMode, fromSubTheme, toMode, toSubTheme, durationMs = getCrossfadeDurationMs()) {
  crossfadeState = {
    active: true,
    fromMode,
    fromSubTheme,
    toMode,
    toSubTheme,
    startTime: performance.now(),
    durationMs
  };
}

const STORAGE_KEY = 'broll_pixel_reels_settings_v5';

function getRecorderProfile(includeAudio) {
  if (typeof MediaRecorder === 'undefined' || typeof MediaRecorder.isTypeSupported !== 'function') {
    return { mimeType: '', ext: 'webm', label: 'WebM' };
  }

  const mp4Candidates = includeAudio
    ? [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4;codecs=avc1.4d401f,mp4a.40.2',
        'video/mp4'
      ]
    : [
        'video/mp4;codecs=avc1.42E01E',
        'video/mp4;codecs=avc1.4d401f',
        'video/mp4'
      ];

  for (const mime of mp4Candidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return { mimeType: mime, ext: 'mp4', label: 'MP4' };
    }
  }

  const webmCandidates = includeAudio
    ? [
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm'
      ]
    : [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm'
      ];

  for (const mime of webmCandidates) {
    if (MediaRecorder.isTypeSupported(mime)) {
      return { mimeType: mime, ext: 'webm', label: 'WebM' };
    }
  }

  return { mimeType: '', ext: 'webm', label: 'WebM' };
}

function updateCodecUiHint() {
  const profile = getRecorderProfile(rainAudio.checked);
  const formatText = profile.ext === 'mp4'
    ? 'Format rekam HD 1440p aktif: MP4 (didukung browser ini)'
    : 'Format rekam HD 1440p aktif: WebM (MP4 tidak didukung browser ini, otomatis fallback)';

  recordBtn.textContent = `Rekam & Unduh Video HD (${profile.label})`;
  codecHint.textContent = `${formatText}. Klik dua kali pada slider mana pun untuk reset.`;
}

const dustMotes = Array.from({ length: 18 }, () => ({
  nx: Math.random(),
  ny: Math.random(),
  r: 1.5 + Math.random() * 2.4,
  vx: (Math.random() - 0.5) * 0.00032,
  vy: -0.00022 - Math.random() * 0.00035,
  phase: Math.random() * Math.PI * 2,
  speed: 0.02 + Math.random() * 0.025
}));

function applyAspectRatio(useHdRecordResolution = false) {
  const cfg = ASPECT_CONFIGS[aspectSelect.value] || ASPECT_CONFIGS['9:16'];
  W = useHdRecordResolution ? cfg.recordWidth : cfg.width;
  H = useHdRecordResolution ? cfg.recordHeight : cfg.height;
  renderScale = W / cfg.width;
  canvas.width = W;
  canvas.height = H;
  crossfadeBufferCanvas.width = W;
  crossfadeBufferCanvas.height = H;
  previewContainer.style.aspectRatio = cfg.cssRatio;
}

function getSceneViewport(scene, aspect) {
  if (aspect === '9:16') {
    return { srcY: 0, srcH: 240, moonOffsetY: 0 };
  }

  if (aspect === '4:5') {
    if (scene === 'train') return { srcY: 26, srcH: 169, moonOffsetY: 0 };
    if (scene === 'room' || scene === 'library' || scene === 'kos') return { srcY: 48, srcH: 169, moonOffsetY: 16 };
    if (scene === 'overpass') return { srcY: 66, srcH: 169, moonOffsetY: 44 };
    return { srcY: 54, srcH: 169, moonOffsetY: 34 };
  }

  if (scene === 'train') return { srcY: 44, srcH: 135, moonOffsetY: 12 };
  if (scene === 'room' || scene === 'library' || scene === 'kos') return { srcY: 82, srcH: 135, moonOffsetY: 0 };
  if (scene === 'overpass') return { srcY: 100, srcH: 135, moonOffsetY: 76 };
  if (scene === 'alley') return { srcY: 88, srcH: 135, moonOffsetY: 66 };
  return { srcY: 86, srcH: 135, moonOffsetY: 66 };
}

const quoteBank = [
  'Makin ke sini, ternyata yang dicari bukan lagi suasana yang ramai, tapi pikiran yang *tenang*.',
  'Tidak semua hal harus selesai malam ini. Beberapa cukup *diikhlaskan*, lalu tidur.',
  'Dewasa itu sering kali tentang pulang dengan kepala penuh, tapi tetap memilih untuk *diam*.',
  'Ada fase di mana kita tidak lagi ingin menjelaskan apa pun, cukup ingin *dimengerti* tanpa banyak kata.',
  'Pelan-pelan saja. Yang terpenting arahnya masih *benar*, bukan siapa yang paling cepat sampai.',
  'Malam selalu punya cara paling jujur untuk mengingatkan hal-hal yang seharian kita *hindari*.',
  'Tidak apa-apa kalau hari ini cuma sanggup bertahan. Besok kita coba *lagi*.',
  'Terkadang obat paling manjur bukan nasihat panjang, melainkan duduk sebentar tanpa *gangguan*.',
  'Makin dewasa, lingkaran makin kecil, obrolan makin singkat, tapi rasa *nyaman* makin mahal.',
  'Jangan terlalu keras pada diri sendiri. Kamu sedang belajar menjalani hidup yang baru pertama kali *dicoba*.',
  'Hujan selalu jatuh tanpa tergesa, seolah tahu setiap hal punya *waktunya* sendiri.',
  'Jauh dari keramaian bukan berarti kesepian. Kadang itu satu-satunya cara untuk kembali *utuh*.',
  'Banyak hal yang dulu mati-matian dikejar, sekarang justru terasa biasa saja setelah *terlewati*.',
  'Istirahat bukan tanda menyerah, melainkan cara menjaga api tetap *menyala* untuk esok hari.',
  'Semoga hal-hal baik yang sedang kamu usahakan diam-diam, segera menemukan jalan *pulangnya*.'
];

let audioCtx = null;
let rainGainNode = null;
let audioDestNode = null;
let isAudioEngineReady = false;

function initRainAudioEngine() {
  if (isAudioEngineReady) return;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  audioCtx = new AudioContextClass();

  const sampleRate = audioCtx.sampleRate;
  const bufferSize = sampleRate * 4;
  const noiseBuffer = audioCtx.createBuffer(2, bufferSize, sampleRate);

  for (let ch = 0; ch < 2; ch++) {
    const output = noiseBuffer.getChannelData(ch);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      let sample = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
      b6 = white * 0.115926;

      if (Math.random() < 0.00045) {
        sample += (Math.random() * 2 - 1) * 0.16;
      }
      output[i] = sample;
    }
  }

  const noiseSource = audioCtx.createBufferSource();
  noiseSource.buffer = noiseBuffer;
  noiseSource.loop = true;

  const highpass = audioCtx.createBiquadFilter();
  highpass.type = 'highpass';
  highpass.frequency.value = 170;

  const lowpass = audioCtx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 1150;
  lowpass.Q.value = 0.65;

  rainGainNode = audioCtx.createGain();
  rainGainNode.gain.value = 0;

  audioDestNode = audioCtx.createMediaStreamDestination();

  noiseSource.connect(highpass);
  highpass.connect(lowpass);
  lowpass.connect(rainGainNode);
  rainGainNode.connect(audioCtx.destination);
  rainGainNode.connect(audioDestNode);

  noiseSource.start(0);
  isAudioEngineReady = true;
}

function updateRainAudioState() {
  const vol = parseInt(rainVolSlider.value, 10) / 100;
  rainVolVal.textContent = `${rainVolSlider.value}%`;

  if (rainAudio.checked) {
    initRainAudioEngine();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    if (rainGainNode && audioCtx) {
      rainGainNode.gain.setTargetAtTime(vol * 0.42, audioCtx.currentTime, 0.08);
    }
  } else if (rainGainNode && audioCtx) {
    rainGainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.08);
  }
}

const palettes = {
  navy: {
    sky: ['#070a12', '#0d1424', '#162238', '#23334d', '#344763'],
    moon: '#dce4f0',
    starBright: '#e6edf7',
    starDim: '#5c6f8c',
    cloud: '#1c2940',
    cloudHighlight: '#2b3d5c',
    farLayer: '#121b2b',
    midLayer: '#0b101c',
    foreDark: '#05080f',
    waterBase: '#070b14',
    waterRipple: '#1d2c45',
    moonReflect: '#8fa6c7',
    accentGlow: '#bfa773',
    accentDim: '#5e5646'
  },
  mono: {
    sky: ['#080808', '#141414', '#222222', '#333333', '#474747'],
    moon: '#f0f0f0',
    starBright: '#ffffff',
    starDim: '#6e6e6e',
    cloud: '#262626',
    cloudHighlight: '#3b3b3b',
    farLayer: '#1a1a1a',
    midLayer: '#0f0f0f',
    foreDark: '#050505',
    waterBase: '#080808',
    waterRipple: '#242424',
    moonReflect: '#a8a8a8',
    accentGlow: '#d4d4d4',
    accentDim: '#5c5c5c'
  },
  dusk: {
    sky: ['#090812', '#141126', '#231b3d', '#362752', '#4d3666'],
    moon: '#ede6f5',
    starBright: '#f5effc',
    starDim: '#6e5c85',
    cloud: '#291f45',
    cloudHighlight: '#3d2f63',
    farLayer: '#18122e',
    midLayer: '#0e0a1c',
    foreDark: '#06040d',
    waterBase: '#080612',
    waterRipple: '#261e42',
    moonReflect: '#a896bd',
    accentGlow: '#cfa882',
    accentDim: '#634f44'
  },
  sunset: {
    sky: ['#140b14', '#2b151e', '#4f2228', '#7d382c', '#ab5634'],
    moon: '#f7e4cf',
    starBright: '#fff1e0',
    starDim: '#8f5d56',
    cloud: '#3d1c23',
    cloudHighlight: '#612d32',
    farLayer: '#241118',
    midLayer: '#14090e',
    foreDark: '#0a0407',
    waterBase: '#12080d',
    waterRipple: '#452024',
    moonReflect: '#d48d68',
    accentGlow: '#e8b06b',
    accentDim: '#785638'
  },
  sage: {
    sky: ['#060d0b', '#0c1c17', '#142e26', '#1f4237', '#2d594b'],
    moon: '#e1ede8',
    starBright: '#eef7f3',
    starDim: '#55756b',
    cloud: '#16332a',
    cloudHighlight: '#244d40',
    farLayer: '#0f241d',
    midLayer: '#081410',
    foreDark: '#040a08',
    waterBase: '#060f0c',
    waterRipple: '#19382e',
    moonReflect: '#88b0a1',
    accentGlow: '#c9b37e',
    accentDim: '#635b43'
  }
};

let savedSubThemePref = null;

function saveSettings() {
  try {
    const data = {
      preset: activePresetKey,
      aspect: aspectSelect.value,
      visualMode: visualModeSelect.value,
      subTheme: subThemeSelect.value,
      palette: paletteSelect.value,
      font: fontSelect.value,
      align: alignSelect.value,
      fontSize: fontSizeSlider.value,
      posY: posYSlider.value,
      lineSpacing: lineSpacingSlider.value,
      darkness: darknessSlider.value,
      crossfadeDuration: crossfadeSlider.value,
      headline: headlineInput.value,
      quote: quoteInput.value,
      subtext: subtextInput.value,
      textAnim: textAnimSelect.value,
      watermark: watermarkInput.value,
      rainAudio: rainAudio.checked,
      rainVol: rainVolSlider.value,
      autoSwapScene: autoSwapScene.checked,
      textBackdrop: textBackdrop.checked,
      cameraSway: cameraSway.checked,
      pixelRain: pixelRain.checked,
      filmGrain: filmGrain.checked,
      loopFadeOut: loopFadeOut.checked,
      showDivider: showDivider.checked,
      showText: showText.checked,
      safeZone: safeZone.checked,
      duration: durationSelect.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {}
}

function loadSettings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('broll_pixel_reels_settings_v4');
    if (!raw) return;
    const data = JSON.parse(raw);

    if (data.preset && STYLE_PRESETS[data.preset]) {
      activePresetKey = data.preset;
    }
    if (data.aspect && ASPECT_CONFIGS[data.aspect]) aspectSelect.value = data.aspect;
    if (data.visualMode && SUB_THEMES_BY_MODE[data.visualMode]) {
      visualModeSelect.value = data.visualMode;
    }
    savedSubThemePref = data.subTheme || data.scene || null;
    if (data.palette && palettes[data.palette]) paletteSelect.value = data.palette;
    if (data.font) fontSelect.value = data.font;
    if (data.align) alignSelect.value = data.align;
    if (data.fontSize) fontSizeSlider.value = data.fontSize;
    if (data.posY) posYSlider.value = data.posY;
    if (data.lineSpacing) lineSpacingSlider.value = data.lineSpacing;
    if (data.darkness !== undefined) darknessSlider.value = data.darkness;
    if (data.crossfadeDuration !== undefined) crossfadeSlider.value = data.crossfadeDuration;
    if (data.headline !== undefined) headlineInput.value = data.headline;
    if (data.quote !== undefined) quoteInput.value = data.quote;
    if (data.subtext !== undefined) subtextInput.value = data.subtext;
    if (data.textAnim) textAnimSelect.value = data.textAnim;
    if (data.watermark !== undefined) watermarkInput.value = data.watermark;
    if (data.rainVol) rainVolSlider.value = data.rainVol;
    if (typeof data.autoSwapScene === 'boolean') autoSwapScene.checked = data.autoSwapScene;
    if (typeof data.textBackdrop === 'boolean') textBackdrop.checked = data.textBackdrop;
    if (typeof data.cameraSway === 'boolean') cameraSway.checked = data.cameraSway;
    if (typeof data.pixelRain === 'boolean') pixelRain.checked = data.pixelRain;
    if (typeof data.filmGrain === 'boolean') filmGrain.checked = data.filmGrain;
    if (typeof data.loopFadeOut === 'boolean') loopFadeOut.checked = data.loopFadeOut;
    if (typeof data.showDivider === 'boolean') showDivider.checked = data.showDivider;
    if (typeof data.showText === 'boolean') showText.checked = data.showText;
    if (typeof data.safeZone === 'boolean') safeZone.checked = data.safeZone;
    if (data.duration) durationSelect.value = data.duration;
    if (typeof data.rainAudio === 'boolean') rainAudio.checked = false;
  } catch (e) {}
}

function syncAllLabels() {
  fontSizeVal.textContent = `${fontSizeSlider.value}px`;
  posYVal.textContent = `${posYSlider.value}%`;
  lineSpacingVal.textContent = `${parseFloat(lineSpacingSlider.value).toFixed(2)}x`;
  darknessVal.textContent = `${darknessSlider.value}%`;
  crossfadeVal.textContent = `${parseFloat(crossfadeSlider.value).toFixed(2)}s`;
  rainVolVal.textContent = `${rainVolSlider.value}%`;
}

const bayer4 = [
  [ 0,  8,  2, 10],
  [12,  4, 14,  6],
  [ 3, 11,  1,  9],
  [15,  7, 13,  5]
];

loadSettings();
populateSubThemeSelect(visualModeSelect.value, savedSubThemePref);
syncVisualModeUi();
refreshPresetButtons();
applyAspectRatio(false);
syncAllLabels();
updateCodecUiHint();

presetMinimalBtn.addEventListener('click', () => applyStylePreset('minimal'));
presetCinematicBtn.addEventListener('click', () => applyStylePreset('cinematic'));
presetRetroBtn.addEventListener('click', () => applyStylePreset('retro'));

visualModeSelect.addEventListener('change', () => {
  populateSubThemeSelect(visualModeSelect.value, null);
  syncVisualModeUi();
  if (!isRecording) {
    resetTextAnimation(false);
    saveSettings();
  }
});

aspectSelect.addEventListener('change', () => {
  applyAspectRatio(isRecording);
  resetTextAnimation(false);
  saveSettings();
});

fontSizeSlider.addEventListener('input', () => {
  activePresetKey = null;
  refreshPresetButtons();
  fontSizeVal.textContent = `${fontSizeSlider.value}px`;
  saveSettings();
});
fontSizeSlider.addEventListener('dblclick', () => {
  activePresetKey = null;
  refreshPresetButtons();
  fontSizeSlider.value = 42;
  syncAllLabels();
  saveSettings();
});

posYSlider.addEventListener('input', () => {
  posYVal.textContent = `${posYSlider.value}%`;
  saveSettings();
});
posYSlider.addEventListener('dblclick', () => {
  posYSlider.value = 39;
  syncAllLabels();
  saveSettings();
});

lineSpacingSlider.addEventListener('input', () => {
  activePresetKey = null;
  refreshPresetButtons();
  lineSpacingVal.textContent = `${parseFloat(lineSpacingSlider.value).toFixed(2)}x`;
  saveSettings();
});
lineSpacingSlider.addEventListener('dblclick', () => {
  activePresetKey = null;
  refreshPresetButtons();
  lineSpacingSlider.value = '1.50';
  syncAllLabels();
  saveSettings();
});

darknessSlider.addEventListener('input', () => {
  activePresetKey = null;
  refreshPresetButtons();
  darknessVal.textContent = `${darknessSlider.value}%`;
  saveSettings();
});
darknessSlider.addEventListener('dblclick', () => {
  activePresetKey = null;
  refreshPresetButtons();
  darknessSlider.value = 35;
  syncAllLabels();
  saveSettings();
});

crossfadeSlider.addEventListener('input', () => {
  crossfadeVal.textContent = `${parseFloat(crossfadeSlider.value).toFixed(2)}s`;
  saveSettings();
});
crossfadeSlider.addEventListener('dblclick', () => {
  crossfadeSlider.value = '0.65';
  syncAllLabels();
  saveSettings();
});

rainVolSlider.addEventListener('input', () => {
  updateRainAudioState();
  saveSettings();
});
rainVolSlider.addEventListener('dblclick', () => {
  rainVolSlider.value = 45;
  updateRainAudioState();
  saveSettings();
});

rainAudio.addEventListener('change', () => {
  updateRainAudioState();
  updateCodecUiHint();
  saveSettings();
});

randomQuoteBtn.addEventListener('click', () => {
  const current = quoteInput.value.trim();
  const candidates = quoteBank.filter(q => q !== current);
  const picked = candidates[Math.floor(Math.random() * candidates.length)];
  quoteInput.value = picked;
  previewLoopOnce = false;
  animStartTime = performance.now();
  saveSettings();
});

resetAllBtn.addEventListener('click', () => {
  clearMidRecordSwapState(false);
  isRecording = false;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
  activePresetKey = null;
  refreshPresetButtons();
  aspectSelect.value = '9:16';
  visualModeSelect.value = 'pixel';
  populateSubThemeSelect('pixel', 'cafe');
  paletteSelect.value = 'navy';
  fontSelect.value = 'sans';
  alignSelect.value = 'center';
  fontSizeSlider.value = 42;
  posYSlider.value = 39;
  lineSpacingSlider.value = '1.50';
  darknessSlider.value = 35;
  crossfadeSlider.value = '0.65';
  headlineInput.value = '';
  quoteInput.value = quoteBank[0];
  subtextInput.value = '';
  textAnimSelect.value = 'stagger';
  watermarkInput.value = '';
  rainAudio.checked = false;
  rainVolSlider.value = 45;
  autoSwapScene.checked = false;
  textBackdrop.checked = false;
  cameraSway.checked = true;
  pixelRain.checked = false;
  filmGrain.checked = true;
  loopFadeOut.checked = true;
  showDivider.checked = true;
  showText.checked = true;
  safeZone.checked = false;
  durationSelect.value = '8';
  syncVisualModeUi();
  applyAspectRatio(false);
  syncAllLabels();
  updateRainAudioState();
  updateCodecUiHint();
  previewLoopOnce = false;
  animStartTime = performance.now();
});

function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255
  };
}

const grainTiles = Array.from({ length: 4 }, () => {
  const gCanvas = document.createElement('canvas');
  gCanvas.width = 240;
  gCanvas.height = 426;
  const gCtx = gCanvas.getContext('2d');
  const imgData = gCtx.createImageData(240, 426);
  const buf = imgData.data;
  for (let i = 0; i < buf.length; i += 4) {
    if (Math.random() > 0.74) {
      const bright = Math.random() > 0.5 ? 255 : 0;
      buf[i] = bright;
      buf[i + 1] = bright;
      buf[i + 2] = bright;
      buf[i + 3] = 12;
    }
  }
  gCtx.putImageData(imgData, 0, 0);
  return gCanvas;
});

const stars = Array.from({ length: 32 }, () => ({
  x: Math.floor(Math.random() * PW),
  y: Math.floor(8 + Math.random() * 145),
  speed: 0.02 + Math.random() * 0.04,
  phase: Math.random() * Math.PI * 2,
  alwaysBright: Math.random() > 0.75
}));

let shootingStar = { active: false, x: 0, y: 0, vx: -1.4, vy: 0.65, life: 0 };

const clouds = [
  { x: 10,  y: 42, speed: 0.045, blocks: [[4, 0, 14, 2], [0, 2, 24, 3], [3, 5, 18, 1]] },
  { x: 76,  y: 64, speed: 0.030, blocks: [[3, 0, 12, 2], [0, 2, 20, 2]] },
  { x: 35,  y: 90, speed: 0.055, blocks: [[5, 0, 16, 2], [1, 2, 26, 3], [6, 5, 15, 1]] }
];

const rainDrops = Array.from({ length: 65 }, () => ({
  x: Math.random() * (PW + 30),
  y: Math.random() * PH,
  speed: 2.2 + Math.random() * 1.8,
  len: 2 + Math.floor(Math.random() * 3),
  bright: Math.random() > 0.65
}));

function drawDitheredSky(pal, maxHeight, cloudSpeedMult = 1) {
  const skySteps = pal.sky.length - 1;
  for (let py = 0; py < maxHeight; py++) {
    const t = py / maxHeight;
    const scaled = t * skySteps;
    const idx = Math.floor(scaled);
    const frac = scaled - idx;

    for (let px = 0; px < PW; px++) {
      const threshold = (bayer4[py & 3][px & 3] + 0.5) / 16;
      const colorIdx = frac > threshold ? Math.min(idx + 1, skySteps) : idx;
      pCtx.fillStyle = pal.sky[colorIdx];
      pCtx.fillRect(px, py, 1, 1);
    }
  }

  stars.forEach(s => {
    if (s.y >= maxHeight) return;
    const blink = Math.sin(frame * s.speed + s.phase);
    if (!s.alwaysBright && blink < -0.35) return;
    pCtx.fillStyle = blink > 0.25 ? pal.starBright : pal.starDim;
    pCtx.fillRect(s.x, s.y, 1, 1);
  });

  if (!shootingStar.active && !pixelRain.checked && frame % 260 === 90) {
    shootingStar = {
      active: true,
      x: 92 + Math.floor(Math.random() * 35),
      y: 16 + activeMoonOffsetY + Math.floor(Math.random() * 24),
      vx: -1.4,
      vy: 0.65,
      life: 24
    };
  }
  if (shootingStar.active) {
    const sx = Math.floor(shootingStar.x);
    const sy = Math.floor(shootingStar.y);
    pCtx.fillStyle = pal.starBright;
    pCtx.fillRect(sx, sy, 1, 1);
    pCtx.fillStyle = pal.starDim;
    pCtx.fillRect(sx + 1, sy - 1, 1, 1);
    pCtx.fillRect(sx + 2, sy - 1, 1, 1);

    shootingStar.x += shootingStar.vx;
    shootingStar.y += shootingStar.vy;
    shootingStar.life--;
    if (shootingStar.life <= 0) shootingStar.active = false;
  }

  const cloudShiftY = Math.round(activeMoonOffsetY * 0.68);
  clouds.forEach(c => {
    const cx = Math.floor(c.x);
    const cy = c.y + cloudShiftY;
    if (cy < maxHeight - 6) {
      c.blocks.forEach(([dx, dy, w, h], idx) => {
        pCtx.fillStyle = idx === 0 ? pal.cloudHighlight : pal.cloud;
        pCtx.fillRect(cx + dx, cy + dy, w, h);
      });
    }
    c.x += c.speed * cloudSpeedMult;
    if (c.x > PW + 10) c.x = -32;
  });
}

function drawCrescentMoon(pal, mx, my) {
  const targetY = my + activeMoonOffsetY;
  for (let dy = -7; dy <= 7; dy++) {
    for (let dx = -7; dx <= 7; dx++) {
      const inOuter = (dx * dx + dy * dy) <= 36;
      const inInner = ((dx + 3) * (dx + 3) + (dy + 2) * (dy + 2)) <= 30;
      if (inOuter && !inInner) {
        pCtx.fillStyle = pal.moon;
        pCtx.fillRect(mx + dx, targetY + dy, 1, 1);
      }
    }
  }
}

function renderPixelRainOverlay(pal, scene) {
  if (!pixelRain.checked) return;

  pCtx.save();

  let groundLevel = 200;
  let slantRatio = 0.25;

  if (scene === 'room') {
    pCtx.beginPath();
    pCtx.rect(16, 34, 54, 106);
    pCtx.clip();
    groundLevel = 140;
  } else if (scene === 'kos') {
    pCtx.beginPath();
    pCtx.rect(18, 32, 52, 68);
    pCtx.clip();
    groundLevel = 100;
  } else if (scene === 'library') {
    pCtx.beginPath();
    pCtx.rect(76, 34, 46, 110);
    pCtx.clip();
    groundLevel = 144;
  } else if (scene === 'train') {
    pCtx.beginPath();
    pCtx.rect(12, 22, PW - 24, 178);
    pCtx.clip();
    groundLevel = 198;
    slantRatio = 0.65;
  } else if (scene === 'alley') {
    groundLevel = 204;
  } else if (scene === 'pier') {
    groundLevel = 185;
  } else if (scene === 'lighthouse' || scene === 'lake') {
    groundLevel = 192;
  } else if (scene === 'balcony') {
    groundLevel = 198;
  } else if (scene === 'rooftop') {
    groundLevel = 195;
  }

  rainDrops.forEach(d => {
    const rx = Math.floor(d.x);
    const ry = Math.floor(d.y);
    pCtx.fillStyle = d.bright ? pal.moonReflect : pal.waterRipple;

    for (let i = 0; i < d.len; i++) {
      const px = rx - Math.floor(i * slantRatio);
      const py = ry + i;
      if (py < groundLevel) {
        pCtx.fillRect(px, py, 1, 1);
      }
    }

    if (ry >= groundLevel - 2 && ry <= groundLevel + 2) {
      pCtx.fillStyle = pal.moonReflect;
      pCtx.fillRect(rx - 1, groundLevel - 1, 1, 1);
      pCtx.fillRect(rx + 1, groundLevel - 1, 1, 1);
    }

    d.y += d.speed;
    d.x -= d.speed * slantRatio;

    if (d.y > groundLevel + 3) {
      d.y = -d.len - Math.random() * 15;
      d.x = Math.random() * (PW + 35);
    }
    if (d.x < -10) {
      d.x = PW + 20;
    }
  });

  pCtx.restore();
}

// =========================================================
// 15 TEMPLATE SCENE PIXEL ART
// =========================================================
function renderCafeScene(pal) {
  const groundY = 202;
  drawDitheredSky(pal, groundY, 0.8);
  drawCrescentMoon(pal, 106, 32);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(68, 172, 22, groundY - 172);
  pCtx.fillRect(90, 164, 26, groundY - 164);
  pCtx.fillRect(116, 178, 19, groundY - 178);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, groundY, PW, 7);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, groundY, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, groundY + 7, PW, PH - groundY - 7);
  pCtx.fillStyle = pal.midLayer;
  for (let mx = 6; mx < PW; mx += 22) {
    pCtx.fillRect(mx, groundY + 20, 11, 1);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 136, 64, groundY - 136);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 136, 64, 2);

  pCtx.save();
  pCtx.globalAlpha = 0.28;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(10, 156, 44, 34);
  pCtx.restore();

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(10, 156, 44, 1);
  pCtx.fillRect(10, 190, 44, 1);
  pCtx.fillRect(31, 156, 2, 34);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(8, 148, 88, 4);
  pCtx.fillStyle = pal.farLayer;
  for (let ax = 10; ax < 94; ax += 8) {
    pCtx.fillRect(ax, 148, 4, 5);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(76, 153, 1, 7);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(75, 160, 3, 2);

  const cafeGlow = 0.14 + Math.sin(frame * 0.04) * 0.02;
  pCtx.save();
  pCtx.globalAlpha = cafeGlow;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(75, 162);
  pCtx.lineTo(78, 162);
  pCtx.lineTo(98, groundY);
  pCtx.lineTo(58, groundY);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(68, 186, 14, 2);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(74, 188, 2, 14);
  pCtx.fillRect(71, 200, 8, 2);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(72, 183, 3, 3);
  const steamY = Math.floor(frame * 0.04) % 4;
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(73 + (steamY % 2), 180 - steamY, 1, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(91, 179, 2, 13);
  pCtx.fillRect(83, 191, 10, 2);
  pCtx.fillRect(84, 193, 1, 9);
  pCtx.fillRect(91, 193, 1, 9);

  pCtx.fillRect(85, 172, 4, 4);
  pCtx.fillRect(85, 176, 5, 11);
  pCtx.fillRect(81, 180, 4, 3);
  pCtx.fillRect(80, 187, 7, 4);
  pCtx.fillRect(79, 191, 2, 11);
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(85, 173, 1, 2);
  pCtx.fillRect(85, 177, 1, 6);
}

const overpassSkyline = [
  [0, 148, 20], [20, 136, 22], [42, 152, 18], [60, 132, 26],
  [86, 144, 22], [108, 138, 27]
];
const trafficCars = [
  { speed: 0.85, offset: 12, y: 206, dir: 1, warm: true },
  { speed: 0.65, offset: 84, y: 214, dir: 1, warm: true },
  { speed: 0.95, offset: 45, y: 224, dir: -1, warm: false },
  { speed: 0.70, offset: 110, y: 232, dir: -1, warm: false }
];

function renderOverpassScene(pal) {
  const roadTopY = 172;
  drawDitheredSky(pal, roadTopY, 0.9);
  drawCrescentMoon(pal, 102, 32);

  pCtx.fillStyle = pal.farLayer;
  overpassSkyline.forEach(([bx, by, bw]) => {
    pCtx.fillRect(bx, by, bw, roadTopY - by);
  });

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, roadTopY, PW, PH - roadTopY);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 218, PW, 2);

  trafficCars.forEach(car => {
    const span = PW + 36;
    const rawX = (Math.floor(frame * car.speed) + car.offset) % span;
    const cx = car.dir === 1 ? rawX - 18 : PW + 18 - rawX;

    pCtx.save();
    pCtx.globalAlpha = 0.24;
    pCtx.fillStyle = car.warm ? pal.accentGlow : pal.moonReflect;
    if (car.dir === 1) {
      pCtx.fillRect(cx + 3, car.y - 1, 14, 3);
    } else {
      pCtx.fillRect(cx - 14, car.y - 1, 14, 3);
    }
    pCtx.restore();

    pCtx.fillStyle = car.warm ? pal.accentGlow : pal.moonReflect;
    pCtx.fillRect(cx, car.y, 3, 1);
  });

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 184, PW, 12);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 184, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 171, PW, 1);
  pCtx.fillRect(0, 177, PW, 1);
  for (let rx = 4; rx < PW; rx += 9) {
    pCtx.fillRect(rx, 171, 1, 13);
  }

  pCtx.fillRect(96, 152, 1, 32);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(95, 151, 3, 2);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(46, 161, 4, 4);
  const wind = Math.sin(frame * 0.06) > 0.35 ? 1 : 0;
  pCtx.fillRect(45 - wind, 162, 1, 2);
  pCtx.fillRect(45, 165, 5, 10);
  pCtx.fillRect(49, 168, 3, 3);
  pCtx.fillRect(46, 175, 2, 9);
  pCtx.fillRect(49, 175, 2, 9);
}

function renderLibraryScene(pal) {
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 0, PW, PH);

  const wx = 76, wy = 34, ww = 46, wh = 110;
  pCtx.save();
  pCtx.beginPath();
  pCtx.rect(wx, wy, ww, wh);
  pCtx.clip();

  drawDitheredSky(pal, wy + wh, 0.6);
  drawCrescentMoon(pal, 106, 52);
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(wx - 2, wy - 2, ww + 4, 2);
  pCtx.fillRect(wx - 2, wy, 2, wh);
  pCtx.fillRect(wx + ww, wy, 2, wh);
  pCtx.fillRect(wx + 22, wy, 2, wh);
  pCtx.fillRect(wx, wy + 36, ww, 1);
  pCtx.fillRect(wx, wy + 74, ww, 1);
  pCtx.fillRect(wx - 3, wy + wh, ww + 6, 3);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(4, 36, 38, 182);

  for (let sy = 56; sy <= 196; sy += 28) {
    pCtx.fillStyle = pal.farLayer;
    pCtx.fillRect(6, sy, 34, 2);

    for (let bx = 8; bx < 37; bx += 4) {
      const bh = 14 + ((bx + sy) % 6);
      pCtx.fillStyle = (bx + sy) % 3 === 0 ? pal.accentDim : pal.midLayer;
      pCtx.fillRect(bx, sy - bh, 3, bh);
    }
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 218, PW, PH - 218);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 217, PW, 1);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(54, 178, 72, 1);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(54, 179, 72, 3);
  pCtx.fillRect(58, 182, 2, 36);
  pCtx.fillRect(120, 182, 2, 36);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(108, 176, 6, 2);
  pCtx.fillRect(110, 165, 2, 11);
  pCtx.fillRect(104, 162, 10, 4);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(105, 166, 8, 1);

  const lampPulse = 0.16 + Math.sin(frame * 0.04) * 0.02;
  pCtx.save();
  pCtx.globalAlpha = lampPulse;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(105, 167);
  pCtx.lineTo(113, 167);
  pCtx.lineTo(122, 178);
  pCtx.lineTo(84, 178);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.moon;
  pCtx.fillRect(88, 176, 5, 2);
  pCtx.fillRect(94, 176, 5, 2);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(68, 164, 2, 24);
  pCtx.fillRect(68, 187, 15, 2);
  pCtx.fillRect(69, 189, 2, 29);
  pCtx.fillRect(80, 189, 2, 29);

  pCtx.fillRect(76, 154, 5, 5);
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(80, 155, 1, 3);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(72, 159, 8, 20);
  pCtx.fillRect(77, 164, 5, 8);

  const pageTurn = (frame % 180) < 16 ? -2 : 0;
  pCtx.fillRect(80, 171 + pageTurn, 8, 3);

  pCtx.fillRect(73, 179, 13, 6);
  pCtx.fillRect(83, 185, 3, 33);
}

function renderPlatformScene(pal) {
  const trackY = 188;
  drawDitheredSky(pal, trackY, 0.85);
  drawCrescentMoon(pal, 106, 34);

  pCtx.fillStyle = pal.farLayer;
  for (let tx = 0; tx < PW; tx += 7) {
    const th = 10 + ((tx * 13) % 9);
    pCtx.fillRect(tx, trackY - th, 8, th);
  }

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, trackY, PW, 14);
  pCtx.fillStyle = pal.foreDark;
  for (let sx = 2; sx < PW; sx += 8) {
    pCtx.fillRect(sx, trackY + 4, 4, 2);
    pCtx.fillRect(sx + 2, trackY + 10, 4, 2);
  }
  pCtx.fillStyle = pal.waterRipple;
  pCtx.fillRect(0, trackY + 3, PW, 1);
  pCtx.fillRect(0, trackY + 9, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 202, PW, PH - 202);
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(0, 202, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 132, 94, 4);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 132, 94, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(14, 136, 2, 66);
  pCtx.fillRect(76, 136, 2, 66);

  pCtx.fillRect(42, 136, 1, 5);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(40, 141, 5, 1);

  pCtx.save();
  pCtx.globalAlpha = 0.12;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(40, 142);
  pCtx.lineTo(45, 142);
  pCtx.lineTo(68, 202);
  pCtx.lineTo(18, 202);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(64, 136, 1, 7);
  pCtx.fillRect(60, 143, 9, 9);
  pCtx.fillStyle = pal.moon;
  pCtx.fillRect(61, 144, 7, 7);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(64, 145, 1, 3);
  pCtx.fillRect(64, 147, 3, 1);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(24, 186, 32, 2);
  pCtx.fillRect(24, 192, 32, 2);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(27, 186, 2, 16);
  pCtx.fillRect(51, 186, 2, 16);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(84, 170, 4, 4);
  pCtx.fillRect(83, 174, 6, 13);
  pCtx.fillRect(84, 187, 2, 15);
  pCtx.fillRect(87, 187, 2, 15);
  pCtx.fillRect(91, 195, 5, 7);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(92, 194, 3, 1);
}

function renderBalconyScene(pal) {
  const horizonY = 186;
  drawDitheredSky(pal, horizonY, 0.85);
  drawCrescentMoon(pal, 100, 36);

  pCtx.fillStyle = pal.farLayer;
  for (let x = 0; x < PW; x++) {
    const h = Math.floor(6 + Math.sin(x * 0.07) * 3 + Math.cos(x * 0.16) * 2);
    pCtx.fillRect(x, horizonY - h, 1, h);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 0, PW, 6);

  const plantSway = Math.round(Math.sin(frame * 0.035));
  pCtx.fillRect(20, 6, 1, 12);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(17 + plantSway, 18, 7, 4);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(16 + plantSway, 22, 2, 7);
  pCtx.fillRect(20 + plantSway, 22, 2, 9);
  pCtx.fillRect(23 + plantSway, 22, 2, 6);

  pCtx.fillRect(114, 6, 1, 10);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(111 - plantSway, 16, 7, 4);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(110 - plantSway, 20, 2, 6);
  pCtx.fillRect(114 - plantSway, 20, 2, 8);
  pCtx.fillRect(117 - plantSway, 20, 2, 5);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 174, PW, 2);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 174, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  for (let bx = 4; bx < PW; bx += 8) {
    pCtx.fillRect(bx, 176, 1, 22);
  }

  pCtx.fillRect(0, 198, PW, PH - 198);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 198, PW, 1);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(12, 188, 8, 10);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(14, 178, 2, 10);
  pCtx.fillRect(11, 181, 3, 4);
  pCtx.fillRect(16, 180, 4, 4);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(58, 161, 4, 4);
  const hairBreeze = Math.sin(frame * 0.06) > 0.3 ? 1 : 0;
  pCtx.fillRect(57 - hairBreeze, 162, 1, 2);
  pCtx.fillRect(57, 165, 6, 14);
  pCtx.fillRect(62, 169, 3, 4);
  pCtx.fillRect(58, 179, 2, 19);
  pCtx.fillRect(61, 179, 2, 19);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(65, 170, 2, 3);
  const mugSteam = Math.floor(frame * 0.04) % 4;
  pCtx.fillStyle = pal.starDim;
  pCtx.fillRect(65 + (mugSteam % 2), 167 - mugSteam, 1, 1);
}

const distantCityBlocks = [
  [0, 182, 16], [16, 176, 18], [34, 185, 22], [56, 178, 20],
  [76, 184, 24], [100, 175, 19], [119, 181, 16]
];

function renderBusStopScene(pal) {
  const groundY = 200;
  drawDitheredSky(pal, groundY, 0.85);
  drawCrescentMoon(pal, 105, 34);

  pCtx.fillStyle = pal.farLayer;
  distantCityBlocks.forEach(([bx, by, bw]) => {
    pCtx.fillRect(bx, by, bw, groundY - by);
  });

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, groundY, PW, 7);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, groundY, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, groundY + 7, PW, PH - groundY - 7);

  pCtx.fillStyle = pal.midLayer;
  for (let mx = 8; mx < PW; mx += 24) {
    pCtx.fillRect(mx, groundY + 21, 12, 1);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(21, 122, 2, groundY - 122);
  pCtx.fillRect(20, 194, 4, 6);
  pCtx.fillRect(21, 122, 13, 2);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(30, 124, 6, 1);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(31, 125, 4, 1);

  const lampFlicker = 0.11 + Math.sin(frame * 0.04) * 0.015;
  pCtx.save();
  pCtx.globalAlpha = lampFlicker;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(31, 126);
  pCtx.lineTo(35, 126);
  pCtx.lineTo(66, groundY);
  pCtx.lineTo(6, groundY);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.save();
  pCtx.globalAlpha = 0.22;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(14, groundY, 38, 1);
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(44, 152, 56, 3);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(44, 152, 56, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(48, 155, 2, groundY - 155);
  pCtx.fillRect(94, 155, 2, groundY - 155);

  pCtx.save();
  pCtx.globalAlpha = 0.22;
  pCtx.fillStyle = pal.waterRipple;
  pCtx.fillRect(50, 156, 44, 40);
  pCtx.restore();

  pCtx.fillStyle = pal.waterRipple;
  for (let d = 0; d < 12; d++) {
    pCtx.fillRect(54 + d, 174 - d, 1, 1);
    if (d < 8) pCtx.fillRect(58 + d, 176 - d, 1, 1);
  }

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(56, 188, 30, 2);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(59, 190, 2, 10);
  pCtx.fillRect(81, 190, 2, 10);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(105, 146, 1, groundY - 146);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(102, 146, 7, 8);
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(104, 148, 3, 2);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(66, 168, 4, 4);
  pCtx.fillRect(65, 172, 6, 13);
  pCtx.fillRect(66, 185, 2, 15);
  pCtx.fillRect(69, 185, 2, 15);

  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(66, 169, 1, 2);
  pCtx.fillRect(65, 173, 1, 10);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(73, 194, 4, 6);

  const mothX = 33 + Math.round(Math.sin(frame * 0.07) * 5);
  const mothY = 130 + Math.round(Math.cos(frame * 0.05) * 3);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(mothX, mothY, 1, 1);
}

function renderRoomScene(pal) {
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 0, PW, PH);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(126, 0, 9, 218);

  const wx = 16, wy = 34, ww = 54, wh = 106;
  pCtx.save();
  pCtx.beginPath();
  pCtx.rect(wx, wy, ww, wh);
  pCtx.clip();

  drawDitheredSky(pal, wy + wh, 0.65);
  drawCrescentMoon(pal, 34, 52);
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(wx - 2, wy - 2, ww + 4, 2);
  pCtx.fillRect(wx - 2, wy, 2, wh);
  pCtx.fillRect(wx + ww, wy, 2, wh);
  pCtx.fillRect(wx + Math.floor(ww / 2), wy, 2, wh);
  pCtx.fillRect(wx, wy + 52, ww, 2);

  pCtx.fillRect(wx - 4, wy + wh, ww + 8, 3);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(wx - 4, wy + wh, ww + 8, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(11, 31, 8, 114);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(14, 31, 1, 114);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(84, 72, 34, 2);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(90, 68, 4, 4);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(91, 64, 2, 4);
  pCtx.fillRect(89, 66, 2, 2);
  pCtx.fillRect(93, 65, 2, 2);
  pCtx.fillRect(105, 64, 2, 8);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(108, 65, 2, 7);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 218, PW, PH - 218);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 217, PW, 1);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(18, 176, 106, 1);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(18, 177, 106, 2);
  pCtx.fillRect(24, 179, 2, 39);
  pCtx.fillRect(116, 179, 2, 39);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(63, 172, 3, 4);
  const steamShift = Math.floor(frame * 0.04) % 4;
  pCtx.fillStyle = pal.starDim;
  pCtx.fillRect(64 + (steamShift % 2), 169 - steamShift, 1, 1);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(75, 174, 15, 2);
  pCtx.fillRect(74, 163, 2, 11);

  pCtx.fillStyle = pal.moonReflect;
  pCtx.fillRect(76, 164, 1, 9);

  const glowPulse = 0.16 + Math.sin(frame * 0.05) * 0.03;
  pCtx.save();
  pCtx.globalAlpha = glowPulse;
  pCtx.fillStyle = pal.moonReflect;
  pCtx.beginPath();
  pCtx.moveTo(77, 164);
  pCtx.lineTo(96, 152);
  pCtx.lineTo(96, 174);
  pCtx.lineTo(77, 173);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(109, 163, 2, 22);
  pCtx.fillRect(94, 184, 17, 3);
  pCtx.fillRect(102, 187, 2, 28);
  pCtx.fillRect(96, 215, 14, 2);

  pCtx.fillRect(96, 152, 5, 5);
  pCtx.fillStyle = pal.moonReflect;
  pCtx.fillRect(96, 153, 1, 3);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(97, 157, 8, 21);
  pCtx.fillRect(104, 157, 2, 4);

  pCtx.fillRect(95, 161, 4, 8);
  pCtx.fillRect(87, 169, 10, 3);
  const typeMotion = Math.sin(frame * 0.24) > 0.45 ? -1 : 0;
  pCtx.fillRect(85, 171 + typeMotion, 2, 2);

  pCtx.fillRect(91, 178, 13, 6);
  pCtx.fillRect(91, 184, 4, 31);
  pCtx.fillRect(88, 215, 6, 2);
}

const farBuildings = [
  [0, 146, 18], [18, 134, 22], [40, 152, 16], [56, 126, 24],
  [80, 142, 20], [100, 130, 19], [119, 148, 16]
];
const midBuildings = [
  [0, 160, 24], [24, 148, 26], [50, 166, 20], [70, 140, 28],
  [98, 154, 22], [120, 144, 15]
];
const cityWindows = [
  [29, 154, true], [34, 154, false], [29, 162, false], [41, 158, true],
  [76, 147, true], [82, 147, true], [76, 155, false], [88, 155, true],
  [82, 163, true], [104, 160, false], [110, 164, true], [125, 151, true]
];

function renderRooftopScene(pal) {
  drawDitheredSky(pal, 196, 1);
  drawCrescentMoon(pal, 102, 34);

  pCtx.fillStyle = pal.farLayer;
  farBuildings.forEach(([bx, by, bw]) => {
    pCtx.fillRect(bx, by, bw, 196 - by);
  });

  pCtx.fillStyle = pal.midLayer;
  midBuildings.forEach(([bx, by, bw]) => {
    pCtx.fillRect(bx, by, bw, 196 - by);
  });

  cityWindows.forEach(([wx, wy, warm], i) => {
    const flicker = Math.sin(frame * 0.015 + i * 2.1);
    if (flicker < -0.85) return;
    pCtx.fillStyle = warm ? pal.accentGlow : pal.accentDim;
    pCtx.fillRect(wx, wy, 2, 2);
  });

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 187, PW, 1);
  for (let rx = 6; rx < PW; rx += 16) {
    pCtx.fillRect(rx, 187, 1, 8);
  }

  pCtx.fillRect(0, 195, PW, PH - 195);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 195, PW, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(37, 178, 3, 3);
  const breeze = Math.sin(frame * 0.06) > 0.3 ? 1 : 0;
  pCtx.fillRect(36 - breeze, 179, 1, 2);
  pCtx.fillRect(36, 181, 4, 7);
  pCtx.fillRect(40, 184, 2, 3);
  pCtx.fillRect(37, 188, 6, 3);
  pCtx.fillRect(41, 191, 2, 6);
}

const trainFarHills = Array.from({ length: PW * 2 }, (_, x) =>
  Math.floor(156 + Math.sin(x * 0.05) * 8 + Math.cos(x * 0.12) * 4)
);

function renderTrainScene(pal) {
  const groundY = 176;
  drawDitheredSky(pal, groundY, 2.2);
  drawCrescentMoon(pal, 94, 44);

  const scrollOffset = Math.floor(frame * 0.25) % PW;
  pCtx.fillStyle = pal.farLayer;
  for (let px = 0; px < PW; px++) {
    const hy = trainFarHills[px + scrollOffset];
    pCtx.fillRect(px, hy, 1, groundY - hy);
  }

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, groundY, PW, PH - groundY);

  for (let i = 0; i < 9; i++) {
    const lx = PW - ((Math.floor(frame * 1.1) + i * 37) % (PW + 40));
    const ly = groundY + 4 + (i % 3) * 4;
    pCtx.fillStyle = i % 2 === 0 ? pal.accentGlow : pal.accentDim;
    pCtx.fillRect(lx, ly, 2, 1);
  }

  const poleSpan = 160;
  const poleX = PW - (Math.floor(frame * 1.9) % poleSpan);
  const prevPoleX = poleX + poleSpan;

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(poleX, 74, 2, 126);
  pCtx.fillRect(poleX - 4, 80, 10, 1);
  pCtx.fillRect(poleX - 3, 86, 8, 1);

  for (let x = poleX - poleSpan; x <= prevPoleX; x++) {
    if (x < 0 || x >= PW) continue;
    const localT = ((x - poleX) % poleSpan + poleSpan) % poleSpan / poleSpan;
    const sag = Math.round(Math.sin(localT * Math.PI) * 9);
    pCtx.fillRect(x, 81 + sag, 1, 1);
    pCtx.fillRect(x, 87 + sag, 1, 1);
  }

  const fx = 12, fy = 22, fw = PW - 24, fh = 178;
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 0, PW, fy);
  pCtx.fillRect(0, fy + fh, PW, PH - fy - fh);
  pCtx.fillRect(0, fy, fx, fh);
  pCtx.fillRect(fx + fw, fy, PW - fx - fw, fh);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(fx, fy, fw, 1);
  pCtx.fillRect(fx, fy + fh - 1, fw, 1);
  pCtx.fillRect(fx, fy, 1, fh);
  pCtx.fillRect(fx + fw - 1, fy, 1, fh);

  pCtx.fillStyle = pal.waterRipple;
  for (let d = 0; d < 14; d++) {
    pCtx.fillRect(fx + 6 + d, fy + 20 - d, 1, 1);
    if (d < 9) pCtx.fillRect(fx + 10 + d, fy + 22 - d, 1, 1);
  }
}

function renderKosScene(pal) {
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 0, PW, PH);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(128, 0, 7, 218);

  const wx = 18, wy = 32, ww = 52, wh = 68;
  pCtx.save();
  pCtx.beginPath();
  pCtx.rect(wx, wy, ww, wh);
  pCtx.clip();

  drawDitheredSky(pal, wy + wh, 0.55);
  drawCrescentMoon(pal, 34, 48);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(wx, wy + 52, 24, 16);
  pCtx.fillRect(wx + 24, wy + 46, 28, 22);
  pCtx.restore();

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(wx - 2, wy - 2, ww + 4, 2);
  pCtx.fillRect(wx - 2, wy, 2, wh);
  pCtx.fillRect(wx + ww, wy, 2, wh);
  pCtx.fillRect(wx + Math.floor(ww / 2), wy, 2, wh);
  pCtx.fillRect(wx - 3, wy + wh, ww + 6, 3);

  pCtx.fillStyle = pal.farLayer;
  for (let ny = wy + 12; ny < wy + wh; ny += 13) {
    pCtx.fillRect(wx, ny, ww, 1);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(88, 52, 26, 2);
  pCtx.fillRect(94, 54, 1, 3);
  pCtx.fillRect(106, 54, 1, 3);
  pCtx.fillRect(91, 57, 7, 18);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(94, 58, 1, 16);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 218, PW, PH - 218);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 217, PW, 1);

  const fanSway = Math.round(Math.sin(frame * 0.03) * 1);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(20, 214, 14, 3);
  pCtx.fillRect(26, 174, 2, 40);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(21 + fanSway, 154, 12, 16);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(23 + fanSway, 156, 8, 12);
  const bladePhase = Math.floor(frame * 0.35) % 2;
  pCtx.fillStyle = pal.moonReflect;
  if (bladePhase === 0) {
    pCtx.fillRect(26 + fanSway, 157, 2, 10);
  } else {
    pCtx.fillRect(23 + fanSway, 161, 8, 2);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(42, 198, 15, 19);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(42, 198, 15, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(47, 195, 5, 3);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(46, 189, 7, 6);

  const nightLampGlow = 0.16 + Math.sin(frame * 0.035) * 0.02;
  pCtx.save();
  pCtx.globalAlpha = nightLampGlow;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.arc(49.5, 192, 22, 0, Math.PI * 2);
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(60, 192, 68, 14);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(60, 206, 68, 11);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(114, 174, 12, 18);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(104, 158, 5, 5);
  pCtx.fillRect(103, 163, 9, 18);
  pCtx.fillRect(97, 171, 7, 3);
  pCtx.fillRect(88, 181, 18, 5);
  pCtx.fillRect(82, 186, 12, 6);

  pCtx.fillStyle = pal.moonReflect;
  pCtx.fillRect(95, 168, 1, 4);
  pCtx.fillRect(104, 159, 1, 3);

  const phoneGlow = 0.18 + Math.sin(frame * 0.06) * 0.03;
  pCtx.save();
  pCtx.globalAlpha = phoneGlow;
  pCtx.fillStyle = pal.moonReflect;
  pCtx.beginPath();
  pCtx.moveTo(96, 168);
  pCtx.lineTo(105, 157);
  pCtx.lineTo(105, 168);
  pCtx.lineTo(96, 172);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();
}

function renderAlleyScene(pal) {
  const groundY = 204;
  drawDitheredSky(pal, groundY, 0.8);
  drawCrescentMoon(pal, 102, 34);

  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(42, 172, 24, groundY - 172);
  pCtx.fillRect(66, 166, 28, groundY - 166);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 124, 44, groundY - 124);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 118, 48, 6);
  pCtx.fillStyle = pal.accentDim;
  pCtx.fillRect(12, 144, 8, 10);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(15, 144, 2, 10);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(92, 146, 43, groundY - 146);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(88, 142, 47, 4);
  pCtx.fillRect(82, 178, 53, groundY - 178);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(82, 178, 53, 1);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(36, 92, 3, groundY - 92);
  pCtx.fillRect(36, 96, 16, 2);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(48, 98, 6, 1);
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(49, 99, 4, 2);

  const streetLampGlow = 0.13 + Math.sin(frame * 0.04) * 0.015;
  pCtx.save();
  pCtx.globalAlpha = streetLampGlow;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(49, 101);
  pCtx.lineTo(53, 101);
  pCtx.lineTo(84, groundY);
  pCtx.lineTo(24, groundY);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  const wireSway = Math.round(Math.sin(frame * 0.03) * 1);
  pCtx.fillStyle = pal.foreDark;
  for (let wx = 0; wx < PW; wx++) {
    const sag1 = Math.round(Math.sin((wx / PW) * Math.PI) * (7 + wireSway));
    const sag2 = Math.round(Math.sin((wx / PW) * Math.PI) * (11 + wireSway));
    pCtx.fillRect(wx, 102 + sag1, 1, 1);
    pCtx.fillRect(wx, 107 + sag2, 1, 1);
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(14, 187, 14, 6);
  pCtx.fillRect(17, 181, 4, 6);
  pCtx.fillRect(12, 195, 5, 9);
  pCtx.fillRect(24, 195, 5, 9);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(18, 180, 2, 1);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(46, 197, 5, 7);
  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(47, 191, 3, 6);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(98, 171, 4, 7);
  pCtx.fillRect(98, 168, 3, 3);
  pCtx.fillRect(98, 167, 1, 1);
  pCtx.fillRect(100, 167, 1, 1);
  const tailWag = Math.sin(frame * 0.06) > 0.2 ? 1 : 0;
  pCtx.fillRect(102, 175 - tailWag, 2, 1);
  pCtx.fillRect(103, 173 - tailWag, 1, 2);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, groundY, PW, PH - groundY);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, groundY, PW, 1);

  pCtx.save();
  pCtx.globalAlpha = pixelRain.checked ? 0.34 : 0.16;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(36, groundY + 4, 34, 1);
  pCtx.fillRect(42, groundY + 12, 22, 1);
  pCtx.fillStyle = pal.waterRipple;
  pCtx.fillRect(62, groundY + 20, 26, 1);
  pCtx.restore();
}

function renderLighthouseScene(pal) {
  const horizonY = 160;
  drawDitheredSky(pal, horizonY, 0.9);
  drawCrescentMoon(pal, 104, 34);

  const beamSweep = Math.sin(frame * 0.018);
  const beamAlpha = 0.08 + (1 - Math.abs(beamSweep)) * 0.14;
  pCtx.save();
  pCtx.globalAlpha = beamAlpha;
  pCtx.fillStyle = pal.accentGlow;
  pCtx.beginPath();
  pCtx.moveTo(21, 108);
  pCtx.lineTo(PW, 76 + beamSweep * 58);
  pCtx.lineTo(PW, 114 + beamSweep * 58);
  pCtx.closePath();
  pCtx.fill();
  pCtx.restore();

  pCtx.fillStyle = pal.waterBase;
  pCtx.fillRect(0, horizonY, PW, 38);

  for (let py = horizonY + 2; py < 196; py += 3) {
    const dist = py - horizonY;
    const waveShift = Math.round(Math.sin(frame * 0.04 + py * 0.45) * 2);

    const rippleX = (py * 21 + Math.floor(frame * 0.14)) % (PW - 14);
    pCtx.fillStyle = pal.waterRipple;
    pCtx.fillRect(rippleX, py, 10, 1);

    if (dist < 32 && py % 2 === 0) {
      const halfW = Math.max(1, Math.round(5 - dist * 0.12));
      pCtx.fillStyle = dist < 16 ? pal.moonReflect : pal.waterRipple;
      pCtx.fillRect(104 + waveShift - halfW, py, halfW * 2, 1);
    }
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 196, PW, PH - 196);

  const tideOffset = Math.round(Math.sin(frame * 0.035) * 3);
  for (let px = 0; px < PW; px++) {
    const shoreCurve = Math.round(Math.sin(px * 0.04) * 2) + tideOffset;
    const waveY = 197 + shoreCurve;

    pCtx.fillStyle = pal.waterBase;
    pCtx.fillRect(px, 195, 1, Math.max(0, waveY - 195));

    pCtx.fillStyle = pal.moonReflect;
    pCtx.fillRect(px, waveY, 1, 1);

    if (px % 2 === 0) {
      pCtx.fillStyle = pal.waterRipple;
      pCtx.fillRect(px, waveY + 2, 1, 1);
    }
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 166, 32, 34);
  pCtx.fillRect(0, 158, 26, 8);
  pCtx.fillRect(26, 162, 8, 4);
  pCtx.fillRect(32, 174, 7, 24);

  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(16, 114, 8, 44);
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(16, 124, 8, 6);
  pCtx.fillRect(16, 140, 8, 6);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(14, 113, 12, 2);
  pCtx.fillRect(16, 105, 8, 2);
  pCtx.fillRect(19, 102, 2, 3);

  pCtx.fillStyle = pal.accentGlow;
  pCtx.fillRect(17, 107, 6, 6);
}

function renderPierScene(pal) {
  const horizonY = 166;
  drawDitheredSky(pal, horizonY, 1);
  drawCrescentMoon(pal, 98, 36);

  pCtx.fillStyle = pal.waterBase;
  pCtx.fillRect(0, horizonY, PW, PH - horizonY);

  for (let py = horizonY + 2; py < PH; py += 3) {
    const dist = py - horizonY;
    const waveShift = Math.round(Math.sin(frame * 0.04 + py * 0.45) * 2);

    const rippleX = (py * 23 + Math.floor(frame * 0.14)) % (PW - 14);
    pCtx.fillStyle = pal.waterRipple;
    pCtx.fillRect(rippleX, py, 11, 1);

    if (dist < 56 && py % 2 === 0) {
      const halfW = Math.max(1, Math.round(6 - dist * 0.09));
      pCtx.fillStyle = dist < 22 ? pal.moonReflect : pal.waterRipple;
      pCtx.fillRect(98 + waveShift - halfW, py, halfW * 2, 1);
    }
  }

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 185, 64, 3);
  pCtx.fillStyle = pal.midLayer;
  pCtx.fillRect(0, 185, 64, 1);

  pCtx.fillStyle = pal.foreDark;
  [10, 32, 54].forEach(px => {
    pCtx.fillRect(px, 188, 2, 26);
    pCtx.fillStyle = pal.waterRipple;
    pCtx.fillRect(px - 2, 212, 6, 1);
    pCtx.fillStyle = pal.foreDark;
  });
  pCtx.fillRect(61, 182, 2, 3);

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(54, 174, 3, 3);
  pCtx.fillRect(53, 177, 4, 6);
  pCtx.fillRect(57, 180, 2, 3);
  pCtx.fillRect(54, 183, 5, 2);
  pCtx.fillRect(57, 185, 2, 5);
}

const fireflies = Array.from({ length: 16 }, () => ({
  x: Math.random() * PW,
  y: 125 + Math.random() * 75,
  vx: (Math.random() - 0.5) * 0.14,
  vy: -0.04 - Math.random() * 0.08,
  phase: Math.random() * Math.PI * 2,
  speed: 0.03 + Math.random() * 0.04
}));

function drawPineTree(cx, baseY, height, halfWidth, color) {
  pCtx.fillStyle = color;
  pCtx.fillRect(cx, baseY - 4, 2, 4);
  const crownH = height - 4;
  for (let dy = 0; dy < crownH; dy++) {
    const progress = dy / crownH;
    const tierSaw = (progress * 3) % 1;
    const w = Math.max(1, Math.round((progress * 0.72 + tierSaw * 0.28) * halfWidth));
    pCtx.fillRect(cx - w + 1, baseY - height + dy, w * 2, 1);
  }
}

const farPines = [
  [8, 42, 11], [24, 52, 13], [42, 38, 10], [58, 48, 12],
  [76, 56, 14], [95, 44, 11], [112, 50, 13], [128, 40, 10]
];
const nearPines = [
  [4, 58, 15], [22, 66, 17], [46, 54, 14], [68, 64, 16],
  [90, 70, 18], [114, 60, 15], [131, 65, 16]
];

function renderForestScene(pal) {
  drawDitheredSky(pal, 202, 0.8);
  drawCrescentMoon(pal, 34, 36);

  farPines.forEach(([x, h, w]) => drawPineTree(x, 198, h, w, pal.farLayer));
  pCtx.fillStyle = pal.farLayer;
  pCtx.fillRect(0, 196, PW, 8);

  nearPines.forEach(([x, h, w]) => drawPineTree(x, 204, h, w, pal.midLayer));

  pCtx.fillStyle = pal.foreDark;
  pCtx.fillRect(0, 202, PW, PH - 202);

  if (!pixelRain.checked) {
    fireflies.forEach(f => {
      const glow = Math.sin(frame * f.speed + f.phase);
      if (glow > -0.2) {
        pCtx.fillStyle = glow > 0.45 ? pal.accentGlow : pal.accentDim;
        pCtx.fillRect(Math.floor(f.x), Math.floor(f.y), 1, 1);
      }

      f.x += f.vx + Math.sin(frame * 0.02 + f.phase) * 0.06;
      f.y += f.vy;

      if (f.y < 115) {
        f.y = 198;
        f.x = Math.random() * PW;
      }
      if (f.x < 2) f.x = PW - 2;
      if (f.x > PW - 2) f.x = 2;
    });
  }
}

const farHillY = Array.from({ length: PW }, (_, x) =>
  Math.floor(158 + Math.sin(x * 0.055 + 0.6) * 9 + Math.cos(x * 0.13) * 4)
);
const nearHillY = Array.from({ length: PW }, (_, x) =>
  Math.floor(173 + Math.sin(x * 0.045 + 2.3) * 7 + Math.sin(x * 0.11) * 3)
);

function renderLakeScene(pal) {
  const horizonY = 186;
  drawDitheredSky(pal, horizonY, 1);
  drawCrescentMoon(pal, 104, 34);

  for (let px = 0; px < PW; px++) {
    pCtx.fillStyle = pal.farLayer;
    pCtx.fillRect(px, farHillY[px], 1, horizonY - farHillY[px]);
    pCtx.fillStyle = pal.midLayer;
    pCtx.fillRect(px, nearHillY[px], 1, horizonY - nearHillY[px]);
  }

  pCtx.fillStyle = pal.waterBase;
  pCtx.fillRect(0, horizonY, PW, PH - horizonY);

  for (let py = horizonY + 2; py < PH; py += 3) {
    const waveShift = Math.round(Math.sin(frame * 0.04 + py * 0.5) * 2);
    const dist = py - horizonY;

    const rippleX = (py * 19 + Math.floor(frame * 0.15)) % (PW - 14);
    pCtx.fillStyle = pal.waterRipple;
    pCtx.fillRect(rippleX, py, 10, 1);

    if (dist < 44 && py % 2 === 0) {
      const halfW = Math.max(1, Math.round(5 - dist * 0.09));
      pCtx.fillStyle = dist < 18 ? pal.moonReflect : pal.waterRipple;
      pCtx.fillRect(104 + waveShift - halfW, py, halfW * 2, 1);
    }
  }
}

// =========================================================
// 5 TEMA HD BERANIMASI SESUAI KONSEP & SUB-TEMA
// =========================================================
const monoStreaks = Array.from({ length: 22 }, (_, i) => ({
  x: ((i * 37) % 100) / 100,
  y: ((i * 29) % 100) / 100,
  speed: 0.0014 + (i % 4) * 0.00045,
  len: 18 + (i % 3) * 10
}));

function renderHdMonoGrain(targetCtx, pal, subTheme) {
  const bg = hexToRgb(pal.foreDark);
  const mid = hexToRgb(pal.midLayer);
  const accent = hexToRgb(pal.accentGlow);
  const dim = hexToRgb(pal.accentDim);

  targetCtx.save();
  const grad = targetCtx.createLinearGradient(0, 0, W * 0.35, H);
  grad.addColorStop(0, `rgb(${mid.r}, ${mid.g}, ${mid.b})`);
  grad.addColorStop(0.55, `rgb(${bg.r}, ${bg.g}, ${bg.b})`);
  grad.addColorStop(1, '#040507');
  targetCtx.fillStyle = grad;
  targetCtx.fillRect(0, 0, W, H);

  if (subTheme === 'pendulum_time') {
    const pivotX = W * 0.5;
    const pivotY = H * 0.14;
    const rodLen = Math.min(W, H) * 0.14;
    const angle = Math.sin(frame * 0.022) * 0.34;
    const bobX = pivotX + Math.sin(angle) * rodLen;
    const bobY = pivotY + Math.cos(angle) * rodLen;

    targetCtx.strokeStyle = `rgba(${dim.r}, ${dim.g}, ${dim.b}, 0.42)`;
    targetCtx.lineWidth = Math.max(1.2, 1.5 * renderScale);
    targetCtx.beginPath();
    targetCtx.moveTo(pivotX, pivotY);
    targetCtx.lineTo(bobX, bobY);
    targetCtx.stroke();

    targetCtx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.65)`;
    targetCtx.beginPath();
    targetCtx.arc(bobX, bobY, 5.5 * renderScale, 0, Math.PI * 2);
    targetCtx.fill();

    const prog = (Math.sin(frame * 0.012) + 1) * 0.5;
    const trackY = H * 0.72;
    const trackW = W * 0.46;
    const startX = (W - trackW) * 0.5;
    targetCtx.strokeStyle = `rgba(${dim.r}, ${dim.g}, ${dim.b}, 0.32)`;
    targetCtx.beginPath();
    targetCtx.moveTo(startX, trackY);
    targetCtx.lineTo(startX + trackW, trackY);
    targetCtx.stroke();

    targetCtx.fillStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.75)`;
    targetCtx.beginPath();
    targetCtx.arc(startX + trackW * prog, trackY, 4 * renderScale, 0, Math.PI * 2);
    targetCtx.fill();
  } else if (subTheme === 'pulse_wave') {
    const baseY = H * 0.72;
    const amp = 16 * renderScale;
    targetCtx.strokeStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.36)`;
    targetCtx.lineWidth = Math.max(1.5, 1.8 * renderScale);
    targetCtx.beginPath();
    for (let x = W * 0.12; x <= W * 0.88; x += 6 * renderScale) {
      const norm = (x - W * 0.12) / (W * 0.76);
      const env = Math.sin(norm * Math.PI);
      const y = baseY + Math.sin(norm * Math.PI * 3 - frame * 0.04) * amp * env;
      if (x === W * 0.12) targetCtx.moveTo(x, y);
      else targetCtx.lineTo(x, y);
    }
    targetCtx.stroke();
  } else {
    targetCtx.strokeStyle = `rgba(${accent.r}, ${accent.g}, ${accent.b}, 0.16)`;
    targetCtx.lineWidth = Math.max(1, 1.2 * renderScale);
    monoStreaks.forEach(s => {
      const sy = ((s.y + frame * s.speed) % 1.08) * H;
      const sx = s.x * W;
      targetCtx.beginPath();
      targetCtx.moveTo(sx, sy);
      targetCtx.lineTo(sx, sy + s.len * renderScale);
      targetCtx.stroke();
    });
  }

  targetCtx.restore();
}

function renderHdCinematicLight(targetCtx, pal, subTheme) {
  const far = hexToRgb(pal.farLayer);
  const mid = hexToRgb(pal.midLayer);
  const fore = hexToRgb(pal.foreDark);
  const glow = hexToRgb(pal.accentGlow);
  const moon = hexToRgb(pal.moonReflect);

  targetCtx.save();
  const grad = targetCtx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, `rgb(${far.r}, ${far.g}, ${far.b})`);
  grad.addColorStop(0.55, `rgb(${mid.r}, ${mid.g}, ${mid.b})`);
  grad.addColorStop(1, `rgb(${fore.r}, ${fore.g}, ${fore.b})`);
  targetCtx.fillStyle = grad;
  targetCtx.fillRect(0, 0, W, H);

  if (subTheme === 'window_foliage') {
    const lx = W * 0.72 + Math.sin(frame * 0.008) * 18 * renderScale;
    const ly = H * 0.24;
    const rad = targetCtx.createRadialGradient(lx, ly, 10, lx, ly, W * 0.65);
    rad.addColorStop(0, `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.22)`);
    rad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = rad;
    targetCtx.fillRect(0, 0, W, H);

    const sway = Math.sin(frame * 0.022) * 14 * renderScale;
    targetCtx.strokeStyle = `rgba(${fore.r}, ${fore.g}, ${fore.b}, 0.55)`;
    targetCtx.lineWidth = Math.max(2, 3 * renderScale);
    [0.14, 0.24, 0.35].forEach((ry, idx) => {
      const by = H * ry;
      targetCtx.beginPath();
      targetCtx.moveTo(W, by);
      targetCtx.quadraticCurveTo(W * 0.74, by + 18 * renderScale, W * 0.52 + sway * (idx + 1) * 0.4, by + 44 * renderScale);
      targetCtx.stroke();
    });
  } else if (subTheme === 'night_lantern') {
    const cx = W * 0.5 + Math.sin(frame * 0.018) * 28 * renderScale;
    const cy = H * 0.21;
    const glowRad = targetCtx.createRadialGradient(cx, cy, 6, cx, cy, W * 0.45);
    glowRad.addColorStop(0, `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.26)`);
    glowRad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = glowRad;
    targetCtx.fillRect(0, 0, W, H);

    targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.35)`;
    targetCtx.lineWidth = Math.max(1.5, 2 * renderScale);
    targetCtx.beginPath();
    targetCtx.moveTo(W * 0.5, 0);
    targetCtx.lineTo(cx, cy - 10 * renderScale);
    targetCtx.stroke();

    targetCtx.fillStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.78)`;
    targetCtx.beginPath();
    targetCtx.ellipse(cx, cy, 9 * renderScale, 12 * renderScale, 0, 0, Math.PI * 2);
    targetCtx.fill();
  } else {
    const my = H * 0.25 + Math.cos(frame * 0.01) * 8 * renderScale;
    const moonGrad = targetCtx.createRadialGradient(W * 0.5, my, 4, W * 0.5, my, W * 0.42);
    moonGrad.addColorStop(0, `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.22)`);
    moonGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = moonGrad;
    targetCtx.fillRect(0, 0, W, H);

    const seaTop = H * 0.74;
    targetCtx.fillStyle = `rgba(${fore.r}, ${fore.g}, ${fore.b}, 0.68)`;
    targetCtx.fillRect(0, seaTop, W, H - seaTop);

    for (let i = 0; i < 5; i++) {
      const wy = seaTop + (18 + i * 26) * renderScale + Math.sin(frame * 0.025 + i) * 6 * renderScale;
      const ww = W * (0.24 + i * 0.05);
      const wx = (W - ww) * 0.5 + Math.cos(frame * 0.02 + i * 1.2) * 16 * renderScale;
      targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, ${(0.24 - i * 0.03).toFixed(2)})`;
      targetCtx.lineWidth = Math.max(1.2, 1.5 * renderScale);
      targetCtx.beginPath();
      targetCtx.moveTo(wx, wy);
      targetCtx.lineTo(wx + ww, wy);
      targetCtx.stroke();
    }
  }

  targetCtx.restore();
}

function renderHdMeshGradient(targetCtx, pal, subTheme) {
  const far = hexToRgb(pal.farLayer);
  const mid = hexToRgb(pal.midLayer);
  const glow = hexToRgb(pal.accentGlow);
  const moon = hexToRgb(pal.moonReflect);

  targetCtx.save();
  targetCtx.fillStyle = `rgb(${mid.r}, ${mid.g}, ${mid.b})`;
  targetCtx.fillRect(0, 0, W, H);

  const blobs = [
    {
      cx: W * (0.25 + Math.sin(frame * 0.007) * 0.16),
      cy: H * (0.25 + Math.cos(frame * 0.006) * 0.12),
      r: Math.max(W, H) * 0.6,
      color: `rgba(${far.r + 24}, ${far.g + 24}, ${far.b + 28}, 0.65)`
    },
    {
      cx: W * (0.76 + Math.cos(frame * 0.0065) * 0.16),
      cy: H * (0.60 + Math.sin(frame * 0.0055) * 0.14),
      r: Math.max(W, H) * 0.56,
      color: `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.20)`
    }
  ];
  blobs.forEach(b => {
    const g = targetCtx.createRadialGradient(b.cx, b.cy, 0, b.cx, b.cy, b.r);
    g.addColorStop(0, b.color);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = g;
    targetCtx.fillRect(0, 0, W, H);
  });

  if (subTheme === 'orbit_rings') {
    const cx = W * 0.5;
    const cy = H * 0.42;
    [0.24, 0.34].forEach((ratio, idx) => {
      const rad = W * ratio;
      const rot = frame * (idx === 0 ? 0.007 : -0.005);
      targetCtx.save();
      targetCtx.translate(cx, cy);
      targetCtx.rotate(rot);
      targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, ${idx === 0 ? 0.22 : 0.14})`;
      targetCtx.lineWidth = Math.max(1.2, 1.5 * renderScale);
      targetCtx.beginPath();
      targetCtx.ellipse(0, 0, rad, rad * 0.62, 0, 0, Math.PI * 2);
      targetCtx.stroke();

      const dotX = Math.cos(frame * 0.02 + idx * 2) * rad;
      const dotY = Math.sin(frame * 0.02 + idx * 2) * (rad * 0.62);
      targetCtx.fillStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.72)`;
      targetCtx.beginPath();
      targetCtx.arc(dotX, dotY, 4 * renderScale, 0, Math.PI * 2);
      targetCtx.fill();
      targetCtx.restore();
    });
  } else if (subTheme === 'flowing_ribbons') {
    for (let r = 0; r < 2; r++) {
      const baseY = H * (0.26 + r * 0.46);
      targetCtx.strokeStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, ${r === 0 ? 0.24 : 0.16})`;
      targetCtx.lineWidth = Math.max(2, 2.4 * renderScale);
      targetCtx.beginPath();
      for (let x = 0; x <= W; x += 14 * renderScale) {
        const y = baseY + Math.sin(x * 0.006 + frame * 0.018 + r * 2) * 34 * renderScale;
        if (x === 0) targetCtx.moveTo(x, y);
        else targetCtx.lineTo(x, y);
      }
      targetCtx.stroke();
    }
  } else {
    dustMotes.slice(0, 12).forEach((m, i) => {
      const ox = (m.nx * W) + Math.sin(frame * 0.015 + i) * 18 * renderScale;
      const oy = ((m.ny + frame * 0.0005 * (1 + (i % 3) * 0.3)) % 1.05) * H;
      const orad = (5 + (i % 4) * 3) * renderScale;
      const og = targetCtx.createRadialGradient(ox, oy, 0, ox, oy, orad);
      og.addColorStop(0, `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.28)`);
      og.addColorStop(1, 'rgba(0, 0, 0, 0)');
      targetCtx.fillStyle = og;
      targetCtx.beginPath();
      targetCtx.arc(ox, oy, orad, 0, Math.PI * 2);
      targetCtx.fill();
    });
  }

  targetCtx.restore();
}

function renderHdEditorial(targetCtx, pal, subTheme) {
  const mid = hexToRgb(pal.midLayer);
  const fore = hexToRgb(pal.foreDark);
  const glow = hexToRgb(pal.accentGlow);
  const moon = hexToRgb(pal.moon);

  targetCtx.save();
  const grad = targetCtx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, `rgb(${fore.r}, ${fore.g}, ${fore.b})`);
  grad.addColorStop(0.5, `rgb(${mid.r}, ${mid.g}, ${mid.b})`);
  grad.addColorStop(1, `rgb(${fore.r}, ${fore.g}, ${fore.b})`);
  targetCtx.fillStyle = grad;
  targetCtx.fillRect(0, 0, W, H);

  const pad = 64 * renderScale;
  const breath = Math.sin(frame * 0.01) * 3 * renderScale;
  const bx = pad;
  const by = pad + breath;
  const bw = W - pad * 2;
  const bh = H - pad * 2 - breath * 2;

  targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.20)`;
  targetCtx.lineWidth = Math.max(1.2, 1.6 * renderScale);
  targetCtx.strokeRect(bx, by, bw, bh);

  if (subTheme === 'dual_frame') {
    const inset = 16 * renderScale;
    targetCtx.strokeStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.16)`;
    targetCtx.strokeRect(bx + inset, by + inset, bw - inset * 2, bh - inset * 2);

    const cLen = 26 * renderScale;
    targetCtx.strokeStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.65)`;
    targetCtx.lineWidth = Math.max(2, 2.4 * renderScale);
    targetCtx.beginPath();
    targetCtx.moveTo(bx, by + cLen);
    targetCtx.lineTo(bx, by);
    targetCtx.lineTo(bx + cLen, by);
    targetCtx.moveTo(bx + bw - cLen, by + bh);
    targetCtx.lineTo(bx + bw, by + bh);
    targetCtx.lineTo(bx + bw, by + bh - cLen);
    targetCtx.stroke();
  } else if (subTheme === 'reading_cursor') {
    const markerY = by + bh * (0.28 + (Math.sin(frame * 0.012) + 1) * 0.22);
    targetCtx.fillStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.8)`;
    targetCtx.fillRect(bx - 5 * renderScale, markerY, 10 * renderScale, 3 * renderScale);
  } else {
    const scaleY = by + bh - 44 * renderScale;
    const tickSpan = bw * 0.56;
    const startX = W * 0.5 - tickSpan * 0.5;
    targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.25)`;
    targetCtx.lineWidth = Math.max(1, 1.3 * renderScale);
    targetCtx.beginPath();
    targetCtx.moveTo(startX, scaleY);
    targetCtx.lineTo(startX + tickSpan, scaleY);
    for (let i = 0; i <= 10; i++) {
      const tx = startX + (tickSpan / 10) * i;
      const th = (i % 5 === 0 ? 10 : 5) * renderScale;
      targetCtx.moveTo(tx, scaleY - th * 0.5);
      targetCtx.lineTo(tx, scaleY + th * 0.5);
    }
    targetCtx.stroke();

    const cursorX = startX + ((Math.sin(frame * 0.015) + 1) * 0.5) * tickSpan;
    targetCtx.fillStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.85)`;
    targetCtx.fillRect(cursorX - 1.5 * renderScale, scaleY - 10 * renderScale, 3 * renderScale, 20 * renderScale);
  }

  targetCtx.restore();
}

function renderHdRetroFilm(targetCtx, pal, subTheme) {
  const far = hexToRgb(pal.farLayer);
  const mid = hexToRgb(pal.midLayer);
  const fore = hexToRgb(pal.foreDark);
  const glow = hexToRgb(pal.accentGlow);
  const moon = hexToRgb(pal.moon);

  targetCtx.save();
  const grad = targetCtx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, `rgb(${far.r + 12}, ${far.g + 8}, ${far.b + 6})`);
  grad.addColorStop(0.5, `rgb(${mid.r}, ${mid.g}, ${mid.b})`);
  grad.addColorStop(1, `rgb(${fore.r}, ${fore.g}, ${fore.b})`);
  targetCtx.fillStyle = grad;
  targetCtx.fillRect(0, 0, W, H);

  const scratchX = ((frame * 3.7) % (W * 0.8)) + W * 0.1;
  targetCtx.strokeStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.09)`;
  targetCtx.lineWidth = Math.max(1, 1.2 * renderScale);
  targetCtx.beginPath();
  targetCtx.moveTo(scratchX, 0);
  targetCtx.lineTo(scratchX + Math.sin(frame * 0.1) * 3 * renderScale, H);
  targetCtx.stroke();

  if (subTheme === 'camcorder_hud') {
    const blink = Math.sin(frame * 0.09) > -0.2 ? 0.85 : 0.25;
    targetCtx.fillStyle = `rgba(225, 95, 95, ${blink.toFixed(2)})`;
    targetCtx.beginPath();
    targetCtx.arc(82 * renderScale, 74 * renderScale, 7 * renderScale, 0, Math.PI * 2);
    targetCtx.fill();

    const secTotal = Math.floor(frame / 60);
    const mins = String(Math.floor(secTotal / 60)).padStart(2, '0');
    const secs = String(secTotal % 60).padStart(2, '0');
    const centi = String(Math.floor((frame % 60) * 1.66)).padStart(2, '0');

    targetCtx.font = `600 ${Math.round(20 * renderScale)}px "Courier New", Consolas, monospace`;
    targetCtx.fillStyle = `rgba(${moon.r}, ${moon.g}, ${moon.b}, 0.65)`;
    targetCtx.textAlign = 'left';
    targetCtx.fillText(`REC  00:${mins}:${secs}:${centi}`, 102 * renderScale, 81 * renderScale);
  } else if (subTheme === 'film_splice') {
    const lx = W * (0.82 + Math.sin(frame * 0.01) * 0.08);
    const ly = H * (0.16 + Math.cos(frame * 0.008) * 0.05);
    const leak = targetCtx.createRadialGradient(lx, ly, 0, lx, ly, W * 0.52);
    leak.addColorStop(0, `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.22)`);
    leak.addColorStop(1, 'rgba(0, 0, 0, 0)');
    targetCtx.fillStyle = leak;
    targetCtx.fillRect(0, 0, W, H);
  } else {
    const cx = W * 0.5;
    const cy = H * 0.39 + Math.sin(frame * 0.015) * 10 * renderScale;
    const boxSize = 72 * renderScale;
    const arm = 16 * renderScale;
    targetCtx.strokeStyle = `rgba(${glow.r}, ${glow.g}, ${glow.b}, 0.52)`;
    targetCtx.lineWidth = Math.max(1.5, 2 * renderScale);

    const left = cx - boxSize * 0.5;
    const right = cx + boxSize * 0.5;
    const top = cy - boxSize * 0.5;
    const bottom = cy + boxSize * 0.5;

    targetCtx.beginPath();
    targetCtx.moveTo(left, top + arm); targetCtx.lineTo(left, top); targetCtx.lineTo(left + arm, top);
    targetCtx.moveTo(right - arm, top); targetCtx.lineTo(right, top); targetCtx.lineTo(right, top + arm);
    targetCtx.moveTo(left, bottom - arm); targetCtx.lineTo(left, bottom); targetCtx.lineTo(left + arm, bottom);
    targetCtx.moveTo(right - arm, bottom); targetCtx.lineTo(right, bottom); targetCtx.lineTo(right, bottom - arm);
    targetCtx.stroke();
  }

  targetCtx.restore();
}

function drawSingleVisualToTarget(targetCtx, mode, subTheme, pal, aspect) {
  if (mode !== 'pixel') {
    if (mode === 'hd_mono_grain') renderHdMonoGrain(targetCtx, pal, subTheme);
    else if (mode === 'hd_cinematic_light') renderHdCinematicLight(targetCtx, pal, subTheme);
    else if (mode === 'hd_mesh_gradient') renderHdMeshGradient(targetCtx, pal, subTheme);
    else if (mode === 'hd_editorial') renderHdEditorial(targetCtx, pal, subTheme);
    else renderHdRetroFilm(targetCtx, pal, subTheme);
    return;
  }

  const vp = getSceneViewport(subTheme, aspect);
  activeMoonOffsetY = vp.moonOffsetY;

  if (subTheme === 'cafe') renderCafeScene(pal);
  else if (subTheme === 'overpass') renderOverpassScene(pal);
  else if (subTheme === 'library') renderLibraryScene(pal);
  else if (subTheme === 'platform') renderPlatformScene(pal);
  else if (subTheme === 'balcony') renderBalconyScene(pal);
  else if (subTheme === 'busstop') renderBusStopScene(pal);
  else if (subTheme === 'room') renderRoomScene(pal);
  else if (subTheme === 'rooftop') renderRooftopScene(pal);
  else if (subTheme === 'train') renderTrainScene(pal);
  else if (subTheme === 'kos') renderKosScene(pal);
  else if (subTheme === 'alley') renderAlleyScene(pal);
  else if (subTheme === 'lighthouse') renderLighthouseScene(pal);
  else if (subTheme === 'pier') renderPierScene(pal);
  else if (subTheme === 'forest') renderForestScene(pal);
  else renderLakeScene(pal);

  renderPixelRainOverlay(pal, subTheme);

  targetCtx.save();
  targetCtx.imageSmoothingEnabled = false;

  if (cameraSway.checked && !isExportingPng) {
    const breathe = Math.sin(frame * 0.014);
    const zoom = 1.034 + breathe * 0.012;
    const panX = (Math.sin(frame * 0.011) * 6.5 + Math.sin(frame * 0.023) * 1.5) * renderScale;
    const panY = (Math.cos(frame * 0.014) * 6.5 + Math.sin(frame * 0.019) * 1.5) * renderScale;

    targetCtx.translate(W / 2 + panX, H / 2 + panY);
    targetCtx.scale(zoom, zoom);
    targetCtx.drawImage(pCanvas, 0, vp.srcY, PW, vp.srcH, -W / 2, -H / 2, W, H);
  } else {
    targetCtx.drawImage(pCanvas, 0, vp.srcY, PW, vp.srcH, 0, 0, W, H);
  }

  targetCtx.restore();
}

function renderPixelScene() {
  const pal = palettes[paletteSelect.value] || palettes.navy;
  const mode = visualModeSelect.value;
  const subTheme = subThemeSelect.value;
  const aspect = aspectSelect.value;

  if (crossfadeState.active && !isExportingPng && crossfadeState.toMode) {
    const elapsedFade = performance.now() - crossfadeState.startTime;
    const duration = Math.max(50, crossfadeState.durationMs || getCrossfadeDurationMs());
    const rawT = Math.max(0, Math.min(1, elapsedFade / duration));
    const crossfadeAlpha = rawT * rawT * (3 - 2 * rawT);

    crossfadeBufferCtx.clearRect(0, 0, W, H);
    drawSingleVisualToTarget(
      crossfadeBufferCtx,
      crossfadeState.fromMode || mode,
      crossfadeState.fromSubTheme || subTheme,
      pal,
      aspect
    );

    ctx.save();
    ctx.drawImage(crossfadeBufferCanvas, 0, 0);
    ctx.globalAlpha = crossfadeAlpha;
    drawSingleVisualToTarget(ctx, crossfadeState.toMode, crossfadeState.toSubTheme || subTheme, pal, aspect);
    ctx.restore();

    if (rawT >= 1) {
      crossfadeState.active = false;
      crossfadeState.fromMode = null;
      crossfadeState.fromSubTheme = null;
      crossfadeState.toMode = null;
      crossfadeState.toSubTheme = null;
    }
  } else {
    drawSingleVisualToTarget(ctx, mode, subTheme, pal, aspect);
  }

  if (filmGrain.checked) {
    const tile = grainTiles[Math.floor(frame / 3) % grainTiles.length];
    ctx.save();
    for (let gx = 0; gx < W; gx += tile.width) {
      for (let gy = 0; gy < H; gy += tile.height) {
        ctx.drawImage(tile, gx, gy);
      }
    }

    const rgb = hexToRgb(pal.moonReflect);
    dustMotes.forEach(m => {
      const mx = m.nx * W;
      const my = m.ny * H;
      const mr = m.r * renderScale;
      const alpha = 0.07 + (Math.sin(frame * m.speed + m.phase) + 1) * 0.07;
      ctx.fillStyle = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(mx, my, mr, 0, Math.PI * 2);
      ctx.fill();

      if (!isExportingPng) {
        m.nx += m.vx + Math.sin(frame * 0.015 + m.phase) * 0.00016;
        m.ny += m.vy;
        if (m.ny < -0.02) {
          m.ny = 1.02;
          m.nx = Math.random();
        }
        if (m.nx < -0.02) m.nx = 1.02;
        if (m.nx > 1.02) m.nx = -0.02;
      }
    });
    ctx.restore();
  }

  const darkRatio = parseInt(darknessSlider.value, 10) / 100;
  if (darkRatio > 0) {
    const centerAlpha = Math.max(0, (darkRatio - 0.15) * 0.78);
    const edgeAlpha = Math.min(0.95, darkRatio * 1.32);

    const outerRadius = Math.max(W, H) * 0.76;
    const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.24, W / 2, H / 2, outerRadius);
    vig.addColorStop(0, `rgba(0, 0, 0, ${centerAlpha.toFixed(3)})`);
    vig.addColorStop(1, `rgba(0, 0, 0, ${edgeAlpha.toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  }
}

function buildRichWrappedLines(rawText, maxWidth) {
  const paragraphs = rawText.split('\n');
  const wrappedLines = [];

  paragraphs.forEach(p => {
    if (p.trim() === '') {
      wrappedLines.push([]);
      return;
    }

    const parts = p.split(/(\*[^*]+\*)/g).filter(Boolean);
    const wordTokens = [];

    parts.forEach(part => {
      const isHighlight = part.startsWith('*') && part.endsWith('*') && part.length > 2;
      const cleanPart = isHighlight ? part.slice(1, -1) : part;
      const subWords = cleanPart.split(' ');
      subWords.forEach((w, idx) => {
        if (w !== '') {
          wordTokens.push({ text: w, highlight: isHighlight });
        }
        if (idx < subWords.length - 1) {
          wordTokens.push({ text: ' ', highlight: isHighlight, isSpace: true });
        }
      });
    });

    let currentLine = [];
    let currentWidth = 0;

    wordTokens.forEach(tok => {
      const tokW = ctx.measureText(tok.text).width;
      if (tok.isSpace && currentLine.length === 0) return;

      if (!tok.isSpace && currentLine.length > 0 && currentWidth + tokW > maxWidth) {
        if (currentLine[currentLine.length - 1].isSpace) {
          currentLine.pop();
        }
        wrappedLines.push(currentLine);
        currentLine = [{ text: tok.text, highlight: tok.highlight, width: tokW }];
        currentWidth = tokW;
      } else {
        currentLine.push({ text: tok.text, highlight: tok.highlight, width: tokW, isSpace: tok.isSpace });
        currentWidth += tokW;
      }
    });

    if (currentLine.length > 0) {
      if (currentLine[currentLine.length - 1].isSpace) {
        currentLine.pop();
      }
      wrappedLines.push(currentLine);
    }
  });

  return wrappedLines;
}

function drawRoundedRectPath(x, y, w, h, radius) {
  const r = Math.max(0, Math.min(radius, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawRichLineGroup(lineList, groupStartY, groupLineHeight, groupFontSize, isMono, isLeft, anchorX, animMode, elapsed, staggerDelay, lineFadeDuration, loopOutAlpha, accentRgb, baseAlpha, startStepIndex = 0, charBudget = Infinity, charTracker = { count: 0 }, allowCursor = false, typingDuration = 2) {
  let nextStepIndex = startStepIndex;

  lineList.forEach((line, idx) => {
    if (line.length === 0) return;

    const stepIdx = nextStepIndex++;
    let lineAlpha = baseAlpha * loopOutAlpha;
    let offsetY = 0;

    if (animMode === 'stagger') {
      const lineStart = stepIdx * staggerDelay;
      const progress = Math.max(0, Math.min(1, (elapsed - lineStart) / lineFadeDuration));
      const eased = progress * progress * (3 - 2 * progress);

      lineAlpha *= eased;
      offsetY = (1 - eased) * 10 * renderScale;
    }

    const totalLineWidth = line.reduce((acc, seg) => acc + seg.width, 0);
    let drawX = isLeft ? anchorX : anchorX - (totalLineWidth / 2);
    const drawY = groupStartY + idx * groupLineHeight + offsetY;

    line.forEach(seg => {
      if (animMode === 'typewriter' && charTracker.count >= charBudget) {
        charTracker.count += seg.text.length;
        return;
      }

      let visibleStr = seg.text;
      let drawCursorAfter = false;

      if (animMode === 'typewriter') {
        const remaining = charBudget - charTracker.count;
        if (remaining < seg.text.length) {
          visibleStr = seg.text.slice(0, Math.max(0, remaining));
          drawCursorAfter = allowCursor && remaining >= 0;
        }
      }

      charTracker.count += seg.text.length;

      if (lineAlpha > 0.005 && visibleStr.length > 0) {
        ctx.fillStyle = seg.highlight
          ? `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${lineAlpha})`
          : `rgba(244, 246, 250, ${lineAlpha})`;

        ctx.fillText(visibleStr, drawX, drawY);
        const drawnW = ctx.measureText(visibleStr).width;
        drawX += drawnW;

        if (drawCursorAfter && elapsed < typingDuration + 0.4) {
          ctx.fillStyle = `rgba(${accentRgb.r}, ${accentRgb.g}, ${accentRgb.b}, ${lineAlpha})`;
          ctx.fillRect(drawX + 4 * renderScale, drawY - groupFontSize * 0.42, 3 * renderScale, groupFontSize * 0.84);
        }
      }
    });
  });

  return nextStepIndex;
}

function drawQuoteText() {
  const headlineRaw = showText.checked ? headlineInput.value.trim() : '';
  const quoteRaw = showText.checked ? quoteInput.value.trim() : '';
  const subtextRaw = showText.checked ? subtextInput.value.trim() : '';
  const watermark = watermarkInput.value.trim();
  const hasDivider = showDivider.checked;
  if (!headlineRaw && !quoteRaw && !subtextRaw && !watermark && !hasDivider) return;

  const pal = palettes[paletteSelect.value] || palettes.navy;
  const accentRgb = hexToRgb(pal.accentGlow);
  const isMono = fontSelect.value === 'mono';
  const isLeft = alignSelect.value === 'left';
  const isReelsRatio = aspectSelect.value === '9:16';
  const baseFontSize = Math.round(parseInt(fontSizeSlider.value, 10) * renderScale);
  const posYRatio = parseInt(posYSlider.value, 10) / 100;
  const lineSpacingMult = parseFloat(lineSpacingSlider.value);
  const animMode = isExportingPng ? 'none' : textAnimSelect.value;
  const durationSec = parseInt(durationSelect.value, 10);

  const anchorX = isLeft ? ((isReelsRatio ? 116 : 110) * renderScale) : W / 2;
  const maxWidth = isLeft
    ? ((isReelsRatio ? 772 : 860) * renderScale)
    : (isReelsRatio ? W * 0.76 : W * 0.80);

  const elapsed = (performance.now() - animStartTime) / 1000;
  const staggerDelay = 0.5;
  const lineFadeDuration = 0.9;

  let loopOutAlpha = 1;
  if (!isExportingPng && loopFadeOut.checked && (isRecording || previewLoopOnce)) {
    const fadeStart = durationSec - 1.0;
    if (elapsed > fadeStart) {
      const tOut = Math.max(0, Math.min(1, (elapsed - fadeStart) / 1.0));
      const easedOut = tOut * tOut * (3 - 2 * tOut);
      loopOutAlpha = 1 - easedOut;
    }
    if (!isRecording && previewLoopOnce && elapsed >= durationSec + 0.15) {
      previewLoopOnce = false;
    }
  }

  if (loopOutAlpha <= 0.005) return;

  ctx.save();
  ctx.imageSmoothingEnabled = true;
  ctx.textBaseline = 'middle';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
  ctx.shadowBlur = 18 * renderScale;

  const headlineFontSize = Math.max(Math.round(34 * renderScale), Math.round(baseFontSize * 1.24));
  const headlineLineHeight = Math.round(headlineFontSize * Math.max(1.22, lineSpacingMult * 0.86));
  const quoteLineHeight = Math.round(baseFontSize * lineSpacingMult);
  const subtextFontSize = Math.max(Math.round(20 * renderScale), Math.round(baseFontSize * 0.68));
  const subtextLineHeight = Math.round(subtextFontSize * Math.max(1.32, lineSpacingMult * 0.92));

  let headlineLines = [];
  if (headlineRaw) {
    ctx.font = isMono
      ? `700 ${headlineFontSize}px "Courier New", Consolas, monospace`
      : `700 ${headlineFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    headlineLines = buildRichWrappedLines(headlineRaw, maxWidth).filter(l => l.length > 0);
  }

  let quoteLines = [];
  if (quoteRaw) {
    ctx.font = isMono
      ? `500 ${baseFontSize}px "Courier New", Consolas, monospace`
      : `500 ${baseFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    quoteLines = buildRichWrappedLines(quoteRaw, maxWidth);
  }

  let subtextLines = [];
  if (subtextRaw) {
    ctx.font = isMono
      ? `400 ${subtextFontSize}px "Courier New", Consolas, monospace`
      : `400 ${subtextFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
    subtextLines = buildRichWrappedLines(subtextRaw, maxWidth).filter(l => l.length > 0);
  }

  const headlineBlockHeight = headlineLines.length * headlineLineHeight;
  const headlineGapBelow = headlineLines.length > 0 && quoteLines.length > 0
    ? Math.round(baseFontSize * 0.56)
    : (headlineLines.length > 0 && subtextLines.length > 0 ? Math.round(baseFontSize * 0.45) : 0);

  const quoteBlockHeight = quoteLines.length * quoteLineHeight;
  const subtextGapAbove = subtextLines.length > 0 && (quoteLines.length > 0 || headlineLines.length > 0)
    ? Math.round(baseFontSize * 0.52)
    : 0;
  const subtextBlockHeight = subtextLines.length * subtextLineHeight;

  const totalStackHeight = headlineBlockHeight + headlineGapBelow + quoteBlockHeight + subtextGapAbove + subtextBlockHeight;
  const stackTopY = (H * posYRatio) - (totalStackHeight / 2);

  const headlineStartY = stackTopY + (headlineLineHeight / 2);
  const quoteStartY = stackTopY + headlineBlockHeight + headlineGapBelow + (quoteLineHeight / 2);
  const subtextStartY = stackTopY + headlineBlockHeight + headlineGapBelow + quoteBlockHeight + subtextGapAbove + (subtextLineHeight / 2);

  const wmFontSize = Math.max(Math.round(18 * renderScale), Math.round(baseFontSize * 0.62));
  const hasAnyTextLine = headlineLines.length > 0 || quoteLines.length > 0 || subtextLines.length > 0;
  const wmBaseY = subtextLines.length > 0
    ? subtextStartY + (subtextLines.length - 1) * subtextLineHeight + Math.round(subtextFontSize * 1.35)
    : (quoteLines.length > 0
      ? quoteStartY + (quoteLines.length - 1) * quoteLineHeight + Math.round(baseFontSize * 1.48)
      : (headlineLines.length > 0
        ? headlineStartY + (headlineLines.length - 1) * headlineLineHeight + Math.round(headlineFontSize * 1.15)
        : (H * posYRatio)));

  if (textBackdrop.checked && (hasAnyTextLine || watermark)) {
    let boxAlpha = 0.46 * loopOutAlpha;
    if (animMode !== 'none') {
      const boxProg = Math.max(0, Math.min(1, elapsed / 0.55));
      const boxEased = boxProg * boxProg * (3 - 2 * boxProg);
      boxAlpha *= boxEased;
    }

    if (boxAlpha > 0.005) {
      const padX = Math.round(34 * renderScale);
      const padY = Math.round(28 * renderScale);
      const topBound = hasAnyTextLine ? (stackTopY - padY) : ((H * posYRatio) - padY);
      const bottomBound = watermark
        ? (wmBaseY + Math.round(wmFontSize * 0.65) + padY)
        : (stackTopY + totalStackHeight + padY);
      const boxH = Math.max(Math.round(56 * renderScale), bottomBound - topBound);

      let maxLineSpan = 0;
      [...headlineLines, ...quoteLines, ...subtextLines].forEach(line => {
        if (line.length === 0) return;
        const span = line.reduce((acc, seg) => acc + seg.width, 0);
        if (span > maxLineSpan) maxLineSpan = span;
      });

      if (watermark) {
        ctx.font = isMono
          ? `400 ${wmFontSize}px "Courier New", Consolas, monospace`
          : `400 ${wmFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
        const wmW = ctx.measureText(watermark).width;
        if (wmW > maxLineSpan) maxLineSpan = wmW;
      }

      const boxW = Math.min(W - Math.round(72 * renderScale), Math.max(Math.round(160 * renderScale), maxLineSpan + padX * 2));
      const boxX = isLeft
        ? Math.max(Math.round(36 * renderScale), anchorX - padX)
        : (W - boxW) / 2;

      ctx.save();
      ctx.shadowBlur = 0;
      ctx.fillStyle = `rgba(6, 9, 15, ${boxAlpha.toFixed(3)})`;
      ctx.strokeStyle = `rgba(235, 240, 248, ${(boxAlpha * 0.24).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, 1.5 * renderScale);
      drawRoundedRectPath(boxX, topBound, boxW, boxH, Math.round(18 * renderScale));
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  if (hasDivider) {
    let divAlpha = 0.65 * loopOutAlpha;
    let divScale = 1;

    if (animMode !== 'none') {
      const progress = Math.max(0, Math.min(1, elapsed / (lineFadeDuration * 0.85)));
      const eased = progress * progress * (3 - 2 * progress);
      divAlpha *= eased;
      divScale = 0.35 + 0.65 * eased;
    }

    if (divAlpha > 0.005) {
      const fullDivW = Math.round(baseFontSize * 1.65);
      const drawDivW = Math.round(fullDivW * divScale);
      const divH = Math.max(2, Math.round(2 * renderScale));

      let topAnchorY = (H * posYRatio) - Math.round(baseFontSize * 0.65);
      if (headlineLines.length > 0) {
        topAnchorY = stackTopY - Math.round(baseFontSize * 0.42);
      } else if (quoteLines.length > 0) {
        topAnchorY = quoteStartY - (baseFontSize * 0.45) - Math.round(baseFontSize * 0.52);
      } else if (subtextLines.length > 0) {
        topAnchorY = stackTopY - Math.round(subtextFontSize * 0.65);
      }

      const divX = isLeft ? anchorX : anchorX - (drawDivW / 2);

      ctx.save();
      ctx.globalAlpha = divAlpha;
      ctx.fillStyle = pal.moon;
      ctx.fillRect(divX, topAnchorY, drawDivW, divH);
      ctx.restore();
    }
  }

  let totalChars = 0;
  if (animMode === 'typewriter') {
    [...headlineLines, ...quoteLines, ...subtextLines].forEach(line => {
      line.forEach(seg => {
        totalChars += seg.text.length;
      });
    });
  }
  const typingDuration = Math.min(Math.max(1.8, durationSec - 2.2), Math.max(1.8, totalChars * 0.042));
  const charsToShow = animMode === 'typewriter'
    ? Math.floor(Math.min(1, elapsed / typingDuration) * totalChars)
    : Infinity;

  ctx.textAlign = 'left';
  let stepCounter = 0;
  const charTracker = { count: 0 };

  if (headlineLines.length > 0) {
    ctx.font = isMono
      ? `700 ${headlineFontSize}px "Courier New", Consolas, monospace`
      : `700 ${headlineFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

    stepCounter = drawRichLineGroup(
      headlineLines,
      headlineStartY,
      headlineLineHeight,
      headlineFontSize,
      isMono,
      isLeft,
      anchorX,
      animMode,
      elapsed,
      staggerDelay,
      lineFadeDuration,
      loopOutAlpha,
      accentRgb,
      0.98,
      stepCounter,
      charsToShow,
      charTracker,
      quoteLines.length === 0 && subtextLines.length === 0,
      typingDuration
    );
  }

  if (quoteLines.length > 0) {
    ctx.font = isMono
      ? `500 ${baseFontSize}px "Courier New", Consolas, monospace`
      : `500 ${baseFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

    stepCounter = drawRichLineGroup(
      quoteLines,
      quoteStartY,
      quoteLineHeight,
      baseFontSize,
      isMono,
      isLeft,
      anchorX,
      animMode,
      elapsed,
      staggerDelay,
      lineFadeDuration,
      loopOutAlpha,
      accentRgb,
      0.95,
      stepCounter,
      charsToShow,
      charTracker,
      subtextLines.length === 0,
      typingDuration
    );
  }

  if (subtextLines.length > 0) {
    ctx.font = isMono
      ? `400 ${subtextFontSize}px "Courier New", Consolas, monospace`
      : `400 ${subtextFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;

    stepCounter = drawRichLineGroup(
      subtextLines,
      subtextStartY,
      subtextLineHeight,
      subtextFontSize,
      isMono,
      isLeft,
      anchorX,
      animMode,
      elapsed,
      staggerDelay,
      lineFadeDuration,
      loopOutAlpha,
      accentRgb,
      0.78,
      stepCounter,
      charsToShow,
      charTracker,
      true,
      typingDuration
    );
  }

  if (watermark) {
    let wmAlpha = 0.58 * loopOutAlpha;
    let wmOffsetY = 0;

    if (animMode === 'stagger') {
      const wmStart = Math.max(0, stepCounter) * staggerDelay;
      const progress = Math.max(0, Math.min(1, (elapsed - wmStart) / lineFadeDuration));
      const eased = progress * progress * (3 - 2 * progress);
      wmAlpha *= eased;
      wmOffsetY = (1 - eased) * 8 * renderScale;
    } else if (animMode === 'typewriter') {
      const wmStart = typingDuration * 0.85;
      const progress = Math.max(0, Math.min(1, (elapsed - wmStart) / 0.7));
      wmAlpha *= progress;
    }

    if (wmAlpha > 0.005) {
      ctx.textAlign = isLeft ? 'left' : 'center';
      ctx.font = isMono
        ? `400 ${wmFontSize}px "Courier New", Consolas, monospace`
        : `400 ${wmFontSize}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`;
      ctx.fillStyle = `rgba(220, 226, 236, ${wmAlpha})`;

      const wmY = hasAnyTextLine ? wmBaseY + wmOffsetY : (H * posYRatio) + wmOffsetY;
      ctx.fillText(watermark, anchorX, wmY);
    }
  }

  ctx.restore();
}

function drawSafeZoneOverlay() {
  if (!safeZone.checked || isRecording || isExportingPng) return;

  const aspect = aspectSelect.value;
  ctx.save();
  ctx.setLineDash([14, 10]);
  ctx.lineWidth = 3;
  ctx.textAlign = 'left';

  if (aspect === '9:16') {
    ctx.fillStyle = 'rgba(235, 87, 87, 0.14)';
    ctx.fillRect(0, 0, W, 220);
    ctx.fillRect(905, 1040, 175, 480);
    ctx.fillRect(0, 1520, W, 400);

    ctx.strokeStyle = 'rgba(130, 220, 170, 0.78)';
    ctx.strokeRect(64, 224, 836, 1292);

    ctx.setLineDash([]);
    ctx.font = '600 24px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = 'rgba(130, 220, 170, 0.92)';
    ctx.fillText('SAFE ZONE REELS 9:16 (GARIS TIDAK IKUT TEREKAM)', 84, 260);

    ctx.font = '500 21px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = 'rgba(255, 160, 160, 0.85)';
    ctx.fillText('AREA TOMBOL UI KANAN', 918, 1280);
    ctx.fillText('AREA CAPTION & AUDIO BAWAH INSTAGRAM', 84, 1565);
  } else if (aspect === '4:5') {
    ctx.strokeStyle = 'rgba(130, 220, 170, 0.78)';
    ctx.strokeRect(64, 64, W - 128, H - 128);

    ctx.fillStyle = 'rgba(235, 180, 87, 0.08)';
    ctx.fillRect(0, 0, W, 135);
    ctx.fillRect(0, 1215, W, 135);

    ctx.strokeStyle = 'rgba(235, 180, 87, 0.65)';
    ctx.strokeRect(2, 135, W - 4, 1080);

    ctx.setLineDash([]);
    ctx.font = '600 23px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = 'rgba(130, 220, 170, 0.92)';
    ctx.fillText('SAFE ZONE FEED 4:5 (GARIS TIDAK IKUT TEREKAM)', 84, 105);

    ctx.font = '500 20px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = 'rgba(245, 200, 120, 0.88)';
    ctx.fillText('BATAS POTONGAN GRID PROFIL 1:1', 84, 172);
  } else {
    ctx.strokeStyle = 'rgba(130, 220, 170, 0.78)';
    ctx.strokeRect(64, 64, W - 128, H - 128);

    ctx.setLineDash([]);
    ctx.font = '600 23px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    ctx.fillStyle = 'rgba(130, 220, 170, 0.92)';
    ctx.fillText('SAFE ZONE FEED 1:1 (GARIS TIDAK IKUT TEREKAM)', 84, 105);
  }

  ctx.restore();
}

function resetTextAnimation(withLoopPreview = false) {
  animStartTime = performance.now();
  previewLoopOnce = withLoopPreview;
}

[paletteSelect, fontSelect, textAnimSelect, showDivider].forEach(el => {
  el.addEventListener('change', () => {
    activePresetKey = null;
    refreshPresetButtons();
    resetTextAnimation(false);
    saveSettings();
  });
});

[subThemeSelect, alignSelect].forEach(el => {
  el.addEventListener('change', () => {
    if (!isRecording) {
      resetTextAnimation(false);
      saveSettings();
    }
  });
});

[cameraSway, filmGrain, loopFadeOut].forEach(el => {
  el.addEventListener('change', () => {
    activePresetKey = null;
    refreshPresetButtons();
    previewLoopOnce = false;
    saveSettings();
  });
});

[autoSwapScene, textBackdrop, pixelRain, showText, safeZone, durationSelect].forEach(el => {
  el.addEventListener('change', () => {
    previewLoopOnce = false;
    saveSettings();
  });
});

[headlineInput, quoteInput, subtextInput, watermarkInput].forEach(el => {
  el.addEventListener('input', () => {
    previewLoopOnce = false;
    saveSettings();
  });
});

replayBtn.addEventListener('click', () => {
  resetTextAnimation(true);
});

pngBtn.addEventListener('click', () => {
  const wasRecording = isRecording;
  isExportingPng = true;
  applyAspectRatio(true);
  renderPixelScene();
  drawQuoteText();

  const cfg = ASPECT_CONFIGS[aspectSelect.value] || ASPECT_CONFIGS['9:16'];
  const modeTag = visualModeSelect.value === 'pixel' ? subThemeSelect.value : `${visualModeSelect.value}-${subThemeSelect.value}`;
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `cover-${modeTag}-${paletteSelect.value}-${cfg.fileTag}-hd.png`;
  a.click();

  isExportingPng = false;
  applyAspectRatio(wasRecording);
});

function animate() {
  frame++;
  renderPixelScene();
  drawQuoteText();
  drawSafeZoneOverlay();
  requestAnimationFrame(animate);
}

animate();

recordBtn.addEventListener('click', () => {
  clearMidRecordSwapState(false);
  applyAspectRatio(true);
  resetTextAnimation(false);
  isRecording = true;

  const durationSec = parseInt(durationSelect.value, 10);
  const cfg = ASPECT_CONFIGS[aspectSelect.value] || ASPECT_CONFIGS['9:16'];
  const shouldAutoSwap = autoSwapScene.checked;
  const startMode = visualModeSelect.value;
  const startSubTheme = subThemeSelect.value;
  const fadeDurationMs = getCrossfadeDurationMs();

  const nextSubTheme = getNextSubThemeInMode(startMode, startSubTheme);
  let fileTag = startMode === 'pixel' ? startSubTheme : `${startMode}-${startSubTheme}`;

  if (shouldAutoSwap && nextSubTheme !== startSubTheme) {
    originalModeBeforeSwap = startMode;
    originalSubThemeBeforeSwap = startSubTheme;
    fileTag = `${startSubTheme}-to-${nextSubTheme}`;

    swapTimerId = setTimeout(() => {
      swapTimerId = null;
      if (!isRecording) return;
      subThemeSelect.value = nextSubTheme;
      swappedMidway = true;
      triggerVisualCrossfade(startMode, startSubTheme, startMode, nextSubTheme, fadeDurationMs);
    }, (durationSec * 1000) / 2);
  }

  const videoStream = canvas.captureStream(60);
  const tracks = [...videoStream.getVideoTracks()];
  let hasAudioTrack = false;

  if (rainAudio.checked) {
    updateRainAudioState();
    if (audioDestNode && audioDestNode.stream.getAudioTracks().length > 0) {
      tracks.push(...audioDestNode.stream.getAudioTracks());
      hasAudioTrack = true;
    }
  }

  const profile = getRecorderProfile(hasAudioTrack);
  const combinedStream = new MediaStream(tracks);
  const recorderOptions = { videoBitsPerSecond: 18000000 };
  if (profile.mimeType) {
    recorderOptions.mimeType = profile.mimeType;
  }

  const recorder = new MediaRecorder(combinedStream, recorderOptions);
  const chunks = [];

  recorder.ondataavailable = e => {
    if (e.data.size > 0) chunks.push(e.data);
  };

  recorder.onstop = () => {
    isRecording = false;
    clearMidRecordSwapState(true);
    applyAspectRatio(false);

    const resolvedMime = recorder.mimeType || profile.mimeType || 'video/webm';
    const resolvedExt = resolvedMime.includes('mp4') ? 'mp4' : profile.ext;
    const blob = new Blob(chunks, { type: resolvedMime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `broll-${fileTag}-${paletteSelect.value}-${cfg.fileTag}-hd.${resolvedExt}`;
    a.click();
    URL.revokeObjectURL(url);

    recordBtn.disabled = false;
    updateCodecUiHint();
  };

  recorder.start();
  recordBtn.disabled = true;

  let secondsLeft = durationSec;
  const midpointSec = durationSec / 2;
  const getRecordBtnText = () => {
    const swapSuffix = (shouldAutoSwap && nextSubTheme !== startSubTheme)
      ? (swappedMidway ? ` · Tema 2` : ` · Ganti @${midpointSec}d`)
      : '';
    return `Merekam HD ${profile.label}... (${secondsLeft}d${swapSuffix})`;
  };

  recordBtn.textContent = getRecordBtnText();

  const timer = setInterval(() => {
    secondsLeft--;
    if (secondsLeft > 0) {
      recordBtn.textContent = getRecordBtnText();
    } else {
      clearInterval(timer);
      recorder.stop();
    }
  }, 1000);
});