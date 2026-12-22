/* ============================================================
   PWN2OWN IN DJANET 2027 — INTERACTIVE DARJA COMEDY ENGINE
   ============================================================ */

(() => {
  'use strict';

  /* ---------- 1. TOAST NOTIFICATIONS ---------- */
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, duration = 4200) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, duration);
  }

  /* ---------- 2. MATRIX / SAHARA CODE RAIN CANVAS ---------- */
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');
  const chars = '01PWN2OWNDJANETSMAIL54BARIDIMOB420$جانت0DAY';
  let fontSize = 15;
  let columns = 0;
  let drops = [];

  function initMatrix() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * -40);
  }

  function drawMatrix() {
    const isCmatrix = document.body.classList.contains('cmatrix-mode');
    ctx.fillStyle = isCmatrix ? 'rgba(0, 6, 0, 0.08)' : 'rgba(6, 8, 14, 0.09)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle =
        !isCmatrix && Math.random() > 0.92 ? '#ffb800' : '#00ff66';
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  initMatrix();
  window.addEventListener('resize', initMatrix);
  setInterval(drawMatrix, 65);

  /* ---------- 3. CMATRIX MODE TOGGLE ---------- */
  const cmatrixBtn = document.getElementById('cmatrix-toggle');
  cmatrixBtn.addEventListener('click', () => {
    const on = document.body.classList.toggle('cmatrix-mode');
    cmatrixBtn.classList.toggle('active', on);
    if (on) {
      showToast('💻 وضع cmatrix مفعّل! راك تبان هاكر صح دوك — صور الشاشة ودير ستوري في انستغرام! 😂');
    } else {
      showToast('🏜️ رجعنا للوضع الصحراوي العادي — التاي راهو يسخن.');
    }
  });

  /* ---------- 4. LIVE COUNTDOWN TO NEW YEAR EVE 2027 ---------- */
  const targetDate = new Date('2026-12-31T23:59:59+01:00').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function updateCountdown() {
    const now = Date.now();
    const diff = targetDate - now;
    if (diff <= 0) {
      cdDays.textContent = '00';
      cdHours.textContent = '00';
      cdMins.textContent = '00';
      cdSecs.textContent = '00';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);

    cdDays.textContent = String(d).padStart(2, '0');
    cdHours.textContent = String(h).padStart(2, '0');
    cdMins.textContent = String(m).padStart(2, '0');
    cdSecs.textContent = String(s).padStart(2, '0');
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ---------- 5. POSTER SWITCHER & LIGHTBOX ---------- */
  const posters = {
    pwn: {
      src: 'assets/poster-pwn2own.jpg',
      alt: 'الأفش الرسمي لمسابقة Pwn2Own في جانت بتنظيم Smail Man 54 - الجائزة 7000 دج عبر BaridiMob وحقيبة ذكية 420$',
      caption:
        '<strong>ملاحظة:</strong> الكوب تاع <bdi dir="ltr">Smail Man 54</bdi> والعرش الذهبي ماهمش داخلين في الجائزة، الجمل ممكن يتصور معاك لو عطيتو تمرة دقلة نور.'
    },
    conf: {
      src: 'assets/poster-conference.jpg',
      alt: 'أفش مؤتمر القراصنة الأخلاقيين بولاية جانت ليلة رأس السنة 2027 مع الجمل وعلم الجزائر وبادج Black Hat',
      caption:
        '<strong>دقق في الصورة:</strong> العنوان "مؤتمر القراصنة الأخلاقيين" بصح السيد لابس بادج <bdi dir="ltr">BLACK HAT</bdi> 😂 — الكاريزما الصحراوية ما تعرفش القوانين!'
    }
  };

  let currentPoster = 'pwn';
  const posterImg = document.getElementById('poster-img');
  const posterCaption = document.getElementById('poster-caption');
  const posterTabs = document.querySelectorAll('.poster-tab');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  function switchPoster(key) {
    if (!posters[key]) return;
    currentPoster = key;
    posterImg.style.opacity = '0.25';
    setTimeout(() => {
      posterImg.src = posters[key].src;
      posterImg.alt = posters[key].alt;
      posterCaption.innerHTML = posters[key].caption;
      posterImg.style.opacity = '1';
    }, 140);

    posterTabs.forEach((tab) => {
      const active = tab.dataset.poster === key;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  posterTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchPoster(tab.dataset.poster));
  });

  function openLightbox(key = currentPoster) {
    lightboxImg.src = posters[key].src;
    lightboxImg.alt = posters[key].alt;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }

  posterImg.addEventListener('click', () => openLightbox(currentPoster));
  document.getElementById('poster-zoom-btn').addEventListener('click', () => openLightbox(currentPoster));
  document.getElementById('view-poster2-btn').addEventListener('click', () => {
    switchPoster('conf');
    openLightbox('conf');
  });
  document.getElementById('lb-switch-pwn').addEventListener('click', () => openLightbox('pwn'));
  document.getElementById('lb-switch-conf').addEventListener('click', () => openLightbox('conf'));
  document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });

  /* ---------- 6. INTERACTIVE KALI SAHARA TERMINAL ---------- */
  const termOut = document.getElementById('terminal-output');
  const termForm = document.getElementById('terminal-form');
  const termInput = document.getElementById('terminal-input');

  const terminalCommands = {
    help: {
      lines: [
        { cls: 'green', text: 'Available Djanet Cyber-Sahara Commands:' },
        { cls: '', text: '  nmap wifi_jiran       -> Scan neighbors DJAWEB routers' },
        { cls: '', text: '  baridimob --check     -> Check if 7,000 DA transfer server works' },
        { cls: '', text: '  whoami                -> Brutal truth about your hacking level' },
        { cls: '', text: '  ping google.com       -> Test Djanet desert 4G latency' },
        { cls: '', text: '  camel --status        -> Inspect Chief Security Camel firewall' },
        { cls: '', text: '  sudo hack_bag_price   -> Reveal the truth about the 420$ Smart Bag' },
        { cls: '', text: '  smail / ls / clear    -> Bonus secrets' }
      ],
      darja: '💡 تقدر تضغط على الأزرار الخضراء لتحت بلا ما تتعب صباعك يا هاكر!'
    },
    'nmap wifi_jiran': {
      lines: [
        { cls: 'dim', text: 'Starting Nmap 7.94-DZ at Djanet Sahara...' },
        { cls: 'green', text: 'PORT   STATE  SERVICE   VERSION' },
        { cls: '', text: '80/tcp OPEN   http      DJAWEB_ADSL_2014 (admin / 12345678)' },
        { cls: 'gold', text: 'MAC: 54:54:CA:ME:L0:01 (Algerie Telecom Vintage)' }
      ],
      darja: '🔥 الله يبارك! لقيت المودام تاع الجيران الباسوورد تاعو 12345678. نتا مؤهل رسمياً للـ PWN2OWN في جانت!'
    },
    'baridimob --check': {
      lines: [
        { cls: 'dim', text: 'Connecting to api.poste.dz/baridimob...' },
        { cls: 'red', text: '[ERROR 503] Service momentanément indisponible (كي العادة!)' },
        { cls: 'dim', text: 'Retrying with Smail Man 54 VIP Proxy...' },
        { cls: 'green', text: '[OK] Balance Verified: 7,050 DA (7,000 DA Prize + 50 DA Transfer Fee)' }
      ],
      darja: '💳 طمئن روحك! الدراهم واجدين في الـ CCP تاع سماعيل، غير دعي ربي ما يطيحش السيستام ليلة رأس السنة!'
    },
    whoami: {
      lines: [
        { cls: 'green', text: 'uid=54(dz_cyber_legend) gid=56(djanet_crew)' },
        { cls: 'gold', text: 'Skills: 3% (Inspect Element + cmatrix) | Confidence: 9999%' },
        { cls: '', text: 'BaridiMob Balance: 142.50 DA | Dream: 420$ LED Smart Bag' }
      ],
      darja: '😎 بلا مهارات؟ ماشي مشكل! سماعيل قالك: "No skills? No problem... Just try!" ارواح برك!'
    },
    'ping google.com': {
      lines: [
        { cls: 'dim', text: 'PING google.com (142.250.185.78): 56 data bytes' },
        { cls: 'red', text: 'Request timeout for icmp_seq 0 (الجمل جاز قدام الأونتان)' },
        { cls: 'gold', text: '64 bytes from google.com: icmp_seq=1 ttl=54 time=2847 ms' },
        { cls: 'red', text: 'Request timeout for icmp_seq 2 (الريح تاع الصحراء دا الكونيكسيون)' }
      ],
      darja: '📡 مرحبا بيك في قلب الطاسيلي! هنا تخدم 0-Day أوفلاين وتبعث البايلود على ظهر الجمل.'
    },
    'camel --status': {
      lines: [
        { cls: 'green', text: '🐪 Chief Security Camel (CSC) v2027 — ONLINE' },
        { cls: '', text: 'Sunglasses: EQUIPPED | Gaming Headset: PLAYING RAI REMIX' },
        { cls: 'gold', text: 'Blocked Intrusions Today: 14 ChatGPT Script Kiddies' }
      ],
      darja: '🐪 الحاج الجمل راهو في كامل جاهزيتو، لابس كاسكيطة DJANET HACKERS ومستعد يراقب المسابقة!'
    },
    'sudo hack_bag_price': {
      lines: [
        { cls: 'red', text: '[ALERT] ACCESS DENIED! Smail Man 54 Firewall triggered!' },
        { cls: 'gold', text: 'OFFICIAL DATABASE RECORD: Smart Bag = 420$ (REAL VALUE!)' },
        { cls: 'red', text: 'Warning: Searching AliExpress or El Eulma results in instant DQ.' }
      ],
      darja: '🚨 واش راك تحوّس يا الفضولي؟ قلنالك حقيبة ذكية قيمة حقيقية 420$! ماتكسرش راسك بزاف!'
    },
    smail: {
      lines: [
        { cls: 'gold', text: '👑 SMAIL MAN 54 — KING OF THE SAHARA THRONE' },
        { cls: 'green', text: 'Quote: "Hack, Compete, Win... or Cry! 😂"' }
      ],
      darja: '👑 تحية للأستاذ والأب الروحي للهاكينغ الصحراوي Smail Man 54!'
    },
    ls: {
      lines: [
        { cls: 'green', text: 'baridimob_7000da.enc   smart_bag_420_receipt.pdf   atay_recipe.sh   camel_vpn.conf' }
      ],
      darja: '📁 لقيت وصفة التاي الصحراوي وملف الـ 7000 دج... بصح راهم مشفّرين!'
    },
    hack: {
      lines: [
        { cls: 'green', text: 'Launching orbital cannon on NASA... [10%] [50%] [99%]' },
        { cls: 'red', text: '[ABORTED] الوالدة طفات المودام باش تروح تجيب الخبز!' }
      ],
      darja: '😂 اهبط للأرض يا مستر روبوت، سجل في الفورمولار لتحت خيرلك!'
    }
  };

  function appendTermLine(text, cls = '') {
    const div = document.createElement('div');
    div.className = `term-line ${cls}`.trim();
    div.textContent = text;
    termOut.appendChild(div);
    termOut.scrollTop = termOut.scrollHeight;
  }

  function runTerminalCmd(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;
    appendTermLine(`root@djanet-54:~# ${cmd}`, 'gold');

    const normalized = cmd.toLowerCase();
    if (normalized === 'clear') {
      termOut.innerHTML = '';
      appendTermLine('Terminal cleared. Ready for 0-Day chaos 🐪', 'dim');
      return;
    }

    const found = terminalCommands[normalized];
    if (found) {
      found.lines.forEach((l) => appendTermLine(l.text, l.cls));
      if (found.darja) appendTermLine(found.darja, 'darja');
    } else {
      appendTermLine(`bash: ${cmd}: command not found`, 'red');
      appendTermLine(
        `😂 خويا ما تفتيش أوامر من راسك! اكتب "help" ولا اضغط على الأزرار الخضراء لتحت!`,
        'darja'
      );
    }
  }

  document.querySelectorAll('.cmd-chip').forEach((btn) => {
    btn.addEventListener('click', () => runTerminalCmd(btn.dataset.cmd));
  });

  document.getElementById('term-clear-btn').addEventListener('click', () => runTerminalCmd('clear'));

  termForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runTerminalCmd(termInput.value);
    termInput.value = '';
  });

  /* ---------- 7. 420$ SMART BAG REAL VALUE CONVERTER ---------- */
  const vcResult = document.getElementById('vc-result');
  const vcData = {
    smail: {
      total: '≈ 112,000 DA',
      comment:
        '👑 حسب تقييم Smail Man 54 الرسمي: الساك وحدو بـ 10.5 مليون + 7,000 دج = راك مليونير يا خويا! مبروك عليك التقاعد المبكر.'
    },
    square: {
      total: '≈ 107,800 DA',
      comment:
        '💵 حسب سعر السكوار (بورسعيد): 420$ تجيب واحد 10 ملايين + 7,000 دج BaridiMob (ناقص 50 دج فري). جيب معاك كابا كبيرة!'
    },
    bank: {
      total: '≈ 63,700 DA',
      comment:
        '🏛️ بسعر البنك الرسمي: 56,700 دج للساك + 7,000 دج كاش. بصح وين تلقى الدولار بسعر البنك يا الهاكر؟ 😂'
    },
    eulma: {
      total: '≈ 10,800 DA 🤫',
      comment:
        '🚨 تنبيه أمني! الساك بـ 3,800 دج في سوق العلمة + 7,000 دج... احذف هاد الرقم قبل ما يشوفو Smail Man 54 ويطردك من الخيمة!'
    }
  };

  document.querySelectorAll('.vc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.vc-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const d = vcData[btn.dataset.rate];
      vcResult.innerHTML = `
        <div class="vc-total" dir="ltr">${d.total}</div>
        <div class="vc-comment">${d.comment}</div>
      `;
      if (btn.dataset.rate === 'eulma') {
        showToast('🚨 تحذير من Smail Man 54: قلنا قيمة حقيقية 420$ ماشي سوق العلمة! 😂');
      }
    });
  });

  /* ---------- 8. CAMEL EASTER EGG ---------- */
  const camelQuotes = [
    '🐪 الحاج الجمل يقولك: "بصحتك الكاريزما، بصح لا تنساش تجيب الرالونج معاك!"',
    '🐪 الحاج الجمل: "راني شفتك تفتح ChatGPT... نبلوكيلك الـ IP تاعك دوك!"',
    '🐪 الحاج الجمل: "هاداك الساك صح 420$، أنا اللي وصلتو من الميناء على ظهري!"',
    '🐪 الحاج الجمل: "0 day... 0 chill! جيب شوية دقلة نور ونعاونك في الـ SQL Injection!"'
  ];
  let camelClicks = 0;
  document.getElementById('camel-easter-egg').addEventListener('click', () => {
    showToast(camelQuotes[camelClicks % camelQuotes.length]);
    camelClicks++;
  });

  /* ---------- 9. ALL 58 ALGERIAN WILAYAS + FUNNY HINTS ---------- */
  const wilayas = [
    '01 - أدرار', '02 - الشلف', '03 - الأغواط', '04 - أم البواقي', '05 - باتنة',
    '06 - بجاية', '07 - بسكرة', '08 - بشار', '09 - البليدة', '10 - البويرة',
    '11 - تمنراست', '12 - تبسة', '13 - تلمسان', '14 - تيارت', '15 - تيزي وزو',
    '16 - الجزائر', '17 - الجلفة', '18 - جيجل', '19 - سطيف', '20 - سعيدة',
    '21 - سكيكدة', '22 - سيدي بلعباس', '23 - عنابة', '24 - قالمة', '25 - قسنطينة',
    '26 - المدية', '27 - مستغانم', '28 - المسيلة', '29 - معسكر', '30 - ورقلة',
    '31 - وهران', '32 - البيض', '33 - إليزي', '34 - برج بوعريريج', '35 - بومرداس',
    '36 - الطارف', '37 - تندوف', '38 - تيسمسيلت', '39 - الوادي', '40 - خنشلة',
    '41 - سوق أهراس', '42 - تيبازة', '43 - ميلة', '44 - عين الدفلى', '45 - النعامة',
    '46 - عين تموشنت', '47 - غرداية', '48 - غليزان', '49 - تيميمون', '50 - برج باجي مختار',
    '51 - أولاد جلال', '52 - بني عباس', '53 - عين صالح', '54 - عين قزام', '55 - تقرت',
    '56 - جانت', '57 - المغير', '58 - المنيعة'
  ];

  const wilayaJokes = {
    '56 - جانت': '👑 ولد البلاد! تجي على رجليك وتدير التاي قبل ما يوصلو صحاب الشمال!',
    '16 - الجزائر': '✈️ يا خويا تيكي الطيارة بـ 22,000 دج على جال 7,000 دج... هادا هو الشغف ولا بلاش!',
    '19 - سطيف': '🤫 نتا من سطيف (العلمة)؟ أمانة ما تقولش للناس شحال يدير الساك الذكي في دبي سطيف!',
    '31 - وهران': '🎶 جيب معاك بلاي ليست تاع الراي باش نسمعوها وحنا نكتبو في الـ Exploits!',
    '25 - قسنطينة': '🌉 من مدينة الجسور المعلقة لرمال جانت — الكود تاعك لازم يكون معلق في السماء!',
    '54 - عين قزام': '🔥 الولاية 54! رقم الحظ تاع Smail Man 54 — عندك VIP تلقائياً!',
    '11 - تمنراست': '🏜️ الجيران! نتوما موالفين الصحراء ما يخلعكمش البرد تاع الليل!',
    '33 - إليزي': '🐪 جيران جانت! نص ساعة وتكونو في الخيمة عند الحاج الجمل!',
    '05 - باتنة': '💪 شاوي في Pwn2Own؟ السرفور من دوك راهو يرجف!',
    '15 - تيزي وزو': '⚡ جيب معاك زيت الزيتون القبايلي باش يمشي الكود سليس بلا Bugs!'
  };

  const wilayaSelect = document.getElementById('wilaya');
  const wilayaJokeEl = document.getElementById('wilaya-joke');

  wilayas.forEach((w) => {
    const opt = document.createElement('option');
    opt.value = w;
    opt.textContent = w;
    wilayaSelect.appendChild(opt);
  });

  wilayaSelect.addEventListener('change', () => {
    const val = wilayaSelect.value;
    wilayaJokeEl.textContent =
      wilayaJokes[val] ||
      (val ? `🚌 طريق السلامة من ${val} حتى لجانت! البوص راهو يستنا فيك.` : '');
  });

  /* ---------- 10. FUNNY DZ HACKER ALIAS RANDOMIZER ---------- */
  const funnyAliases = [
    '0xBaridiMob_Empty',
    'Sudo_Couscous_54',
    'xX_DjawebDestroyer_Xx',
    'Root_El_Harrach',
    'Kali_Ben_Aknoun',
    'SQL_Chakhchoukha',
    'Pwn_Tassili_56',
    'Mr_Robot_Ta3_El_Houma',
    'InspectElement_ProDZ',
    'ZeroDay_420Bag',
    'WiFi_Jiran_Sniffer',
    'Atay_Overflow_2027',
    'BlackHat_Bessah_Akhlaki',
    'SSH_Men_Taht_ElKouverta',
    'SmailMan54_Apprentice'
  ];

  const aliasInput = document.getElementById('hacker-alias');
  document.getElementById('gen-alias-btn').addEventListener('click', () => {
    const pick = funnyAliases[Math.floor(Math.random() * funnyAliases.length)];
    aliasInput.value = pick;
    aliasInput.focus();
    showToast(`🎭 اسم هاكر عالمي: ${pick}`);
  });

  /* ---------- 11. BARIDIMOB RIP SOCIAL-ENGINEERING TRAP ---------- */
  const ripField = document.getElementById('rip-field');
  const ripWarning = document.getElementById('rip-warning');

  ripField.addEventListener('input', () => {
    const digits = ripField.value.replace(/\D/g, '');
    ripWarning.hidden = digits.length < 6;
  });

  /* ---------- 12. LIVE DESERT HACKERS FEED (PERSISTED) ---------- */
  const STORAGE_KEY = 'pwn2own_djanet_hackers_v1';
  const defaultHackers = [
    {
      alias: '0xBaridiMob_Blocked',
      wilaya: '16 - الجزائر',
      skill: 'نعرف ندير Inspect Element',
      transport: 'بوص عابر للصحراء',
      time: 'منذ دقيقتين'
    },
    {
      alias: 'Sudo_Garantita_31',
      wilaya: '31 - وهران',
      skill: 'نحل Kali غير للستوري',
      transport: 'على ظهر جمل',
      time: 'منذ 7 دقائق'
    },
    {
      alias: 'ElEulma_BagInspector',
      wilaya: '19 - سطيف',
      skill: 'محترف 0-Day صح',
      transport: 'طيارة',
      time: 'منذ 14 دقيقة'
    },
    {
      alias: 'Tassili_Root_56',
      wilaya: '56 - جانت',
      skill: 'نهكر الويفي تاع الجيران',
      transport: 'وليد جانت (على رجليّ)',
      time: 'منذ 23 دقيقة'
    },
    {
      alias: 'NoSkills_JustAtay',
      wilaya: '25 - قسنطينة',
      skill: 'ما عندي حتى مهارة 😎',
      transport: 'عبر SSH من الكوفرطة',
      time: 'منذ 38 دقيقة'
    }
  ];

  function loadHackers() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {
      // ignore storage errors
    }
    return defaultHackers;
  }

  function saveHackers(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list.slice(0, 20)));
    } catch (_) {
      // ignore storage errors
    }
  }

  let registeredHackers = loadHackers();
  const feedEl = document.getElementById('hackers-feed');
  const countEl = document.getElementById('live-hacker-count');

  function renderFeed(highlightFirst = false) {
    feedEl.innerHTML = '';
    registeredHackers.forEach((h, idx) => {
      const item = document.createElement('div');
      item.className = `feed-item${highlightFirst && idx === 0 ? ' feed-new' : ''}`;
      item.innerHTML = `
        <div class="feed-item-top">
          <span class="feed-alias" dir="ltr">${escapeHtml(h.alias)}</span>
          <span class="feed-wilaya">${escapeHtml(h.wilaya)}</span>
        </div>
        <div class="feed-meta">💻 ${escapeHtml(h.skill)} • ${escapeHtml(h.transport)} • <small>${escapeHtml(h.time)}</small></div>
      `;
      feedEl.appendChild(item);
    });
    countEl.textContent = String(49 + registeredHackers.length);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  renderFeed();

  /* ---------- 13. REGISTRATION FLOW + FAKE HACKING + VIP BADGE ---------- */
  const regForm = document.getElementById('registration-form');
  const formError = document.getElementById('form-error');
  const loaderView = document.getElementById('hacking-loader');
  const loaderLogs = document.getElementById('loader-logs');
  const loaderBar = document.getElementById('loader-bar');
  const vipPassView = document.getElementById('vip-pass-view');

  const skillMap = {
    inspect: { rank: 'رتبة: بروفيسور Inspect Element 🥉', short: 'نعرف Inspect Element', avatar: '🕵️' },
    cmatrix: { rank: 'رتبة: نجم ستوريات cmatrix 🥈', short: 'نحل Kali للستوري', avatar: '🟢' },
    wifi: { rank: 'رتبة: قاهر روترات DJAWEB 🥇', short: 'نهكر ويفي الجيران', avatar: '📡' },
    zeroday: { rank: 'رتبة: أسطورة 0-Day (جاء على جال التاي) 👑', short: 'محترف 0-Day صح', avatar: '👑' },
    noskills: { rank: 'رتبة: No Skills, Pure Vibes 🐪', short: 'ما عندي حتى مهارة 😎', avatar: '🐪' }
  };

  const transportMap = {
    bus: 'بوص 36 ساعة + حسني 🚌',
    plane: 'طيارة VIP (هاكر مرفّه) ✈️',
    camel: 'على ظهر الجمل 🐪',
    ssh: 'SSH من تحت الكوفرطة 💻',
    local: 'وليد جانت (على رجليّ) 🚶‍♂️'
  };

  let currentPassData = null;

  regForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formError.hidden = true;

    const realName = document.getElementById('real-name').value.trim();
    const alias = aliasInput.value.trim();
    const wilaya = wilayaSelect.value;
    const skill = document.getElementById('skill-level').value;
    const transport = document.getElementById('transport').value;
    const outfitEl = document.querySelector('input[name="outfit"]:checked');
    const outfit = outfitEl ? outfitEl.value : 'كاقول + نضاضر';

    const chkTea = document.getElementById('chk-tea').checked;
    const chkBag = document.getElementById('chk-bag').checked;
    const chkEthical = document.getElementById('chk-ethical').checked;

    if (!realName || !alias || !wilaya || !skill || !transport) {
      formError.textContent =
        '😅 حبس حبس يا الهاكر! عمّر كاع الخانات اللي فيها نجمة (*) قبل ما تبعث، ماشي حتى الفورمولار تهاكيه فارغ!';
      formError.hidden = false;
      return;
    }

    if (!chkTea || !chkBag || !chkEthical) {
      formError.textContent =
        '☕ لازم تكوشي التزامات الشرف الثلاثة! بدون تعهد غسيل كيسان التاي والاعتراف بالساك تاع 420$ ما تقدرش تدخل الخيمة!';
      formError.hidden = false;
      return;
    }

    // Build pass payload
    const ticketNum = String(Math.floor(1000 + Math.random() * 8999));
    const skillInfo = skillMap[skill] || skillMap.noskills;
    const transportLabel = transportMap[transport] || transport;

    currentPassData = {
      realName,
      alias,
      wilaya,
      rank: skillInfo.rank,
      skillShort: skillInfo.short,
      avatar: skillInfo.avatar,
      transport: transportLabel,
      outfit,
      ticket: `PWN-DJN-54-${ticketNum}`
    };

    // Switch to dramatic fake hacking verification
    regForm.hidden = true;
    vipPassView.hidden = true;
    loaderView.hidden = false;
    loaderLogs.innerHTML = '';
    loaderBar.style.width = '5%';

    const steps = [
      { pct: 20, cls: 'green', msg: `> Authenticating handle "${alias}" from ${wilaya}...` },
      { pct: 45, cls: 'gold', msg: '> Pinging BaridiMob server for future 7,000 DA transfer... [ONLINE BY MIRACLE!]' },
      { pct: 70, cls: 'green', msg: '> Asking Chief Security Camel for clearance... [CAMEL NODDED 🐪👍]' },
      { pct: 90, cls: 'gold', msg: '> Reserving 420$ (Real Value) Smart Bag & 1 glass of Sahara Atay...' },
      { pct: 100, cls: 'green', msg: `> [SUCCESS] VIP Hacker Pass ${currentPassData.ticket} ISSUED!` }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        const line = document.createElement('div');
        line.className = `term-line ${step.cls}`;
        line.textContent = step.msg;
        loaderLogs.appendChild(line);
        loaderBar.style.width = `${step.pct}%`;
      }, (idx + 1) * 340);
    });

    setTimeout(() => {
      loaderView.hidden = true;
      showVipPass(currentPassData);

      // Add to live feed & persist
      registeredHackers.unshift({
        alias: currentPassData.alias,
        wilaya: currentPassData.wilaya,
        skill: currentPassData.skillShort,
        transport: currentPassData.transport,
        time: 'الآن 🔥'
      });
      saveHackers(registeredHackers);
      renderFeed(true);
      showToast(`🎉 مرحبا بيك ${currentPassData.alias} في جانت! البادج تاعك راهو واجد للتحميل!`);
    }, 2150);
  });

  function showVipPass(data) {
    document.getElementById('vb-avatar').textContent = data.avatar;
    document.getElementById('vb-alias').textContent = data.alias;
    document.getElementById('vb-real').textContent = data.realName;
    document.getElementById('vb-rank').textContent = data.rank;
    document.getElementById('vb-wilaya').textContent = data.wilaya;
    document.getElementById('vb-transport').textContent = data.transport;
    document.getElementById('vb-outfit').textContent = data.outfit;
    document.getElementById('vb-ticket').textContent = data.ticket;
    vipPassView.hidden = false;
  }

  /* ---------- 14. EXPORT DOWNLOADABLE VIP BADGE PNG VIA CANVAS ---------- */
  function downloadBadgePng(data) {
    const c = document.getElementById('badge-export-canvas');
    const g = c.getContext('2d');
    const W = c.width;
    const H = c.height;

    // Background gradient
    const bg = g.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#0a1220');
    bg.addColorStop(0.5, '#070b14');
    bg.addColorStop(1, '#120e09');
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Glow circles
    const glow1 = g.createRadialGradient(180, 120, 10, 180, 120, 320);
    glow1.addColorStop(0, 'rgba(0, 255, 102, 0.22)');
    glow1.addColorStop(1, 'rgba(0, 255, 102, 0)');
    g.fillStyle = glow1;
    g.fillRect(0, 0, W, H);

    const glow2 = g.createRadialGradient(900, 520, 10, 900, 520, 320);
    glow2.addColorStop(0, 'rgba(255, 184, 0, 0.24)');
    glow2.addColorStop(1, 'rgba(255, 184, 0, 0)');
    g.fillStyle = glow2;
    g.fillRect(0, 0, W, H);

    // Algerian flag top ribbon
    g.fillStyle = '#006233';
    g.fillRect(0, 0, W * 0.36, 14);
    g.fillStyle = '#ffffff';
    g.fillRect(W * 0.36, 0, W * 0.28, 14);
    g.fillStyle = '#d21034';
    g.fillRect(W * 0.64, 0, W * 0.36, 14);

    // Gold border
    g.strokeStyle = '#ffb800';
    g.lineWidth = 6;
    g.strokeRect(20, 28, W - 40, H - 48);

    // Header
    g.fillStyle = '#00ff66';
    g.font = '800 34px "JetBrains Mono", monospace';
    g.textAlign = 'left';
    g.fillText('PWN2OWN IN DJANET 2027', 54, 92);

    g.fillStyle = '#ffb800';
    g.font = '700 22px "Cairo", sans-serif';
    g.fillText('BY SMAIL MAN 54  •  SAHARA ALGERIE  •  0-DAY COMPITITION', 54, 128);

    // VIP Red Stamp
    g.save();
    g.translate(935, 100);
    g.rotate(-0.12);
    g.strokeStyle = '#ff2a4b';
    g.lineWidth = 4;
    g.strokeRect(-72, -34, 144, 68);
    g.fillStyle = 'rgba(255, 42, 75, 0.16)';
    g.fillRect(-72, -34, 144, 68);
    g.fillStyle = '#ff6b81';
    g.font = '800 22px "JetBrains Mono", monospace';
    g.textAlign = 'center';
    g.fillText('VIP HACKER', 0, 8);
    g.restore();

    // Hacker Identity Box
    g.fillStyle = 'rgba(255, 255, 255, 0.05)';
    g.fillRect(54, 160, W - 108, 150);
    g.strokeStyle = 'rgba(0, 255, 102, 0.35)';
    g.lineWidth = 2;
    g.strokeRect(54, 160, W - 108, 150);

    g.fillStyle = '#ffffff';
    g.font = '800 44px "JetBrains Mono", monospace';
    g.textAlign = 'left';
    g.fillText(data.alias, 84, 224);

    g.fillStyle = '#a6b2c9';
    g.font = '700 24px "Cairo", sans-serif';
    g.fillText(`Real Name: ${data.realName}`, 84, 265);

    g.fillStyle = '#00ff66';
    g.font = '700 22px "Cairo", sans-serif';
    g.fillText(data.rank, 84, 297);

    // Info Grid
    const infoItems = [
      ['WILAYA', data.wilaya],
      ['TICKET ID', data.ticket],
      ['TRANSPORT', data.transport],
      ['OUTFIT', data.outfit]
    ];
    infoItems.forEach((pair, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const x = 54 + col * 496;
      const y = 334 + row * 82;
      g.fillStyle = 'rgba(0, 0, 0, 0.4)';
      g.fillRect(x, y, 476, 68);
      g.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      g.lineWidth = 1.5;
      g.strokeRect(x, y, 476, 68);

      g.fillStyle = '#6f7c96';
      g.font = '700 15px "JetBrains Mono", monospace';
      g.textAlign = 'left';
      g.fillText(pair[0], x + 18, y + 25);

      g.fillStyle = '#ffffff';
      g.font = '700 21px "Cairo", sans-serif';
      g.fillText(pair[1], x + 18, y + 53);
    });

    // Prize Banner
    g.fillStyle = 'rgba(255, 184, 0, 0.15)';
    g.fillRect(54, 514, W - 108, 52);
    g.strokeStyle = '#ffb800';
    g.lineWidth = 2;
    g.strokeRect(54, 514, W - 108, 52);
    g.fillStyle = '#ffb800';
    g.font = '800 22px "JetBrains Mono", monospace';
    g.textAlign = 'center';
    g.fillText('PRIZE: 7,000 DA (BARIDIMOB) + 420$ SMART BAG (REAL VALUE!)', W / 2, 548);

    // Footer Seal
    g.fillStyle = '#a6b2c9';
    g.font = '700 18px "Cairo", sans-serif';
    g.textAlign = 'left';
    g.fillText('Approved by Chief Security Camel & Smail Man 54 | No Skills? No Problem!', 54, 602);

    g.fillStyle = '#00ff66';
    g.font = '800 18px "JetBrains Mono", monospace';
    g.textAlign = 'right';
    g.fillText('0 DAY... 0 CHILL!', W - 54, 602);

    const link = document.createElement('a');
    link.download = `PWN2OWN-DJANET-${data.ticket}.png`;
    link.href = c.toDataURL('image/png');
    link.click();
    showToast('📥 تم تحميل البادج VIP تاعك! بارطاجيه في الستوري وخلي صحابك يموتو بالضحك 😂');
  }

  document.getElementById('download-badge-btn').addEventListener('click', () => {
    if (currentPassData) downloadBadgePng(currentPassData);
  });

  document.getElementById('copy-share-btn').addEventListener('click', async () => {
    if (!currentPassData) return;
    const shareText = `🔥 رسمياً سجّلت في PWN2OWN في جانت 2027 بقيادة Smail Man 54!\n🥷 إسم الهاكر تاعي: ${currentPassData.alias}\n📍 الولاية: ${currentPassData.wilaya}\n🎫 رقم التذكرة: ${currentPassData.ticket}\n🏆 الجائزة: 7,000 DA عبر BaridiMob + الحقيبة الذكية (420$ Real Value!)\n🐪 شعارنا: No skills? No problem... Just try! 😂`;
    try {
      await navigator.clipboard.writeText(shareText);
      showToast('📋 تم نسخ نص التحدي! روح ابعثو في قروب الواتساب ولا فيسبوك دوك 😂');
    } catch (_) {
      showToast('📋 النسخ التلقائي محظور، صور البادج وبارطاجيه ديركت!');
    }
  });

  document.getElementById('register-another-btn').addEventListener('click', () => {
    vipPassView.hidden = true;
    regForm.hidden = false;
    regForm.reset();
    wilayaJokeEl.textContent = '';
    ripWarning.hidden = true;
    document.getElementById('real-name').focus();
  });
})();
