/* ==========================================================================
   ДОЛГОЛЕТИЕ · LONGEVITY MOUNTAIN OASIS (МЕЗМАЙ, 750 М)
   Interactive Client Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavigation();
  initHeroVisualSwitcher();
  initTabs();
  initAltitudeExplorer();
  initVillaViewToggle();
  initCircadianTimeline();
  initHydroSimulator();
  initEconomicsComparator();
  initLightbox();
  initApplicationForm();
});

/* --------------------------------------------------------------------------
   1. Theme Toggle (Nocturnal Forest Dark / Limestone Parchment Light)
   -------------------------------------------------------------------------- */
function initTheme() {
  const btn = document.getElementById('themeToggle');
  const root = document.documentElement;
  const saved = localStorage.getItem('dolgoletie-theme');
  if (saved === 'light') {
    root.setAttribute('data-theme', 'light');
  }
  updateThemeButton(btn, root.getAttribute('data-theme') === 'light');

  if (btn) {
    btn.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        localStorage.setItem('dolgoletie-theme', 'dark');
        updateThemeButton(btn, false);
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem('dolgoletie-theme', 'light');
        updateThemeButton(btn, true);
      }
    });
  }
}

function updateThemeButton(btn, isLight) {
  if (!btn) return;
  btn.setAttribute('title', isLight ? 'Переключить в ночной циркадный режим' : 'Переключить в дневной режим');
  btn.innerHTML = isLight
    ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'
    : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
}

/* --------------------------------------------------------------------------
   2. Navigation Drawer & Scroll Spy
   -------------------------------------------------------------------------- */
function initNavigation() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      drawer.classList.toggle('open');
    });
    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => drawer.classList.remove('open'));
    });
  }

  const allBtn = document.getElementById('allSectionsBtn');
  const allMenu = document.getElementById('allSectionsMenu');
  if (allBtn && allMenu) {
    allBtn.addEventListener('click', e => {
      e.stopPropagation();
      const open = allMenu.classList.toggle('open');
      allBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    allMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        allMenu.classList.remove('open');
        allBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('click', e => {
      if (!allMenu.contains(e.target) && e.target !== allBtn) {
        allMenu.classList.remove('open');
        allBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        allMenu.classList.remove('open');
        allBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === id);
          });
        }
      });
    },
    { rootMargin: '-25% 0px -65% 0px' }
  );

  sections.forEach(sec => observer.observe(sec));
}

/* --------------------------------------------------------------------------
   3. Hero Background Visual Switcher
   -------------------------------------------------------------------------- */
function initHeroVisualSwitcher() {
  const heroImg = document.getElementById('heroBgImg');
  const captionEl = document.getElementById('heroVisualCaption');
  const thumbs = document.querySelectorAll('.hero-thumb');
  if (!heroImg || !thumbs.length) return;

  thumbs.forEach(btn => {
    btn.addEventListener('click', () => {
      thumbs.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      heroImg.style.opacity = '0.35';
      setTimeout(() => {
        heroImg.src = btn.dataset.src;
        heroImg.alt = btn.dataset.alt || 'Визуализация проекта Долголетие';
        if (captionEl) captionEl.textContent = btn.dataset.caption || '';
        heroImg.style.opacity = '1';
      }, 160);
    });
  });
}

/* --------------------------------------------------------------------------
   4. Generic Tab Switcher ([data-tab-group])
   -------------------------------------------------------------------------- */
function initTabs() {
  document.querySelectorAll('[data-tab-group]').forEach(groupEl => {
    const buttons = groupEl.querySelectorAll('[data-tab-target]');
    const panels = groupEl.querySelectorAll('[data-tab-panel]');

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        buttons.forEach(b => b.classList.toggle('active', b === btn));
        panels.forEach(p => {
          p.classList.toggle('active', p.getAttribute('data-tab-panel') === target);
        });
      });
    });
  });
}

/* --------------------------------------------------------------------------
   5. Altitude Physiology Explorer (0m City vs 750m Mezmay vs 2800m High)
   -------------------------------------------------------------------------- */
