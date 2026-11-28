(function () {
  const navItems = Array.from(document.querySelectorAll('.nav-item'));
  const viewPanels = Array.from(document.querySelectorAll('.view-panel'));
  const jumpButtons = Array.from(document.querySelectorAll('[data-jump]'));

  const featuredGrid = document.getElementById('featuredTemplatesGrid');
  const allTemplatesGrid = document.getElementById('allTemplatesGrid');
  const categoryTabs = Array.from(document.querySelectorAll('.filter-chip'));

  const moodTopicSelect = document.getElementById('moodTopicSelect');
  const hookStyleSelect = document.getElementById('hookStyleSelect');
  const generateCaptionSetBtn = document.getElementById('generateCaptionSetBtn');
  const generatedHookText = document.getElementById('generatedHookText');
  const generatedCaptionText = document.getElementById('generatedCaptionText');
  const generatedHashtagText = document.getElementById('generatedHashtagText');
  const applyHookToQuoteBtn = document.getElementById('applyHookToQuoteBtn');
  const copyCaptionBtn = document.getElementById('copyCaptionBtn');

  const quickPreview916Btn = document.getElementById('quickPreview916Btn');
  const previewReplayBtn = document.getElementById('previewReplayBtn');
  const previewSpecFormat = document.getElementById('previewSpecFormat');
  const previewSpecTheme = document.getElementById('previewSpecTheme');
  const previewSpecDuration = document.getElementById('previewSpecDuration');
  const previewSafeZoneToggle = document.getElementById('previewSafeZoneToggle');
  const previewRainToggle = document.getElementById('previewRainToggle');

  const aspectSelect = document.getElementById('aspectSelect');
  const visualModeSelect = document.getElementById('visualModeSelect');
  const subThemeSelect = document.getElementById('subThemeSelect');
  const paletteSelect = document.getElementById('paletteSelect');
  const safeZone = document.getElementById('safeZone');
  const rainAudio = document.getElementById('rainAudio');
  const durationSelect = document.getElementById('durationSelect');
  const quoteInput = document.getElementById('quoteInput');
  const headlineInput = document.getElementById('headlineInput');
  const replayBtn = document.getElementById('replayBtn');

  const TEMPLATES = [
    {
      id: 'tpl-cafe-night',
      title: 'Kafe Pojok Jalan Malam',
      cat: ['pixel', 'hd'],
      badge: 'Unggulan · Pixel 16-Bit',
      desc: 'Lampu hangat sudut jalan malam dengan uap kopi pelan dan nuansa tenang.',
      mode: 'pixel',
      subTheme: 'cafe',
      palette: 'navy',
      headline: 'Catatan *Malam* Ini',
      quote: 'Makin ke sini, yang dicari bukan lagi ramai, tapi pikiran yang *tenang*.',
      rain: false,
      pixelRain: false
    },
    {
      id: 'tpl-rain-room',
      title: 'Kamar Malam & Hujan Rintik',
      cat: ['pixel', 'nature'],
      badge: 'Unggulan · Pixel + Hujan',
      desc: 'Cahaya bulan menembus jendela kamar dengan rintik hujan piksel yang lembut.',
      mode: 'pixel',
      subTheme: 'room',
      palette: 'dusk',
      headline: 'Jeda *Hujan*',
      quote: 'Tidak semua hal harus selesai malam ini. Beberapa cukup *diikhlaskan*.',
      rain: true,
      pixelRain: true
    },
    {
      id: 'tpl-train-window',
      title: 'Jendela Kereta Malam',
      cat: ['pixel', 'nature'],
      badge: 'Unggulan · Perjalanan',
      desc: 'Pemandangan malam melintas pelan di balik jendela kereta dengan rintik hujan.',
      mode: 'pixel',
      subTheme: 'train',
      palette: 'navy',
      headline: 'Dalam *Perjalanan*',
      quote: 'Pelan-pelan saja. Yang penting arahnya masih *benar*.',
      rain: true,
      pixelRain: true
    },
    {
      id: 'tpl-mono-pendulum',
      title: 'Pendulum & Garis Waktu',
      cat: ['hd'],
      badge: 'HD Monochrome',
      desc: 'Gerak pendulum pelan di atas gradasi gelap monokrom untuk teks reflektif.',
      mode: 'hd_mono_grain',
      subTheme: 'pendulum_time',
      palette: 'mono',
      headline: 'Waktu *Pelan*',
      quote: 'Istirahat bukan tanda menyerah, melainkan cara menjaga api tetap *menyala*.',
      rain: false,
      pixelRain: false
    },
    {
      id: 'tpl-cinematic-lantern',
      title: 'Lentera Gantung & Sorot Cahaya',
      cat: ['hd'],
      badge: 'HD Cinematic',
      desc: 'Sorot cahaya hangat lembut dengan goyangan lentera yang menenangkan.',
      mode: 'hd_cinematic_light',
      subTheme: 'night_lantern',
      palette: 'sunset',
      headline: 'Cahaya *Kecil*',
      quote: 'Ada fase di mana kita cukup ingin *dimengerti* tanpa banyak kata.',
      rain: false,
      pixelRain: false
    },
    {
      id: 'tpl-forest-fireflies',
      title: 'Hutan Pinus & Kunang-Kunang',
      cat: ['pixel', 'nature'],
      badge: '16-Bit Alam',
      desc: 'Siluet pohon pinus di bawah langit malam dengan cahaya kunang-kunang.',
      mode: 'pixel',
      subTheme: 'forest',
      palette: 'sage',
      headline: 'Sunyi *Hutan*',
      quote: 'Jauh dari keramaian bukan berarti kesepian. Kadang itu cara kembali *utuh*.',
      rain: false,
      pixelRain: false
    }
  ];

  const CAPTION_SETS = {
    tenang: {
      soft: [
        {
          hook: 'Malam ini nggak perlu buru-buru *pulih*, cukup tarik napas pelan.',
          caption: 'Makin ke sini, kepala terasa lebih ringan saat memilih diam dan menata ulang pikiran pelan-pelan. Simpan kalau lagi butuh jeda.',
          tags: '#fyp #tiktokindonesia #malamtenang #catatankecil #refleksidiri #pixelart #broll'
        },
        {
          hook: 'Kadang yang dibutuhkan bukan jawaban cepat, cuma suasana yang *tenang*.',
          caption: 'Duduk sebentar tanpa bising membantu pikiran kembali utuh. Semoga malam ini lebih ramah buat kamu.',
          tags: '#fyp #suasanamalam #ketenangan #selfreminder #16bit #moodvideo #tiktokindo'
        }
      ],
      direct: [
        {
          hook: 'Jujur saja, yang paling dicari sekarang cuma kepala yang *tenang*.',
          caption: 'Nggak semua hal harus selesai malam ini. Beberapa cukup diikhlaskan, lalu istirahat.',
          tags: '#fyp #catatanmalam #pikiranterang #mindset #kontentiktok #tenang #tiktokindonesia'
        }
      ],
      poetic: [
        {
          hook: 'Di sela sunyi malam, pikiran akhirnya menemukan *ruangnya*.',
          caption: 'Ada damai yang baru terasa saat kita berhenti memaksa semuanya berjalan cepat.',
          tags: '#fyp #puisisingkat #malamhari #estetikmalam #pixelmood #tiktokindonesia #jeda'
        }
      ]
    },
    hujan: {
      soft: [
        {
          hook: 'Hujan jatuh tanpa tergesa, seolah tahu setiap hal punya *waktunya*.',
          caption: 'Dengar rintik hujan sebentar sambil menenangkan kepala sebelum tidur. Simpan buat teman malam hujan.',
          tags: '#fyp #suarahujan #malamhujan #rintikhujan #pixelrain #brollestetik #tiktokindo'
        },
        {
          hook: 'Rintik hujan malam ini bikin semua yang ramai di kepala jadi *melambat*.',
          caption: 'Tarik napas pelan, lepasin beban hari ini, dan biarkan malam bekerja menenangkan.',
          tags: '#fyp #hujan #suasanahujan #malamtenang #16bitpixel #tiktokindonesia #chill'
        }
      ],
      direct: [
        {
          hook: 'Kalau hari ini terasa berat, biarkan rintik hujan bantu *meredakan*.',
          caption: 'Nggak apa-apa kalau hari ini cuma sanggup bertahan pelan-pelan. Besok kita coba lagi.',
          tags: '#fyp #hujanmalam #bertahan #pengingatdiri #suasanahujan #tiktokindonesia #tenang'
        }
      ],
      poetic: [
        {
          hook: 'Setiap rintik yang jatuh membawa jeda bagi hati yang *lelah*.',
          caption: 'Hujan selalu datang membawa suasana yang bikin langkah melambat dengan sendirinya.',
          tags: '#fyp #puisihujan #malamtenang #quotesmalam #pixelart #estetik #tiktokindo'
        }
      ]
    },
    perjalanan: {
      soft: [
        {
          hook: 'Pelan-pelan saja, yang penting arahnya masih *benar*.',
          caption: 'Proses yang sunyi sering kali paling membentuk. Tetap jaga langkah dan jangan lupa istirahat.',
          tags: '#fyp #proseshidup #perjalananhidup #langkahkecil #konsisten #broll #tiktokindonesia'
        },
        {
          hook: 'Setiap perjalanan pulang selalu membawa cerita baru yang bikin *dewasa*.',
          caption: 'Nggak perlu buru-buru sampai, nikmati saja setiap fase yang sedang dilewati.',
          tags: '#fyp #perjalananpulang #malamhari #refleksi #16bit #kontentiktok #tiktokindo'
        }
      ],
      direct: [
        {
          hook: 'Jangan bandingkan prosesmu dengan *highlight* orang lain.',
          caption: 'Setiap orang punya ritme masing-masing. Fokus jaga arah dan kewarasan sendiri.',
          tags: '#fyp #mindset #proses #selfgrowth #refleksi #kontentiktok #tiktokindo'
        }
      ],
      poetic: [
        {
          hook: 'Di antara lampu jalan dan waktu yang berjalan, kita terus *bertumbuh*.',
          caption: 'Perjalanan paling jujur justru terjadi saat berjalan tanpa perlu banyak sorotan.',
          tags: '#fyp #ceritamalam #perjalanan #16bitpixel #suasanamalam #estetik #tiktokindonesia'
        }
      ]
    },
    sendiri: {
      soft: [
        {
          hook: 'Sendiri di malam hari nggak selalu sepi, kadang justru *melegakan*.',
          caption: 'Menikmati waktu sendiri membantu kita mendengar suara hati sendiri tanpa gangguan.',
          tags: '#fyp #waktusendiri #melepaskanpenat #malamtenang #tenang #brollvideo #tiktokindo'
        },
        {
          hook: 'Ada rasa nyaman yang cuma ketemu pas lagi *sendirian* dengan tenang.',
          caption: 'Cukup ditemani layar kecil, suasana malam, dan pikiran yang lagi direbahkan.',
          tags: '#fyp #alonetime #malamhari #ketenangan #estetikmalam #tiktokindonesia #mood'
        }
      ],
      direct: [
        {
          hook: 'Lingkaran makin kecil, obrolan makin singkat, tapi rasa *nyaman* makin mahal.',
          caption: 'Belajar memilih ruang dan energi yang tenang untuk diri sendiri.',
          tags: '#fyp #batasdiri #tenangjiwa #catatanhati #refleksidiri #tiktokindonesia #quotes'
        }
      ],
      poetic: [
        {
          hook: 'Dalam sunyi yang sederhana, diri sendiri terasa paling *utuh*.',
          caption: 'Ada tenang tersendiri saat kita nggak lagi berusaha menyesuaikan diri dengan segalanya.',
          tags: '#fyp #sunyi #kedamaian #quotesindonesia #malamhari #estetik #tiktokindo'
        }
      ]
    }
  };

  function switchView(viewName) {
    navItems.forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewName));
    viewPanels.forEach(panel => panel.classList.toggle('active', panel.id === `view-${viewName}`));

    if (viewName === 'preview') {
      if (aspectSelect.value !== '9:16') {
        aspectSelect.value = '9:16';
        aspectSelect.dispatchEvent(new Event('change'));
      }
      syncPreviewPanelInfo();
    }
  }

  navItems.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  jumpButtons.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.jump));
  });

  function applyTemplateToStudio(tpl, goToStudio = true) {
    if (visualModeSelect.value !== tpl.mode) {
      visualModeSelect.value = tpl.mode;
      visualModeSelect.dispatchEvent(new Event('change'));
    }

    setTimeout(() => {
      if (subThemeSelect) {
        subThemeSelect.value = tpl.subTheme;
        subThemeSelect.dispatchEvent(new Event('change'));
      }
      if (paletteSelect) {
        paletteSelect.value = tpl.palette;
        paletteSelect.dispatchEvent(new Event('change'));
      }
      if (headlineInput) {
        headlineInput.value = tpl.headline || '';
        headlineInput.dispatchEvent(new Event('input'));
      }
      if (quoteInput) {
        quoteInput.value = tpl.quote;
        quoteInput.dispatchEvent(new Event('input'));
      }
      const pixelRainEl = document.getElementById('pixelRain');
      if (pixelRainEl && tpl.mode === 'pixel') {
        pixelRainEl.checked = Boolean(tpl.pixelRain);
        pixelRainEl.dispatchEvent(new Event('change'));
      }
      if (rainAudio) {
        rainAudio.checked = Boolean(tpl.rain);
        rainAudio.dispatchEvent(new Event('change'));
      }
      syncPreviewPanelInfo();
    }, 30);

    if (goToStudio) {
      switchView('studio');
    }
  }

  function renderTemplateCards(container, list) {
    container.innerHTML = '';
    list.forEach(tpl => {
      const card = document.createElement('div');
      card.className = 'tpl-card';
      card.innerHTML = `
        <div class="tpl-top">
          <span class="tpl-title">${tpl.title}</span>
          <span class="tpl-badge">${tpl.badge}</span>
        </div>
        <p class="tpl-desc">${tpl.desc}</p>
        <button type="button" class="secondary small-btn">Gunakan Desain Ini</button>
      `;
      card.querySelector('button').addEventListener('click', () => applyTemplateToStudio(tpl, true));
      container.appendChild(card);
    });
  }

  renderTemplateCards(featuredGrid, TEMPLATES.slice(0, 3));
  renderTemplateCards(allTemplatesGrid, TEMPLATES);

  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.toggle('active', t === tab));
      const cat = tab.dataset.cat;
      const filtered = cat === 'all' ? TEMPLATES : TEMPLATES.filter(t => t.cat.includes(cat));
      renderTemplateCards(allTemplatesGrid, filtered);
    });
  });

  let lastPackKey = '';
  let lastPackIndex = -1;

  function renderCaptionPackage() {
    const topic = moodTopicSelect.value;
    const style = hookStyleSelect.value;
    const list = (CAPTION_SETS[topic] && CAPTION_SETS[topic][style]) || CAPTION_SETS.tenang.soft;
    const arr = Array.isArray(list) ? list : [list];

    const key = `${topic}:${style}`;
    let idx = 0;
    if (arr.length > 1) {
      if (key === lastPackKey) {
        idx = (lastPackIndex + 1) % arr.length;
      } else {
        idx = Math.floor(Math.random() * arr.length);
      }
    }
    lastPackKey = key;
    lastPackIndex = idx;

    const pack = arr[idx];
    generatedHookText.textContent = pack.hook;
    generatedCaptionText.textContent = pack.caption;
    generatedHashtagText.textContent = pack.tags;
  }

  function getCombinedTikTokCaption() {
    const cap = generatedCaptionText.textContent.trim();
    const tags = generatedHashtagText.textContent.trim();
    return `${cap}\n\n${tags}`.trim();
  }

  function copyTextToClipboard(text, buttonEl, doneLabel = 'Tersalin!') {
    const origLabel = buttonEl.textContent;
    const markCopied = () => {
      buttonEl.textContent = doneLabel;
      setTimeout(() => {
        buttonEl.textContent = origLabel;
      }, 1400);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(markCopied).catch(() => {
        const area = document.createElement('textarea');
        area.value = text;
        document.body.appendChild(area);
        area.select();
        document.execCommand('copy');
        document.body.removeChild(area);
        markCopied();
      });
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      markCopied();
    }
  }

  renderCaptionPackage();
  moodTopicSelect.addEventListener('change', renderCaptionPackage);
  hookStyleSelect.addEventListener('change', renderCaptionPackage);
  generateCaptionSetBtn.addEventListener('click', renderCaptionPackage);

  applyHookToQuoteBtn.addEventListener('click', () => {
    quoteInput.value = generatedHookText.textContent;
    quoteInput.dispatchEvent(new Event('input'));
    switchView('studio');
  });

  copyCaptionBtn.addEventListener('click', () => {
    copyTextToClipboard(getCombinedTikTokCaption(), copyCaptionBtn, 'Caption + Tag Tersalin!');
  });

  function syncPreviewPanelInfo() {
    const ratioLabel = aspectSelect.options[aspectSelect.selectedIndex]?.textContent.split('(')[0].trim() || '9:16';
    const modeLabel = visualModeSelect.options[visualModeSelect.selectedIndex]?.textContent.split('(')[0].trim() || 'Pixel';
    const palLabel = paletteSelect.options[paletteSelect.selectedIndex]?.textContent || '';
    const durLabel = durationSelect.options[durationSelect.selectedIndex]?.textContent || '8 Detik';

    previewSpecFormat.textContent = ratioLabel;
    previewSpecTheme.textContent = `${modeLabel} · ${palLabel}`;
    previewSpecDuration.textContent = durLabel;
    previewSafeZoneToggle.checked = safeZone.checked;
    previewRainToggle.checked = rainAudio.checked;
  }

  quickPreview916Btn.addEventListener('click', () => switchView('preview'));

  previewReplayBtn.addEventListener('click', () => {
    if (aspectSelect.value !== '9:16') {
      aspectSelect.value = '9:16';
      aspectSelect.dispatchEvent(new Event('change'));
    }
    replayBtn.click();
  });

  previewSafeZoneToggle.addEventListener('change', () => {
    safeZone.checked = previewSafeZoneToggle.checked;
    safeZone.dispatchEvent(new Event('change'));
  });

  previewRainToggle.addEventListener('change', () => {
    rainAudio.checked = previewRainToggle.checked;
    rainAudio.dispatchEvent(new Event('change'));
  });

  [aspectSelect, visualModeSelect, subThemeSelect, paletteSelect, durationSelect, safeZone, rainAudio].forEach(el => {
    el.addEventListener('change', syncPreviewPanelInfo);
  });

  syncPreviewPanelInfo();
})();