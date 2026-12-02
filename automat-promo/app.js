'use strict';

(() => {
  const ORBIT_FRAMES = Array.from({ length: 8 }, (_, i) => `assets/automat-max/orbit-0${i + 1}.png`);

  const NODES = [
    {
      title: 'Прифуговка PCD и разделительная жидкость',
      desc: 'Алмазные фрезы убирают ступеньку подрезной пилы до клея, а жидкость не дает клеевому составу прикипать к пласти.',
      edgeLabel: 'Срез 90° выравнивается алмазной фрезой PCD',
      photo: 'assets/automat-max/construction-05.jpg',
      alt: 'Узел алмазных фрез прифуговки PCD',
      beamX: 28,
      trackPct: 0
    },
    {
      title: 'ИК-подогрев и съемная клеевая ванна',
      desc: 'Инфракрасная лампа прогревает торец перед прижимом. Тефлоновая ванна снимается за пару минут для чистки и смены клея.',
      edgeLabel: 'Торцовый прогрев ИК и прижим клеевой ленты',
      photo: 'assets/automat-max/construction-08.jpg',
      alt: 'Съемная клеевая ванна с тефлоновым покрытием и ИК-подогрев',
      beamX: 37.5,
      trackPct: 17
    },
    {
      title: 'Двухмоторная торцовка HIWIN',
      desc: 'Два независимых двигателя на линейных направляющих HIWIN с автосмазкой ровно торцуют кромку на скорости до 16 м/мин.',
      edgeLabel: 'Отсечение переднего и заднего свесов HIWIN',
      photo: 'assets/automat-max/construction-15.jpg',
      alt: 'Узел двухмоторной торцовки на направляющих HIWIN',
      beamX: 49,
      trackPct: 37
    },
    {
      title: 'Фрезеровка Z6 и обкатка углов RAUND',
      desc: 'Шестизубые фрезы R2 снимают свесы, а узел RAUND с отдельным ресивером закрывает передние и задние углы без ручной доработки.',
      edgeLabel: 'Скругление острого стыка кромки в радиус R2',
      photo: 'assets/automat-max/construction-18.jpg',
      alt: 'Узел фрезеровки Z6 и обкатки углов RAUND',
      beamX: 70.5,
      trackPct: 75
    },
    {
      title: 'Радиусная циклевка R2',
      desc: 'Снимает микроволну после фрезерования и отводит ленточную стружку ПВХ в отдельный буферный бункер.',
      edgeLabel: 'Радиусная циклевка снимает микроволну ПВХ',
      photo: 'assets/automat-max/construction-22.jpg',
      alt: 'Узел радиусной циклевки R2',
      beamX: 77.5,
      trackPct: 87
    },
    {
      title: 'Очистительная жидкость и полировка',
      desc: 'Удаляет остатки разделителя и полирует радиус до заводского глянца прямо на выходе щита.',
      edgeLabel: 'Полировка до заводского глянца без ручной доводки',
      photo: 'assets/automat-max/construction-25.jpg',
      alt: 'Узел полировки кромки на выходе',
      beamX: 84.5,
      trackPct: 100
    }
  ];

  const VERSIONS = {
    base: {
      short: '2.0',
      name: 'KROM AUTOMAT 2.0',
      priceNum: 640000,
      price: '640 000 ₽',
      summary: 'Базовая модель линейки: съемная клеевая ванна, двухмоторная торцовка, 6-зубые фрезы Z6 (R2), циклевка и полировка.',
      deltas: [
        'Съемная клеевая ванна и пневматический прижим кромки 0,3–2 мм',
        'Двухмоторная торцовка, 6-зубые фрезы Z6 (R2), циклевка и полировка',
        'Подача 8 / 12 / 16 м/мин в компактной станине 3340 мм'
      ],
      power: '5,5 кВт · 380 В',
      dims: '3340 × 950 × 1490 мм',
      weight: '731 кг',
      cardUrl: 'https://krom-stanki.ru/catalog/kromkooblicovochnye-avtomaticheskie-stanki/krom_automat_2_0',
      zones: { prefug: 'off', glue: 'on', trim: 'on', raund: 'off', scrape: 'on', polish: 'on' }
    },
    plus: {
      short: 'PLUS',
      name: 'KROM AUTOMAT 2.0 PLUS',
      priceNum: 880000,
      price: '880 000 ₽',
      summary: 'Добавляет к базе алмазную прифуговку торца PCD, ИК-подогрев торца и обе технологические жидкости.',
      deltas: [
        'Узел прифуговки торца (PCD): убирает ступеньку и сколы до нанесения клея',
        'Инфракрасный подогрев торца для стабильной адгезии на холодной плите',
        'Разделительная и очистительная жидкости для чистого щита без ручной оттирки'
      ],
      power: '8,15 кВт · 380 В',
      dims: '3450 × 780 × 1420 мм',
      weight: '872 кг',
      cardUrl: 'https://krom-stanki.ru/catalog/kromkooblicovochnye-avtomaticheskie-stanki/krom_automat_2_0_plus',
      zones: { prefug: 'new', glue: 'new', trim: 'on', raund: 'off', scrape: 'on', polish: 'new' }
    },
    max: {
      short: 'MAX',
      name: 'KROM AUTOMAT 2.0 MAX',
      priceNum: 1060000,
      price: '1 060 000 ₽',
      summary: 'Флагман линейки: добавляет обкатку углов RAUND, направляющие торцовки HIWIN с автосмазкой и станину 4190 мм.',
      deltas: [
        'Система обкатки углов RAUND с отдельным ресивером',
        'Линейные направляющие торцовки HIWIN с централизованной автосмазкой',
        'Все узлы PLUS (прифуговка PCD, ИК-подогрев, жидкости) и базы (съемная ванна, Z6)'
      ],
      power: '8,5 кВт · 380 В',
      dims: '4190 × 950 × 1490 мм',
      weight: '1006 кг',
      cardUrl: 'https://krom.devbitrix.atwinta.site/catalog/kromkooblitsovochnye-avtomaticheskie-stanki/product/krom-automat-2-0-max-new-2026-/',
      zones: { prefug: 'on', glue: 'on', trim: 'new', raund: 'new', scrape: 'on', polish: 'on' }
    }
  };

  const formatInt = n => new Intl.NumberFormat('ru-RU').format(Math.round(n));
  const formatRub = n => formatInt(n) + '\u00a0₽';

  // Header scroll state & mobile drawer
  const header = document.getElementById('top');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const syncHeaderScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeaderScroll, { passive: true });
  syncHeaderScroll();

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = !mobileDrawer.hidden;
      mobileDrawer.hidden = open;
      menuToggle.setAttribute('aria-expanded', String(!open));
    });
    mobileDrawer.addEventListener('click', e => {
      if (e.target.closest('a')) {
        mobileDrawer.hidden = true;
        menuToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ЭКРАН 1: Интерактивный 360° осмотр станка
  const heroTurntable = document.getElementById('heroTurntable');
  const heroMachine = document.getElementById('heroMachine');
  const heroAngleReadout = document.getElementById('heroAngleReadout');
  const heroHint = document.getElementById('heroHint');
  const heroOrbitToggle = document.getElementById('heroOrbitToggle');
  const heroPresetBtns = Array.from(document.querySelectorAll('[data-orbit-preset]'));
  let orbitFrame = 0;
  let orbitStepTimer = null;
  let orbitAutoTimer = null;

  ORBIT_FRAMES.slice(1).forEach(src => {
    const img = new Image();
    img.src = src;
  });

  function setOrbitFrame(index, { nudge = 0 } = {}) {
    const prevFrame = orbitFrame;
    orbitFrame = ((index % ORBIT_FRAMES.length) + ORBIT_FRAMES.length) % ORBIT_FRAMES.length;
    const nextSrc = ORBIT_FRAMES[orbitFrame];
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (heroMachine) {
      heroMachine.src = nextSrc;
      if (nudge !== 0 && !reduced && window.gsap && orbitFrame !== prevFrame) {
        window.gsap.killTweensOf(heroMachine, 'x');
        window.gsap.fromTo(
          heroMachine,
          { x: nudge * 8 },
          { x: 0, duration: 0.24, ease: 'power2.out', overwrite: 'auto' }
        );
      }
    }

    if (heroTurntable) heroTurntable.dataset.frame = String(orbitFrame);
    if (heroAngleReadout) heroAngleReadout.textContent = `${orbitFrame * 45}°`;
    heroPresetBtns.forEach(btn => {
      const target = Number(btn.dataset.orbitPreset);
      const isInsidePreset = target === 4 && orbitFrame >= 4 && orbitFrame <= 6;
      const isFrontPreset = target === 0 && (orbitFrame === 0 || orbitFrame === 1 || orbitFrame === 7);
      btn.classList.toggle('is-active', isInsidePreset || isFrontPreset);
    });
  }

  function stopAutoOrbit() {
    if (orbitAutoTimer) {
      clearInterval(orbitAutoTimer);
      orbitAutoTimer = null;
    }
    if (orbitStepTimer) {
      clearTimeout(orbitStepTimer);
      orbitStepTimer = null;
    }
    if (heroOrbitToggle) {
      heroOrbitToggle.classList.remove('is-active');
      heroOrbitToggle.setAttribute('aria-pressed', 'false');
      heroOrbitToggle.setAttribute('aria-label', 'Запустить вращение 360°');
    }
  }

  function orbitToFrame(targetIdx) {
    stopAutoOrbit();
    const n = ORBIT_FRAMES.length;
    const diff = ((targetIdx - orbitFrame + n + n / 2) % n) - n / 2;
    if (diff === 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOrbitFrame(targetIdx);
      return;
    }
    const dir = Math.sign(diff);
    let remaining = Math.abs(diff);
    const step = () => {
      setOrbitFrame(orbitFrame + dir, { nudge: dir });
      remaining -= 1;
      if (remaining > 0) {
        orbitStepTimer = setTimeout(step, 165);
      } else {
        orbitStepTimer = null;
      }
    };
    step();
  }

  heroPresetBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      orbitToFrame(Number(btn.dataset.orbitPreset || 0));
    });
  });

  if (heroOrbitToggle) {
    heroOrbitToggle.addEventListener('click', () => {
      if (orbitAutoTimer) {
        stopAutoOrbit();
        return;
      }
      stopAutoOrbit();
      heroOrbitToggle.classList.add('is-active');
      heroOrbitToggle.setAttribute('aria-pressed', 'true');
      heroOrbitToggle.setAttribute('aria-label', 'Остановить вращение 360°');
      setOrbitFrame(orbitFrame + 1, { nudge: 1 });
      orbitAutoTimer = setInterval(() => {
        setOrbitFrame(orbitFrame + 1, { nudge: 1 });
      }, 1150);
    });
  }

  if (heroTurntable) {
    let dragging = false;
    let startX = 0;
    let startFrame = 0;

    heroTurntable.addEventListener('pointerdown', e => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      stopAutoOrbit();
      dragging = true;
      startX = e.clientX;
      startFrame = orbitFrame;
      heroTurntable.classList.add('is-dragging');
      heroTurntable.setPointerCapture?.(e.pointerId);
      if (heroHint) heroHint.classList.add('is-dismissed');
    });

    heroTurntable.addEventListener('pointermove', e => {
      if (!dragging) return;
      const deltaFrames = Math.round((e.clientX - startX) / 46);
      if (startFrame + deltaFrames !== orbitFrame && ((startFrame + deltaFrames) % 8 + 8) % 8 !== orbitFrame) {
        setOrbitFrame(startFrame + deltaFrames);
      }
    });

    const endDrag = e => {
      if (!dragging) return;
      dragging = false;
      heroTurntable.classList.remove('is-dragging');
      if (heroTurntable.hasPointerCapture?.(e.pointerId)) {
        heroTurntable.releasePointerCapture(e.pointerId);
      }
    };

    heroTurntable.addEventListener('pointerup', endDrag);
    heroTurntable.addEventListener('pointercancel', endDrag);
    heroTurntable.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') {
        stopAutoOrbit();
        setOrbitFrame(orbitFrame + 1);
      } else if (e.key === 'ArrowLeft') {
        stopAutoOrbit();
        setOrbitFrame(orbitFrame - 1);
      }
    });
  }

  // ЭКРАН 2: Journey state, живой проход и ScrollTrigger
  const panorama = document.getElementById('journeyPanorama');
  const macroImg = document.getElementById('journeyMacroImg');
  const macroTag = document.getElementById('journeyMacroTag');
  const nodeTitle = document.getElementById('journeyNodeTitle');
  const nodeDesc = document.getElementById('journeyNodeDesc');
  const edgeSim = document.getElementById('edgeSim');
  const edgeSimLabel = document.getElementById('edgeSimLabel');
  const journeyPlayBtn = document.getElementById('journeyPlayBtn');
  const journeyPlayText = document.getElementById('journeyPlayText');
  const journeyPlaySvg = journeyPlayBtn?.querySelector('.btn-svg--play');
  const journeyPauseSvg = journeyPlayBtn?.querySelector('.btn-svg--pause');
  const pins = Array.from(document.querySelectorAll('.node-pin'));
  const tabs = Array.from(document.querySelectorAll('.journey-tab'));
  let activeNodeIndex = -1;
  let journeyTrigger = null;
  let journeyDemoTween = null;
  let jumpingTimer = null;
  let jumpingTarget = null;
  let demoDecoupledScrollY = null;
  const journeyDemoState = { progress: 0 };

  function setPlayBtnUi(playing) {
    if (!journeyPlayBtn) return;
    journeyPlayBtn.classList.toggle('is-playing', playing);
    journeyPlayBtn.setAttribute('aria-pressed', String(playing));
    if (journeyPlaySvg) journeyPlaySvg.hidden = playing;
    if (journeyPauseSvg) journeyPauseSvg.hidden = !playing;
    if (journeyPlayText) {
      journeyPlayText.textContent = playing ? 'Пауза' : 'Запустить проход (16 м/мин)';
    }
  }

  function applyJourneyProgress(progress) {
    const p = Math.max(0, Math.min(1, progress));
    journeyDemoState.progress = p;
    const f = p * (NODES.length - 1);
    const i0 = Math.min(NODES.length - 1, Math.floor(f));
    const i1 = Math.min(NODES.length - 1, i0 + 1);
    const frac = f - i0;
    const beam = NODES[i0].beamX + (NODES[i1].beamX - NODES[i0].beamX) * frac;
    const track = NODES[i0].trackPct + (NODES[i1].trackPct - NODES[i0].trackPct) * frac;

    let nearest = 0;
    let bestDist = Infinity;
    NODES.forEach((n, idx) => {
      const d = Math.abs(beam - n.beamX);
      if (d < bestDist) {
        bestDist = d;
        nearest = idx;
      }
    });

    if (jumpingTarget !== null) {
      setJourneyNode(jumpingTarget, false);
    } else {
      setJourneyNode(nearest, false);
    }
    if (panorama) {
      panorama.style.setProperty('--reveal-x', beam.toFixed(2) + '%');
      panorama.style.setProperty('--track-pct', track.toFixed(1) + '%');
    }
  }

  function stopJourneyDemo(keepPosition = false) {
    if (journeyDemoTween) {
      journeyDemoTween.kill();
      journeyDemoTween = null;
    }
    if (keepPosition) {
      demoDecoupledScrollY = window.scrollY;
    }
    setPlayBtnUi(false);
  }

  function setJourneyNode(index, syncBeam = true) {
    const idx = Math.max(0, Math.min(NODES.length - 1, index));
    if (idx === activeNodeIndex && !syncBeam) return;
    activeNodeIndex = idx;
    const node = NODES[idx];

    if (panorama && syncBeam) {
      journeyDemoState.progress = idx / (NODES.length - 1);
      panorama.style.setProperty('--reveal-x', node.beamX + '%');
      panorama.style.setProperty('--track-pct', node.trackPct + '%');
    }
    if (macroTag) macroTag.textContent = `Узел 0${idx + 1} / 06`;
    if (nodeTitle) nodeTitle.textContent = node.title;
    if (nodeDesc) nodeDesc.textContent = node.desc;
    if (edgeSim) edgeSim.dataset.stage = String(idx);
    if (edgeSimLabel) edgeSimLabel.textContent = node.edgeLabel;
    if (macroImg && macroImg.getAttribute('src') !== node.photo) {
      macroImg.style.opacity = '0.45';
      macroImg.classList.remove('is-kenburns');
      macroImg.src = node.photo;
      macroImg.alt = node.alt;
      requestAnimationFrame(() => {
        macroImg.style.opacity = '1';
        void macroImg.offsetWidth;
        macroImg.classList.add('is-kenburns');
      });
    }

    pins.forEach((btn, i) => btn.classList.toggle('is-active', i === idx));
    tabs.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }

  setJourneyNode(0, true);

  function jumpToNode(idx) {
    stopJourneyDemo(false);
    demoDecoupledScrollY = null;
    if (jumpingTimer) clearTimeout(jumpingTimer);
    jumpingTarget = idx;
    setJourneyNode(idx, true);
    if (journeyTrigger && window.matchMedia('(min-width: 1024px)').matches) {
      const targetProgress = idx / (NODES.length - 1);
      const y = journeyTrigger.start + (journeyTrigger.end - journeyTrigger.start) * targetProgress;
      window.scrollTo({ top: Math.round(y), behavior: 'smooth' });
      jumpingTimer = setTimeout(() => {
        jumpingTarget = null;
        setJourneyNode(idx, true);
        jumpingTimer = null;
      }, 650);
    } else {
      jumpingTarget = null;
    }
  }

  if (journeyPlayBtn) {
    journeyPlayBtn.addEventListener('click', () => {
      if (journeyDemoTween) {
        stopJourneyDemo(true);
        return;
      }
      if (!window.gsap) return;
      demoDecoupledScrollY = null;
      jumpingTarget = null;
      if (journeyDemoState.progress >= 0.96) {
        applyJourneyProgress(0);
      }
      setPlayBtnUi(true);
      const remaining = Math.max(2.5, (1 - journeyDemoState.progress) * 9.5);
      journeyDemoTween = window.gsap.to(journeyDemoState, {
        progress: 1,
        duration: remaining,
        ease: 'none',
        onUpdate: () => applyJourneyProgress(journeyDemoState.progress),
        onComplete: () => stopJourneyDemo(true)
      });
    });
  }

  pins.forEach(btn => {
    btn.addEventListener('click', () => jumpToNode(Number(btn.dataset.node || 0)));
  });
  tabs.forEach(btn => {
    btn.addEventListener('click', () => jumpToNode(Number(btn.dataset.node || 0)));
  });

  // ЭКРАН 3: Интерактивное сравнение угла RAUND До/После
  const raundCompare = document.getElementById('raundCompare');
  const raundStage = document.getElementById('raundStage');
  const raundRange = document.getElementById('raundRange');
  const raundUnitImg = document.getElementById('raundUnitImg');
  const raundModeBtns = Array.from(document.querySelectorAll('[data-raund-mode]'));

  if (raundRange && raundCompare) {
    const syncSplit = () => {
      raundCompare.style.setProperty('--split', `${raundRange.value}%`);
    };
    raundRange.addEventListener('input', syncSplit);
    syncSplit();
  }

  raundModeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const mode = btn.dataset.raundMode === 'unit' ? 'unit' : 'result';
      if (raundCompare) raundCompare.dataset.mode = mode;
      if (raundStage) raundStage.hidden = mode !== 'result';
      if (raundUnitImg) raundUnitImg.hidden = mode !== 'unit';
      raundModeBtns.forEach(b => b.classList.toggle('is-active', b === btn));
    });
  });

  // ЭКРАН 4: Lineup version switcher + живой счётчик цены и вспышка новых узлов
  const versionBtns = Array.from(document.querySelectorAll('.version-btn'));
  const verName = document.getElementById('verName');
  const verPrice = document.getElementById('verPrice');
  const verSummary = document.getElementById('verSummary');
  const verDeltas = document.getElementById('verDeltas');
  const verPower = document.getElementById('verPower');
  const verDims = document.getElementById('verDims');
  const verWeight = document.getElementById('verWeight');
  const verCardLink = document.getElementById('verCardLink');
  const lineupCanvas = document.querySelector('.lineup-machine-canvas');
  const zoneDots = Array.from(document.querySelectorAll('.zone-dot'));
  const tcoModelSelect = document.getElementById('tcoModel');
  let selectedVersionKey = 'max';
  const priceTicker = { val: 1060000 };
  let flashLabelsTimer = null;

  function selectVersion(key, syncTco = true, animate = false) {
    const ver = VERSIONS[key];
    if (!ver) return;
    selectedVersionKey = key;
    if (verName) verName.textContent = ver.name;
    if (verSummary) verSummary.textContent = ver.summary;
    if (verPower) verPower.textContent = ver.power;
    if (verDims) verDims.textContent = ver.dims;
    if (verWeight) verWeight.textContent = ver.weight;
    if (verCardLink) verCardLink.href = ver.cardUrl;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (verPrice) {
      if (animate && window.gsap && !reducedMotion) {
        window.gsap.killTweensOf(priceTicker);
        window.gsap.to(priceTicker, {
          val: ver.priceNum,
          duration: 0.42,
          ease: 'power2.out',
          onUpdate: () => {
            verPrice.textContent = formatRub(priceTicker.val);
          }
        });
      } else {
        window.gsap?.killTweensOf(priceTicker);
        priceTicker.val = ver.priceNum;
        verPrice.textContent = ver.price;
      }
    }

    if (verDeltas) {
      verDeltas.innerHTML = ver.deltas.map(item => `<li>${item}</li>`).join('');
      if (animate && window.gsap && !reducedMotion) {
        window.gsap.from(verDeltas.querySelectorAll('li'), {
          y: 8,
          opacity: 0,
          duration: 0.28,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }
    }
    versionBtns.forEach(btn => {
      const active = btn.dataset.version === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    zoneDots.forEach(dot => {
      const state = ver.zones[dot.dataset.zone] || 'on';
      dot.classList.toggle('is-off', state === 'off');
      dot.classList.toggle('is-new', state === 'new');
    });
    if (syncTco && tcoModelSelect && tcoModelSelect.value !== key) {
      tcoModelSelect.value = key;
      calcTco(true);
    }
  }

  versionBtns.forEach(btn => {
    btn.addEventListener('click', () => selectVersion(btn.dataset.version, true, true));
  });

  // ЭКРАН 5: TCO Calculator (отделенная себестоимость с амортизацией и денежная окупаемость)
  const tcoMeters = document.getElementById('tcoMeters');
  const tcoMetersValue = document.getElementById('tcoMetersValue');
  const tcoOutsource = document.getElementById('tcoOutsource');
  const tcoShifts = document.getElementById('tcoShifts');
  const tcoSetup = document.getElementById('tcoSetup');
  const tcoOperator = document.getElementById('tcoOperator');
  const kpiMeter = document.getElementById('kpiMeter');
  const kpiSaving = document.getElementById('kpiSaving');
  const kpiPayback = document.getElementById('kpiPayback');
  const kpiVolume = document.getElementById('kpiVolume');
  const kpiCapex = document.getElementById('kpiCapex');

  let latestTco = { modelName: 'AUTOMAT 2.0 MAX', meterCost: 9.41, monthlySaving: 250000, paybackMonths: 5.0, metersDay: 700, profitable: true };
  const tickerState = { meterCost: 9.41, monthlySaving: 250000, paybackMonths: 5.0 };

  function renderTcoValues(vals, profitable) {
    if (kpiMeter) kpiMeter.textContent = vals.meterCost.toFixed(2).replace('.', ',') + '\u00a0₽';
    if (kpiSaving) {
      kpiSaving.textContent = profitable
        ? formatRub(vals.monthlySaving)
        : '−' + formatRub(Math.abs(vals.monthlySaving));
    }
    if (kpiPayback) {
      kpiPayback.textContent = !profitable
        ? 'Не окупается'
        : vals.paybackMonths > 60
          ? '60+ мес.'
          : vals.paybackMonths.toFixed(1).replace('.', ',') + '\u00a0мес.';
    }
  }

  function calcTco(animate) {
    const modelKey = tcoModelSelect?.value || selectedVersionKey || 'max';
    const ver = VERSIONS[modelKey] || VERSIONS.max;
    const metersDay = Math.max(100, Number(tcoMeters?.value || 700));
    const outsource = Math.max(10, Number(tcoOutsource?.value || 25));
    const shifts = Math.max(5, Math.min(30, Number(tcoShifts?.value || 21)));
    const setup = Math.max(0, Number(tcoSetup?.value || 0));
    const opSalary = Math.max(20000, Number(tcoOperator?.value || 78000));

    if (tcoMetersValue) tcoMetersValue.textContent = formatInt(metersDay) + '\u00a0м';

    const annualMeters = metersDay * shifts * 12;
    const capex = ver.priceNum + setup;
    const annualDepreciation = capex / 5;
    const annualOperator = opSalary * 12;
    const annualGlue = annualMeters * (1.28 + 0.18);
    const annualMaint = 95000 + (annualMeters / 302400) * 88000;
    const annualPower = (annualMeters / 302400) * 56549;

    const annualOpex = annualOperator + annualGlue + annualMaint + annualPower;
    const annualTotalWithDepr = annualOpex + annualDepreciation;

    const meterCost = annualTotalWithDepr / annualMeters;
    const monthlyOutsource = (annualMeters / 12) * outsource;
    const monthlyOpex = annualOpex / 12;
    const monthlyCashSaving = monthlyOutsource - monthlyOpex;
    const profitable = monthlyCashSaving > 0;
    const paybackMonths = profitable ? capex / monthlyCashSaving : 0;

    latestTco = {
      modelName: ver.name,
      meterCost,
      monthlySaving: monthlyCashSaving,
      paybackMonths,
      metersDay,
      profitable
    };

    if (kpiVolume) kpiVolume.textContent = formatInt(annualMeters) + '\u00a0м';
    if (kpiCapex) kpiCapex.textContent = `${ver.short} · ${formatRub(capex)}`;

    if (animate && window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches && profitable) {
      window.gsap.to(tickerState, {
        meterCost,
        monthlySaving: monthlyCashSaving,
        paybackMonths,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto',
        onUpdate: () => renderTcoValues(tickerState, true)
      });
    } else {
      window.gsap?.killTweensOf(tickerState);
      Object.assign(tickerState, { meterCost, monthlySaving: monthlyCashSaving, paybackMonths });
      renderTcoValues(tickerState, profitable);
    }
  }

  [tcoMeters, tcoOutsource, tcoShifts, tcoSetup, tcoOperator].forEach(el => {
    if (el) el.addEventListener('input', () => calcTco(true));
  });
  if (tcoModelSelect) {
    tcoModelSelect.addEventListener('change', () => {
      selectVersion(tcoModelSelect.value, false, true);
      calcTco(true);
    });
  }
  selectVersion('max', false, false);
  calcTco(false);

  // ЭКРАН 6 & МОДАЛКА: формы
  const kpModal = document.getElementById('kpModal');
  const kpModalTitle = document.getElementById('kpModalTitle');
  const kpModalPreview = document.getElementById('kpModalPreview');
  const kpModalClose = document.getElementById('kpModalClose');
  const modalForm = document.getElementById('modalForm');
  const modalContact = document.getElementById('modalContact');
  const modalNote = document.getElementById('modalNote');
  const modalAgree = document.getElementById('modalAgree');
  const modalError = document.getElementById('modalError');
  const modalSuccess = document.getElementById('modalSuccess');
  const modalSuccessText = document.getElementById('modalSuccessText');
  const modalDoneBtn = document.getElementById('modalDoneBtn');

  function openKpModal(source) {
    if (!kpModal) return;
    modalForm.hidden = false;
    modalSuccess.hidden = true;
    modalError.hidden = true;

    const ver = VERSIONS[selectedVersionKey] || VERSIONS.max;
    if (source === 'tco') {
      kpModalTitle.textContent = 'Отправить расчет окупаемости инженеру';
      kpModalPreview.hidden = false;
      const paybackText = !latestTco.profitable
        ? 'не окупается при текущем объеме'
        : latestTco.paybackMonths > 60
          ? 'окупаемость 60+ мес.'
          : `окупаемость ${latestTco.paybackMonths.toFixed(1).replace('.', ',')}\u00a0мес.`;
      kpModalPreview.textContent = `${latestTco.modelName}: ${formatInt(latestTco.metersDay)}\u00a0м/смену · себестоимость ${latestTco.meterCost.toFixed(2).replace('.', ',')}\u00a0₽/м · ${paybackText}`;
    } else if (source === 'lineup') {
      kpModalTitle.textContent = `Запрос КП на ${ver.name}`;
      kpModalPreview.hidden = false;
      kpModalPreview.textContent = `Выбранная версия: ${ver.name} (${ver.price})`;
    } else {
      kpModalTitle.textContent = 'Запрос КП на KROM AUTOMAT 2.0 MAX';
      kpModalPreview.hidden = true;
    }
    kpModal.showModal();
  }

  document.querySelectorAll('[data-open-modal]').forEach(btn => {
    btn.addEventListener('click', () => openKpModal(btn.dataset.openModal));
  });

  if (kpModalClose) kpModalClose.addEventListener('click', () => kpModal.close());
  if (modalDoneBtn) modalDoneBtn.addEventListener('click', () => kpModal.close());
  if (kpModal) {
    kpModal.addEventListener('click', e => {
      if (e.target === kpModal) kpModal.close();
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', e => {
      e.preventDefault();
      const contact = modalContact.value.trim();
      if (!contact) {
        modalError.textContent = 'Укажите телефон или email для ответа.';
        modalError.hidden = false;
        modalContact.focus();
        return;
      }
      if (!modalAgree.checked) {
        modalError.textContent = 'Подтвердите согласие на обработку данных.';
        modalError.hidden = false;
        return;
      }
      modalError.hidden = true;
      modalForm.hidden = true;
      modalSuccess.hidden = false;
      const note = modalNote.value.trim();
      modalSuccessText.textContent = `Контакт: ${contact}${note ? ' · Комментарий: ' + note : ''}. В боевой версии заявка уходит инженеру KROM в Битрикс24.`;
    });
  }

  const leadForm = document.getElementById('leadForm');
  const leadContact = document.getElementById('leadContact');
  const leadCompany = document.getElementById('leadCompany');
  const leadAgree = document.getElementById('leadAgree');
  const leadError = document.getElementById('leadError');
  const leadSuccess = document.getElementById('leadSuccess');
  const leadSuccessText = document.getElementById('leadSuccessText');

  if (leadForm) {
    leadForm.addEventListener('submit', e => {
      e.preventDefault();
      const contact = leadContact.value.trim();
      if (!contact) {
        leadError.textContent = 'Укажите телефон или email для отправки расчета.';
        leadError.hidden = false;
        leadContact.focus();
        return;
      }
      if (!leadAgree.checked) {
        leadError.textContent = 'Подтвердите согласие на обработку данных.';
        leadError.hidden = false;
        return;
      }
      leadError.hidden = true;
      leadForm.hidden = true;
      leadSuccess.hidden = false;
      const comp = leadCompany.value.trim();
      leadSuccessText.textContent = `Запрос принят (${contact}${comp ? ', ' + comp : ''}). Срочная связь: 8 (800) 500-59-20.`;
    });
  }

  // GSAP Хореография
  function initMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    const heroEl = document.getElementById('hero');
    const heroTitle = heroEl?.querySelector('.hero__title');
    const heroLead = heroEl?.querySelector('.hero__lead');
    const heroControls = document.getElementById('heroControls');
    const heroBottom = heroEl?.querySelector('.hero__bottom');
    const heroShadow = document.getElementById('heroShadow');
    const heroGlow = document.getElementById('heroGlow');
    const heroMachineStack = document.getElementById('heroMachineStack');
    const heroShowcaseCue = document.getElementById('heroShowcaseCue');
    let heroShowcaseTrigger = null;

    gsap.fromTo(
      '#heroGlow',
      { x: -140, opacity: 0.25 },
      { x: 0, opacity: 1, duration: 1.05, ease: 'power2.out' }
    );

    if (heroEl && window.matchMedia('(pointer: fine)').matches) {
      const tiltY = gsap.quickTo('#heroTilt', 'rotationY', { duration: 0.45, ease: 'power3.out' });
      const tiltX = gsap.quickTo('#heroTilt', 'rotationX', { duration: 0.45, ease: 'power3.out' });
      const glowX = gsap.quickTo('#heroGlow', 'x', { duration: 0.55, ease: 'power3.out' });
      const glowY = gsap.quickTo('#heroGlow', 'y', { duration: 0.55, ease: 'power3.out' });
      const shadowX = gsap.quickTo('#heroShadow', 'x', { duration: 0.45, ease: 'power3.out' });

      heroEl.addEventListener('pointermove', e => {
        if (heroTurntable?.classList.contains('is-dragging')) return;
        const r = heroEl.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        tiltY(nx * 2.4);
        tiltX(-ny * 1.1);
        glowX(nx * 42);
        glowY(ny * 20);
        shadowX(-nx * 16);
      });

      heroEl.addEventListener('pointerleave', () => {
        tiltY(0);
        tiltX(0);
        glowX(0);
        glowY(0);
        shadowX(0);
      });
    }

    if (heroShowcaseCue) {
      heroShowcaseCue.addEventListener('click', () => {
        if (heroShowcaseTrigger) {
          window.scrollTo({ top: Math.ceil(heroShowcaseTrigger.end), behavior: 'smooth' });
        }
      });
    }

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      document.body.classList.add('has-hero-showcase');

      gsap.from([heroTitle, heroShowcaseCue].filter(Boolean), {
        y: 18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      if (heroMachineStack) {
        gsap.from(heroMachineStack, {
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'opacity'
        });
      }

      const showcaseMetrics = { scale: 1.32, y: 24, shadowY: 64, shadowScaleX: 1.26 };

      const measureHeroShowcase = () => {
        if (!heroEl || !heroTurntable || !heroMachine || !heroTitle) return;
        const prevT = heroTurntable.style.transform;
        const prevS = heroShadow ? heroShadow.style.transform : '';
        heroTurntable.style.transform = 'none';
        if (heroShadow) heroShadow.style.transform = 'none';

        const heroRect = heroEl.getBoundingClientRect();
        const titleRect = heroTitle.getBoundingClientRect();
        const imgRect = heroMachine.getBoundingClientRect();
        const cueRect = heroShowcaseCue?.getBoundingClientRect();

        heroTurntable.style.transform = prevT;
        if (heroShadow) heroShadow.style.transform = prevS;

        if (!imgRect.width || !imgRect.height) return;
        const cueTop = cueRect && cueRect.height > 0 ? cueRect.top : heroRect.bottom - 66;
        const availH = Math.max(220, cueTop - 24 - (titleRect.bottom + 18));
        const availW = Math.min(1140, heroRect.width - 72);
        const scaleByH = availH / imgRect.height;
        const scaleByW = availW / imgRect.width;
        const scale = Math.max(1.18, Math.min(1.46, scaleByH, scaleByW));

        const targetCenterY = (titleRect.bottom + 18 + cueTop - 24) / 2;
        const imgCenterY = imgRect.top + imgRect.height / 2;
        const y = targetCenterY - imgCenterY;

        showcaseMetrics.scale = scale;
        showcaseMetrics.y = y;
        showcaseMetrics.shadowY = y + (imgRect.height * (scale - 1)) / 2;
        showcaseMetrics.shadowScaleX = scale * 0.96;
      };

      measureHeroShowcase();
      ScrollTrigger.addEventListener('refreshInit', measureHeroShowcase);

      if (heroEl && heroTurntable) {
        const syncHeroPointerEvents = p => {
          if (heroShowcaseCue) heroShowcaseCue.style.pointerEvents = p > 0.25 ? 'none' : 'auto';
          if (heroControls) heroControls.style.pointerEvents = p < 0.55 ? 'none' : 'auto';
          if (heroBottom) heroBottom.style.pointerEvents = p < 0.55 ? 'none' : 'auto';
        };

        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroEl,
            start: () => `top ${header ? header.offsetHeight : 64}px`,
            end: '+=520',
            pin: true,
            scrub: 0.45,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: self => syncHeroPointerEvents(self.progress),
            onRefresh: self => syncHeroPointerEvents(self.progress)
          }
        });
        heroShowcaseTrigger = heroTl.scrollTrigger;
        syncHeroPointerEvents(heroShowcaseTrigger.progress);

        heroTl.fromTo(
          heroTurntable,
          { scale: () => showcaseMetrics.scale, y: () => showcaseMetrics.y },
          { scale: 1, y: 0, ease: 'power2.inOut', duration: 1 },
          0
        );
        if (heroShadow) {
          heroTl.fromTo(
            heroShadow,
            { scaleX: () => showcaseMetrics.shadowScaleX, y: () => showcaseMetrics.shadowY, opacity: 0.85 },
            { scaleX: 1, y: 0, opacity: 1, ease: 'power2.inOut', duration: 1 },
            0
          );
        }
        if (heroGlow) {
          heroTl.fromTo(
            heroGlow,
            { scale: 1.32, y: () => showcaseMetrics.y * 0.5 },
            { scale: 1, y: 0, ease: 'power2.inOut', duration: 1 },
            0
          );
        }
        if (heroShowcaseCue) {
          heroTl.fromTo(
            heroShowcaseCue,
            { opacity: 1, y: 0 },
            { opacity: 0, y: -10, ease: 'power2.out', duration: 0.35 },
            0
          );
        }
        if (heroLead) {
          heroTl.fromTo(
            heroLead,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, ease: 'power2.out', duration: 0.55 },
            0.35
          );
        }
        if (heroControls) {
          heroTl.fromTo(
            heroControls,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, ease: 'power2.out', duration: 0.5 },
            0.48
          );
        }
        if (heroBottom) {
          heroTl.fromTo(
            heroBottom,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, ease: 'power2.out', duration: 0.52 },
            0.48
          );
        }
      }

      const pinEl = document.getElementById('journeyPin');
      if (pinEl) {
        journeyTrigger = ScrollTrigger.create({
          trigger: '#journey',
          start: 'top top',
          end: '+=2400',
          pin: pinEl,
          scrub: 0.5,
          anticipatePin: 1,
          onUpdate: self => {
            if (journeyDemoTween) return;
            if (demoDecoupledScrollY !== null) {
              if (Math.abs(window.scrollY - demoDecoupledScrollY) < 40) return;
              demoDecoupledScrollY = null;
            }
            applyJourneyProgress(self.progress);
          }
        });
      }

      return () => {
        document.body.classList.remove('has-hero-showcase');
        ScrollTrigger.removeEventListener('refreshInit', measureHeroShowcase);
        heroShowcaseTrigger = null;
        journeyTrigger = null;
        [heroLead, heroControls, heroBottom, heroShowcaseCue, heroTurntable, heroShadow, heroGlow].forEach(el => {
          if (el) gsap.set(el, { clearProps: 'all' });
        });
      };
    });

    mm.add('(max-width: 1023px)', () => {
      gsap.from('[data-hero-stagger]', {
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });

      if (heroMachineStack) {
        gsap.from(heroMachineStack, {
          scale: 0.94,
          y: 18,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity'
        });
      }
    });

    gsap.utils.toArray('[data-parallax-img]').forEach(img => {
      gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('article') || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    });

    gsap.utils.toArray('[data-reveal]').forEach(el => {
      gsap.from(el, {
        y: 18,
        duration: 0.55,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });
  }

  window.addEventListener('DOMContentLoaded', initMotion);
})();