function initAltitudeExplorer() {
  const buttons = document.querySelectorAll('[data-altitude]');
  const titleEl = document.getElementById('altTitle');
  const po2El = document.getElementById('altPo2');
  const hifEl = document.getElementById('altHif');
  const pmEl = document.getElementById('altPm');
  const ionsEl = document.getElementById('altIons');
  const summaryEl = document.getElementById('altSummary');

  const states = {
    '0': {
      title: 'Мегаполис на уровне моря (0–150 м): хронический токсический стресс',
      po2: '100% (избыточный покой, без гормезиса)',
      hif: 'Не активен (гипоксическая тренировка митохондрий отсутствует)',
      pm: 'Высокий уровень PM2.5, тяжёлые металлы, смог и шум',
      ions: '100 – 400 ионов/см³ (дефицит аэроионов)',
      summary: 'Постоянная фоновая интоксикация, синий свет экранов и акустический шум поддерживают повышенный кортизол, ускоряют inflammaging и сокращают Healthspan на 10–15 лет.'
    },
    '750': {
      title: 'Мезмай, каньон Курджипса (750 м): физиологический оптимум «Долголетия»',
      po2: '~91.8% от уровня моря (мягкая интервальная стимуляция без горной болезни)',
      hif: 'Мягкая активация HIF-1α: стимуляция эритропоэтина, капилляризация миокарда и митохондриальный биогенез',
      pm: 'Нулевой уровень PM2.5, тройной щит хребтов Гуама, Азиш-Тау и Орлиной полки',
      ions: '10 000 – 35 000 ионов/см³ (эффект Ленарда от водопадов + пихтовые фитонциды)',
      summary: 'Золотая середина физиологии: отсутствует риск гипоксического истощения высокогорья, но организм круглосуточно тренирует сосуды, митохондрии и иммунитет в абсолютно чистом воздухе.'
    },
    '2800': {
      title: 'Экстремальное высокогорье (2500–3000+ м): перегрузка и риск гипоксического стресса',
      po2: '~72% от уровня моря (острый дефицит кислорода)',
      hif: 'Гиперактивация с риском легочной гипертензии, сгущения крови и фрагментации сна',
      pm: 'Чистый воздух, но жёсткие ветра и резкие перепады давления',
      ions: 'Высокая ионизация, но холодовой и барометрический стресс для ССС',
      summary: 'Длительное круглогодичное проживание выше 2500 м не подходит для восстановления людей старшего и среднего возраста из-за хронической нагрузки на сердце и нарушения глубоких фаз сна.'
    }
  };

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-altitude');
      const data = states[key];
      if (!data) return;
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      if (titleEl) titleEl.textContent = data.title;
      if (po2El) po2El.textContent = data.po2;
      if (hifEl) hifEl.textContent = data.hif;
      if (pmEl) pmEl.textContent = data.pm;
      if (ionsEl) ionsEl.textContent = data.ions;
      if (summaryEl) summaryEl.textContent = data.summary;
    });
  });
}

/* --------------------------------------------------------------------------
   6. Cascade Villa View Switcher (Exterior / Interior / Blueprint)
   -------------------------------------------------------------------------- */
function initVillaViewToggle() {
  const buttons = document.querySelectorAll('[data-villa-view]');
  const views = document.querySelectorAll('[data-villa-pane]');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const v = btn.getAttribute('data-villa-view');
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      views.forEach(p => {
        p.style.display = p.getAttribute('data-villa-pane') === v ? 'block' : 'none';
      });
    });
  });
}

/* --------------------------------------------------------------------------
   7. Circadian 24-Hour Resident Protocol Interactive Timeline
   -------------------------------------------------------------------------- */
