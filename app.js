(function () {
  'use strict';

  const MAPS_URL = 'https://maps.app.goo.gl/H8aeM1ZTQrM1ohBH9?g_st=ac';
  const SITE_URL = 'https://clenser.github.io/indranilwedsbidisha/';
  const WEDDING_ISO = '2027-01-26T18:00:00+05:30';

  /* ===== FILL THESE IN: anything in [brackets] is a placeholder
     and its line stays hidden on the card until the brackets are gone ===== */
  const DETAILS = {
    groomParents: { en: "Son of [Father's name] & [Mother's name]", bn: '[বাবার নাম] ও [মায়ের নাম]-এর পুত্র' },
    brideParents: { en: "Daughter of [Father's name] & [Mother's name]", bn: '[বাবার নাম] ও [মায়ের নাম]-এর কন্যা' },
    bibahoTime: { en: '[Start time]', bn: '[শুরুর সময়]' },
    receptionTime: { en: '[Start time]', bn: '[শুরুর সময়]' }
  };

  const isFilled = (text) => !text.includes('[');

  const EVENTS = [
    {
      id: 'bibaho',
      time: DETAILS.bibahoTime,
      dayNum: '26',
      monthEn: 'JAN 2027',
      monthBn: 'জানুয়ারি ২০২৭',
      weekdayEn: 'Tuesday',
      weekdayBn: 'মঙ্গলবার',
      bnTitle: 'শুভ বিবাহ',
      enTitle: 'Shubho Bibaho',
      descEn: 'Sacred Bengali wedding — Bor Boron, Saat Paak, Shubho Drishti, Mala Bodol, Sindoor Daan & festive Pritibhoj.',
      descBn: 'বরবরণ, সাত পাক, শুভদৃষ্টি, মালাবদল, সিঁদুরদান ও প্রীতিভোজে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।',
      ritualsEn: [
        'Bor Boron & Sankhadhwani — Welcoming the Groom',
        'Saat Paak & Shubho Drishti — Seven Sacred Circles',
        'Mala Bodol & Sindoor Daan — Sacred Union',
        'Pritibhoj — Traditional Bengali Wedding Feast'
      ],
      ritualsBn: [
        'বরবরণ ও শঙ্খধ্বনি — বরের শুভ আগমন',
        'সাত পাক ও শুভদৃষ্টি — মাঙ্গলিক দর্শন',
        'মালাবদল ও সিঁদুরদান — শুভ পরিণয়',
        'প্রীতিভোজ — সাদর মধ্যাহ্ন ও নৈশভোজ'
      ],
      badge: 'topor'
    },
    {
      id: 'reception',
      time: DETAILS.receptionTime,
      dayNum: '28',
      monthEn: 'JAN 2027',
      monthBn: 'জানুয়ারি ২০২৭',
      weekdayEn: 'Thursday',
      weekdayBn: 'বৃহস্পতিবার',
      bnTitle: 'বউভাত ও প্রীতিভোজ',
      enTitle: 'Reception (Bou Bhaat)',
      descEn: 'An evening of warmth, shehnai melodies, joyful adda, and an authentic Bengali reception feast.',
      descBn: 'নবদম্পতিকে আশীর্বাদ ও আনন্দঘন সান্ধ্যকালীন প্রীতিভোজে আপনাকে সাদর আমন্ত্রণ।',
      ritualsEn: [
        'Ashirbaad & Warm Welcome — Evening Reception',
        'Shehnai Melodies & Family Adda',
        'Bou Bhaat Pritibhoj — Grand Bengali Dinner'
      ],
      ritualsBn: [
        'নববধূ বরণ ও আশীর্বাদ — সান্ধ্যকালীন অভ্যর্থনা',
        'সানাইয়ের সুর ও আনন্দমুখর আড্ডা',
        'বউভাত প্রীতিভোজ — ঐতিহ্যবাহী নৈশভোজ'
      ],
      badge: 'shankha'
    }
  ];

  const BLESSING_PRESETS = [
    { id: 'joy', en: '✨ Eternal Joy', bn: '✨ চিরসুখী হও' },
    { id: 'love', en: '💐 Shubho Bibaho', bn: '💐 শুভ বিবাহ' },
    { id: 'bless', en: '🪔 Warm Ashirbaad', bn: '🪔 স্নেহাশিস' },
    { id: 'together', en: '🤍 Forever Together', bn: '🤍 চিরসাথী' }
  ];

  const I18N = {
    en: {
      gateSub: 'Shubho Bibaho Invitation',
      gateSealOpen: 'Open',
      gateCouple: 'Indranil & Bidisha',
      gateDates: '26 & 28 January 2027',
      gateOpenBtn: 'Open Invitation',
      gateSwipeHint: 'Tap or swipe to part the betel leaves',
      topBrand: 'Indranil & Bidisha',
      invocation: '॥ ওঁ শ্রীশ্রী প্রজাপতয়ে নমঃ ॥',
      shubhoBibaho: 'Shubho Bibaho',
      saveTheDateBadge: 'Save The Auspicious Dates',
      salutation: 'Cordial Invitation',
      introBlessing: 'With the divine blessings of our elders and ancestors, we joyfully invite you and your family to grace the sacred union of',
      groomParents: DETAILS.groomParents.en,
      brideParents: DETAILS.brideParents.en,
      groomName: 'Indranil',
      brideName: 'Bidisha',
      wedsWord: '&',
      weddingDateTitle: 'Shubho Bibaho',
      mainDateLine: 'Tuesday, 26 January 2027',
      bnMonthLine: 'মাঘ ১৪৩৩ বঙ্গাব্দ',
      days: 'Days', hours: 'Hours', mins: 'Mins', secs: 'Secs',
      saveCalendar: 'Save to Calendar',
      shareInvite: 'Share Invite',
      ritualKicker: 'Two Days of Celebration',
      ritualHeading: 'Biye & Bou Bhaat',
      diyaPrompt: 'Tap the Pradeep to Light an Auspicious Diya',
      diyaLitText: 'Shubho Ashirbaad — May Their Journey Shine Forever',
      blessingKicker: 'Send Your Ashirbaad',
      sendBlessingBtn: 'Shower Blessings',
      ritualsToggle: 'View Ceremony Rituals',
      eventsKicker: 'Celebrations',
      eventsTitle: 'Wedding Schedule',
      venueKicker: 'Where We Celebrate',
      venueTitle: 'Venue & Directions',
      bothVenueTag: 'Biye & Reception Venue',
      venueCardHeading: 'Wedding & Reception Location',
      venueCardSub: 'Both the Shubho Bibaho (26 Jan) and Reception (28 Jan) will be celebrated at the same venue. Tap below for live navigation.',
      openMaps: 'Open in Google Maps',
      copyLink: 'Copy Link',
      withWarmRegards: 'With Warm Regards',
      closingCouple: 'The Families of Indranil & Bidisha',
      closingNote: 'We eagerly await your gracious presence to bless this new beginning.',
      replayGate: 'Replay Shubho Drishti Opening',
      navHome: 'Invite', navEvents: 'Events', navVenue: 'Venue'
    },
    bn: {
      gateSub: 'শুভ বিবাহ আমন্ত্রণপত্র',
      gateSealOpen: 'খুলুন',
      gateCouple: 'ইন্দ্রনীল ও বিদিশা',
      gateDates: '২৬ ও ২৮ জানুয়ারি ২০২৭',
      gateOpenBtn: 'আমন্ত্রণপত্র খুলুন',
      gateSwipeHint: 'পানপাতা সরাতে ট্যাপ বা সোয়াইপ করুন',
      topBrand: 'ইন্দ্রনীল ও বিদিশা',
      invocation: '॥ ওঁ শ্রীশ্রী প্রজাপতয়ে নমঃ ॥',
      shubhoBibaho: 'শুভ বিবাহ আমন্ত্রণপত্র',
      saveTheDateBadge: 'শুভ দিনগুলি মনে রাখুন',
      salutation: 'সুধী, সাদর নিমন্ত্রণ',
      introBlessing: 'গুরুজনদের আশীর্বাদ ও ঈশ্বরের কৃপায় শুভ বিবাহ ও প্রীতিভোজ অনুষ্ঠানে আপনি সপরিবারে উপস্থিত থেকে আশীর্বাদ করবেন—এই আমাদের একান্ত অনুরোধ।',
      groomParents: DETAILS.groomParents.bn,
      brideParents: DETAILS.brideParents.bn,
      groomName: 'ইন্দ্রনীল',
      brideName: 'বিদিশা',
      wedsWord: 'ও',
      weddingDateTitle: 'শুভ বিবাহ',
      mainDateLine: 'মঙ্গলবার, ২৬ জানুয়ারি ২০২৭',
      bnMonthLine: 'মাঘ ১৪৩৩ বঙ্গাব্দ',
      days: 'দিন', hours: 'ঘণ্টা', mins: 'মিনিট', secs: 'সেকেন্ড',
      saveCalendar: 'ক্যালেন্ডারে সেভ',
      shareInvite: 'শেয়ার করুন',
      ritualKicker: 'আনন্দ উৎসবের দুই দিন',
      ritualHeading: 'শুভ বিবাহ ও বউভাত',
      diyaPrompt: 'শুভ প্রদীপ জ্বালাতে ট্যাপ করুন',
      diyaLitText: 'শুভ আশীর্বাদ — নবদম্পতির জীবন আলোয় ভরে উঠুক',
      blessingKicker: 'নবদম্পতিকে আশীর্বাদ পাঠান',
      sendBlessingBtn: 'আশীর্বাদ ও পুষ্পবৃষ্টি',
      ritualsToggle: 'অনুষ্ঠানের বিস্তারিত দেখুন',
      eventsKicker: 'মাঙ্গলিক অনুষ্ঠানসূচি',
      eventsTitle: 'অনুষ্ঠানের তারিখ',
      venueKicker: 'অনুষ্ঠানস্থল',
      venueTitle: 'স্থান ও পথনির্দেশ',
      bothVenueTag: 'বিবাহ ও বউভাতের স্থান',
      venueCardHeading: 'বিবাহ ও প্রীতিভোজ স্থল',
      venueCardSub: 'শুভ বিবাহ (২৬ জানুয়ারি) এবং বউভাত (২৮ জানুয়ারি) উভয় অনুষ্ঠানই একই স্থানে অনুষ্ঠিত হবে। পথনির্দেশের জন্য নিচে ট্যাপ করুন।',
      openMaps: 'গুগল ম্যাপে দেখুন',
      copyLink: 'লিঙ্ক কপি',
      withWarmRegards: 'বিনীত নিবেদক',
      closingCouple: 'ইন্দ্রনীল ও বিদিশার পরিবারবর্গ',
      closingNote: 'নবদম্পতিকে আশীর্বাদ করতে আপনার সপরিবার উপস্থিতি একান্ত কাম্য।',
      replayGate: 'শুভদৃষ্টি পর্দা আবার দেখুন',
      navHome: 'আমন্ত্রণ', navEvents: 'অনুষ্ঠান', navVenue: 'স্থান'
    }
  };

  let lang = 'bn';
  try { const saved = localStorage.getItem('ib_lang'); if (saved === 'en' || saved === 'bn') lang = saved; } catch (e) {}
  let diyaLit = false;
  let selectedBlessing = BLESSING_PRESETS[0].id;
  let blessingCount = parseInt(localStorage.getItem('ib_blessing_count') || '108', 10);
  if (Number.isNaN(blessingCount) || blessingCount < 108) blessingCount = 108;

  /* ========================
     TOAST & CLIPBOARD
  ======================== */
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (e) {
      showToast('Unable to copy automatically');
    }
    document.body.removeChild(ta);
  }

  /* ========================
     WEB AUDIO API + REAL-TIME BEAT ANALYSER
  ======================== */
  const bgMusic = document.getElementById('weddingMusic');
  const eqBarsEl = document.getElementById('soundIconOn');
  const eqSpans = eqBarsEl ? eqBarsEl.querySelectorAll('span') : [];
  let soundPlaying = false;
  let audioCtx = null;
  let analyser = null;
  let freqData = null;
  let audioConnected = false;
  let liveEnergy = 0;

  function initAudioAnalyser() {
    if (audioConnected || !bgMusic) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const source = audioCtx.createMediaElementSource(bgMusic);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 128;
      analyser.smoothingTimeConstant = 0.76;
      source.connect(analyser);
      analyser.connect(audioCtx.destination);
      freqData = new Uint8Array(analyser.frequencyBinCount);
      audioConnected = true;
    } catch (e) {
      analyser = null;
      if (eqBarsEl) eqBarsEl.classList.add('fallback-anim');
    }
  }

  function updateSoundIcons() {
    if (eqBarsEl) eqBarsEl.classList.toggle('hidden', !soundPlaying);
    const offEl = document.getElementById('soundIconOff');
    if (offEl) offEl.classList.toggle('hidden', soundPlaying);
  }

  function playWeddingMusic() {
    if (!bgMusic) return;
    initAudioAnalyser();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    bgMusic.volume = 0.88;
    const p = bgMusic.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        soundPlaying = true;
        updateSoundIcons();
      }).catch(() => {
        soundPlaying = false;
        updateSoundIcons();
      });
    } else {
      soundPlaying = !bgMusic.paused;
      updateSoundIcons();
    }
  }

  function pauseWeddingMusic() {
    if (!bgMusic) return;
    bgMusic.pause();
    soundPlaying = false;
    liveEnergy = 0;
    document.documentElement.style.setProperty('--audio-glow', '0');
    updateSoundIcons();
  }

  if (bgMusic) {
    bgMusic.addEventListener('play', () => { soundPlaying = true; updateSoundIcons(); });
    bgMusic.addEventListener('pause', () => {
      soundPlaying = false;
      liveEnergy = 0;
      document.documentElement.style.setProperty('--audio-glow', '0');
      updateSoundIcons();
    });
  }

  function sampleAudioEnergy() {
    if (!soundPlaying) {
      liveEnergy *= 0.9;
      return liveEnergy;
    }
    if (analyser && freqData) {
      analyser.getByteFrequencyData(freqData);
      let sum = 0;
      const bins = Math.min(20, freqData.length);
      for (let i = 0; i < bins; i++) sum += freqData[i];
      const norm = Math.min(1, (sum / (bins * 255)) * 1.55);
      liveEnergy += (norm - liveEnergy) * 0.28;

      const indices = [2, 6, 12, 20];
      for (let i = 0; i < eqSpans.length; i++) {
        const val = freqData[indices[i]] || 0;
        const scale = Math.max(0.24, Math.min(1, (val / 255) * 1.3));
        eqSpans[i].style.transform = 'scaleY(' + scale.toFixed(2) + ')';
      }
    } else {
      const t = performance.now() * 0.004;
      liveEnergy = 0.28 + 0.22 * Math.abs(Math.sin(t));
    }
    document.documentElement.style.setProperty('--audio-glow', liveEnergy.toFixed(3));
    return liveEnergy;
  }

  /* ========================
     THREE.JS WEBGL 3D SCENE (LANTERNS + SACRED LIGHT RIBBON + 3D PETALS + STARDUST)
  ======================== */
  let gateOpenState = false;
  let trigger3DPetalShower = function () {};
  let pointerTiltX = 0;
  let pointerTiltY = 0;

  function initThreeScene() {
    if (typeof THREE === 'undefined') return;
    const canvas = document.getElementById('webglCanvas');
    if (!canvas) return;

    let renderer;
    try {
      const isSmallScreen = window.innerWidth < 640;
      renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: !isSmallScreen, powerPreference: 'default' });
    } catch (e) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(0, 0, 14);

    function resizeThree() {
      const w = window.innerWidth >= 640 ? window.innerWidth : Math.min(window.innerWidth, 440);
      const h = window.innerHeight;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resizeThree();
    window.addEventListener('resize', resizeThree);

    scene.add(new THREE.AmbientLight(0xffe7b8, 0.5));
    const keyLight = new THREE.PointLight(0xffdca8, 0.5, 48);
    keyLight.position.set(4, 6, 12);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xd92638, 0.35, 42);
    rimLight.position.set(-5, -4, 8);
    scene.add(rimLight);

    function makeGlowTexture(innerColor, outerColor) {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(32, 32, 2, 32, 32, 30);
      grad.addColorStop(0, innerColor);
      grad.addColorStop(0.45, outerColor);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }
    const goldGlowTex = makeGlowTexture('rgba(255, 246, 200, 1)', 'rgba(251, 191, 36, 0.45)');

    // 1. 3D Swirling Sacred Golden Light Spiral Ribbon
    const spiralCount = 60;
    const spiralPos = new Float32Array(spiralCount * 3);
    for (let i = 0; i < spiralCount; i++) {
      const t = (i / spiralCount) * Math.PI * 5;
      spiralPos[i * 3] = Math.cos(t) * (2.6 + Math.sin(t * 0.5) * 0.8);
      spiralPos[i * 3 + 1] = (i / spiralCount - 0.5) * 16;
      spiralPos[i * 3 + 2] = Math.sin(t) * 2.4 - 4;
    }
    const spiralGeo = new THREE.BufferGeometry();
    spiralGeo.setAttribute('position', new THREE.BufferAttribute(spiralPos, 3));
    const spiralMat = new THREE.PointsMaterial({
      map: goldGlowTex,
      color: 0xffe49e,
      size: 0.44,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sacredSpiral = new THREE.Points(spiralGeo, spiralMat);
    scene.add(sacredSpiral);

    // 2. 3D Glowing Sky Lanterns (Akash Prodeep) with Golden Rim Rings
    const lanterns = [];
    // Keep lanterns near the left/right edges so they never sit behind the text.
    function lanternX(z, side) {
      const halfW = Math.tan((camera.fov * Math.PI) / 360) * (camera.position.z - z) * camera.aspect;
      return side * halfW * (0.88 + Math.random() * 0.1);
    }
    const lanternGeo = new THREE.CylinderGeometry(0.35, 0.22, 0.72, 14, 1, false);
    const rimGeo = new THREE.TorusGeometry(0.22, 0.025, 6, 16);
    const coreGeo = new THREE.SphereGeometry(0.12, 8, 8);
    const spriteMatBase = new THREE.SpriteMaterial({
      map: goldGlowTex,
      color: 0xffd166,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    for (let i = 0; i < 9; i++) {
      const group = new THREE.Group();
      const shellMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xc9752a : 0xb8601f,
        transparent: true,
        opacity: 0.42
      });
      const shell = new THREE.Mesh(lanternGeo, shellMat);
      const rim = new THREE.Mesh(rimGeo, new THREE.MeshBasicMaterial({ color: 0xd4a644, transparent: true, opacity: 0.6 }));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -0.35;
      const core = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xf3c987, transparent: true, opacity: 0.6 }));
      core.position.y = -0.2;
      const halo = new THREE.Sprite(spriteMatBase.clone());
      halo.scale.set(2.0, 2.0, 1);
      halo.position.y = -0.1;

      group.add(shell, rim, core, halo);
      const depth = -12 + Math.random() * 10;
      const side = i % 2 === 0 ? -1 : 1;
      group.position.set(lanternX(depth, side), (Math.random() - 0.5) * 18, depth);
      const sc = 0.4 + Math.random() * 0.3;
      group.scale.setScalar(sc);
      group.userData = {
        speedY: 0.009 + Math.random() * 0.013,
        phase: Math.random() * Math.PI * 2,
        swayAmp: 0.004 + Math.random() * 0.006,
        side: side,
        shellMat: shellMat,
        halo: halo
      };
      scene.add(group);
      lanterns.push(group);
    }

    // 3. 3D Curved Marigold, Rose & Jasmine Petals
    const petalShape = new THREE.Shape();
    petalShape.moveTo(0, -0.24);
    petalShape.bezierCurveTo(0.24, -0.13, 0.22, 0.17, 0, 0.26);
    petalShape.bezierCurveTo(-0.22, 0.17, -0.24, -0.13, 0, -0.24);
    const petalGeo = new THREE.ShapeGeometry(petalShape, 6);
    const petalColors = [0xff8c00, 0xffb703, 0xd62839, 0xfff8e7];

    const petals3D = [];
    function spawn3DPetal(fromTop) {
      const mat = new THREE.MeshStandardMaterial({
        color: petalColors[Math.floor(Math.random() * petalColors.length)],
        roughness: 0.45,
        metalness: 0.1,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.9
      });
      const mesh = new THREE.Mesh(petalGeo, mat);
      mesh.position.set(
        (Math.random() - 0.5) * 11,
        fromTop ? (9 + Math.random() * 6) : ((Math.random() - 0.5) * 18),
        -5 + Math.random() * 8
      );
      mesh.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      const sc = 0.72 + Math.random() * 0.85;
      mesh.scale.setScalar(sc);
      mesh.userData = {
        vy: 0.022 + Math.random() * 0.034,
        vx: (Math.random() - 0.5) * 0.018,
        rx: (Math.random() - 0.5) * 0.055,
        ry: (Math.random() - 0.5) * 0.055,
        rz: (Math.random() - 0.5) * 0.03,
        phase: Math.random() * Math.PI * 2,
        transient: fromTop
      };
      scene.add(mesh);
      petals3D.push(mesh);
    }

    for (let i = 0; i < 22; i++) spawn3DPetal(false);

    trigger3DPetalShower = function (count) {
      for (let i = 0; i < count; i++) spawn3DPetal(true);
      while (petals3D.length > 60) {
        const old = petals3D.shift();
        scene.remove(old);
        if (old.material) old.material.dispose();
      }
    };

    // 4. Rising Golden Ember Field
    const starCount = 70;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 14;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPos[i * 3 + 2] = -9 + Math.random() * 16;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      map: goldGlowTex,
      color: 0xfae094,
      size: 0.3,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    scene.add(new THREE.Points(starGeo, starMat));

    let clock = 0;
    function renderThree() {
      clock += 0.016;
      const energy = sampleAudioEnergy();

      const scrollNorm = (window.scrollY || 0) / Math.max(document.body.scrollHeight - window.innerHeight, 1);
      const targetCamX = pointerTiltX * 1.25;
      const targetCamY = -scrollNorm * 2.8 + pointerTiltY * 0.75;
      camera.position.x += (targetCamX - camera.position.x) * 0.05;
      camera.position.y += (targetCamY - camera.position.y) * 0.05;
      camera.lookAt(0, camera.position.y * 0.45, 0);

      // Rotate sacred golden light spiral gently with audio energy
      sacredSpiral.rotation.y = clock * 0.22 + scrollNorm * 2.2;
      spiralMat.size = 0.36 + energy * 0.22;
      spiralMat.opacity = 0.32 + energy * 0.3;

      for (let i = 0; i < lanterns.length; i++) {
        const l = lanterns[i];
        const ud = l.userData;
        l.position.y += ud.speedY + energy * 0.009;
        l.position.x += Math.sin(clock + ud.phase) * ud.swayAmp;
        l.rotation.z = Math.sin(clock * 0.8 + ud.phase) * 0.08;
        ud.shellMat.opacity = 0.4 + energy * 0.2;
        const hScale = 1.6 + energy * 0.6;
        ud.halo.scale.set(hScale, hScale, 1);
        if (l.position.y > 10.5) {
          l.position.y = -10.5;
          l.position.x = lanternX(l.position.z, ud.side);
        }
      }

      for (let i = petals3D.length - 1; i >= 0; i--) {
        const p = petals3D[i];
        const ud = p.userData;
        p.position.y -= ud.vy;
        p.position.x += ud.vx + Math.sin(clock * 1.4 + ud.phase) * 0.014;
        p.rotation.x += ud.rx;
        p.rotation.y += ud.ry;
        p.rotation.z += ud.rz;
        if (p.position.y < -10.5) {
          if (ud.transient) {
            scene.remove(p);
            if (p.material) p.material.dispose();
            petals3D.splice(i, 1);
          } else {
            p.position.y = 10.5;
            p.position.x = (Math.random() - 0.5) * 11;
          }
        }
      }

      const posArr = starGeo.attributes.position.array;
      for (let i = 0; i < starCount; i++) {
        posArr[i * 3 + 1] += 0.011 + energy * 0.02;
        if (posArr[i * 3 + 1] > 10) posArr[i * 3 + 1] = -10;
      }
      starGeo.attributes.position.needsUpdate = true;
      starMat.size = 0.28 + energy * 0.2;
      starMat.opacity = 0.42 + energy * 0.28;

      try {
        renderer.render(scene, camera);
      } catch (err) {
        canvas.style.display = 'none';
        return; // stop the loop if the GPU fails, never break the page
      }
      requestAnimationFrame(renderThree);
    }
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); canvas.style.display = 'none'; });
    renderThree();
  }

  /* ========================
     FOREGROUND TAP-SPARKLE CANVAS
  ======================== */
  const sparkCanvas = document.getElementById('sparkCanvas');
  const sCtx = sparkCanvas ? sparkCanvas.getContext('2d') : null;
  const sparks = [];

  function resizeSparkCanvas() {
    if (!sparkCanvas) return;
    const rect = sparkCanvas.getBoundingClientRect();
    sparkCanvas.width = Math.max(rect.width, 320);
    sparkCanvas.height = window.innerHeight;
  }

  function spawnTouchSparks(clientX, clientY, count) {
    if (!sparkCanvas) return;
    const rect = sparkCanvas.getBoundingClientRect();
    const cx = clientX - rect.left;
    const cy = clientY - rect.top;
    if (cx < 0 || cx > rect.width) return;
    const n = count || 10;
    for (let i = 0; i < n; i++) {
      const ang = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.5;
      const spd = 0.9 + Math.random() * 2.4;
      sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 0.6,
        size: 1.6 + Math.random() * 2.4,
        life: 1
      });
    }
  }

  function animateSparks() {
    if (sCtx && sparkCanvas) {
      sCtx.clearRect(0, 0, sparkCanvas.width, sparkCanvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.035;
        s.life -= 0.03;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        sCtx.save();
        sCtx.globalAlpha = s.life;
        sCtx.fillStyle = '#fae094';
        sCtx.beginPath();
        sCtx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
        sCtx.fill();
        sCtx.restore();
      }
    }
    requestAnimationFrame(animateSparks);
  }

  function burstCelebration() {
    trigger3DPetalShower(28);
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 65,
        spread: 78,
        origin: { y: 0.52 },
        colors: ['#f59e0b', '#fbbf24', '#dc2626', '#fffbeb', '#15803d']
      });
    }
  }

  /* ========================
     GSAP CHOREOGRAPHY
  ======================== */
  const hasGSAP = typeof gsap !== 'undefined';
  if (hasGSAP && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);
  }

  function initGateIdleMotion() {
    if (!hasGSAP) return;
    gsap.to('.paan-leaf-left', { rotation: 2.2, y: -4, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    gsap.to('.paan-leaf-right', { rotation: -2.2, y: -4, duration: 2.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
  }

  let gateHideTimer = null;
  function openGate() {
    if (gateOpenState) return;
    gateOpenState = true;
    const gate = document.getElementById('introGate');
    try { playWeddingMusic(); } catch (err) {}
    try { burstCelebration(); } catch (err) {}
    // Safety net: whatever happens with animations, the gate always goes away.
    clearTimeout(gateHideTimer);
    gateHideTimer = setTimeout(() => {
      if (gateOpenState) { gate.classList.add('is-hidden'); gate.style.opacity = '0'; }
    }, 3000);

    if (hasGSAP) {
      gsap.killTweensOf(['.paan-leaf-left', '.paan-leaf-right', '.gate-center']);
      const tl = gsap.timeline({
        onComplete: () => gate.classList.add('is-hidden')
      });
      gsap.set(['.paan-leaf-left', '.paan-leaf-right', '.curtain-left', '.curtain-right', '.gate-center'], { force3D: true });
      tl.to('.paan-leaf-left', { x: -120, y: -10, rotation: -32, opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
        .to('.paan-leaf-right', { x: 120, y: -10, rotation: 32, opacity: 0, duration: 1.1, ease: 'power2.inOut' }, 0)
        .to('.gate-center', { scale: 1.04, opacity: 0, duration: 0.8, ease: 'sine.inOut' }, 0.15)
        .to('.curtain-left', { rotationY: -100, transformPerspective: 1100, transformOrigin: 'left center', duration: 1.5, ease: 'power2.inOut' }, 0.3)
        .to('.curtain-right', { rotationY: 100, transformPerspective: 1100, transformOrigin: 'right center', duration: 1.5, ease: 'power2.inOut' }, 0.3)
        .to(gate, { opacity: 0, duration: 0.6, ease: 'sine.inOut' }, 1.25)
        .fromTo('.hero-stagger', { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, 1.0);
    } else {
      gate.classList.add('is-hidden');
    }
  }

  function replayGate() {
    gateOpenState = false;
    clearTimeout(gateHideTimer);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const gate = document.getElementById('introGate');
    gate.classList.remove('is-hidden');
    gate.style.opacity = '';
    if (hasGSAP) {
      gsap.set(gate, { opacity: 1 });
      gsap.set(['.curtain-left', '.curtain-right'], { xPercent: 0, rotationY: 0 });
      gsap.set('.gate-center', { scale: 1, opacity: 1, rotationX: 0, rotationY: 0 });
      gsap.set(['.paan-leaf-left', '.paan-leaf-right'], { x: 0, rotation: 0, opacity: 1 });
      initGateIdleMotion();
    }
  }

  function initScrollAnimations() {
    if (hasGSAP && typeof ScrollTrigger !== 'undefined') {
      document.querySelectorAll('.gsap-reveal').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 36, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: sec, start: 'top 86%', once: true }
          }
        );
      });

      const ritualImg = document.getElementById('ritualParallaxImg');
      if (ritualImg) {
        gsap.fromTo(
          ritualImg,
          { y: -20 },
          {
            y: 20,
            ease: 'none',
            scrollTrigger: { trigger: ritualImg.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
          }
        );
      }
    }
  }

  /* ========================
     INTERACTIVE 3D FOIL GLARE CARDS
  ======================== */
  function attachGlareHandlers() {
    document.querySelectorAll('.glare-card').forEach((card) => {
      if (card.dataset.glareBound) return;
      card.dataset.glareBound = '1';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        const rx = ((y - 50) / 50) * -6;
        const ry = ((x - 50) / 50) * 6;
        card.style.setProperty('--mx', x.toFixed(1) + '%');
        card.style.setProperty('--my', y.toFixed(1) + '%');
        card.style.setProperty('--glare-op', '1');
        card.style.transform = `perspective(720px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--glare-op', '0');
        card.style.transform = 'perspective(720px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  /* ========================
     RENDER LANGUAGE & EDITORIAL EVENT CARDS
  ======================== */
  function renderLanguage() {
    const dict = I18N[lang];
    const displayKeys = new Set(['groomName', 'brideName', 'ritualHeading', 'eventsTitle', 'venueTitle', 'venueCardHeading', 'closingCouple']);
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
        if (key === 'groomParents' || key === 'brideParents') el.style.display = isFilled(dict[key]) ? '' : 'none';
        if (lang === 'bn') {
          el.classList.add('font-bn');
          el.classList.remove('font-display');
        } else {
          if (key !== 'invocation' && key !== 'salutation' && key !== 'bnMonthLine') {
            el.classList.remove('font-bn');
          }
          if (displayKeys.has(key)) {
            el.classList.add('font-display');
          }
        }
      }
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-bn-opt').forEach((o) => {
      o.style.color = lang === 'bn' ? 'var(--accent-gold-bright)' : 'var(--text-muted)';
      o.style.opacity = lang === 'bn' ? '1' : '0.65';
      o.style.fontWeight = lang === 'bn' ? '700' : '500';
    });
    document.querySelectorAll('.lang-en-opt').forEach((o) => {
      o.style.color = lang === 'en' ? 'var(--accent-gold-bright)' : 'var(--text-muted)';
      o.style.opacity = lang === 'en' ? '1' : '0.65';
      o.style.fontWeight = lang === 'en' ? '700' : '500';
    });
    ['cdDays', 'cdHours', 'cdMins', 'cdSecs'].forEach((id) => {
      const cdEl = document.getElementById(id);
      if (cdEl) cdEl.classList.toggle('font-bn', lang === 'bn');
    });
    const diyaLabel = document.getElementById('diyaStatusLabel');
    if (diyaLabel) diyaLabel.textContent = diyaLit ? dict.diyaLitText : dict.diyaPrompt;
    renderBlessings();
    renderEvents();
  }

  function renderBlessings() {
    const chipsEl = document.getElementById('blessingChips');
    const countEl = document.getElementById('blessingCountBadge');
    if (countEl) {
      countEl.textContent = lang === 'bn'
        ? String(blessingCount).replace(/[0-9]/g, (c) => '০১২৩৪৫৬৭৮৯'[c])
        : String(blessingCount);
    }
    if (!chipsEl) return;
    chipsEl.innerHTML = BLESSING_PRESETS.map((b) => {
      const active = b.id === selectedBlessing ? 'active' : '';
      const label = lang === 'bn' ? b.bn : b.en;
      return `<button type="button" class="blessing-chip ${active} ${lang === 'bn' ? 'font-bn' : ''}" data-blessing-id="${b.id}">${label}</button>`;
    }).join('');
    chipsEl.querySelectorAll('[data-blessing-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedBlessing = btn.getAttribute('data-blessing-id');
        renderBlessings();
      });
    });
  }

  function renderEvents() {
    const container = document.getElementById('eventsList');
    if (!container) return;
    const dict = I18N[lang];
    container.innerHTML = EVENTS.map((ev, idx) => {
      const title = lang === 'bn' ? ev.bnTitle : ev.enTitle;
      const subtitle = lang === 'bn' ? ev.enTitle : ev.bnTitle;
      const monthStr = lang === 'bn' ? ev.monthBn : ev.monthEn;
      const weekdayStr = lang === 'bn' ? ev.weekdayBn : ev.weekdayEn;
      const desc = lang === 'bn' ? ev.descBn : ev.descEn;
      const rituals = lang === 'bn' ? ev.ritualsBn : ev.ritualsEn;
      const connector = idx === 0 ? '<div class="timeline-track" aria-hidden="true"></div>' : '';

      return `
        <div class="heritage-card glare-card foil-sweep rounded-2xl p-4" data-event-card="${ev.id}">
          <div class="glare-layer"></div>
          <div class="relative z-10 flex items-stretch gap-3.5">
            <!-- Embossed Gold Editorial Date Monolith -->
            <div class="w-24 shrink-0 rounded-xl border flex flex-col items-center justify-center py-2.5 px-1 text-center" style="background: rgba(25, 3, 7, 0.45); border-color: var(--border-strong);">
              <span class="text-xs uppercase tracking-wide ${lang === 'bn' ? 'font-bn' : ''}" style="color: var(--text-muted);">${weekdayStr}</span>
              <span class="${lang === 'bn' ? 'font-bn text-3xl' : 'font-serif-en text-4xl'} font-bold date-monolith leading-tight my-0.5">${lang === 'bn' ? ev.dayNum.replace(/[0-9]/g, (c) => '০১২৩৪৫৬৭৮৯'[c]) : ev.dayNum}</span>
              <span class="text-xs font-semibold tracking-wider ${lang === 'bn' ? 'font-bn' : ''}" style="color: var(--accent-gold-bright);">${monthStr}</span>
            </div>

            <div class="min-w-0 flex-1 py-0.5">
              <h4 class="${lang === 'bn' ? 'font-bn text-2xl font-bold' : 'font-display text-2xl'} leading-tight" style="color: var(--text-primary);">${title}</h4>
              <p class="text-sm opacity-85 mt-0.5 ${lang === 'bn' ? '' : 'font-bn'}" style="color: var(--accent-gold);">${subtitle}</p>
              ${isFilled(ev.time[lang]) ? `<p class="text-sm font-semibold mt-1.5 ${lang === 'bn' ? 'font-bn' : ''}" style="color: var(--accent-gold-bright);">${lang === 'bn' ? 'সময়' : 'Time'}: ${ev.time[lang]}</p>` : ''}
              <p class="text-sm mt-2 leading-relaxed ${lang === 'bn' ? 'font-bn' : ''}" style="color: var(--text-secondary);">${desc}</p>
              <button type="button" class="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold cursor-pointer ${lang === 'bn' ? 'font-bn' : ''}" style="color: var(--accent-gold-bright);" data-event-toggle="${ev.id}" aria-expanded="false">
                <span>${dict.ritualsToggle}</span>
                <svg class="w-3.5 h-3.5 event-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <button type="button" class="event-cal-btn mt-2 ${lang === 'bn' ? 'font-bn' : ''}" data-event-cal="${ev.id}">📅 ${dict.saveCalendar}</button>
            </div>
          </div>

          <div class="event-rituals relative z-10" id="rituals-${ev.id}">
            <div class="event-rituals-inner">
              <ul class="mt-3 pt-3 border-t space-y-1.5 text-sm ${lang === 'bn' ? 'font-bn' : ''}" style="border-color: var(--border-gold); color: var(--text-secondary);">
                ${rituals.map((r) => `<li class="flex items-start gap-2"><span style="color: var(--accent-gold-bright);">✦</span><span>${r}</span></li>`).join('')}
              </ul>
            </div>
          </div>
        </div>
        ${connector}
      `;
    }).join('');

    container.querySelectorAll('[data-event-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-event-toggle');
        const panel = document.getElementById('rituals-' + id);
        const card = container.querySelector('[data-event-card="' + id + '"]');
        if (!panel || !card) return;
        const isOpen = panel.classList.toggle('open');
        card.classList.toggle('event-card-expanded', isOpen);
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });

    container.querySelectorAll('[data-event-cal]').forEach((btn) => {
      btn.addEventListener('click', () => downloadICS(btn.getAttribute('data-event-cal')));
    });

    attachGlareHandlers();
  }

  /* ========================
     LIVE COUNTDOWN
  ======================== */
  function updateCountdown() {
    const target = new Date(WEDDING_ISO).getTime();
    const diff = Math.max(0, target - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    const fmt = (n) => {
      const s2 = String(n).padStart(2, '0');
      return lang === 'bn' ? s2.replace(/[0-9]/g, (c) => '০১২৩৪৫৬৭৮৯'[c]) : s2;
    };
    [['cdDays', d], ['cdHours', h], ['cdMins', m], ['cdSecs', s]].forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (!el) return;
      const txt = fmt(val);
      if (el.textContent !== txt) {
        el.textContent = txt;
        if (id === 'cdSecs' || id === 'cdMins') {
          el.classList.remove('tick');
          void el.offsetWidth;
          el.classList.add('tick');
        }
      }
    });
  }

  /* ========================
     ICS CALENDAR & WHATSAPP SHARE
  ======================== */
  function downloadICS(only) {
    const stamp = 'DTSTAMP:' + new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
    const ev1 = [
      'BEGIN:VEVENT',
      'UID:bibaho-20270126@indranilwedsbidisha',
      stamp,
      'DTSTART;VALUE=DATE:20270126',
      'DTEND;VALUE=DATE:20270127',
      'SUMMARY:Shubho Bibaho: Indranil & Bidisha',
      'DESCRIPTION:Bengali Wedding of Indranil & Bidisha. Reception on 28 January 2027. Location: ' + MAPS_URL,
      'LOCATION:' + MAPS_URL,
      'END:VEVENT'
    ];
    const ev2 = [
      'BEGIN:VEVENT',
      'UID:reception-20270128@indranilwedsbidisha',
      stamp,
      'DTSTART;VALUE=DATE:20270128',
      'DTEND;VALUE=DATE:20270129',
      'SUMMARY:Wedding Reception (Bou Bhaat): Indranil & Bidisha',
      'DESCRIPTION:Wedding Reception of Indranil & Bidisha. Location: ' + MAPS_URL,
      'LOCATION:' + MAPS_URL,
      'END:VEVENT'
    ];
    const body = only === 'bibaho' ? ev1 : only === 'reception' ? ev2 : ev1.concat(ev2);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ShubhoBibaho//IndranilBidisha//EN'].concat(body, ['END:VCALENDAR']).join('\r\n');
    saveIcs(ics);
  }

  function saveIcs(ics) {
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Indranil_Bidisha_Shubho_Bibaho.ics';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(lang === 'bn' ? 'ক্যালেন্ডার ফাইল ডাউনলোড হয়েছে' : 'Calendar invite (.ics) saved!');
  }

  function copyWhatsAppInvite() {
    // Always share the clean link: no #section or tracking parameters.
    const shareUrl = SITE_URL;
    const msg =
      '॥ ওঁ শ্রীশ্রী প্রজাপতয়ে নমঃ ॥\n' +
      '✨ শুভ বিবাহ — Shubho Bibaho Invitation ✨\n\n' +
      'With the blessings of our elders, we cordially invite you and your family to celebrate the wedding of\n' +
      '💐 Indranil & Bidisha 💐\n\n' +
      '📅 Shubho Bibaho (Biye): Tuesday, 26 January 2027\n' +
      '🥂 Reception (Bou Bhaat): Thursday, 28 January 2027\n' +
      '💌 Digital Card: ' + shareUrl + '\n' +
      '📍 Venue Location: ' + MAPS_URL + '\n\n' +
      'আপনাদের সপরিবার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য। 🙏';

    if (navigator.share) {
      navigator.share({
        title: 'Shubho Bibaho — Indranil & Bidisha',
        text: msg // already contains the card link; passing url too would show it twice
      }).catch((err) => {
        if (err && err.name === 'AbortError') return; // guest closed the share sheet
        copyText(msg, lang === 'bn' ? 'হোয়াটসঅ্যাপ আমন্ত্রণ কপি হয়েছে!' : 'WhatsApp invite copied!');
      });
      return;
    }
    copyText(msg, lang === 'bn' ? 'হোয়াটসঅ্যাপ আমন্ত্রণ কপি হয়েছে!' : 'WhatsApp invite copied!');
  }

  /* ========================
     EVENT WIRING
  ======================== */
  // Some Android browsers (MIUI, ColorOS, in-app WebViews) drop the synthetic
  // click on animated/transformed buttons, so also open on touchend/pointerup.
  function bindOpen(el) {
    if (!el) return;
    const fire = (e) => {
      if (gateOpenState) return;
      if (e && e.target && e.target.closest && e.target.closest('.lang-toggle')) return;
      if (e && e.type === 'touchend' && touchMoved) return; // a swipe, not a tap
      if (e && e.cancelable && e.type === 'touchend') e.preventDefault();
      openGate();
    };
    el.addEventListener('click', fire);
    el.addEventListener('touchend', fire, { passive: false });
  }
  let touchMoved = false;
  let touchStartPt = null;
  const introGateEl = document.getElementById('introGate');
  if (introGateEl) {
    introGateEl.addEventListener('touchstart', (e) => {
      const t = e.touches[0]; touchStartPt = { x: t.clientX, y: t.clientY }; touchMoved = false;
    }, { passive: true });
    introGateEl.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (touchStartPt && Math.hypot(t.clientX - touchStartPt.x, t.clientY - touchStartPt.y) > 12) touchMoved = true;
    }, { passive: true });
  }
  // The whole cover is the "open" target — tap anywhere.
  bindOpen(introGateEl);
  document.getElementById('replayIntroBtn').addEventListener('click', replayGate);

  document.querySelectorAll('.lang-toggle').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      lang = lang === 'en' ? 'bn' : 'en';
      try { localStorage.setItem('ib_lang', lang); } catch (err) {}
      renderLanguage();
      updateCountdown();
    });
  });

  // Scroll progress bar
  const progressEl = document.getElementById('scrollProgress');
  if (progressEl) {
    const onScrollProgress = () => {
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      progressEl.style.transform = 'scaleX(' + Math.min(1, (window.scrollY || 0) / max).toFixed(4) + ')';
    };
    window.addEventListener('scroll', onScrollProgress, { passive: true });
    onScrollProgress();
  }

  // Keyboard: Enter/Space/arrow opens the gate
  document.addEventListener('keydown', (e) => {
    if (!gateOpenState && (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Escape')) openGate();
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    if (soundPlaying) pauseWeddingMusic();
    else playWeddingMusic();
  });

  // Silent, instant 3D petal shower (no top popup toast)
  document.getElementById('showerPetalsBtn').addEventListener('click', () => {
    burstCelebration();
  });

  // Interactive Light-a-Diya ritual
  const lightDiyaBtn = document.getElementById('lightDiyaBtn');
  const diyaStage = document.getElementById('diyaStage');
  if (lightDiyaBtn && diyaStage) {
    lightDiyaBtn.addEventListener('click', (e) => {
      diyaLit = true;
      diyaStage.classList.add('is-lit');
      const rect = lightDiyaBtn.getBoundingClientRect();
      spawnTouchSparks(rect.left + rect.width / 2, rect.top + rect.height * 0.35, 22);
      trigger3DPetalShower(16);
      const label = document.getElementById('diyaStatusLabel');
      if (label) label.textContent = I18N[lang].diyaLitText;
    });
  }

  document.getElementById('saveCalendarBtn').addEventListener('click', downloadICS);
  document.getElementById('shareWhatsAppBtn').addEventListener('click', copyWhatsAppInvite);
  document.getElementById('copyVenueBtn').addEventListener('click', () => {
    copyText(MAPS_URL, lang === 'bn' ? 'লোকেশন লিঙ্ক কপি হয়েছে!' : 'Google Maps link copied!');
  });

  const sendBlessingBtn = document.getElementById('sendBlessingBtn');
  if (sendBlessingBtn) {
    sendBlessingBtn.addEventListener('click', () => {
      blessingCount += 1;
      localStorage.setItem('ib_blessing_count', String(blessingCount));
      renderBlessings();
      burstCelebration();
      const chosen = BLESSING_PRESETS.find((b) => b.id === selectedBlessing);
      const label = chosen ? (lang === 'bn' ? chosen.bn : chosen.en) : '';
      showToast(lang === 'bn' ? `আপনার আশীর্বাদ (${label}) গৃহীত হয়েছে 🙏` : `Blessing sent (${label}) 🙏`);
    });
  }

  document.addEventListener('pointerdown', (e) => {
    spawnTouchSparks(e.clientX, e.clientY, 10);
  }, { passive: true });

  let lastTrail = 0;
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && gateOpenState) {
      const now = performance.now();
      if (now - lastTrail > 55) { lastTrail = now; spawnTouchSparks(e.clientX, e.clientY, 2); }
    }
    pointerTiltX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    pointerTiltY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
  }, { passive: true });

  if (window.DeviceOrientationEvent) {
    window.addEventListener('deviceorientation', (e) => {
      if (typeof e.gamma === 'number' && typeof e.beta === 'number') {
        pointerTiltX = Math.max(-1, Math.min(1, e.gamma / 30));
        pointerTiltY = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
      }
    }, { passive: true });
  }

  const tiltWrap = document.getElementById('portraitTiltWrap');
  const archEl = tiltWrap ? tiltWrap.querySelector('.portrait-arch') : null;
  if (tiltWrap && archEl) {
    tiltWrap.addEventListener('pointermove', (e) => {
      const rect = tiltWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      archEl.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
    });
    tiltWrap.addEventListener('pointerleave', () => {
      archEl.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg)';
    });
  }

  const navPills = document.querySelectorAll('.bottom-nav .nav-pill');
  if ('IntersectionObserver' in window) {
    const secObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navPills.forEach((pill) => pill.classList.toggle('active', pill.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    ['sec-home', 'sec-events', 'sec-venue'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) secObserver.observe(el);
    });
  }

  /* ========================
     BOOTSTRAP
  ======================== */
  renderLanguage();
  attachGlareHandlers();
  updateCountdown();
  setInterval(updateCountdown, 1000);
  resizeSparkCanvas();
  window.addEventListener('resize', resizeSparkCanvas);
  animateSparks();
  // three.js is a deferred script placed after this one; DOMContentLoaded fires once it has loaded.
  document.addEventListener('DOMContentLoaded', () => {
    try { initThreeScene(); } catch (err) { const wc = document.getElementById('webglCanvas'); if (wc) wc.style.display = 'none'; }
  });

  /* ========================
     LANDING COVER FIREFLIES, LOAD CHOREOGRAPHY & SWIPE-TO-PART
  ======================== */
  function initGateFireflies() {
    const gc = document.getElementById('gateCanvas');
    if (!gc) return;
    const gctx = gc.getContext('2d');
    if (!gctx) return;

    function resizeGC() {
      const rect = gc.getBoundingClientRect();
      gc.width = Math.max(rect.width, 320);
      gc.height = Math.max(rect.height, 480);
    }
    resizeGC();
    window.addEventListener('resize', resizeGC);

    const motes = Array.from({ length: 14 }, () => ({
      x: Math.random() * gc.width,
      y: Math.random() * gc.height,
      r: 0.9 + Math.random() * 1.7,
      vy: -(0.22 + Math.random() * 0.55),
      vx: (Math.random() - 0.5) * 0.35,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.2 + Math.random() * 0.3
    }));

    function drawMotes() {
      if (!gateOpenState) {
        gctx.clearRect(0, 0, gc.width, gc.height);
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          m.phase += 0.03;
          m.y += m.vy;
          m.x += m.vx + Math.sin(m.phase) * 0.25;
          if (m.y < -12) {
            m.y = gc.height + 12;
            m.x = Math.random() * gc.width;
          }
          const pulse = 0.55 + 0.45 * Math.sin(m.phase * 1.4);
          const rad = m.r * (2 + pulse);
          const grad = gctx.createRadialGradient(m.x, m.y, 0.2, m.x, m.y, rad);
          grad.addColorStop(0, 'rgba(255, 246, 200, ' + (m.alpha * pulse).toFixed(2) + ')');
          grad.addColorStop(0.5, 'rgba(251, 191, 36, ' + (m.alpha * pulse * 0.4).toFixed(2) + ')');
          grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          gctx.fillStyle = grad;
          gctx.beginPath();
          gctx.arc(m.x, m.y, rad, 0, Math.PI * 2);
          gctx.fill();
        }
      }
      requestAnimationFrame(drawMotes);
    }
    drawMotes();
  }

  function runGateEntrance() {
    if (!hasGSAP) return;
    gsap.fromTo(
      '.gate-intro-item',
      { y: 24, opacity: 0, scale: 0.96 },
      { y: 0, opacity: 1, scale: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.15 }
    );
  }

  // Drag the card doors open (scrubbed); keep the controls stationary for reliable taps.
  const gateZone = document.getElementById('gateInteractiveZone');
  let dragStartX = null;
  const DRAG_FULL = 150;
  function setDoors(p) {
    if (!hasGSAP) return;
    gsap.set('.curtain-left', { rotationY: -p * 62, transformPerspective: 1100, transformOrigin: 'left center' });
    gsap.set('.curtain-right', { rotationY: p * 62, transformPerspective: 1100, transformOrigin: 'right center' });
  }
  if (gateZone) {
    gateZone.addEventListener('click', (e) => {
      if (gateOpenState || e.target.closest('button')) return;
      openGate();
    });
    gateZone.addEventListener('pointerdown', (e) => {
      if (gateOpenState || e.pointerType === 'mouse' || e.target.closest('button') || !e.isPrimary) return;
      dragStartX = e.clientX;
    }, { passive: true });
    gateZone.addEventListener('pointermove', (e) => {
      if (dragStartX !== null && !gateOpenState) {
        const dx = Math.abs(e.clientX - dragStartX);
        if (dx < 10) return; // ignore jitter so taps stay taps
        const p = Math.min(1, (dx - 10) / DRAG_FULL);
        setDoors(p);
        if (p >= 0.6) { dragStartX = null; openGate(); }
      }
    }, { passive: true });
    const endDrag = () => {
      if (dragStartX === null) return;
      dragStartX = null;
      if (!gateOpenState && hasGSAP) {
        gsap.to(['.curtain-left', '.curtain-right'], { rotationY: 0, duration: 0.5, ease: 'back.out(1.6)' });
      }
    };
    gateZone.addEventListener('pointerup', endDrag, { passive: true });
    gateZone.addEventListener('pointercancel', endDrag, { passive: true });
    gateZone.addEventListener('lostpointercapture', endDrag, { passive: true });
  }

  [initGateFireflies, runGateEntrance, initGateIdleMotion, initScrollAnimations].forEach((fn) => {
    try { fn(); } catch (err) {}
  });
})();