function initCircadianTimeline() {
  const slots = [
    {
      time: '06:30 – 07:30',
      short: 'Пробуждение',
      title: 'Солнечное пробуждение, живая вода и утренняя инсоляция',
      kelvin: 'Естественный рассвет · 5500K–6500K',
      biology: 'Сброс супрахиазматического ядра, здоровый утренний пик кортизола, старт метаболизма',
      detail: 'Подъём без резких будильников с первыми лучами солнца над хребтом. Первый стакан тёплой горной родниковой воды со сбалансированным уровнем кальция, магния и отрицательным ОВП. 15 минут открытого утреннего света на приватной видовой террасе.'
    },
    {
      time: '07:30 – 09:00',
      short: 'Терренкур',
      title: 'Утренний горный терренкур и дыхательная гимнастика у водопада',
      kelvin: 'Дневной горный спектр · 6500K',
      biology: 'Лимфодренаж, активация HIF-1α на высоте 750 м, насыщение фитонцидами пихты',
      detail: 'Прогулка по лесным терренкурам вдоль каньона реки Курджипс (нагрузка в рамках 10 000–15 000 шагов в день). Дыхательные практики у водопадов Исиченко и Чинарский в потоке отрицательных аэроионов (10 000–35 000 ионов/см³).'
    },
    {
      time: '09:00 – 10:00',
      short: 'Бранч 16/8',
      title: 'Питательный бранч: открытие интервального пищевого окна 16/8',
      kelvin: 'Естественное дневное освещение',
      biology: 'Стабильная гликемия (HOMA-IR < 1.0), ноль инсулиновых скачков, питание микробиома',
      detail: 'Рацион из локальных фермерских и пермакультурных продуктов 0-км: растительные жиры, омега-3 (целевой индекс 1:3–1:4), клетчатка, ферментированные овощи, дикоросы, лесные ягоды (черника, брусника, облепиха) и козий сыр свободного выпаса.'
    },
    {
      time: '10:00 – 13:30',
      short: 'Икигай',
      title: 'Фаза ясного фокуса: глубокое созидание, наука и творчество',
      kelvin: 'Когнитивный фокус · 5000K–6000K',
      biology: 'Максимальная когнитивная продуктивность в акустической тишине без информационного шума',
      detail: 'Время написания научных трудов, книг, стратегических разработок и исследовательских проектов в видовых коворкингах, студиях Focus & Lounge или на личной террасе вдали от городской суеты.'
    },
    {
      time: '13:30 – 15:00',
      short: 'Биохакинг',
      title: 'Высокогорная декомпрессия, сиеста и процедуры в скальном центре',
      kelvin: 'Спокойный полуденный свет',
      biology: 'Митофагия (IHHT), синтез белков RBM3 (крио −110 °C), сосудистая разгрузка',
      detail: 'Короткая восстановительная сиеста 20–30 минут, затем персональный протокол в скальном центре: курс интервальной гипокси-гиперокситерапии (IHHT, 10–14% / 32–36% O₂), барокамера HBOT, криосауна (−110 °C) или плавание в консольном инфинити-бассейне.'
    },
    {
      time: '15:00 – 17:30',
      short: 'Сообщество',
      title: 'Социальный капитал: оранжереи, мастерские, лекции и менторство',
      kelvin: 'Тёплое предвечернее солнце · 4000K',
      biology: 'Защита от социальной изоляции, окситоциновый баланс, смысл и принадлежность',
      detail: 'Совместная работа в купольных пермакультурных теплицах и аптекарских огородах, ремесленные мастерские, интеллектуальные дискуссии, обмен опытом и лекции резидентов в амфитеатре под открытым небом.'
    },
    {
      time: '17:30 – 18:30',
      short: 'Ужин 80%',
      title: 'Лёгкий ужин по правилу Окинавы «Хара Хачи Бу»',
      kelvin: 'Закат · переход к 2700K',
      biology: 'Закрытие пищевого окна (16/8), активация ночной аутофагии, лёгкость ЖКТ',
      detail: 'Выход из-за стола с ощущением сытости на 80%. Печёные горные корнеплоды, бобовые, листовая зелень и свежая дикая горная форель — без сахара, ультрапереработанных продуктов и тяжёлой пищи на ночь.'
    },
    {
      time: '19:00 – 21:30',
      short: 'Детокс и Термы',
      title: 'Вечерний цифровой детокс, травяные сборы и термальный покой',
      kelvin: 'Янтарный циркадный свет · 2700K → 1800K',
      biology: 'Свободный подъём эндогенного мелатонина, глубокое снижение симпатического тонуса',
      detail: 'Отключение синего спектра экранов, включение мягкого янтарного освещения. Чайные церемонии у костра с мезмайскими эндемиками (чабрец, душица, мята, шиповник), парение в кедровых фитопарных на пихте, флоатинг с магниевой солью или онсэн на террасе.'
    },
    {
      time: '22:00',
      short: 'Глубокий сон',
      title: 'Регенеративный глубокий сон в абсолютной горной тишине',
      kelvin: '100% Blackout · 0 люкс',
      biology: 'Глимфатическая очистка мозга, пик выработки соматотропина и высокий ночной RMSSD',
      detail: 'Сон в прохладной спальне при 17–19 °C на органическом латексном матрасе, в зоне с полным экранированием ЭМП (без Wi-Fi шума в спальне), под мягкий естественный белый шум горной реки Курджипс.'
    }
  ];

  const pills = document.querySelectorAll('.time-pill');
  const elTime = document.getElementById('circTime');
  const elTitle = document.getElementById('circTitle');
  const elKelvin = document.getElementById('circKelvin');
  const elBiology = document.getElementById('circBiology');
  const elDetail = document.getElementById('circDetail');

  function renderSlot(idx) {
    const s = slots[idx];
    if (!s) return;
    pills.forEach((p, i) => p.classList.toggle('active', i === idx));
    if (elTime) elTime.textContent = s.time;
    if (elTitle) elTitle.textContent = s.title;
    if (elKelvin) elKelvin.textContent = s.kelvin;
    if (elBiology) elBiology.textContent = s.biology;
    if (elDetail) elDetail.textContent = s.detail;
  }

  pills.forEach((pill, index) => {
    pill.addEventListener('click', () => renderSlot(index));
  });
  renderSlot(0);
}

/* --------------------------------------------------------------------------
   8. Kurdzhips Run-of-River Micro-Hydro Power & Balance Simulator
   -------------------------------------------------------------------------- */
function initHydroSimulator() {
  const qSlider = document.getElementById('hydroFlowSlider');
  const hSlider = document.getElementById('hydroHeadSlider');
  const qValEl = document.getElementById('hydroFlowVal');
  const hValEl = document.getElementById('hydroHeadVal');
  const pOutEl = document.getElementById('hydroPowerOut');
  const coverageEl = document.getElementById('hydroCoverage');
  const formulaEcho = document.getElementById('hydroFormulaEcho');
  const hydroBar = document.getElementById('hydroBarFill');
  const presetBtns = document.querySelectorAll('[data-hydro-preset]');

  if (!qSlider || !hSlider) return;

  function updateHydro() {
    const Q = parseFloat(qSlider.value);
    const H = parseFloat(hSlider.value);
    const eta = 0.85;
    const rho = 1000;
    const g = 9.81;
    // Power in kW: (eta * rho * g * Q * H) / 1000
    const powerKw = (eta * rho * g * Q * H) / 1000;
    const cappedKw = Math.min(powerKw, 200); // 2 modular turbines x 100 kW
    const baseDemand = 125;
    const coveragePct = Math.round((cappedKw / baseDemand) * 100);

    if (qValEl) qValEl.textContent = Q.toFixed(2) + ' м³/с';
    if (hValEl) hValEl.textContent = H.toFixed(1) + ' м';
    if (pOutEl) pOutEl.textContent = powerKw.toFixed(1) + ' кВт' + (powerKw > 200 ? ' (ограничено 200 кВт)' : '');
    if (formulaEcho) {
      formulaEcho.textContent = `P = 0.85 × 1000 × 9.81 × ${Q.toFixed(2)} × ${H.toFixed(1)} = ${powerKw.toFixed(1)} кВт`;
    }
    if (coverageEl) {
      if (cappedKw >= 195) {
        coverageEl.textContent = `${coveragePct}% от базовой нагрузки (125 кВт) — профицит заряжает BESS (500 кВт·ч)`;
      } else if (cappedKw >= 120) {
        coverageEl.textContent = `${coveragePct}% от базовой нагрузки (125 кВт) — 100% автономия от реки; пики (до 220 кВт) страхует BESS + 100 кВт солнечных панелей`;
      } else {
        coverageEl.textContent = `${coveragePct}% от базовой нагрузки — дефицит компенсируется крышными панелями 100 кВт и BESS 500 кВт·ч`;
      }
    }
    if (hydroBar) {
      hydroBar.style.width = Math.min(100, (cappedKw / 220) * 100).toFixed(1) + '%';
    }
  }

  qSlider.addEventListener('input', updateHydro);
  hSlider.addEventListener('input', updateHydro);

  presetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      qSlider.value = btn.getAttribute('data-q');
      hSlider.value = btn.getAttribute('data-h');
      updateHydro();
    });
  });

  updateHydro();
}

/* --------------------------------------------------------------------------
   9. Debt-Free Syndicate vs Bank Credit Interactive Comparator
   -------------------------------------------------------------------------- */
function initEconomicsComparator() {
  const rateSlider = document.getElementById('bankRateSlider');
  const rateVal = document.getElementById('bankRateVal');
  const bankTotalEl = document.getElementById('bankTotalOut');
  const savingsEl = document.getElementById('bankSavingsOut');

  if (!rateSlider) return;

  function calc() {
    const capex = 21.6; // $21.6M syndicate pool
    const rate = parseFloat(rateSlider.value); // % per year
    const years = 7;
    // Simple amortized approximation over 7 years: avg principal ~ 55% * rate * years
    const interestOverpayment = capex * (rate / 100) * years * 0.58;
    const totalWithBank = capex + interestOverpayment;

    if (rateVal) rateVal.textContent = rate.toFixed(0) + '% годовых';
    if (bankTotalEl) bankTotalEl.textContent = '$' + totalWithBank.toFixed(1) + 'M (включая $' + interestOverpayment.toFixed(1) + 'M процентов банку)';
    if (savingsEl) savingsEl.textContent = '+$' + interestOverpayment.toFixed(1) + 'M остаётся внутри посёлка и в доходах пайщиков';
  }

  rateSlider.addEventListener('input', calc);
  calc();
}

/* --------------------------------------------------------------------------
   10. Lightbox Modal for Gallery & Concept Renders
   -------------------------------------------------------------------------- */
function initLightbox() {
  const backdrop = document.getElementById('lightboxModal');
  const imgEl = document.getElementById('lightboxImg');
  const titleEl = document.getElementById('lightboxTitle');
  const descEl = document.getElementById('lightboxDesc');
  const closeBtn = document.getElementById('lightboxClose');

  if (!backdrop) return;

  document.querySelectorAll('[data-lightbox]').forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      if (!img) return;
      imgEl.src = img.src;
      imgEl.alt = img.alt;
      titleEl.textContent = card.getAttribute('data-title') || img.alt || '';
      descEl.textContent = card.getAttribute('data-desc') || '';
      backdrop.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => backdrop.classList.remove('open'));
  }
  backdrop.addEventListener('click', e => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });
}

/* --------------------------------------------------------------------------
   11. Closed Application Dossier Form (Client-Side Dossier Preview)
   -------------------------------------------------------------------------- */
function initApplicationForm() {
  const form = document.getElementById('ethicsApplicationForm');
  const modal = document.getElementById('dossierModal');
  const closeBtn = document.getElementById('dossierClose');
  const copyBtn = document.getElementById('dossierCopyBtn');
  const bodyEl = document.getElementById('dossierBody');

  if (!form || !modal) return;

  let generatedText = '';

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('appName').value.trim();
    const domain = document.getElementById('appDomain').value.trim();
    const role = document.getElementById('appFormat').value;
    const essay = document.getElementById('appEssay').value.trim();
    const contact = document.getElementById('appContact').value.trim();

    if (!name || !contact || !essay) return;

    generatedText = [
      'ЗАЯВКА В ЭТИЧЕСКИЙ СОВЕТ ЗПК «ДОЛГОЛЕТИЕ» (МЕЗМАЙ, 750 М)',
      '------------------------------------------------------------',
      `Кандидат: ${name}`,
      `Сфера созидания и экспертизы: ${domain || 'Не указана'}`,
      `Формат участия: ${role}`,
      `Контакт для связи: ${contact}`,
      '',
      'Мотивационное эссе («Зачем мне Мезмай и следующие 30 лет активной жизни»):',
      essay,
      '------------------------------------------------------------',
      'Статус: Подготовлено к рассмотрению на заседании Этического совета (порог ≥ 75% голосов).'
    ].join('\n');

    if (bodyEl) bodyEl.textContent = generatedText;
    modal.classList.add('open');
  });

  if (closeBtn) closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(generatedText);
        copyBtn.textContent = 'Скопировано в буфер обмена';
        setTimeout(() => {
          copyBtn.textContent = 'Скопировать текст заявки';
        }, 2500);
      } catch {
        copyBtn.textContent = 'Выделите текст вручную выше';
      }
    });
  }
}
