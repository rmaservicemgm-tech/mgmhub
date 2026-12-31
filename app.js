/**
 * MGM HUB MOBILE APP - app.js
 * Lógica principal de la WebApp Móvil PWA
 * Módulos: Navegación · MGM Puntos · Agenda & Cursos · Promociones · Asesoría & Magie IA · Multi-Audio Player Streaming
 */
(function () {
  'use strict';

  // ══════════════════════════════════════════════════════════════════════════════
  // 🎉 MGM CONFETTI — Módulo de celebraciones con canvas-confetti
  // ══════════════════════════════════════════════════════════════════════════════
  const mgmConfetti = {
    // Colores MGM: azul marino, dorado, blanco, celeste
    _colors: ['#00214a', '#f59e0b', '#ffffff', '#0ea5e9', '#fbbf24', '#60a5fa'],
    _goldColors: ['#f59e0b', '#fbbf24', '#fef3c7', '#ffffff', '#d97706'],
    _blueColors: ['#0ea5e9', '#38bdf8', '#bae6fd', '#ffffff', '#0284c7'],
    _birthdayColors: ['#f59e0b', '#ef4444', '#8b5cf6', '#0ea5e9', '#10b981', '#f472b6', '#ffffff'],

    /** 🎊 Confeti bilateral grande — Registro nuevo exitoso */
    celebrate() {
      if (typeof confetti === 'undefined') return;
      const opts = { particleCount: 80, spread: 70, startVelocity: 45, ticks: 300, colors: this._colors, zIndex: 2147483647 };
      confetti({ ...opts, origin: { x: 0.1, y: 0.6 }, angle: 60 });
      confetti({ ...opts, origin: { x: 0.9, y: 0.6 }, angle: 120 });
      setTimeout(() => {
        confetti({ ...opts, particleCount: 50, origin: { x: 0.5, y: 0.5 }, angle: 90, startVelocity: 35 });
      }, 400);
    },

    /** 🌟 Confeti dorado MGM — Login / bienvenida exitosa */
    gold() {
      if (typeof confetti === 'undefined') return;
      confetti({
        particleCount: 100, spread: 80, startVelocity: 40, ticks: 250,
        colors: this._goldColors, zIndex: 2147483647,
        origin: { x: 0.5, y: 0.55 },
        shapes: ['star', 'circle']
      });
    },

    /** 🎆 Fuegos artificiales de cumpleaños — disparados desde los costados */
    birthday() {
      if (typeof confetti === 'undefined') return;
      const duration = 2500;
      const end = Date.now() + duration;
      const colors = this._birthdayColors;
      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0, y: 0.65 }, colors, zIndex: 2147483647 });
        confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1, y: 0.65 }, colors, zIndex: 2147483647 });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    },

    campaign(colors) {
      if (typeof confetti === 'undefined') return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const palette = Array.isArray(colors) ? colors.filter(color => /^#[0-9a-f]{6}$/i.test(color)) : [];
      if (palette.length === 0) return;

      const duration = 2200;
      const end = Date.now() + duration;
      const frame = () => {
        confetti({ particleCount: 5, angle: 60, spread: 62, startVelocity: 38, origin: { x: 0, y: 0.58 }, colors: palette, zIndex: 2147483647, ticks: 180 });
        confetti({ particleCount: 5, angle: 120, spread: 62, startVelocity: 38, origin: { x: 1, y: 0.58 }, colors: palette, zIndex: 2147483647, ticks: 180 });
        if (Date.now() < end) requestAnimationFrame(frame);
      };
      frame();
    },

    /** ❤️ Mini-burst para likes en promos */
    burst(x, y) {
      if (typeof confetti === 'undefined') return;
      const nx = typeof x === 'number' ? Math.min(Math.max(x / window.innerWidth, 0.05), 0.95) : 0.5;
      const ny = typeof y === 'number' ? Math.min(Math.max(y / window.innerHeight, 0.05), 0.95) : 0.5;
      confetti({
        particleCount: 30, spread: 55, startVelocity: 25, ticks: 120,
        colors: ['#ef4444', '#f87171', '#fecaca', '#f59e0b', '#ffffff'],
        origin: { x: nx, y: ny }, zIndex: 2147483647, gravity: 1.2, scalar: 0.8
      });
    },

    /** 🔔 Confeti azul — Notificaciones activadas */
    bell() {
      if (typeof confetti === 'undefined') return;
      confetti({
        particleCount: 60, spread: 90, startVelocity: 30, ticks: 180,
        colors: this._blueColors, zIndex: 2147483647,
        origin: { x: 0.5, y: 0.4 }, scalar: 0.9
      });
    }
  };


  // ══════════════════════════════════════════════════════════════════════════════
  // CONFIGURACIÓN GLOBAL — ENDPOINTS OFICIALES DE GOOGLE APPS SCRIPT
  // ══════════════════════════════════════════════════════════════════════════════
  const CFG = {
    // 1. MGM PUNTOS BACKEND (Clientes, Puntos, Términos, Promociones)
    PUNTOS_GAS_URL: 'https://script.google.com/macros/s/AKfycbwV90SCVdMrMgE1Vlev3rdpcqMJlVwCV5du_MGJ-BtV5Di8LMY9UroYD7dXhWBXyI2yGw/exec',

    // 2. CALENDARIO & AGENDA (Eventos, Webinars, Capacitaciones)
    AGENDA_GAS_URL: 'https://script.google.com/macros/s/AKfycbxdr46a9UuitHx8LyWDBHi3yZ-yAfRsQMqlwIhIwgeFRC_zm5CLMYO5HMuXwKMimBw4/exec',

    // 3. PROMOCIONES DEL MES (Slider & Rotator)
    PROMOS_GAS_URL: 'https://script.google.com/macros/s/AKfycbxP0mmc5rSsn6-b29iHM3HpgMKqAQL0auCRHGIoM7DfUxrkFvvMyzI4LTBueCHs6iDzyw/exec',

    // 4. AUDIO PLAYER (Playlist Streaming Multi-Pista — Audios promocionales)
    AUDIO_GAS_URL: 'https://script.google.com/macros/s/AKfycbwlzKNgocSThMfZJ5qPi1cJNrBreEeAVbvN-anObK3jW1vFnPIRadt77tMp4qTdBiAg/exec',

    // 5. SPLASHSCREEN (Campañas IMOU / Promos)
    SPLASH_GAS_URL: 'https://script.google.com/macros/s/AKfycbw3Aey_uya9yLM8xKrcQCBrlMcTSkAdnUBCQEq_kitdBN4-BZHnxbJP66lO5qgZgO8KAQ/exec',

    // 6. NOTIFICACIONES & TRACKING
    NOTIFS_GAS_URL: 'https://script.google.com/macros/s/AKfycby8EOl7-hZ1Q8rvPCjFB2ItFrRKqwVmDoPJrhX3sM_3-O8xeoWmuZ0RxbEgNUjLN_6dfA/exec',
    TELEGRAM_LABS_GAS_URL: 'https://script.google.com/macros/s/AKfycby8EOl7-hZ1Q8rvPCjFB2ItFrRKqwVmDoPJrhX3sM_3-O8xeoWmuZ0RxbEgNUjLN_6dfA/exec',

    // 7. CATÁLOGO DE PREMIOS & CANJES
    PREMIOS_GAS_URL: 'https://script.google.com/macros/s/AKfycbwV90SCVdMrMgE1Vlev3rdpcqMJlVwCV5du_MGJ-BtV5Di8LMY9UroYD7dXhWBXyI2yGw/exec',

    // 8. MODO FIESTA — mismo Spreadsheet que AUDIO_GAS_URL
    // (El nuevo radios_backend.gs maneja: ?action=playlist|radios|spotify|chat)
    RADIOS_GAS_URL: 'https://script.google.com/macros/s/AKfycbwlzKNgocSThMfZJ5qPi1cJNrBreEeAVbvN-anObK3jW1vFnPIRadt77tMp4qTdBiAg/exec',

    // 9. ENCUESTAS MGM HUB
    ENCUESTAS_GAS_URL: 'https://script.google.com/macros/s/AKfycbwfPemmh8l6R_aRGDkJrC1InYWgJpLoVAz6QOWtNElBUIqW2ABEUCVPiqeg1zBv7D9SHA/exec',

    // 10. ROTADOR DE WHATSAPP CON CONTEO DE CLICS (Luris y Kity)
    ROTADOR_WA_GAS_URL: 'https://script.google.com/macros/s/AKfycbwMC3_lK9RHoCoRLtRrzOwjj8JqRTR61E1mB2NdP0cdDtf-00HykM0n9V0-KBymqe3ERQ/exec',

    // 11. PUNTOS DE MAESTRÍA & HORAS DE EXPERIENCIA TÉCNICA
    MAESTRIA_GAS_URL: 'https://script.google.com/macros/s/AKfycbzp057ONvcbY1AYgojy3mQ7Gi4hfNK15pDeryITKtnlU0vyBYASihEdUx2fuAawKhw/exec',

    // 12. UTILIDADES DE LA APP (Orden tarjetas Home, config general)
    // Reutiliza el mismo spreadsheet del rotador de WhatsApp — agregar pestaña "Tarjetas_Home"
    UTILIDADES_GAS_URL: 'https://script.google.com/macros/s/AKfycbwMC3_lK9RHoCoRLtRrzOwjj8JqRTR61E1mB2NdP0cdDtf-00HykM0n9V0-KBymqe3ERQ/exec',

    // 13. MGM MISIONES (visitas diarias y cierre mensual)
    MISIONES_GAS_URL: 'https://script.google.com/macros/s/AKfycbykHpKx4eMyzJHIuMd7Wu5KDwPZmVPjPCIAHy6nRoSwpOqA9IkEcl_m5KW8V--8Wb5NgQ/exec',

    // Historiales personales de RMA y rastreo
    RMA_GAS_URL: 'https://script.google.com/macros/s/AKfycbzSGitaqVZxmpRADTGWXEzPNEyvWaXGcRpnGmd1N2d2eQlfJMAGnH68eb7oKybER0MdwA/exec',
    RASTREO_GAS_URL: 'https://script.google.com/macros/s/AKfycbwDJcl_qsvrlh7VCND2GtfwnZmD34Bko5Ac5NuG_qv3PhHm3ljtSL4DAgeA3Z2MDTwkMQ/exec',

    VAL_PUNTO: 0.01,
    BOTPRESS_BOT_ID: 'e5a3c8a6-9aec-41a3-870d-d1985dc8c7df',
    SPLASH_ENABLED: true,

    // Playlist de audios: sólo se poblará si el backend devuelve pistas reales
    DEFAULT_AUDIO_TRACKS: [],
    AUDIO_TRACKS: []
  };

  // Exponer CFG globalmente para el módulo de Modo Fiesta
  window.CFG = CFG;

  // ══════════════════════════════════════════════════════════════════════════════
  // STATE LOCAL
  // ══════════════════════════════════════════════════════════════════════════════
  const K_CLIENTS = 'mgm_local_clients';
  const K_TX = 'mgm_local_tx';
  const K_SPLASH = 'mgm_splash_date_v2';
  const K_SPLASH_CAMPAIGNS_CACHE = 'mgm_splash_campaigns_cache_v1';
  const K_LIKES = 'mgm_promo_likes';
  const K_AUTH = 'mgm_auth_user';
  const K_NOTIFS = 'mgm_notifications';
  const K_CLEARED_NOTIFS = 'mgm_cleared_notifs';
  const K_SEEN_NOTIFS = 'mgm_seen_notifs';
  const K_NOTIFIED_TX = 'mgm_notified_tx_v1';
  const K_MY_COURSES = 'mgm_my_courses';
  const K_LAST_ACTIVITY = 'mgm_last_activity';   // Timestamp de última actividad
  const SESSION_MAX_MS = 30 * 24 * 60 * 60 * 1000; // 30 días en milisegundos
  const MGM_RETURN_GREETING_MS = 3 * 24 * 60 * 60 * 1000;
  const MGM_ENTRY_GREETED_CLIENTS = new Set();
  const MGM_HUB_FEATURES_CACHE_KEY = 'MGM_HUB_FEATURES';
  const MGM_HUB_FEATURES = {
    logo_secreto: true,
    frases_aleatorias: true,
    bienvenida_regreso: true
  };
  let mgmHubFeatureConfigPromise = null;

  const state = {
    activeTab: 'home',
    activeSubtab: 'subview-cuenta',
    pendingMissionLogin: false,
    missionsMonth: '',
    missionsMonthData: null,
    missionsMonthRequestToken: 0,
    missionVisitPending: false,
    calYear: new Date().getFullYear(),
    calMonth: new Date().getMonth(),
    activeEventFilter: 'all',
    activeEventData: null,
    activePromoData: null,
    audioPlaying: false,
    audioTrackIndex: 0,
    agendaEvents: [],
    myCourses: JSON.parse(localStorage.getItem(K_MY_COURSES)) || [],
    promos: [],
    rewards: [],
    activeRewardData: null,
    notifications: JSON.parse(localStorage.getItem(K_NOTIFS)) || [],
    clearedNotifs: JSON.parse(localStorage.getItem(K_CLEARED_NOTIFS)) || [],
    seenNotifs: JSON.parse(localStorage.getItem(K_SEEN_NOTIFS)) || [],
    authUser: JSON.parse(localStorage.getItem(K_AUTH)) || null,
    clients: JSON.parse(localStorage.getItem(K_CLIENTS)) || [
      { cedula: '8-888-1234', nombre: 'Juan Carlos Pérez', correo: 'juan@email.com', telefono: '6254-0412', cumpleanos: '1990-08-15', fechaRegistro: '2026-01-10', puntos: 2800, totalComprasAno: 1400.00 },
      { cedula: '4-752-9812', nombre: 'María Elena Rodríguez', correo: 'maria@email.com', telefono: '6611-9988', cumpleanos: '1988-11-22', fechaRegistro: '2026-02-14', puntos: 450, totalComprasAno: 450.00 }
    ],
    transactions: JSON.parse(localStorage.getItem(K_TX)) || [
      { fecha: '2026-08-10 16:30', cedula: '8-888-1234', factura: 'RED-492104', subtotal: -5.00, multiplicador: 'REDENCIÓN (100 pts = $1)', puntos: -500, asesor: 'Carlos Ruiz' },
      { fecha: '2026-08-01 11:20', cedula: '8-888-1234', factura: 'FAC-2026-0891', subtotal: 1400.00, multiplicador: '2X Monto × 2X Día', puntos: 5600, asesor: 'Carlos Ruiz' },
      { fecha: '2026-07-15 09:40', cedula: '8-888-1234', factura: 'FAC-2026-0742', subtotal: 200.00, multiplicador: '1X Estándar', puntos: 200, asesor: 'Ana Gómez' }
    ]
  };

  // ── Corrección de arranque: limpiar seenNotifs para notifs con fecha_inicio futura ──
  // Repara usuarios que recibieron el push antes de tiempo (bug anterior).
  // Si una notif guardada tiene fecha_inicio en el futuro y está en seenNotifs,
  // se elimina de seenNotifs para que el scheduler la dispare cuando llegue su hora.
  (function purgeFutureSeenNotifs() {
    const now = Date.now();
    let changed = false;
    state.notifications.forEach(function (n) {
      if (!n.fecha_inicio) return;
      let str = String(n.fecha_inicio).trim();
      if (str.includes('/')) {
        const parts = str.split(/[\/ :]/);
        if (parts.length >= 3 && parts[0].length <= 2) {
          str = parts[2] + '-' + parts[1].padStart(2, '0') + '-' + parts[0].padStart(2, '0')
            + 'T' + (parts[3] ? parts[3].padStart(2, '0') : '00') + ':'
            + (parts[4] ? parts[4].padStart(2, '0') : '00') + ':00';
        }
      } else {
        str = str.replace(' ', 'T');
        if (str.length === 10) str += 'T00:00:00';
      }
      const fi = new Date(str);
      if (!isNaN(fi.getTime()) && now < fi.getTime()) {
        const idx = state.seenNotifs.indexOf(String(n.id));
        if (idx !== -1) { state.seenNotifs.splice(idx, 1); changed = true; }
      }
    });
    if (changed) localStorage.setItem(K_SEEN_NOTIFS, JSON.stringify(state.seenNotifs));
  })();

  // ══════════════════════════════════════════════════════════════════════════════
  // DATOS DE FALLBACK (DEMO / MODO OFFLINE)
  // ══════════════════════════════════════════════════════════════════════════════
  const DEMO_PROMOS = [
    {
      id: 'P001', nombre: 'Sábados con Triple Puntos',
      descripcion: 'Cada sábado acumula 3X MGM PUNTOS en todas tus compras.\n¡Aprovecha el fin de semana para maximizar tus beneficios!',
      tipo: 'puntos', imagen: '', fecha_inicio: '2026-01-01', fecha_fin: '2026-12-31', activa: 'SÍ', likes: 24, enlace: 'https://mgmpty.com'
    },
    {
      id: 'P002', nombre: 'Descuento de Cumpleaños 🎂',
      descripcion: 'Disfruta un 10% de descuento especial el día de tu cumpleaños.\n(Si tu cumpleaños cae en domingo, tu descuento es válido el lunes siguiente).\nSolo presenta tu cédula en caja.',
      tipo: 'descuento', imagen: '', fecha_inicio: '2026-01-01', fecha_fin: '2026-12-31', activa: 'SÍ', likes: 18, enlace: ''
    },
    {
      id: 'P003', nombre: 'Días Especiales MGM — 5X Puntos',
      descripcion: 'En fechas especiales declaradas por MGM, acumulas hasta 5X tus puntos con cualquier compra.',
      tipo: 'especial', imagen: '', fecha_inicio: '2026-01-01', fecha_fin: '2026-12-31', activa: 'SÍ', likes: 31
    }
  ];

  const DEMO_TERMS = [
    '1. **Acumulación:** Los puntos se acumulan al registrar cada compra con el asesor MGM autorizado.',
    '2. **Tasa estándar:** 1 MGM PUNTO por cada $1.00 USD de compra (subtotal sin ITBMS).',
    '3. **Multiplicadores:** En días especiales o promociones, el asesor puede aplicar multiplicadores 2X, 3X o 5X.',
    '4. **Redención:** 100 MGM PUNTOS = $1.00 USD de descuento directo en factura.',
    '5. **Comprobante:** Toda redención genera un comprobante con firmas del asesor y del cliente.',
    '6. **Vencimiento:** Los puntos vencen el 31 de diciembre de cada año calendario.',
    '7. **Intransferibilidad:** Los puntos son personales e intransferibles.'
  ];

  const DEMO_REWARDS = [
    {
      id: 'REW-001',
      nombre: 'Cámara Wi-Fi IMOU Cue 2 (1080P)',
      modelo: 'IPC-C22EP-A',
      descripcion: 'Cámara inteligente para interiores con audio bidireccional, visión nocturna y detección de humanos por inteligencia artificial.',
      puntos: 2500,
      imagen: 'https://www.imoulife.com/public/asset/v2/img/product/cue2/cue2-pic1.png',
      fecha_inicio: '2026-01-01',
      fecha_fin: '2026-12-31',
      activo: 'SÍ',
      stock: 'Disponible',
      link: 'https://mgmpty.odoo.com/shop/camara-wifi-imou-cue-2'
    },
    {
      id: 'REW-002',
      nombre: 'Cámara Wi-Fi IMOU Ranger 2 (360°)',
      modelo: 'IPC-A22EN-G',
      descripcion: 'Cobertura 360° con seguimiento inteligente de movimiento, sirena disuasoria y modo de privacidad.',
      puntos: 3500,
      imagen: 'https://www.imoulife.com/public/asset/v2/img/product/ranger2/ranger2-pic1.png',
      fecha_inicio: '2026-01-01',
      fecha_fin: '2026-12-31',
      activo: 'SÍ',
      stock: 'Disponible',
      link: 'https://mgmpty.odoo.com/shop/camara-wifi-imou-ranger-2'
    },
    {
      id: 'REW-003',
      nombre: 'Cámara Exterior IMOU Cruiser Dual (10MP)',
      modelo: 'IPC-S7XP-10M0WED',
      descripcion: 'Doble lente PTZ exterior con visión nocturna Smart Dual Light a todo color y certificación de intemperie IP66.',
      puntos: 6500,
      imagen: '',
      fecha_inicio: '2026-01-01',
      fecha_fin: '2026-12-31',
      activo: 'SÍ',
      stock: 'Disponible',
      link: 'https://mgmpty.odoo.com/shop/camara-exterior-imou-cruiser-dual'
    },
    {
      id: 'REW-004',
      nombre: 'Kit Ponchadora & Herramientas de Red Pro',
      modelo: 'TOOL-KIT-PRO',
      descripcion: 'Ponchadora profesional RJ45/RJ11 con probador de cables UTP y pelador para técnicos e instaladores.',
      puntos: 1800,
      imagen: '',
      fecha_inicio: '2026-01-01',
      fecha_fin: '',
      activo: 'SÍ',
      stock: 'Disponible',
      link: ''
    },
    {
      id: 'REW-005',
      nombre: 'Gorra Oficial & Kit Merch MGM 2026',
      modelo: 'MERCH-MGM-2026',
      descripcion: 'Gorra bordada de colección MGM + vaso térmico metálico y lanyard oficial.',
      puntos: 800,
      imagen: '',
      fecha_inicio: '2026-01-01',
      fecha_fin: '',
      activo: 'SÍ',
      stock: 'Disponible',
      link: ''
    }
  ];

  const DEMO_EVENTS = [];

  // ══════════════════════════════════════════════════════════════════════════════
  // UTILITIES
  // ══════════════════════════════════════════════════════════════════════════════

  function buildDateStr(monthOffset, dayOfMonth) {
    const d = new Date();
    d.setMonth(d.getMonth() + monthOffset);
    d.setDate(dayOfMonth);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function fmtCedula(v) {
    if (!v) return '';
    if (v.includes('@')) return v.trim();
    let raw = v.toUpperCase().trim();
    if (raw.includes('-')) {
      let parts = raw.split('-').map(p => p.replace(/[^A-Z0-9]/g, ''));
      return parts.slice(0, 4).filter((p, i) => i === 0 || p.length > 0 || raw.endsWith('-')).join('-');
    }
    let clean = raw.replace(/[^A-Z0-9]/g, '');
    if (!clean) return '';
    const prefRegex = /^(PE|PI|AV|1[0-3]AV|1[0-3]PI|[1-9]AV|[1-9]PI|1[0-3]|[1-9]|E|N)/;
    const match = clean.match(prefRegex);
    let prefix = match ? match[0] : clean.slice(0, 1);
    let rest = clean.slice(prefix.length);
    if (rest.length === 0) return prefix;
    if (rest.length <= 4) return `${prefix}-${rest}`;
    if (rest.length <= 7) {
      let tomoLen = rest.length > 4 ? rest.length - 4 : 3;
      return `${prefix}-${rest.slice(0, tomoLen)}-${rest.slice(tomoLen, 10)}`;
    }
    let tomoLen = rest.length >= 8 ? 4 : 3;
    return `${prefix}-${rest.slice(0, tomoLen)}-${rest.slice(tomoLen, 10)}`;
  }

  function isBdayBenefitActive(d) {
    if (!d) return { active: false, isSundayMoved: false };
    try {
      const now = new Date();
      const bday = new Date(d.toString().split('T')[0] + 'T12:00:00');
      if (isNaN(bday.getTime())) return { active: false, isSundayMoved: false };

      const bMonth = bday.getMonth();
      const bDate = bday.getDate();

      const curYear = now.getFullYear();
      const curMonth = now.getMonth();
      const curDate = now.getDate();
      const curDayOfWeek = now.getDay(); // 0 = Domingo, 1 = Lunes...

      const bdayThisYear = new Date(curYear, bMonth, bDate, 12, 0, 0);
      const bdayDayOfWeek = bdayThisYear.getDay(); // 0 = Domingo

      // Caso 1: Su cumpleaños es HOY y NO es domingo
      if (curMonth === bMonth && curDate === bDate && curDayOfWeek !== 0) {
        return { active: true, isSundayMoved: false };
      }

      // Caso 2: Su cumpleaños cayó en DOMINGO y HOY es LUNES siguiente
      if (bdayDayOfWeek === 0 && curDayOfWeek === 1) {
        const ayer = new Date(now);
        ayer.setDate(curDate - 1);
        if (ayer.getMonth() === bMonth && ayer.getDate() === bDate) {
          return { active: true, isSundayMoved: true };
        }
      }

      return { active: false, isSundayMoved: false };
    } catch {
      return { active: false, isSundayMoved: false };
    }
  }

  function isBdayMonth(d) {
    return isBdayBenefitActive(d).active;
  }

  function isPromoActive(p) {
    if (!['SÍ', 'SI', 'sí', 'si', '1', 'true'].includes((p.activa || '').toString().toUpperCase().trim())) return false;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (p.fecha_inicio) { const fi = new Date(p.fecha_inicio + 'T00:00:00'); if (today < fi) return false; }
    if (p.fecha_fin) { const ff = new Date(p.fecha_fin + 'T23:59:59'); if (today > ff) return false; }
    return true;
  }

  function isRewardActive(r) {
    if (!r) return false;
    const act = (r.activo || r.activa || 'SÍ').toString().toUpperCase().trim();
    if (!['SÍ', 'SI', '1', 'TRUE', 'DISPONIBLE'].includes(act)) return false;
    if (r.stock && r.stock.toString().toUpperCase().trim() === 'AGOTADO') return false;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    if (r.fecha_inicio) {
      const fi = new Date(r.fecha_inicio.toString().split('T')[0] + 'T00:00:00');
      if (!isNaN(fi.getTime()) && today < fi) return false;
    }
    if (r.fecha_fin) {
      const ff = new Date(r.fecha_fin.toString().split('T')[0] + 'T23:59:59');
      if (!isNaN(ff.getTime()) && today > ff) return false;
    }
    return true;
  }

  function formatRewardValidez(r) {
    if (!r) return { text: 'Disponible', isExpiringSoon: false, color: 'var(--text-subtle)' };
    const finStr = (r.fecha_fin || '').toString().trim();
    if (!finStr || finStr.toLowerCase().includes('stock') || finStr.toLowerCase().includes('agot') || finStr.toLowerCase().includes('perman')) {
      return { text: '🔥 Hasta agotar stock', isExpiringSoon: false, color: 'var(--text-subtle)' };
    }
    try {
      const ff = new Date(finStr.split('T')[0] + 'T23:59:59');
      if (isNaN(ff.getTime())) {
        return { text: finStr, isExpiringSoon: false, color: 'var(--text-subtle)' };
      }
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const diffDays = Math.ceil((ff.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      if (diffDays <= 7 && diffDays >= 0) {
        return {
          text: diffDays === 0 ? '⚡ ¡Vence hoy!' : `⚡ ¡Últimos ${diffDays} días!`,
          isExpiringSoon: true,
          color: '#ef4444'
        };
      }
      const dateFmt = ff.toLocaleDateString('es-PA', { day: 'numeric', month: 'short', year: 'numeric' });
      return { text: `⏱️ Válido hasta ${dateFmt}`, isExpiringSoon: false, color: 'var(--text-subtle)' };
    } catch (e) {
      return { text: finStr, isExpiringSoon: false, color: 'var(--text-subtle)' };
    }
  }

  function showAlert(elId, type, msg) {
    const el = document.getElementById(elId);
    if (!el) return;
    el.textContent = msg;
    el.className = `app-alert show ${type}`;
    setTimeout(() => { el.className = 'app-alert'; }, 5000);
  }

  function initMgmLogoEasterEgg() {
    const logo = document.querySelector('.brand-logo-img');
    if (!logo || logo.dataset.easterEggReady === 'true') return;

    const messages = [
      '¡Encontraste el secreto MGM! Gracias por explorar el Hub.',
      'MGM Hub: conectando soluciones… y secretos 😉',
      '¡Buen ojo! Este detalle solo lo encuentran los más curiosos.',
      'Tu curiosidad merece puntos… pero estos son solo una sorpresa 😄',
      '¡Sorpresa desbloqueada! Sigue explorando MGM Hub.',
      'Dicen que el logo guarda secretos. Este era uno de ellos 🎉',
      '¡Nivel explorador MGM completado! 🏆'
    ];
    let taps = 0;
    let lastTapAt = 0;
    let lastMessageIndex = -1;

    const handleTap = async () => {
      const now = Date.now();
      taps = now - lastTapAt > 2500 ? 1 : taps + 1;
      lastTapAt = now;
      if (taps < 7) return;
      taps = 0;

      await loadMgmHubFeatureConfig();
      if (!MGM_HUB_FEATURES.logo_secreto) return;

      let messageIndex = Math.floor(Math.random() * messages.length);
      if (messages.length > 1 && messageIndex === lastMessageIndex) {
        messageIndex = (messageIndex + 1 + Math.floor(Math.random() * (messages.length - 1))) % messages.length;
      }
      lastMessageIndex = messageIndex;

      if (typeof window.showToast === 'function') {
        window.showToast(messages[messageIndex], 'fa-solid fa-wand-magic-sparkles');
      }
    };

    logo.addEventListener('click', handleTap);
    logo.addEventListener('dragstart', event => event.preventDefault());
    logo.addEventListener('keydown', event => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      handleTap();
    });
    logo.dataset.easterEggReady = 'true';
  }

  function applyMgmHubFeatureConfig(config) {
    if (!config || typeof config !== 'object') return false;
    const featureIds = ['logo_secreto', 'frases_aleatorias', 'bienvenida_regreso'];
    featureIds.forEach(id => {
      const value = config[id];
      if (typeof value === 'boolean') {
        MGM_HUB_FEATURES[id] = value;
      } else if (typeof value === 'string') {
        MGM_HUB_FEATURES[id] = !['false', 'no', '0', 'off'].includes(value.trim().toLowerCase());
      }
    });
    return true;
  }

  function loadMgmHubFeatureConfig() {
    if (mgmHubFeatureConfigPromise) return mgmHubFeatureConfigPromise;
    try {
      const cached = localStorage.getItem(MGM_HUB_FEATURES_CACHE_KEY);
      if (cached) applyMgmHubFeatureConfig(JSON.parse(cached));
    } catch (error) {
      console.warn('[MGM Hub] No se pudo leer la configuración local de funciones:', error);
    }

    const baseUrl = CFG.UTILIDADES_GAS_URL;
    if (!baseUrl) return Promise.resolve(MGM_HUB_FEATURES);
    mgmHubFeatureConfigPromise = fetch(`${baseUrl}?action=get_home_config`)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => {
        if (data && data.funcionesWarning) {
          console.warn('[MGM Hub] La hoja Funciones_Hub no pudo leerse:', data.funcionesWarning);
        } else if (data && data.success && !data.funciones) {
          console.warn('[MGM Hub] La implementación de Utilidades aún no publica la configuración Funciones_Hub.');
        }
        if (data && data.success && applyMgmHubFeatureConfig(data.funciones)) {
          localStorage.setItem(MGM_HUB_FEATURES_CACHE_KEY, JSON.stringify(MGM_HUB_FEATURES));
        }
        return MGM_HUB_FEATURES;
      })
      .catch(error => {
        console.warn('[MGM Hub] No se pudo cargar Funciones_Hub; se conserva la última configuración disponible:', error);
        return MGM_HUB_FEATURES;
      });
    return mgmHubFeatureConfigPromise;
  }

  async function showMgmEntryGreeting(client) {
    const cedula = String(client && client.cedula || '').trim().toLowerCase();
    if (!cedula || MGM_ENTRY_GREETED_CLIENTS.has(cedula)) return;
    MGM_ENTRY_GREETED_CLIENTS.add(cedula);
    await loadMgmHubFeatureConfig();

    const now = Date.now();
    const lastEntryKey = `mgm_entry_last_seen_${encodeURIComponent(cedula)}`;
    const lastEntryAt = Number(localStorage.getItem(lastEntryKey));
    localStorage.setItem(lastEntryKey, String(now));

    const returnMessages = [
      '¡Te extrañábamos por aquí! Qué bueno tenerte de vuelta en MGM Hub.',
      '¡Mira quién volvió! Tu Hub estaba esperando esta visita.',
      '¡Bienvenido de nuevo! Ya hacía falta verte por MGM Hub.',
      '¡Volviste! Esperamos que hayas recargado energía; aquí seguimos conectados.',
      '¡Qué bueno verte otra vez! MGM Hub siempre tiene algo nuevo para ti.',
      '¡Regresaste! El Hub estaba más tranquilo sin ti 😉'
    ];
    const casualMessages = [
      '¡Hola! Que tu día tenga buena señal y cero fallas 😉',
      '¡Bienvenido a MGM Hub! Soluciones listas, café opcional ☕',
      '¡Qué bueno verte! Hoy todo conecta mejor desde aquí.',
      'Entraste al Hub: oficialmente tu curiosidad tiene buena cobertura 📶',
      '¡Hola! Esperamos que hoy todo te funcione a la primera 😄',
      'MGM Hub: un lugar para resolver cosas y encontrar alguna sorpresa.'
    ];

    let messages = null;
    if (MGM_HUB_FEATURES.bienvenida_regreso && Number.isFinite(lastEntryAt) && lastEntryAt > 0 && now - lastEntryAt >= MGM_RETURN_GREETING_MS) {
      messages = returnMessages;
    } else if (MGM_HUB_FEATURES.frases_aleatorias && Math.random() < 0.1) {
      messages = casualMessages;
    }
    if (!messages || typeof window.showToast !== 'function') return;

    const message = messages[Math.floor(Math.random() * messages.length)];
    window.showToast(message, 'fa-solid fa-face-smile');
  }

  function daysUntil(dateStr) {
    if (!dateStr) return null;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00'); target.setHours(0, 0, 0, 0);
    return Math.ceil((target - today) / 86400000);
  }

  function parseSafeDate(dateInput) {
    if (!dateInput) return null;
    if (dateInput instanceof Date) return isNaN(dateInput.getTime()) ? null : dateInput;
    if (typeof dateInput === 'number') {
      const d = new Date(dateInput);
      return isNaN(d.getTime()) ? null : d;
    }
    if (typeof dateInput === 'string') {
      const trimmed = dateInput.trim();
      if (!trimmed) return null;
      if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        const d = new Date(trimmed + 'T12:00:00');
        return isNaN(d.getTime()) ? null : d;
      }
      if (/^\d{4}-\d{2}-\d{2}\s+\d{2}:\d{2}/.test(trimmed)) {
        const d = new Date(trimmed.replace(' ', 'T'));
        return isNaN(d.getTime()) ? null : d;
      }
      const d = new Date(trimmed);
      return isNaN(d.getTime()) ? null : d;
    }
    return null;
  }

  function formatDateDisplay(dateStr) {
    const d = parseSafeDate(dateStr);
    if (!d) return dateStr ? String(dateStr) : '—';
    try {
      const formatted = d.toLocaleDateString('es-PA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      return formatted.charAt(0).toUpperCase() + formatted.slice(1);
    } catch {
      return String(dateStr);
    }
  }

  function promoPlaceholderBg(tipo) {
    const maps = {
      puntos: 'linear-gradient(135deg, #fffde7, #fff8c5)',
      descuento: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)',
      oferta: 'linear-gradient(135deg, #fce4ec, #f8bbd0)',
      especial: 'linear-gradient(135deg, #ede7f6, #d1c4e9)',
    };
    return maps[tipo] || maps.especial;
  }

  function promoPlaceholderEmoji(tipo) {
    const map = { puntos: '⭐', descuento: '🏷️', oferta: '🛒', especial: '🎁' };
    return map[tipo] || '🎁';
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // API CALL: MGM PUNTOS BACKEND
  // ══════════════════════════════════════════════════════════════════════════════
  async function api(action, payload = {}) {
    if (['get_client', 'get_promotions', 'get_terms', 'get_rewards', 'get_premios'].includes(action)) {
      try {
        let url = `${CFG.PUNTOS_GAS_URL}?action=${action}`;
        if (payload.cedula) url += `&cedula=${encodeURIComponent(payload.cedula)}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && typeof data === 'object' && ('success' in data)) {
          if (data.success) return data;
          if (action === 'get_client') {
            const localRes = await localFallback(action, payload);
            if (localRes.success) return localRes;
          }
          return data;
        }
      } catch (err) {
        console.warn(`GET ${action} falló, intentando POST...`, err);
      }
    }

    try {
      const res = await fetch(CFG.PUNTOS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action, ...payload })
      });
      const data = await res.json();
      if (data && typeof data === 'object' && ('success' in data)) {
        if (data.success) return data;
        if (action === 'get_client') {
          const localRes = await localFallback(action, payload);
          if (localRes.success) return localRes;
        }
        return data;
      }
    } catch (err) {
      console.warn(`POST ${action} falló, usando fallback local:`, err);
    }

    return localFallback(action, payload);
  }

  function localFallback(action, payload) {
    return new Promise(resolve => setTimeout(() => {
      if (action === 'get_promotions') return resolve({ success: true, promos: DEMO_PROMOS.filter(isPromoActive) });
      if (action === 'get_rewards' || action === 'get_premios') return resolve({ success: true, rewards: DEMO_REWARDS.filter(isRewardActive) });
      if (action === 'get_terms') return resolve({ success: true, terms: DEMO_TERMS });
      if (action === 'get_events') return resolve({ success: true, events: DEMO_EVENTS });
      if (action === 'register_client') {
        const rawCed = (payload.cedula || '').toString().trim().toUpperCase();
        const cleanCed = rawCed.replace(/[^A-Z0-9]/g, '');
        if (state.clients.some(c => (c.cedula || '').replace(/[^A-Z0-9]/g, '') === cleanCed)) {
          return resolve({ success: false, message: `La cédula ${payload.cedula} ya está registrada en el sistema.` });
        }
        const newC = { ...payload, puntos: 0, totalComprasAno: 0, fechaRegistro: new Date().toISOString().slice(0, 10) };
        state.clients.push(newC);
        localStorage.setItem(K_CLIENTS, JSON.stringify(state.clients));
        return resolve({ success: true, message: '✅ ¡Bienvenido/a al Programa MGM Puntos! Podrás acumular puntos en tu próxima compra.', client: newC });
      }
      if (action === 'get_client') {
        const rawInput = (payload.cedula || '').toString().trim();
        const rawCed = rawInput.toUpperCase();
        const cleanCed = rawCed.replace(/[^A-Z0-9]/g, '');
        const searchEmail = rawInput.toLowerCase();

        const c = state.clients.find(x => {
          const xCed = (x.cedula || '').toString().trim().toUpperCase();
          const xCorreo = (x.correo || '').toString().trim().toLowerCase();

          if (xCorreo && xCorreo === searchEmail) return true;
          return xCed === rawCed || xCed.replace(/[^A-Z0-9]/g, '') === cleanCed;
        });
        if (!c) return resolve({ success: false, message: `No encontramos ningún miembro registrado con la identificación o correo: ${payload.cedula}` });
        const txs = state.transactions.filter(t => (t.cedula || '').replace(/[^A-Z0-9]/g, '') === cleanCed).slice().reverse();
        return resolve({ success: true, client: { ...c, historico: txs } });
      }
      return resolve({ success: false, message: 'Acción no reconocida.' });
    }, 200));
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO DE NAVEGACIÓN PRINCIPAL (Bottom Nav Tabs)
  // ══════════════════════════════════════════════════════════════════════════════

  function initializeAppBackNavigation() {
    if (window._mgmBackNavigationReady) return;

    const currentUrl = window.location.pathname + window.location.search + window.location.hash;
    const initialTab = state.activeTab === 'home' ? 'home' : state.activeTab;
    history.replaceState({ mgmAppNavigation: true, tab: 'home', kind: 'root' }, document.title, currentUrl);
    history.pushState({ mgmAppNavigation: true, tab: 'home', kind: 'guard' }, document.title, currentUrl);
    if (initialTab !== 'home') {
      history.pushState({ mgmAppNavigation: true, tab: initialTab, kind: 'view' }, document.title, currentUrl);
    }

    window._mgmBackNavigationReady = true;
    window._mgmHandlingPopstate = false;
    window._mgmIgnoreNextPopstate = false;
    let lastHomeBackAt = 0;

    window.addEventListener('popstate', event => {
      if (window._mgmIgnoreNextPopstate) {
        window._mgmIgnoreNextPopstate = false;
        return;
      }

      const activeModals = document.querySelectorAll('.app-modal.active');
      const activeModal = activeModals.length ? activeModals[activeModals.length - 1] : null;
      const splash = document.getElementById('imou-splash');
      const splashIsOpen = splash && splash.classList.contains('show');

      if (activeModal || splashIsOpen) {
        if (activeModal) closeAppModal(activeModal.id);
        else if (typeof window.closeSplashWidget === 'function') window.closeSplashWidget();
        history.pushState({ mgmAppNavigation: true, tab: state.activeTab || 'home', kind: 'view' }, document.title, window.location.href);
        lastHomeBackAt = 0;
        return;
      }

      const target = event.state;
      if (target && target.mgmAppNavigation && target.tab && target.tab !== state.activeTab) {
        window._mgmHandlingPopstate = true;
        window.switchMainTab(target.tab);
        window._mgmHandlingPopstate = false;
      }

      if (target && target.mgmAppNavigation && target.kind === 'root' && state.activeTab === 'home') {
        const now = Date.now();
        if (now - lastHomeBackAt <= 2000) {
          lastHomeBackAt = 0;
          window._mgmIgnoreNextPopstate = true;
          history.back();
          return;
        }

        lastHomeBackAt = now;
        if (typeof showToast === 'function') showToast('Presiona Atrás otra vez para salir', 'fa-solid fa-arrow-left');
        history.pushState({ mgmAppNavigation: true, tab: 'home', kind: 'guard' }, document.title, window.location.href);
      }
    });
  }

  window.switchMainTab = function (tabName) {
    const previousTab = state.activeTab;
    const activeView = document.querySelector('.view-container.active');
    if (activeView && activeView.id !== `view-${tabName}`) activeView.classList.remove('active');
    const nav = document.querySelector('.bottom-nav');
    const activeNavButton = nav && nav.querySelector('.nav-item.active');
    if (activeNavButton) activeNavButton.classList.remove('active');

    const viewEl = document.getElementById(`view-${tabName}`);
    if (viewEl) viewEl.classList.add('active');

    const navBtn = nav && nav.querySelector(`.nav-item[data-tab="${tabName}"]`);
    if (navBtn) navBtn.classList.add('active');

    state.activeTab = tabName;

    if (tabName === 'agenda') {
      if (state.agendaEvents.length === 0) {
        loadAgendaEvents();
      } else {
        renderCalendar();
      }
      loadMyCourses();
    }
    if (tabName === 'misiones') {
      renderMissionsAccess();
      if (state.authUser) loadMissionMonth(state.missionsMonth || getCurrentMissionMonth());
    }
    if (tabName === 'resumen-anual') loadAnnualSummary();
    if (tabName === 'promos') {
      if (state.promos.length === 0) {
        loadAllPromos();
      } else {
        renderPromosGallery();
      }
    }
    if (tabName === 'premios') {
      if (!state.rewards || state.rewards.length === 0) {
        state.rewards = DEMO_REWARDS.filter(isRewardActive);
        loadHomeRewards();
      } else {
        renderRewardGallery();
      }
    }
    if (tabName === 'home') {
      if (state.promos.length === 0) loadHomePromos();
      if (state.agendaEvents.length === 0) loadHomeNextEvent();
    }
    // AUTO-LOGIN PUNTOS: si hay sesión activa, cargar dashboard directo; si no, preparar login
    if (tabName === 'puntos') {
      if (state.authUser) {
        autoLoadPuntosDashboard();
      } else {
        updatePuntosAuthViews();
        setTimeout(() => {
          const inp = document.getElementById('login-cedula');
          if (inp && state.activeSubtab === 'subview-cuenta') inp.focus();
        }, 200);
      }
    }
    if (tabName === 'rma') {
      setTimeout(() => {
        // Pre-llenar el email en el form manual si el usuario está logueado
        const emailInp = document.querySelector('#consultaForm input[name="email"]');
        if (emailInp && !emailInp.value && state.authUser && state.authUser.email) {
          emailInp.value = state.authUser.email;
        }
        // Cargar automáticamente los equipos activos del usuario logueado
        if (typeof window.loadUserActiveRmas === 'function') {
          window.loadUserActiveRmas();
        }
      }, 150);
    }
    if (tabName === 'rastreo') {
      setTimeout(() => {
        // Pre-llenar email en el formulario manual si el usuario está logueado
        const emailInp = document.querySelector('#rastreoConsultaForm input[name="email"]');
        if (emailInp && !emailInp.value && state.authUser && state.authUser.email) {
          emailInp.value = state.authUser.email;
        }
        // Mostrar/ocultar banner de login
        const loginNotice = document.getElementById('rastreoLoginNotice');
        if (loginNotice) {
          if (!state.authUser) {
            loginNotice.style.display = 'block';
            loginNotice.innerHTML = `
              <div class="rma-login-cta" style="display:flex; gap:12px; align-items:flex-start; background:linear-gradient(135deg,#e0f2fe,#f0f9ff); border:1px solid #bae6fd; border-radius:14px; padding:14px 16px; margin-bottom:16px;">
                <span class="material-icons-round" style="color:#0284c7; font-size:24px; margin-top:2px;">account_circle</span>
                <div style="flex:1;">
                  <strong style="color:#0c4a6e; font-size:13.5px;">¿Ya tienes cuenta en MGM Hub?</strong>
                  <p style="margin:3px 0 8px 0; font-size:12px; color:#0369a1; line-height:1.4;">
                    Inicia sesión para ver el estado de todos tus envíos automáticamente sin tener que ingresar el número de rastreo ni correo.
                  </p>
                  <button type="button" style="display:inline-flex; align-items:center; gap:6px; background:#0284c7; color:white; border:none; border-radius:8px; padding:8px 14px; font-size:12px; font-weight:700; cursor:pointer;" onclick="switchMainTab('puntos')">
                    Iniciar Sesión <span class="material-icons-round" style="font-size:14px;">arrow_forward</span>
                  </button>
                </div>
              </div>`;
          } else {
            loginNotice.style.display = 'none';
            loginNotice.innerHTML = '';
          }
        }
        // Cargar pedidos activos del usuario logueado
        if (typeof window.loadUserActiveRastreos === 'function') {
          window.loadUserActiveRastreos();
        }
      }, 150);
    }
    if (tabName === 'maestria') {
      loadMaestriaData();
    }

    if (window._mgmBackNavigationReady && !window._mgmHandlingPopstate && tabName !== previousTab) {
      history.pushState({ mgmAppNavigation: true, tab: tabName, kind: 'view' }, document.title, window.location.href);
    }
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // HELPER: DETECCIÓN Y FORMATEO DE ENLACES EXTERNOS VS INTERNOS
  // ══════════════════════════════════════════════════════════════════════════════

  function isExternalUrl(str) {
    if (!str || typeof str !== 'string') return false;
    const s = str.trim().toLowerCase();
    if (!s) return false;

    // Prefijos explícitos comunes
    if (s.startsWith('http://') || s.startsWith('https://')) return true;
    if (s.startsWith('www.') || s.startsWith('wa.me/')) return true;
    if (s.startsWith('ext:') || s.startsWith('url:') || s.startsWith('link:') || s.startsWith('odoo:')) return true;
    if (s.startsWith('/')) return true; // Ruta relativa hacia la web externa (Odoo)

    // Si coincide con alguna pestaña interna conocida o deeplink interno, NO es externa
    const internalTabs = [
      'home', 'inicio', 'puntos', 'maestria', 'agenda', 'misiones', 'premios', 'promos', 'rma', 'splash', 'asesoria', 'soporte',
      'toolbox', 'toolbox-calculadora-almacenamiento', 'toolbox-conversor-tecnico',
      'toolbox-calculadora-ups', 'toolbox-calculadora-voltaje', 'toolbox-calculadora-inalambrica',
      'toolbox-calculadora-netport', 'toolbox-calculadora-dori',
      'toolbox-calculadora-poe', 'toolbox-enlaces', 'radio'
    ];
    const prefix = s.split(':')[0].trim();
    if (internalTabs.includes(prefix)) return false;

    // Si tiene formato de dominio (ej: mgmpty.odoo.com, google.com, meet.google.com, zoom.us)
    if (/^[a-z0-9-]+(\.[a-z0-9-]+)+([/?#].*)?$/i.test(s)) return true;

    return false;
  }

  function formatExternalUrl(str) {
    if (!str || typeof str !== 'string') return '';
    let s = str.trim();
    if (!s) return '';

    // Remover prefijos explícitos si existen
    if (/^ext:/i.test(s)) s = s.substring(4).trim();
    else if (/^url:/i.test(s)) s = s.substring(4).trim();
    else if (/^link:/i.test(s)) s = s.substring(5).trim();
    else if (/^odoo:/i.test(s)) {
      const slug = s.substring(5).trim();
      return slug.startsWith('/') ? `https://mgmpty.odoo.com${slug}` : `https://mgmpty.odoo.com/${slug}`;
    }

    // Si empieza con /, anexar al dominio web de Odoo
    if (s.startsWith('/')) {
      return `https://mgmpty.odoo.com${s}`;
    }

    // Si ya tiene protocolo http o https
    if (/^https?:\/\//i.test(s)) {
      return s;
    }

    // Si es WhatsApp wa.me
    if (/^wa\.me\//i.test(s)) {
      return `https://${s}`;
    }

    // Por defecto para dominios directos (ej. mgmpty.odoo.com, www.sitio.com)
    return `https://${s}`;
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // DEEP LINK NAVIGATION — navigateTo(seccion)
  // Formato: 'tab' o 'tab:sub_o_id' — Ej: 'puntos:registro', 'agenda:EV001'
  // O Enlace Externo — Ej: 'https://mgmpty.odoo.com', 'mgmpty.odoo.com', 'wa.me/...'
  // ══════════════════════════════════════════════════════════════════════════════
  window.shareToolboxLink = async function (resourceName, resourceUrl) {
    let destination;
    try {
      destination = new URL(resourceUrl);
      if (destination.protocol !== 'https:') throw new TypeError('Solo se permiten enlaces oficiales HTTPS.');
    } catch (error) {
      console.error('[MGM] No se pudo compartir un enlace de Toolbox inválido:', error);
      if (typeof showToast === 'function') showToast('El enlace de esta aplicación no es válido.', 'fa-solid fa-triangle-exclamation');
      return;
    }

    const shareData = {
      title: `${resourceName} | MGM Hub`,
      text: `Enlace oficial para instalar o descargar ${resourceName}.`,
      url: destination.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
        console.warn('[MGM] No se pudo abrir el menú para compartir Toolbox:', error);
      }
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(destination.href);
        if (typeof showToast === 'function') showToast(`Enlace de ${resourceName} copiado.`, 'fa-solid fa-clipboard-check');
        return;
      } catch (error) {
        console.error('[MGM] No se pudo copiar el enlace de Toolbox:', error);
      }
    }

    if (typeof showToast === 'function') showToast('No se pudo compartir ni copiar el enlace.', 'fa-solid fa-triangle-exclamation');
  };

  function initToolboxResourceShareButtons() {
    document.querySelectorAll('#view-toolbox-enlaces .toolbox-resource-link').forEach(link => {
      const resourceName = link.textContent.trim();
      const row = document.createElement('span');
      row.className = 'toolbox-resource-link-row';
      link.parentNode.insertBefore(row, link);
      row.appendChild(link);

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'toolbox-resource-share-link';
      button.setAttribute('aria-label', `Compartir ${resourceName} con el cliente`);
      button.title = `Compartir enlace de ${resourceName}`;
      button.innerHTML = '<i class="fas fa-share-nodes" aria-hidden="true"></i><span>Compartir</span>';
      button.addEventListener('click', () => window.shareToolboxLink(resourceName, link.href));
      row.appendChild(button);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolboxResourceShareButtons, { once: true });
  } else {
    initToolboxResourceShareButtons();
  }

  window.navigateTo = function (seccion) {
    if (!seccion) return;
    const trimmed = String(seccion).trim();
    if (!trimmed) return;

    // Si la sección es una URL externa (ej: enlace a Odoo, WhatsApp, Meet, web externa)
    if (isExternalUrl(trimmed)) {
      const finalUrl = formatExternalUrl(trimmed);
      window.open(finalUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const parts = trimmed.split(':');
    let tab = parts[0].toLowerCase();
    const sub = parts[1] || null;

    if (tab === 'splash' && sub) {
      closeAppModal('modal-notifications');
      window.openSplashCampaign(sub).catch(error => {
        console.warn('[MGM] No se pudo abrir la campaña desde la notificación:', error);
        showToast('No se pudo cargar esta campaña. Inténtalo nuevamente.', 'fa-solid fa-triangle-exclamation');
      });
      return;
    }

    // Cerrar cualquier modal abierto antes de navegar
    document.querySelectorAll('.app-modal.active').forEach(m => m.classList.remove('active'));

    // Navegar al tab principal
    if (tab === 'radio' || tab === 'fiesta') {
      if (typeof initPartyMode === 'function') initPartyMode();
      else switchMainTab('party');
      return;
    } else if (tab === 'magie') {
      if (typeof openBot === 'function') openBot();
      return;
    } else if (tab === 'maestria') {
      switchMainTab('maestria');
      return;

    } else if (tab === 'toolbox' && sub) {
      switchMainTab(tab + '-' + sub);
      return;
    } else if (tab === 'rewards' || tab === 'premios') {
      switchMainTab('premios');
    } else {
      switchMainTab(tab);
    }

    if (!sub) return;

    // --- Puntos: navegar a subtab ---
    if (tab === 'puntos') {
      if (sub === 'maestria') {
        switchMainTab('maestria');
        return;
      }
      const subviewMap = {
        registro: 'subview-registro',
        beneficios: 'subview-promos',
        terminos: 'subview-terminos',
        cuenta: 'subview-cuenta'
      };
      const targetSubview = subviewMap[sub] || 'subview-cuenta';
      const btn = document.querySelector(`.puntos-subtab[data-subview="${targetSubview}"]`);
      if (btn) btn.click();
    }

    // --- Radio: reproducir emisora específica ---
    if (tab === 'radio') {
      const targetSub = String(sub).toLowerCase().trim();
      const tryOpenRadio = (attempts = 0) => {
        if (attempts > 8) return false;

        // Acceder a emisoras desde window (scope del Modo Fiesta IIFE)
        const ems = window.mgmEmisoras || [];
        if (ems.length > 0) {
          const station = ems.find(e =>
            String(e.id).toLowerCase() === targetSub ||
            String(e.nombre).toLowerCase().replace(/\s+/g, '-') === targetSub ||
            String(e.nombre).toLowerCase().includes(targetSub)
          );

          if (station && typeof window.partySelectRadio === 'function') {
            window.partySelectRadio(station, true);
            return true;
          }
        }

        // Retry: esperar que initPartyData termine de cargar
        setTimeout(() => tryOpenRadio(attempts + 1), 1000);
        return false;
      };

      // Arrancar primer intento
      tryOpenRadio(0);
    }

    // --- Agenda: abrir modal del evento por ID ---
    if (tab === 'agenda') {
      const tryOpenEvent = (attempts) => {
        if (state.agendaEvents.length > 0) {
          // Intentar abrir; si no se encontró aún, reintentar (el fetch puede seguir corriendo)
          const found = state.agendaEvents.find(e =>
            String(e.id).toLowerCase().trim() === sub.toLowerCase().trim() ||
            String(e.id).toLowerCase().includes(sub.toLowerCase()) ||
            sub.toLowerCase().includes(String(e.id).toLowerCase().trim())
          );
          if (found || attempts >= 30) {
            openEventDetail(sub);
          } else {
            setTimeout(() => tryOpenEvent(attempts + 1), 300);
          }
        } else if (attempts < 50) {
          // Si todavía no hay eventos cargados, esperar más
          setTimeout(() => tryOpenEvent(attempts + 1), 300);
        } else {
          console.warn('[MGM] Deep link agenda: tiempo de espera agotado para id:', sub);
        }
      };
      // Iniciar con pequeño delay para dar tiempo al caché de renderizar
      setTimeout(() => tryOpenEvent(0), 200);
    }

    // --- Promos: abrir modal de la promo por ID ---
    if (tab === 'promos') {
      const tryOpenPromo = (attempts) => {
        if (state.promos.length > 0) {
          const idx = state.promos.findIndex(p => p.id === sub);
          if (idx >= 0) openPromoDetail(idx);
        } else if (attempts < 20) {
          setTimeout(() => tryOpenPromo(attempts + 1), 300);
        }
      };
      tryOpenPromo(0);
    }

    // --- Rewards / Premios: abrir modal del premio por ID ---
    if (tab === 'rewards' || tab === 'premios') {
      const findRewardIndex = () => {
        if (!Array.isArray(state.rewards)) return -1;
        const targetId = String(sub).toLowerCase();
        const exactIdx = state.rewards.findIndex(r => String(r.id).toLowerCase() === targetId);
        return exactIdx >= 0
          ? exactIdx
          : state.rewards.findIndex(r => String(r.id).toLowerCase().includes(targetId));
      };

      const openRewardFromCatalog = async () => {
        let idx = findRewardIndex();
        if (idx < 0) {
          const freshRewards = await fetchRewardsFromGAS();
          if (freshRewards && freshRewards.length > 0) {
            state.rewards = freshRewards;
            localStorage.setItem('MGM_CACHE_REWARDS', JSON.stringify(freshRewards));
            renderRewardGallery();
            idx = findRewardIndex();
          }
        }

        if (idx >= 0) {
          openRewardDetail(idx);
        } else {
          console.warn('[MGM] Deep link premios: no se encontró el premio:', sub);
        }
      };

      openRewardFromCatalog().catch(error => {
        console.warn('[MGM] Deep link premios: no se pudo cargar el catálogo:', error);
      });
    }

    // --- RMA: auto-llenar y buscar cuando viene número de RMA de notificación ---
    if (tab === 'rma' && sub) {
      setTimeout(() => {
        // Leer el email del QR si viene en la URL (?tab=rma&sub=RMA-...&email=...)
        const _rmaEmail = window._pendingRmaEmail
          || (state.authUser && state.authUser.email)
          || '';
        window._pendingRmaEmail = null; // consumir una sola vez
        if (typeof window.consultarRmaDirecto === 'function') {
          window.consultarRmaDirecto(sub, _rmaEmail);
        } else {
          // Fallback: solo llenar el campo
          const form = document.getElementById('consultaForm');
          if (form && form.rma) {
            form.rma.value = sub;
            if (_rmaEmail && form.email) form.email.value = _rmaEmail;
            form.rma.focus();
          }
        }
      }, 300);
    }

    // --- RASTREO: auto-llenar y buscar cuando viene de QR/notificación ---
    if (tab === 'rastreo' && sub) {
      setTimeout(() => {
        const _email = window._pendingRmaEmail
          || (state.authUser && state.authUser.email)
          || '';
        window._pendingRmaEmail = null;
        if (typeof window.consultarRastreoAutomatico === 'function') {
          window.consultarRastreoAutomatico(sub, _email);
        } else {
          const form = document.getElementById('rastreoConsultaForm');
          if (form && form.rastreo) {
            form.rastreo.value = sub;
            if (_email && form.email) form.email.value = _email;
          }
        }
      }, 300);
    }
  };

  // ══════════════════════════════════════════════════════════════════════════
  // MAGIE IA — BOTPRESS WIDGET OFICIAL (misma lógica que funciona en la web)
  // ══════════════════════════════════════════════════════════════════════════

  // ══════════════════════════════════════════════════════════════════════════
  // HORARIO DE ATENCIÓN WHATSAPP (Sincronizado con la web de MGM)
  // Lunes a Viernes: 7:30 AM a 6:00 PM | Sábados: 7:30 AM a 4:00 PM
  // ══════════════════════════════════════════════════════════════════════════
  window.actualizarHorarioAsesoria = function () {
    const now = new Date();
    const day = now.getDay(); // 0: Dom, 1-5: Lun-Vie, 6: Sab
    const hour = now.getHours();
    const minutes = now.getMinutes();
    const time = hour + minutes / 60;

    const online = (day >= 1 && day <= 5 && time >= 7.5 && time < 18) || (day === 6 && time >= 7.5 && time < 16);

    const pill = document.getElementById('asesoriaStatusPill');
    const text = document.getElementById('asesoriaStatusText');
    const subtext = document.getElementById('asesoriaHeaderSubtext');
    const header = document.getElementById('dynamicHeaderAsesoria');

    if (!pill || !text) return;

    if (online) {
      pill.className = 'asesoria-status-pill online';
      text.innerText = 'En línea';
      if (subtext) subtext.innerText = 'Elige el canal de atención especializada según tu necesidad:';
      if (header) header.style.background = 'linear-gradient(135deg, var(--primary-navy), #003a82)';
    } else {
      pill.className = 'asesoria-status-pill offline';
      text.innerText = 'Fuera de horario';
      if (subtext) subtext.innerText = 'Atención fuera de horario. Por favor deja tu mensaje o consulta con Magie IA 24/7.';
      if (header) header.style.background = 'linear-gradient(135deg, #334155, #1e293b)';
    }
  };

  window.openAsesoriaModal = function () {
    window.actualizarHorarioAsesoria();
    openAppModal('modal-asesoria');
  };

  /**
   * openBot() — Abre el chat oficial de Botpress (Asistente de Ventas MGM)
   * Lógica idéntica al archivo de referencia que funciona en la web.
   */
  window.openBot = function () {
    // Cerrar modales internos si están abiertos
    closeAppModal('modal-asesoria');

    if (window.botpress) {
      window.botpress.open();
    }
  };

  // Alias para compatibilidad con todos los botones de la app
  window.openMagieChatModal = window.openBot;

  window.closeAppModal = function (modalId) {
    const el = document.getElementById(modalId);
    if (el) {
      el.classList.remove('active');
      el.style.zIndex = '';
      el.style.position = '';
      el.style.inset = '';
    }
  };

  window.openAppModal = function (modalId) {
    const el = document.getElementById(modalId);
    if (el) {
      const activeModals = Array.from(document.querySelectorAll('.app-modal.active'))
        .filter(modal => modal !== el);
      const modalStackBase = 2147483000;
      activeModals.forEach((modal, index) => {
        modal.style.zIndex = String(modalStackBase + index);
      });
      el.classList.add('active');
      el.style.position = 'fixed';
      el.style.inset = '0';
      el.style.zIndex = String(modalStackBase + activeModals.length);
    }
  };

  document.addEventListener('click', e => {
    if (e.target.classList.contains('app-modal')) {
      e.target.classList.remove('active');
    }
  });


  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO MGM PUNTOS — CLIENTE
  // ══════════════════════════════════════════════════════════════════════════════

  document.querySelectorAll('.puntos-subtab').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-subview');
      document.querySelectorAll('.puntos-subtab').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.puntos-subview').forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      const subEl = document.getElementById(target);
      if (subEl) subEl.classList.add('active');
      state.activeSubtab = target;

      if (target === 'subview-cuenta') {
        if (state.authUser) autoLoadPuntosDashboard();
        else updatePuntosAuthViews();
      }
      if (target === 'subview-registro') updatePuntosAuthViews();
      if (target === 'subview-promos') loadPuntosPromos();
      if (target === 'subview-terminos') loadTerminos();
    });
  });

  document.querySelectorAll('[data-fmt="cedula"]').forEach(inp => {
    inp.addEventListener('input', e => {
      e.target.value = fmtCedula(e.target.value);
    });
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // GESTIÓN CENTRALIZADA DE SESIÓN (LOGIN, REGISTRO, AUTO-LOGIN & TRACKING)
  // ══════════════════════════════════════════════════════════════════════════════

  let oneSignalIdentityRevision = 0;
  let oneSignalIdentityQueue = Promise.resolve();

  function syncOneSignalIdentity(externalId) {
    const normalizedId = String(externalId || '').trim();
    if (!normalizedId) return;
    const revision = ++oneSignalIdentityRevision;
    oneSignalIdentityQueue = oneSignalIdentityQueue
      .catch(error => console.error('[MGM Hub] Error previo sincronizando OneSignal:', error))
      .then(async () => {
        const OneSignal = await window.mgmOneSignalReady;
        if (revision === oneSignalIdentityRevision) await OneSignal.login(normalizedId);
      })
      .catch(error => console.error('[MGM Hub] No se pudo vincular la cuenta a OneSignal:', error));
  }

  function logoutOneSignalIdentity() {
    const revision = ++oneSignalIdentityRevision;
    oneSignalIdentityQueue = oneSignalIdentityQueue
      .catch(error => console.error('[MGM Hub] Error previo sincronizando OneSignal:', error))
      .then(async () => {
        const OneSignal = await window.mgmOneSignalReady;
        if (revision === oneSignalIdentityRevision) await OneSignal.logout();
      })
      .catch(error => console.error('[MGM Hub] No se pudo desvincular la cuenta de OneSignal:', error));
  }

  async function setClientSession(clientData, eventType = 'login') {
    if (!clientData) return;
    const previousCedula = state.authUser && String(state.authUser.cedula || '');
    const nextCedula = String(clientData.cedula || '');
    if (previousCedula !== nextCedula) {
      state.missionsMonthData = null;
      state.missionsMonth = '';
      state.missionsMonthRequestToken++;
      state.missionVisitPending = false;
    }
    // Restablecer el flag de logout al iniciar una sesión nueva válida
    state.loggedOut = false;
    state.sessionToken = (state.sessionToken || 0) + 1;
    state.authUser = { ...state.authUser, ...clientData };
    if (state.authUser.oneSignalExternalId) {
      syncOneSignalIdentity(state.authUser.oneSignalExternalId);
    } else if (previousCedula !== nextCedula) {
      logoutOneSignalIdentity();
    }
    localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));
    // Registrar timestamp de actividad al iniciar sesión
    localStorage.setItem(K_LAST_ACTIVITY, String(Date.now()));
    showMgmEntryGreeting(state.authUser);

    // 1. Actualizar icono con inicial y aro azul en el Header
    updateHeaderUserIcon();

    // 2. Actualizar Banner Inteligente de Bienvenida / Saldo en Home
    updateHomeAuthBanner();

    // 3. Sincronizar formularios y estados de la vista de Puntos
    updatePuntosAuthViews();

    // 4. Celebración visual
    if (eventType === 'registro') {
      mgmConfetti.celebrate();
    } else {
      mgmConfetti.gold();
    }

    // 5. Registrar en el Sheet de Tracking usando la acción 'track'
    trackUserActivity(state.authUser.cedula, state.authUser.nombre, eventType);

    // 6. Consultar notificaciones y sincronizar eliminadas desde el backend PRIMERO
    await checkNotifications();

    // 7. Renderizar dashboard de puntos al instante
    renderDashboard(state.authUser);

    // 8. Detectar movimientos de puntos (acreditaciones, canjes/redenciones, ajustes del asesor)
    checkAndNotifyNewPoints(state.authUser, eventType);

    // 9. Consultar cursos/capacitaciones en los que está inscrito el usuario
    loadMyCourses();

    // 10. Actualizar catálogo de premios para reflejar puntos del usuario
    loadHomeRewards();

    // 11. Sincronizar foto de perfil desde el backend (siempre, para reflejar cambios de otros dispositivos)
    syncUserAvatarFromBackend(state.authUser.cedula);

    // 12. Sincronizar encuestas activas (Stale-While-Revalidate por usuario)
    if (typeof window.mgmEncuestas !== 'undefined') {
      window.mgmEncuestas.ocultarBanner(); // Ocultamos el genérico mientras carga el específico
      window.mgmEncuestas.init();
    }

    if (state.pendingMissionLogin) {
      state.pendingMissionLogin = false;
      switchMainTab('misiones');
    }
  }

  // Registrar actividad del usuario en el Sheet de Tracking (Google Apps Script)
  async function trackUserActivity(cedula, nombre, evento = 'visita') {
    if (!cedula || CFG.NOTIFS_GAS_URL === 'URL_TEMPORAL_PENDIENTE') return;
    try {
      await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'track',
          cedula: String(cedula).trim(),
          nombre: String(nombre || '').trim(),
          tipo: evento,
          evento: evento,
          timestamp: new Date().toISOString()
        })
      });
    } catch (e) {
      console.warn('[MGM Tracking] Error registrando en Sheet:', e);
    }
  }

  // Sincronizar estado visual de las pestañas de Puntos (Mi Cuenta y Registro)
  function updatePuntosAuthViews() {
    const isAuth = !!state.authUser;
    const loginBox = document.getElementById('puntos-login-box');
    const dashBox = document.getElementById('puntos-dashboard-box');
    const regAlreadyAuth = document.getElementById('reg-already-auth');
    const regFormWrap = document.getElementById('reg-form-wrap');
    const regAuthName = document.getElementById('reg-auth-name');
    const regAuthCedula = document.getElementById('reg-auth-cedula');

    if (isAuth) {
      if (loginBox) loginBox.style.display = 'none';
      if (dashBox) dashBox.style.display = 'block';
      if (regAlreadyAuth) regAlreadyAuth.style.display = 'block';
      if (regFormWrap) regFormWrap.style.display = 'none';
      if (regAuthName) regAuthName.textContent = state.authUser.nombre || '';
      if (regAuthCedula) regAuthCedula.textContent = `Cédula: ${state.authUser.cedula || ''}`;
    } else {
      if (loginBox) loginBox.style.display = 'block';
      if (dashBox) dashBox.style.display = 'none';
      if (regAlreadyAuth) regAlreadyAuth.style.display = 'none';
      if (regFormWrap) regFormWrap.style.display = 'block';
      const loginInp = document.getElementById('login-cedula');
      if (loginInp) loginInp.value = '';

      // Mostrar y pre-llenar código de referido si existe
      try {
        const refCode = sessionStorage.getItem('mgm_ref_code');
        const refGroup = document.getElementById('reg-referrer-group');
        const refInput = document.getElementById('reg-referrer-code');
        if (refCode && refGroup && refInput) {
          refInput.value = refCode;
          refGroup.style.display = 'block';
        }
      } catch (e) { }
    }
  }

  // Banner dinámico inteligente en la pantalla de Inicio
  function updateHomeAuthBanner() {
    const banner = document.getElementById('home-auth-banner');
    if (!banner) return;

    if (state.authUser) {
      const primerNombre = (state.authUser.nombre || '').split(' ')[0] || 'Cliente';
      const pts = parseInt(state.authUser.puntos) || 0;
      const valUsd = (pts * CFG.VAL_PUNTO).toFixed(2);
      const inicial = (state.authUser.nombre || 'M').charAt(0).toUpperCase();
      const avatarHtml = state.authUser.avatar
        ? `<div class="hab-avatar"><img src="${state.authUser.avatar}" alt="Avatar"></div>`
        : `<div class="hab-avatar">${inicial}</div>`;

      banner.innerHTML = `
        <div class="home-auth-banner-card auth" onclick="switchMainTab('puntos')">
          <div class="hab-left">
            ${avatarHtml}
            <div>
              <div class="hab-user-greeting">¡Hola, ${primerNombre}! 👋</div>
              <div class="hab-points-line">
                <span class="hab-pts-num">${pts.toLocaleString('es-PA')}</span> Puntos MGM
                <span class="hab-pts-usd">($${valUsd} USD)</span>
              </div>
            </div>
          </div>
          <div class="hab-right">
            <span class="hab-link">Ver Mi Tarjeta <i class="fa-solid fa-chevron-right"></i></span>
          </div>
        </div>
      `;
    } else {
      banner.innerHTML = `
        <div class="home-auth-banner-card unauth">
          <div class="hab-badge" style="background: rgba(255, 255, 255, 0.15); color: #fff; border: 1px solid rgba(255,255,255,0.2);"><i class="fa-solid fa-rocket" style="color: #60a5fa;"></i> BIENVENIDO A MGM HUB</div>
          <div class="hab-body">
            <h3 class="hab-title">Tu centro de soluciones</h3>
            <p class="hab-sub">Inicia sesión para canjear <strong>Puntos</strong>, gestionar tus equipos en <strong>RMA</strong>, y reservar cupos en <strong>Eventos</strong>.</p>
          </div>
          <div class="hab-actions">
            <button type="button" class="hab-btn primary" onclick="openLoginModal()"><i class="fa-solid fa-right-to-bracket"></i> Iniciar Sesión</button>
            <button type="button" class="hab-btn secondary" onclick="navigateTo('puntos:registro')"><i class="fa-solid fa-user-plus"></i> Registrarme</button>
          </div>
        </div>
      `;
    }
  }

  // Consulta por cédula en la pestaña de Puntos
  document.getElementById('form-puntos-login')?.addEventListener('submit', async e => {
    e.preventDefault();
    const cedula = document.getElementById('login-cedula').value.trim();
    if (!cedula) { showAlert('puntos-login-alert', 'error', 'Por favor ingresa tu cédula o correo.'); return; }
    if (typeof window.showMgmLoader === 'function') window.showMgmLoader('Iniciando sesión...');
    const btn = e.target.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Consultando...';

    const res = await api('get_client', { cedula });
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-right-to-bracket"></i> Iniciar Sesión / Ver Mis Puntos';

    if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();

    if (!res.success) {
      showAlert('puntos-login-alert', 'error', res.message || 'No se encontró tu cuenta. ¿Ya estás registrado/a?');
      return;
    }
    // Guardar sesión persistente, auto-login y registrar tracking
    setClientSession(res.client, 'login');
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // DETECCIÓN AUTOMÁTICA DE MOVIMIENTOS: PUNTOS ACREDITADOS, REDIMIDOS Y AJUSTES
  // (Generados desde el panel de administración de los asesores o compras)
  // ══════════════════════════════════════════════════════════════════════════════
  function checkAndNotifyNewPoints(freshClient, eventType = 'auto') {
    if (!freshClient) return;

    let notifiedTxs = JSON.parse(localStorage.getItem(K_NOTIFIED_TX)) || [];
    const historico = freshClient.historico || [];
    if (historico.length === 0) return;

    // Si el dispositivo no tiene transacciones previas registradas (ej. inicio en nuevo dispositivo)
    const isNewDevice = notifiedTxs.length === 0;

    let hasNewChanges = false;
    let newNotificationsToAdd = [];
    let liveAlerts = [];

    historico.forEach(tx => {
      // Clave identificadora única de la transacción (fecha + factura + puntos)
      const txKey = `${tx.fecha || ''}_${tx.factura || ''}_${tx.puntos || 0}`;
      const notifId = 'pts_' + txKey.replace(/[^a-zA-Z0-9]/g, '_');
      const ptsNum = Number(tx.puntos) || 0;
      const ptsAbs = Math.abs(ptsNum);
      const isNewlyDiscovered = !notifiedTxs.includes(txKey);

      // ── FILTRO DE ANTIGÜEDAD: solo notificar transacciones de los últimos 4 días ──
      // Transacciones más viejas se marcan como "ya notificadas" sin generar alerta visible.
      const DIAS_MAX_NOTIF = 4;
      let txFechaMs = 0;
      if (tx.fecha) {
        // Soportar DD/MM/YYYY HH:mm y YYYY-MM-DD y variantes
        let fStr = String(tx.fecha).trim();
        if (fStr.includes('/')) {
          const parts = fStr.split(/[\/\s:]/);
          if (parts[0].length <= 2) {
            fStr = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}T${parts[3] ? parts[3].padStart(2, '0') : '00'}:${parts[4] ? parts[4].padStart(2, '0') : '00'}:00`;
          }
        } else {
          fStr = fStr.replace(' ', 'T');
        }
        const parsed = new Date(fStr);
        if (!isNaN(parsed.getTime())) txFechaMs = parsed.getTime();
      }
      const isReciente = txFechaMs > 0 && (Date.now() - txFechaMs) < (DIAS_MAX_NOTIF * 24 * 60 * 60 * 1000);

      // Si la transacción es antigua, marcarla como ya notificada (para no volver a evaluarla)
      // pero NO generar ninguna notificación visible.
      if (!isReciente) {
        if (isNewlyDiscovered) notifiedTxs.push(txKey);
        return; // Saltar sin crear notif
      }

      // Determinar si ya está en la lista de notificaciones o fue borrada por el usuario (sincronizada con backend)
      const alreadyInList = state.notifications.some(n => String(n.id) === String(notifId));
      const wasCleared = state.clearedNotifs.includes(String(notifId));

      const fac = (tx.factura || '').toString().trim().toUpperCase();
      const mult = (tx.multiplicador || '').toString().trim().toUpperCase();
      const asesor = tx.asesor || 'Asesor Comercial';
      const saldoActual = (freshClient.puntos || 0).toLocaleString('es-PA');

      let notifObj = null;
      let alertType = null; // 'redemption', 'earned', 'adjustment_pos', 'adjustment_neg', 'nc'

      if (ptsNum < 0) {
        // Movimiento negativo: ¿Redención, Devolución/NC, Ajuste en contra o Vencimiento?
        const isNC = fac.startsWith('NC-') || mult.includes('DEVOLUCI') || mult.includes('NOTA DE CR');
        const isAjusteNeg = mult.includes('AJUSTE EN CONTRA') || mult.includes('AJUSTE (-)') || mult.includes('AJUSTE NEG');
        const isVencimiento = mult.includes('VENCIMIENTO') || mult.includes('EXPIRA') || fac.startsWith('RST-');

        if (isVencimiento) {
          alertType = 'vencimiento';
          notifObj = {
            id: notifId,
            title: `⏳ Tus puntos han expirado`,
            body: `Estos son puntos vencidos o expirados que no se canjearon antes del 31 de diciembre (${ptsAbs.toLocaleString('es-PA')} Pts). ¡Te invitamos a seguir acumulando en este nuevo año!`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-calendar-xmark',
            iconColor: '#f97316',
            badgeText: '⏳ Vencimiento',
            badgeBg: '#ffedd5',
            badgeTxt: '#c2410c'
          };
        } else if (isNC) {
          alertType = 'nc';
          notifObj = {
            id: notifId,
            title: `📋 Ajuste por Devolución / Nota de Crédito`,
            body: `Se debitaron ${ptsAbs.toLocaleString('es-PA')} puntos (${tx.factura || 'NC'}). Detalle: ${tx.multiplicador || 'Devolución'}. Asesor: ${asesor}. Tu saldo actual es de ${saldoActual} Pts.`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-file-invoice-dollar',
            iconColor: '#ef4444',
            badgeText: '📋 Devolución',
            badgeBg: '#fee2e2',
            badgeTxt: '#991b1b'
          };
        } else if (isAjusteNeg) {
          alertType = 'adjustment_neg';
          notifObj = {
            id: notifId,
            title: `⚠️ Ajuste de Puntos Aplicado`,
            body: `Se debitaron ${ptsAbs.toLocaleString('es-PA')} puntos de tu cuenta (${tx.factura || 'Ajuste'}). Detalle: ${tx.multiplicador}. Asesor: ${asesor}. Tu saldo es de ${saldoActual} Pts.`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-sliders',
            iconColor: '#f59e0b',
            badgeText: '⚠️ Ajuste (-)',
            badgeBg: '#fef3c7',
            badgeTxt: '#92400e'
          };
        } else {
          // REDENCIÓN DE PUNTOS (Canje por descuento en compras)
          alertType = 'redemption';
          const usdVal = Math.abs(Number(tx.subtotal) || (ptsAbs * CFG.VAL_PUNTO)).toFixed(2);
          notifObj = {
            id: notifId,
            title: `🎁 ¡${ptsAbs.toLocaleString('es-PA')} Puntos MGM Redimidos! ✨`,
            body: `Has canjeado ${ptsAbs.toLocaleString('es-PA')} puntos por $${usdVal} USD de descuento (Comprobante: ${tx.factura || 'MGM'}). Asesor: ${asesor}. Saldo disponible: ${saldoActual} Pts.`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-gift',
            iconColor: '#10b981',
            badgeText: '🎁 Canje',
            badgeBg: '#d1fae5',
            badgeTxt: '#065f46'
          };
        }
      } else if (ptsNum > 0) {
        // Movimiento positivo: ¿Ajuste a favor o Acreditación por compra?
        const isAjustePos = mult.includes('AJUSTE A FAVOR') || mult.includes('AJUSTE (+)') || mult.includes('AJUSTE POS') || mult.includes('BONIFICAC');

        if (isAjustePos) {
          alertType = 'adjustment_pos';
          notifObj = {
            id: notifId,
            title: `✨ ¡Ajuste de Puntos a tu Favor! 🌟`,
            body: `El asesor ${asesor} ha acreditado +${ptsNum.toLocaleString('es-PA')} puntos a tu favor (${tx.factura || 'Ajuste'}). Detalle: ${tx.multiplicador}. Tu saldo es de ${saldoActual} Pts.`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-award',
            iconColor: '#8b5cf6',
            badgeText: '✨ Ajuste (+)',
            badgeBg: '#ede9fe',
            badgeTxt: '#5b21b6'
          };
        } else {
          alertType = 'earned';
          notifObj = {
            id: notifId,
            title: `⭐ ¡+${ptsNum.toLocaleString('es-PA')} Puntos MGM Acreditados! 🎉`,
            body: `Se han acreditado ${ptsNum.toLocaleString('es-PA')} puntos a tu cuenta por tu compra (Factura: ${tx.factura || 'MGM'}). Asesor: ${asesor}. ¡Tu nuevo saldo es de ${saldoActual} Pts!`,
            date: tx.fecha || new Date().toLocaleDateString('es-PA'),
            seccion: 'puntos:cuenta',
            icon: 'fa-star',
            iconColor: '#f59e0b',
            badgeText: '⭐ Puntos',
            badgeBg: '#fef3c7',
            badgeTxt: '#b45309'
          };
        }
      }

      if (notifObj) {
        // Si no existe en la lista de notificaciones del cliente y no fue eliminada por el usuario
        if (!alreadyInList && !wasCleared) {
          newNotificationsToAdd.push(notifObj);
          hasNewChanges = true;
        }

        // Si es una transacción recién descubierta en vivo
        if (isNewlyDiscovered) {
          notifiedTxs.push(txKey);
          if (!isNewDevice) {
            liveAlerts.push({ type: alertType, tx, notif: notifObj, ptsNum, ptsAbs });
          }
        }
      } else if (isNewlyDiscovered) {
        notifiedTxs.push(txKey);
      }
    });

    // Agregar las nuevas notificaciones al estado
    if (newNotificationsToAdd.length > 0) {
      state.notifications.unshift(...newNotificationsToAdd);
      localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
      hasNewChanges = true;
    }

    localStorage.setItem(K_NOTIFIED_TX, JSON.stringify(notifiedTxs));

    if (hasNewChanges) {
      updateNotifBadge();
      renderNotifications();
    }

    // Disparar alertas en vivo (Toasts, Push, Confetti) solo si hay transacciones recién detectadas
    if (liveAlerts.length > 0) {
      const latest = liveAlerts[0];
      const { type, tx, notif, ptsNum, ptsAbs } = latest;

      if (type === 'redemption') {
        const usdVal = Math.abs(Number(tx.subtotal) || (ptsAbs * CFG.VAL_PUNTO)).toFixed(2);
        fireNativeNotif(
          `🎁 ¡Puntos MGM Redimidos!`,
          `Canjeaste ${ptsAbs.toLocaleString('es-PA')} puntos ($${usdVal} USD). Saldo actual: ${freshClient.puntos} Pts.`
        );
        mgmConfetti.celebrate();
        if (typeof showToast === 'function') {
          showToast(`🎁 ¡Has redimido ${ptsAbs.toLocaleString('es-PA')} Puntos MGM ($${usdVal} USD)!`, 'fa-solid fa-gift');
        }
      } else if (type === 'earned') {
        // El backend envía el push de esta acreditación por OneSignal.
        // No crear otro push local para evitar que el dispositivo lo reciba duplicado.
        mgmConfetti.gold();
        if (typeof showToast === 'function') {
          showToast(`⭐ ¡Has recibido +${ptsNum.toLocaleString('es-PA')} Puntos MGM!`, 'fa-solid fa-coins');
        }
      } else if (type === 'adjustment_pos') {
        fireNativeNotif(
          `✨ ¡Ajuste de +${ptsNum.toLocaleString('es-PA')} Puntos Acreditado!`,
          `El asesor acreditó puntos a tu favor. Nuevo saldo: ${freshClient.puntos} Pts.`
        );
        mgmConfetti.gold();
        if (typeof showToast === 'function') {
          showToast(`✨ ¡Ajuste de +${ptsNum.toLocaleString('es-PA')} Puntos a tu favor!`, 'fa-solid fa-award');
        }
      } else if (type === 'nc') {
        fireNativeNotif(
          `📋 Ajuste por Nota de Crédito / Devolución`,
          `Se debitaron ${ptsAbs.toLocaleString('es-PA')} puntos (${tx.factura}). Saldo: ${freshClient.puntos} Pts.`
        );
        if (typeof showToast === 'function') {
          showToast(`📋 Ajuste por Devolución: -${ptsAbs.toLocaleString('es-PA')} Pts (${tx.factura})`, 'fa-solid fa-file-invoice-dollar');
        }
      } else if (type === 'adjustment_neg') {
        fireNativeNotif(
          `⚠️ Ajuste de Puntos en Cuenta`,
          `Se debitaron ${ptsAbs.toLocaleString('es-PA')} puntos (${tx.factura}). Saldo: ${freshClient.puntos} Pts.`
        );
        if (typeof showToast === 'function') {
          showToast(`⚠️ Ajuste aplicado: -${ptsAbs.toLocaleString('es-PA')} Pts`, 'fa-solid fa-sliders');
        }
      }
    }
  }

  // AUTO-LOAD: si el usuario ya está autenticado, carga dashboard y refresca datos frescos
  async function autoLoadPuntosDashboard() {
    if (!state.authUser) {
      updatePuntosAuthViews();
      return;
    }
    updatePuntosAuthViews();
    // Usar datos guardados primero (instantáneo)
    renderDashboard(state.authUser);
    // Capturar el token de sesión actual para detectar logout durante la espera
    const tokenSnapshot = state.sessionToken || 0;
    // Luego refrescar desde el GAS en segundo plano
    try {
      const res = await fetch(CFG.PUNTOS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_client', cedula: state.authUser.cedula })
      }).then(r => r.json());

      // ⚠️ GUARD: Si el usuario cerró sesión mientras esperaba la respuesta, descartar
      if (state.loggedOut || !state.authUser || (state.sessionToken || 0) !== tokenSnapshot) {
        console.log('[MGM] Respuesta descartada: sesión cerrada durante la petición.');
        return;
      }

      if (res.success && res.client) {
        // Detectar si entraron puntos o transacciones nuevas y disparar notificación
        checkAndNotifyNewPoints(res.client);

        state.authUser = { ...state.authUser, ...res.client };
        syncOneSignalIdentity(state.authUser.oneSignalExternalId);
        localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));
        renderDashboard(state.authUser);
        updateHeaderUserIcon();
        updateHomeAuthBanner();
        const authPtosEl = document.getElementById('auth-puntos');
        if (authPtosEl) authPtosEl.textContent = state.authUser.puntos || 0;
      }
    } catch (err) {
      console.warn('[MGM] Error refrescando puntos:', err);
    }
  }

  function renderDashboard(c) {
    if (!c) return;
    const pts = parseInt(c.puntos) || 0;
    document.getElementById('dash-pts').textContent = pts.toLocaleString('es-PA');
    document.getElementById('dash-pts-usd').textContent = `$${(pts * CFG.VAL_PUNTO).toFixed(2)} USD disponibles para canjear`;
    document.getElementById('dash-holder').textContent = (c.nombre || '').toUpperCase();
    document.getElementById('dash-cedula-display').textContent = c.cedula || '';
    document.getElementById('dash-tier').textContent = 'MGM MIEMBRO';

    const bdayEl = document.getElementById('dash-bday-banner');
    const bdayInfo = isBdayBenefitActive(c.cumpleanos);
    if (bdayEl) {
      if (bdayInfo.active) {
        bdayEl.style.display = 'flex';
        const titleEl = document.getElementById('bday-banner-title');
        const subEl = document.getElementById('bday-banner-sub');
        if (titleEl) {
          titleEl.textContent = bdayInfo.isSundayMoved ? '¡Feliz Cumpleaños! 🎉🎂 (Beneficio Domingo)' : '¡Feliz Cumpleaños! 🎉🎂';
        }
        if (subEl) {
          subEl.textContent = bdayInfo.isSundayMoved
            ? 'Como tu cumpleaños cayó domingo, ¡hoy lunes es tu día especial para disfrutar de tu 10% de descuento en MGM!'
            : '¡Hoy es tu día! Disfruta de un 10% de descuento en tus compras hoy en MGM.';
        }
      } else {
        bdayEl.style.display = 'none';
      }
    }
    const homeBdayEl = document.getElementById('home-bday-banner');
    if (homeBdayEl) {
      homeBdayEl.style.display = bdayInfo.active ? 'flex' : 'none';
      const homeTitleEl = homeBdayEl.querySelector('.home-bday-title');
      const homeSubEl = homeBdayEl.querySelector('.home-bday-sub');
      const titleEl = document.getElementById('bday-banner-title');
      const subEl = document.getElementById('bday-banner-sub');
      if (homeTitleEl && titleEl) homeTitleEl.textContent = titleEl.textContent;
      if (homeSubEl && subEl) homeSubEl.textContent = subEl.textContent;
    }
    // 🎂 Cumpleaños — modal de regalo + notificación persistente en campanita
    if (bdayInfo.active) {
      // Lanzar modal automático UNA vez por sesión
      if (!sessionStorage.getItem('mgm_bday_modal')) {
        sessionStorage.setItem('mgm_bday_modal', '1');
        setTimeout(() => { if (typeof window.showBirthdayModal === 'function') window.showBirthdayModal(bdayInfo.isSundayMoved); }, 700);
      }
      // Inyectar notificación persistente en campanita (solo una vez por día)
      const todayKey = 'bday_' + new Date().toISOString().split('T')[0];
      if (!state.notifications.some(n => String(n.id) === todayKey)) {
        state.notifications.unshift({
          id: todayKey,
          type: 'bday',
          isSundayMoved: bdayInfo.isSundayMoved,
          title: bdayInfo.isSundayMoved ? '¡Feliz Cumpleaños! 🎉🎂 (Beneficio Domingo)' : '¡Feliz Cumpleaños! 🎉🎂',
          body: 'Toca aquí para ver tu regalo especial — 10% OFF hoy en MGM.',
          fecha: new Date().toISOString(),
        });
        localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
        if (typeof updateNotifBadge === 'function') updateNotifBadge();
      }
    }

    const tbody = document.getElementById('dash-tx-body');
    tbody.innerHTML = '';
    const historico = c.historico || [];

    // Cálculo de puntos acumulados en el tiempo
    let pts1m = 0, pts3m = 0, pts6m = 0;
    const now = new Date();
    
    const parseTxDate = (dStr) => {
      if (!dStr) return new Date(0);
      let s = String(dStr).replace(' ', 'T');
      if (s.length === 10) s += 'T00:00:00';
      return new Date(s);
    };

    if (historico.length > 0) {
      historico.forEach(tx => {
        const txPts = parseInt(tx.puntos) || 0;
        if (txPts > 0) {
          const txDate = parseTxDate(tx.fecha);
          if (!isNaN(txDate.getTime())) {
            const diffDays = (now.getTime() - txDate.getTime()) / (1000 * 60 * 60 * 24);
            if (diffDays <= 30) pts1m += txPts;
            if (diffDays <= 90) pts3m += txPts;
            if (diffDays <= 180) pts6m += txPts;
          }
        }
      });
    }
    
    const el1m = document.getElementById('acc-1m');
    const el3m = document.getElementById('acc-3m');
    const el6m = document.getElementById('acc-6m');
    if (el1m) el1m.innerHTML = `${pts1m.toLocaleString('es-PA')} <span style="font-size: 11px; font-weight: 700;">PTS</span>`;
    if (el3m) el3m.innerHTML = `${pts3m.toLocaleString('es-PA')} <span style="font-size: 11px; font-weight: 700;">PTS</span>`;
    if (el6m) el6m.innerHTML = `${pts6m.toLocaleString('es-PA')} <span style="font-size: 11px; font-weight: 700;">PTS</span>`;

    if (historico.length > 0) {
      historico.forEach(tx => {
        const isRed = (tx.puntos || 0) < 0;
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td style="color: var(--text-muted); white-space: nowrap; font-size: 11px;">${tx.fecha || ''}</td>
          <td style="font-size: 11px;"><strong>${tx.factura || '—'}</strong><br>
            <span style="font-size: 10px; color: var(--text-muted);">${tx.multiplicador || ''}</span>
          </td>
          <td style="font-size: 12px;">$${parseFloat(tx.subtotal || 0).toFixed(2)}</td>
          <td>
            <span class="${isRed ? 'badge-pts-red' : 'badge-pts'}">
              ${isRed ? '' : '+'}${(tx.puntos || 0).toLocaleString()} Pts
            </span>
          </td>`;
        tbody.appendChild(tr);
      });
    } else {
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color: var(--text-muted); padding: 20px; font-size: 12px;">Sin movimientos registrados aún.</td></tr>`;
    }

    document.getElementById('puntos-login-box').style.display = 'none';
    document.getElementById('puntos-dashboard-box').style.display = 'block';

    // Cargar panel de referidos
    renderReferidosPanel(c.cedula, c.ref_code);
  }

  window.resetPuntosLogin = function () {
    logoutClient();
  };

  // Registro de nuevo cliente con Auto-Login inmediato y Tracking
  document.getElementById('form-puntos-register')?.addEventListener('submit', async e => {
    e.preventDefault();
    const data = {
      nombre: document.getElementById('reg-nombre').value.trim(),
      cedula: document.getElementById('reg-cedula').value.trim(),
      correo: document.getElementById('reg-correo').value.trim(),
      telefono: document.getElementById('reg-telefono').value.trim(),
      cumpleanos: document.getElementById('reg-cumpleanos').value,
      referrer_code: document.getElementById('reg-referrer-code') ? document.getElementById('reg-referrer-code').value.trim() : ''
    };
    if (!data.nombre || !data.cedula || !data.correo || !data.telefono) {
      showAlert('reg-alert', 'error', 'Por favor completa todos los campos requeridos.');
      return;
    }
    const btn = e.target.querySelector('[type="submit"]');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Registrando...';

    const res = await api('register_client', data);
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-badge-check"></i> Completar Registro & Iniciar Sesión';

    if (res.success) {
      const registrationMessage = res.message || '¡Registro exitoso! Iniciando tu sesión...';
      showAlert('reg-alert', res.emailSubscriptionWarning ? 'warning' : 'success',
        registrationMessage + (res.emailSubscriptionWarning ? ' ' + res.emailSubscriptionWarning : ''));

      const clientData = res.client || {
        nombre: data.nombre,
        cedula: data.cedula,
        correo: data.correo,
        telefono: data.telefono,
        cumpleanos: data.cumpleanos,
        puntos: 0,
        totalComprasAno: 0,
        historico: []
      };

      // 🌟 Auto Login instantáneo + Registro en el Tracking Sheet + Confeti + Notificación
      setClientSession(clientData, 'registro');
      e.target.reset();

      // Transición fluida a Mi Cuenta para ver puntos y tarjeta virtual
      setTimeout(() => {
        navigateTo('puntos:cuenta');
      }, 1200);
    } else {
      showAlert('reg-alert', 'error', res.message || 'Error al registrar. Intenta de nuevo.');
    }
  });

  async function loadPuntosPromos() {
    const container = document.getElementById('puntos-promos-container');
    if (!container || container.children.length > 0) return;
    const res = await api('get_promotions');
    const promos = (res.success && res.promos) ? res.promos.filter(isPromoActive) : [];
    if (promos.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding: 30px; color: var(--text-muted);">
        <i class="fa-solid fa-star" style="font-size: 30px; color: var(--accent-gold); margin-bottom: 10px; display: block;"></i>
        <strong style="color: var(--text-dark); display: block; margin-bottom: 6px;">¡Pronto habrá beneficios especiales!</strong>
        <span style="font-size: 12px;">Regístrate en MGM Puntos y sé el primero en conocerlos.</span>
      </div>`;
      return;
    }
    container.innerHTML = promos.map(p => `
      <div style="
        background: var(--bg-surface);
        border: 1px solid var(--border-light);
        border-radius: var(--radius-md);
        padding: 14px;
        display: flex;
        gap: 12px;
        align-items: flex-start;
        box-shadow: var(--shadow-xs);
      ">
        <div style="
          width: 44px; height: 44px; border-radius: 10px;
          background: ${promoPlaceholderBg(p.tipo)};
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; flex-shrink: 0;
        ">${promoPlaceholderEmoji(p.tipo)}</div>
        <div>
          <div style="font-size: 13.5px; font-weight: 800; color: var(--text-dark); margin-bottom: 3px;">${p.nombre}</div>
          <div style="font-size: 12px; color: var(--text-muted); line-height: 1.4;">${p.descripcion}</div>
          <div style="font-size: 10.5px; color: var(--text-subtle); margin-top: 5px;">
            📅 Válida: ${p.fecha_inicio || ''} — ${p.fecha_fin || ''}
          </div>
        </div>
      </div>`).join('');
  }

  async function loadTerminos() {
    const container = document.getElementById('terms-list-content');
    if (!container || container.dataset.loaded) return;
    const res = await api('get_terms');
    if (res.success && res.terms) {
      container.innerHTML = res.terms.map(t =>
        `<div style="padding: 10px 0; border-bottom: 1px solid var(--border-light);">
          ${t.replace(/\*\*(.*?)\*\*/g, '<strong style="color: var(--text-dark);">$1</strong>')}
        </div>`
      ).join('');
      container.dataset.loaded = '1';
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO PROMOCIONES DEL MES (PROMOS_GAS_URL)
  // ══════════════════════════════════════════════════════════════════════════════

  function getPromoPublicationTime(promo) {
    const value = promo.fecha_inicio || promo.fechaInicio || promo.fecha_publicacion
      || promo.fechaPublicacion || promo.fecha_creacion || promo.created_at || promo.createdAt;
    if (value instanceof Date) return isNaN(value.getTime()) ? null : value.getTime();
    if (typeof value === 'number') return isNaN(new Date(value).getTime()) ? null : value;

    const dateText = String(value || '').trim();
    if (!dateText) return null;
    const localDate = dateText.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
    if (localDate) {
      const date = new Date(
        Number(localDate[3]),
        Number(localDate[2]) - 1,
        Number(localDate[1]),
        Number(localDate[4] || 0),
        Number(localDate[5] || 0),
        Number(localDate[6] || 0)
      );
      return isNaN(date.getTime()) ? null : date.getTime();
    }

    const timestamp = new Date(dateText).getTime();
    return isNaN(timestamp) ? null : timestamp;
  }

  function sortPromosNewestFirst(promos) {
    return promos
      .map((promo, index) => ({ promo, index, publishedAt: getPromoPublicationTime(promo) }))
      .sort((a, b) => {
        if (a.publishedAt === null && b.publishedAt !== null) return 1;
        if (a.publishedAt !== null && b.publishedAt === null) return -1;
        if (a.publishedAt !== null && b.publishedAt !== null && a.publishedAt !== b.publishedAt) {
          return b.publishedAt - a.publishedAt;
        }
        return a.index - b.index;
      })
      .map(item => item.promo);
  }

  async function fetchPromosFromGAS() {
    try {
      const res = await fetch(CFG.PROMOS_GAS_URL);
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        return sortPromosNewestFirst(data.map((p, idx) => ({
          id: p.id || 'P_GAS_' + idx,
          nombre: p.nombre || p.title || `Promoción MGM #${idx + 1}`,
          descripcion: p.copy || p.descripcion || 'Conoce nuestras mejores ofertas en equipos de seguridad.',
          imagen: p.img || p.imagen || p.imagen_url || '',
          video: p.video || '',
          tipo: p.tipo || 'especial',
          fecha_inicio: p.fecha_inicio || p.fechaInicio || '',
          fecha_fin: p.fecha_fin || p.fechaFin || '',
          fecha_publicacion: p.fecha_publicacion || p.fechaPublicacion || p.fecha_creacion
            || p.created_at || p.createdAt || p.fecha || '',
          enlace: p.enlace || p.link || p.url || '',
          activa: 'SÍ',
          likes: parseInt(p.likes || (12 + idx * 5))
        })));
      }
    } catch (err) {
      console.warn('Error al conectar con PROMOS_GAS_URL:', err);
    }
    const resApi = await api('get_promotions');
    return sortPromosNewestFirst((resApi.success && resApi.promos && resApi.promos.length > 0)
      ? resApi.promos.filter(isPromoActive)
      : DEMO_PROMOS.filter(isPromoActive));
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // UTILIDADES: ORDEN DE TARJETAS DEL HOME (desde Sheet "Tarjetas_Home")
  // Sheet columns: id | orden | activa | (opcional) titulo | badge
  // ══════════════════════════════════════════════════════════════════════════════
  const CACHE_KEY_HOME_CARDS = 'MGM_CACHE_HOME_CARDS_ORDER';
  const CACHE_KEY_HOME_BLOCKS = 'MGM_CACHE_HOME_BLOCKS_ORDER';
  const CACHE_KEY_HOME_NAV = 'MGM_CACHE_HOME_NAV';
  const CACHE_KEY_CLOSURE_NOTICE = 'MGM_CACHE_CLOSURE_NOTICE';
  const CACHE_KEY_APP_LOGO = 'MGM_CACHE_APP_LOGO';
  const DEFAULT_APP_LOGO_URL = 'https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png';
  let annualSummaryRequestId = 0;

  function getAnnualSummaryYear() {
    return Number(getPanamaDateParts().year);
  }

  function updateAnnualSummaryYear() {
    const year = getAnnualSummaryYear();
    const pageTitle = document.getElementById('annual-summary-title');
    const homeTitle = document.getElementById('annual-summary-home-title');
    if (pageTitle) pageTitle.textContent = `Mi resumen ${year}`;
    if (homeTitle) {
      const configuredTitle = String(homeTitle.dataset.configuredTitle || '').trim();
      const titleText = configuredTitle || `Mi resumen ${year}`;
      const badge = homeTitle.querySelector('[data-home-card-badge]');
      if (!badge) {
        homeTitle.textContent = titleText;
      } else {
        const titleNode = Array.from(homeTitle.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (titleNode) {
          titleNode.nodeValue = `${titleText} `;
        } else {
          homeTitle.insertBefore(document.createTextNode(`${titleText} `), badge);
        }
      }
    }
    return year;
  }

  function parseAnnualSummaryDate(value, yearHint) {
    if (!value) return null;
    if (value instanceof Date) return Number.isNaN(value.getTime()) ? null : value;
    const text = String(value).trim();
    const dayFirst = text.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})(?:\s+.*)?$/);
    if (dayFirst) {
      let parsedYear = Number(dayFirst[3]);
      if (parsedYear < 100) parsedYear += 2000;
      const date = new Date(parsedYear, Number(dayFirst[2]) - 1, Number(dayFirst[1]));
      return date.getFullYear() === parsedYear
        && date.getMonth() === Number(dayFirst[2]) - 1
        && date.getDate() === Number(dayFirst[1]) ? date : null;
    }

    const zonedIso = text.match(/^(\d{4})-(\d{2})-(\d{2})T.*(?:Z|[+-]\d{2}:\d{2})$/i);
    if (zonedIso) {
      const timestamp = new Date(text);
      if (Number.isNaN(timestamp.getTime())) return null;
      const parts = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'America/Panama', year: 'numeric', month: '2-digit', day: '2-digit'
      }).formatToParts(timestamp);
      const values = {};
      parts.forEach(part => { values[part.type] = part.value; });
      return new Date(Number(values.year), Number(values.month) - 1, Number(values.day));
    }

    const calendarDate = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s].*)?$/);
    if (calendarDate) {
      const date = new Date(Number(calendarDate[1]), Number(calendarDate[2]) - 1, Number(calendarDate[3]));
      return date.getFullYear() === Number(calendarDate[1])
        && date.getMonth() === Number(calendarDate[2]) - 1
        && date.getDate() === Number(calendarDate[3]) ? date : null;
    }

    const spanishDate = text.match(/\b(\d{1,2})\s+de\s+([a-záéíóúñ]+)(?:\s+de)?(?:\s+(\d{4})\b)?/i);
    if (spanishDate) {
      const months = {
        enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5,
        julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9,
        noviembre: 10, diciembre: 11
      };
      const monthName = spanishDate[2].normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const month = months[monthName];
      if (month !== undefined) {
        const day = Number(spanishDate[1]);
        if (spanishDate[3]) {
          const parsedYear = Number(spanishDate[3]);
          const date = new Date(parsedYear, month, day);
          return date.getFullYear() === parsedYear
            && date.getMonth() === month && date.getDate() === day ? date : null;
        }

        const weekdayMatch = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
          .toLowerCase().match(/\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/);
        const weekdayNumbers = {
          domingo: 0, lunes: 1, martes: 2, miercoles: 3,
          jueves: 4, viernes: 5, sabado: 6
        };
        if (!weekdayMatch || !Number.isInteger(yearHint)) return null;
        // Maestría omits some years; only assign a year when its calendar weekday matches.
        const date = new Date(yearHint, month, day);
        return date.getMonth() === month && date.getDate() === day
          && date.getDay() === weekdayNumbers[weekdayMatch[1]] ? date : null;
      }
    }

    const normalized = text.replace(' ', 'T');
    const date = new Date(normalized);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function getAnnualSummaryMetrics(client, year) {
    const history = Array.isArray(client && client.historico) ? client.historico : null;
    if (!history) return null;

    const yearTransactions = history.filter(transaction => {
      const date = parseAnnualSummaryDate(transaction.fecha);
      return date && date.getFullYear() === year;
    });
    const purchases = [];
    let pointsEarned = 0;
    let pointsRedeemed = 0;

    yearTransactions.forEach(transaction => {
      const points = Number(transaction.puntos) || 0;
      const subtotal = Number(transaction.subtotal) || 0;
      const invoice = String(transaction.factura || '').trim().toUpperCase();
      const details = String(transaction.multiplicador || '').trim().toUpperCase();
      const isAdjustment = details.includes('AJUSTE') || details.includes('BONIFICAC');
      const isCreditNote = invoice.startsWith('NC-')
        || details.includes('DEVOLUCI') || details.includes('NOTA DE CR');
      const isExpiration = details.includes('VENCIMIENTO')
        || details.includes('EXPIRA') || invoice.startsWith('RST-');

      if (points > 0) pointsEarned += points;
      if (subtotal > 0 && !isAdjustment && !isCreditNote) {
        purchases.push(subtotal);
      }
      if (points < 0 && !isAdjustment && !isCreditNote && !isExpiration) {
        pointsRedeemed += Math.abs(points);
      }
    });

    return {
      purchases: purchases.length,
      purchaseTotal: purchases.reduce((total, subtotal) => total + subtotal, 0),
      pointsEarned,
      pointsRedeemed,
      hasPointActivity: yearTransactions.some(transaction =>
        (Number(transaction.puntos) || 0) !== 0 || (Number(transaction.subtotal) || 0) > 0)
    };
  }

  function fetchAnnualSummaryJson(url, options) {
    const requestOptions = Object.assign({ cache: 'no-store' }, options || {});
    return fetch(url, requestOptions).then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    }).then(data => {
      if (!data || data.success === false) {
        throw new Error(data && data.message ? data.message : 'La fuente no devolvió datos válidos.');
      }
      return data;
    });
  }

  function buildAnnualMissionMetrics(monthResults, year) {
    const days = new Set();
    monthResults.forEach(result => {
      if (!result || !result.success || !Array.isArray(result.dias)) {
        throw new Error('El historial de Misiones está incompleto.');
      }
      result.dias.forEach(day => {
        const date = parseAnnualSummaryDate(day);
        if (date && date.getFullYear() === year) days.add(String(day));
      });
    });
    return { visits: days.size };
  }

  function buildAnnualCourseMetrics(data, year) {
    if (!Array.isArray(data && data.historial)) throw new Error('Historial de Maestría inválido.');
    const parsedRecords = data.historial.map(item => ({
      item,
      date: parseAnnualSummaryDate(item.fecha, year)
    }));
    const hasYearlessWeekdayDate = value => {
      const text = String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const hasMonthAndDay = /\b\d{1,2}\s+de\s+(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\b/.test(text);
      const hasWeekday = /\b(lunes|martes|miercoles|jueves|viernes|sabado|domingo)\b/.test(text);
      return hasMonthAndDay && hasWeekday && !/\b\d{4}\b/.test(text);
    };
    if (parsedRecords.some(record => !record.date && !hasYearlessWeekdayDate(record.item.fecha))) {
      throw new Error('No se pudo determinar el año de todas las fechas de Maestría.');
    }
    const records = parsedRecords.filter(record => record.date && record.date.getFullYear() === year);
    return {
      count: records.length,
      hours: records.reduce((sum, record) => sum + (Number(record.item.horas) || 0), 0),
      points: records.reduce((sum, record) => sum + (Number(record.item.puntos) || 0), 0)
    };
  }

  function buildAnnualRmaMetrics(data, year) {
    const records = Array.isArray(data) ? data : data && (data.rmas || data.data || data.result || data.mis_rmas);
    if (!Array.isArray(records)) throw new Error('Historial de RMA inválido.');
    const uniqueRecords = new Map();
    records.forEach((item, index) => {
      const date = parseAnnualSummaryDate(item.fecha_creacion || item.fecha || item.fecha_ingreso);
      if (!date || date.getFullYear() !== year) return;
      const id = String(item.rma || item.numero_rma || item.id || `registro-${index}`);
      uniqueRecords.set(id, item);
    });
    return { count: uniqueRecords.size };
  }

  function buildAnnualShippingMetrics(data, year) {
    if (!Array.isArray(data && data.data)) throw new Error('Historial de rastreo inválido.');
    const uniqueShipments = new Map();
    data.data.forEach((item, index) => {
      const date = parseAnnualSummaryDate(item.fecha_creacion || item.fecha);
      if (!date || date.getFullYear() !== year) return;
      const id = String(item.id_rastreo || item.id || `envio-${index}`);
      uniqueShipments.set(id, item);
    });
    return { count: uniqueShipments.size };
  }

  function buildAnnualSurveyMetrics(data, year) {
    if (data.total === undefined || data.total === null || data.total === ''
      || data.puntos === undefined || data.puntos === null || data.puntos === ''
      || !Number.isFinite(Number(data.total)) || !Number.isFinite(Number(data.puntos))
      || Number(data.year) !== year) {
      throw new Error('El historial anual de Encuestas aún no está disponible.');
    }
    return { count: Number(data.total), points: Number(data.puntos) };
  }

  function renderAnnualMetric(valueId, detailId, value, detail) {
    const valueElement = document.getElementById(valueId);
    const detailElement = document.getElementById(detailId);
    if (valueElement) valueElement.textContent = value === null || value === undefined
      ? '—' : Number(value).toLocaleString('es-PA');
    if (detailElement) detailElement.textContent = detail;
  }

  function renderAnnualSummary(client, statusMessage, activity) {
    const year = updateAnnualSummaryYear();
    const authState = document.getElementById('annual-summary-auth-state');
    const content = document.getElementById('annual-summary-content');
    const status = document.getElementById('annual-summary-data-status');
    const shareButton = document.getElementById('annual-summary-share-button');
    if (!authState || !content) return;

    const isAuthenticated = Boolean(client && client.cedula);
    authState.hidden = isAuthenticated;
    content.hidden = !isAuthenticated;
    if (shareButton) shareButton.hidden = !isAuthenticated || !activity;
    if (!isAuthenticated) return;

    const metrics = getAnnualSummaryMetrics(client, year);
    if (status) {
      status.textContent = statusMessage || (metrics
        ? 'Basado en los historiales disponibles de MGM Hub'
        : 'Consultando el historial de MGM Puntos…');
    }

    const purchaseCount = document.getElementById('annual-summary-purchase-count');
    const purchaseTotal = document.getElementById('annual-summary-purchase-total');
    const earned = document.getElementById('annual-summary-points-earned');
    const redeemed = document.getElementById('annual-summary-points-redeemed');
    const empty = document.getElementById('annual-summary-empty-points');
    if (purchaseCount) purchaseCount.textContent = metrics ? metrics.purchases.toLocaleString('es-PA') : '—';
    if (purchaseTotal && metrics) {
      const total = new Intl.NumberFormat('es-PA', { style: 'currency', currency: 'USD' })
        .format(metrics.purchaseTotal);
      purchaseTotal.textContent = `Total en compras: ${total}`;
    } else if (purchaseTotal) {
      purchaseTotal.textContent = 'Historial no disponible';
    }
    if (earned) earned.textContent = metrics ? metrics.pointsEarned.toLocaleString('es-PA') : '—';
    if (redeemed) redeemed.textContent = metrics ? metrics.pointsRedeemed.toLocaleString('es-PA') : '—';
    const allActivitySourcesAvailable = Boolean(metrics && activity && activity.missions
      && activity.surveys && activity.courses && activity.rmas && activity.shipping);
    const hasAnyActivity = Boolean(metrics && metrics.hasPointActivity)
      || Boolean(activity && activity.missions && activity.missions.visits > 0)
      || Boolean(activity && activity.surveys && activity.surveys.count > 0)
      || Boolean(activity && activity.courses && activity.courses.count > 0)
      || Boolean(activity && activity.rmas && activity.rmas.count > 0)
      || Boolean(activity && activity.shipping && activity.shipping.count > 0);
    if (empty) empty.hidden = !allActivitySourcesAvailable || hasAnyActivity;

    const unavailable = 'Historial no disponible';
    renderAnnualMetric('annual-summary-mission-count', 'annual-summary-mission-detail',
      activity && activity.missions ? activity.missions.visits : null,
      activity && activity.missions ? 'Visitas únicas registradas en el año' : activity ? unavailable : 'Consultando visitas del año');
    renderAnnualMetric('annual-summary-survey-count', 'annual-summary-survey-detail',
      activity && activity.surveys ? activity.surveys.count : null,
      activity && activity.surveys
        ? `${activity.surveys.points.toLocaleString('es-PA')} puntos acreditados`
        : activity ? unavailable : 'Consultando respuestas del año');
    renderAnnualMetric('annual-summary-course-count', 'annual-summary-course-detail',
      activity && activity.courses ? activity.courses.count : null,
      activity && activity.courses
        ? `${activity.courses.hours.toLocaleString('es-PA')} horas · ${activity.courses.points.toLocaleString('es-PA')} puntos de Maestría`
        : activity ? unavailable : 'Consultando historial de Maestría');
    renderAnnualMetric('annual-summary-rma-count', 'annual-summary-rma-detail',
      activity && activity.rmas ? activity.rmas.count : null,
      activity && activity.rmas ? 'Casos creados durante el año' : activity ? unavailable : 'Consultando casos del año');
    renderAnnualMetric('annual-summary-shipping-count', 'annual-summary-shipping-detail',
      activity && activity.shipping ? activity.shipping.count : null,
      activity && activity.shipping ? 'Envíos creados durante el año' : activity ? unavailable : 'Consultando pedidos del año');
  }

  function getAnnualSummaryInitials(name) {
    const words = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!words.length) return 'M';
    const lastWord = words.length > 1 ? words[words.length - 1] : '';
    return `${Array.from(words[0])[0]}${lastWord ? Array.from(lastWord)[0] : ''}`
      .toLocaleUpperCase('es-PA');
  }

  async function loadAnnualSummaryAvatar(client) {
    const candidates = [client.avatar, client.avatarDriveUrl]
      .filter(value => typeof value === 'string' && value.trim())
      .map(value => value.trim());
    if (!candidates.length) return null;

    const isLocalImage = value => {
      if (/^(data:|blob:)/i.test(value)) return true;
      try {
        return new URL(value, window.location.href).origin === window.location.origin;
      } catch (error) {
        return false;
      }
    };
    const source = candidates.find(isLocalImage) || candidates[0];
    const image = new Image();
    image.alt = '';
    image.decoding = 'async';
    if (!isLocalImage(source)) image.crossOrigin = 'anonymous';

    try {
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error('La foto no permite exportación desde este origen.'));
        image.src = source;
      });
      return image.naturalWidth ? image : null;
    } catch (error) {
      console.warn('[MGM Resumen Anual] Se usarán iniciales porque el avatar no se pudo exportar:', error);
      return null;
    }
  }

  async function loadAnnualSummaryLogo() {
    const image = new Image();
    try {
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error('No se pudo cargar el logo MGM.'));
        image.src = './logo-mgm-watermark.png';
      });
      return image.naturalWidth ? image : null;
    } catch (error) {
      console.warn('[MGM Resumen Anual] Se omitió el logo en la imagen:', error);
      return null;
    }
  }

  async function loadAnnualSummaryHubIcon() {
    const image = new Image();
    try {
      await new Promise((resolve, reject) => {
        image.onload = resolve;
        image.onerror = () => reject(new Error('No se pudo cargar el icono MGM Hub.'));
        image.src = './icon-512.png';
      });
      return image.naturalWidth ? image : null;
    } catch (error) {
      console.warn('[MGM Resumen Anual] Se omitió el icono MGM Hub en la imagen:', error);
      return null;
    }
  }

  function drawAnnualSummaryRoundedRect(context, x, y, width, height, radius, fill, stroke) {
    const r = Math.min(radius, width / 2, height / 2);
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + width - r, y);
    context.quadraticCurveTo(x + width, y, x + width, y + r);
    context.lineTo(x + width, y + height - r);
    context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    context.lineTo(x + r, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
    context.fillStyle = fill;
    context.fill();
    if (stroke) {
      context.strokeStyle = stroke;
      context.lineWidth = 1;
      context.stroke();
    }
  }

  function drawAnnualSummaryText(context, value, x, y, maxWidth, fontSize, minFontSize, color, weight) {
    const text = String(value || '—');
    let size = fontSize;
    context.textAlign = 'left';
    context.textBaseline = 'top';
    context.fillStyle = color;
    context.font = `${weight} ${size}px Outfit, Arial, sans-serif`;
    while (context.measureText(text).width > maxWidth && size > minFontSize) {
      size -= 1;
      context.font = `${weight} ${size}px Outfit, Arial, sans-serif`;
    }
    context.fillText(text, x, y);
  }

  async function renderAnnualSummaryCanvas(client, year) {
    const [profileImage, logo, hubIcon] = await Promise.all([
      loadAnnualSummaryAvatar(client),
      loadAnnualSummaryLogo(),
      loadAnnualSummaryHubIcon()
    ]);
    const canvas = document.createElement('canvas');
    canvas.width = 1080;
    canvas.height = 1350;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('El navegador no pudo preparar el lienzo de la imagen.');

    const background = context.createLinearGradient(0, 0, 1080, 1350);
    background.addColorStop(0, '#031a38');
    background.addColorStop(0.52, '#0c4274');
    background.addColorStop(1, '#152c60');
    context.fillStyle = background;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const glow = context.createRadialGradient(960, 120, 10, 960, 120, 440);
    glow.addColorStop(0, 'rgba(116, 95, 205, 0.55)');
    glow.addColorStop(1, 'rgba(116, 95, 205, 0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, canvas.width, canvas.height);

    if (logo) {
      const maxLogoWidth = 170;
      const maxLogoHeight = 132;
      const scale = Math.min(maxLogoWidth / logo.naturalWidth, maxLogoHeight / logo.naturalHeight);
      const logoWidth = logo.naturalWidth * scale;
      const logoHeight = logo.naturalHeight * scale;
      context.drawImage(logo, 70 + (maxLogoWidth - logoWidth) / 2, 34 + (maxLogoHeight - logoHeight) / 2, logoWidth, logoHeight);
    }
    if (hubIcon) {
      context.save();
      context.shadowColor = 'rgba(0, 0, 0, 0.22)';
      context.shadowBlur = 18;
      context.shadowOffsetY = 7;
      context.drawImage(hubIcon, 900, 35, 110, 110);
      context.restore();
    }
    context.textBaseline = 'top';
    context.textAlign = 'right';
    context.font = '800 15px Outfit, Arial, sans-serif';
    context.fillStyle = '#dbeafe';
    context.fillText('TU RESUMEN', 1010, 153);

    const centerX = 540;
    const avatarY = 250;
    const avatarRadius = 74;
    const avatarGradient = context.createLinearGradient(centerX - avatarRadius, avatarY - avatarRadius, centerX + avatarRadius, avatarY + avatarRadius);
    avatarGradient.addColorStop(0, '#16a1cb');
    avatarGradient.addColorStop(1, '#6253b7');
    context.save();
    context.shadowColor = 'rgba(0, 0, 0, 0.28)';
    context.shadowBlur = 24;
    context.shadowOffsetY = 10;
    context.beginPath();
    context.arc(centerX, avatarY, avatarRadius, 0, Math.PI * 2);
    context.fillStyle = avatarGradient;
    context.fill();
    context.restore();

    if (profileImage) {
      const imageScale = Math.max((avatarRadius * 2) / profileImage.naturalWidth, (avatarRadius * 2) / profileImage.naturalHeight);
      const imageWidth = profileImage.naturalWidth * imageScale;
      const imageHeight = profileImage.naturalHeight * imageScale;
      context.save();
      context.beginPath();
      context.arc(centerX, avatarY, avatarRadius - 4, 0, Math.PI * 2);
      context.clip();
      context.drawImage(profileImage, centerX - imageWidth / 2, avatarY - imageHeight / 2, imageWidth, imageHeight);
      context.restore();
    } else {
      context.textAlign = 'center';
      context.textBaseline = 'middle';
      context.font = '800 54px Outfit, Arial, sans-serif';
      context.fillStyle = '#ffffff';
      context.fillText(getAnnualSummaryInitials(client.nombre), centerX, avatarY + 1);
    }
    context.beginPath();
    context.arc(centerX, avatarY, avatarRadius - 2, 0, Math.PI * 2);
    context.strokeStyle = 'rgba(255,255,255,0.88)';
    context.lineWidth = 5;
    context.stroke();

    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.fillStyle = '#ffffff';
    context.font = '800 43px Outfit, Arial, sans-serif';
    context.fillText(`Tu año en MGM ${year}`, centerX, 354);
    context.fillStyle = '#dbeafe';
    context.font = '400 20px Outfit, Arial, sans-serif';
    context.fillText('Gracias por ser parte de nuestra comunidad', centerX, 409);

    const metrics = [
      { label: 'Compras registradas', valueId: 'annual-summary-purchase-count', detailId: 'annual-summary-purchase-total', fallback: 'Total en compras: —', accent: '#60a5fa' },
      { label: 'Puntos acreditados', valueId: 'annual-summary-points-earned', detail: 'Compras, misiones, encuestas y otros créditos', accent: '#fbbf24' },
      { label: 'Puntos redimidos', valueId: 'annual-summary-points-redeemed', detail: 'Canjes registrados en el año', accent: '#34d399' },
      { label: 'Visitas en Misiones', valueId: 'annual-summary-mission-count', detailId: 'annual-summary-mission-detail', fallback: 'Visitas registradas en el año', accent: '#fbbf24' },
      { label: 'Encuestas completadas', valueId: 'annual-summary-survey-count', detailId: 'annual-summary-survey-detail', fallback: 'Respuestas del año', accent: '#f472b6' },
      { label: 'Registros de cursos', valueId: 'annual-summary-course-count', detailId: 'annual-summary-course-detail', fallback: 'Cursos y horas de Maestría', accent: '#a78bfa' },
      { label: 'Casos de servicio (RMA)', valueId: 'annual-summary-rma-count', detailId: 'annual-summary-rma-detail', fallback: 'Casos creados durante el año', accent: '#818cf8' },
      { label: 'Envíos registrados', valueId: 'annual-summary-shipping-count', detailId: 'annual-summary-shipping-detail', fallback: 'Envíos creados durante el año', accent: '#38bdf8' }
    ];
    const startX = 70;
    const startY = 492;
    const cardWidth = 460;
    const cardHeight = 154;
    const columnGap = 20;
    const rowGap = 16;
    metrics.forEach((metric, index) => {
      const column = index % 2;
      const row = Math.floor(index / 2);
      const x = startX + column * (cardWidth + columnGap);
      const y = startY + row * (cardHeight + rowGap);
      drawAnnualSummaryRoundedRect(context, x, y, cardWidth, cardHeight, 18,
        'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.2)');
      drawAnnualSummaryRoundedRect(context, x + 20, y + 23, 5, 28, 2,
        metric.accent, null);

      const valueElement = document.getElementById(metric.valueId);
      const detailElement = metric.detailId && document.getElementById(metric.detailId);
      const value = valueElement ? valueElement.textContent.trim() : '—';
      const detail = detailElement ? detailElement.textContent.trim() : metric.detail || metric.fallback || '';
      const textX = x + 39;
      const textWidth = cardWidth - 64;
      drawAnnualSummaryText(context, metric.label, textX, y + 20, textWidth, 17, 15, '#dbeafe', 700);
      drawAnnualSummaryText(context, value, textX, y + 54, textWidth, 38, 25, '#ffffff', 800);
      if (detail) {
        drawAnnualSummaryText(context, detail, textX, y + 112, textWidth, 14, 11, '#cbd5e1', 400);
      }
    });

    context.textAlign = 'center';
    context.textBaseline = 'top';
    context.font = '700 16px Outfit, Arial, sans-serif';
    context.fillStyle = '#dbeafe';
    context.fillText('MGM Hub · Soluciones y beneficios', centerX, 1277);
    return canvas;
  }

  function downloadAnnualSummaryImage(blob, year) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mgm-resumen-${year}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function isAnnualSummaryMobileOrTablet() {
    const userAgent = navigator.userAgent || '';
    const isIPadOS = navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
    return /\b(Android|iPhone|iPad|iPod|Mobile)\b/i.test(userAgent) || isIPadOS;
  }

  window.shareAnnualSummary = async function () {
    const button = document.getElementById('annual-summary-share-button');
    const client = state.authUser;
    if (!client || !client.cedula || !button || button.disabled) return;

    const cedula = String(client.cedula);
    const year = getAnnualSummaryYear();
    button.disabled = true;
    button.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i> Preparando imagen...';
    try {
      const canvas = await renderAnnualSummaryCanvas(client, year);
      if (!state.authUser || String(state.authUser.cedula) !== cedula) {
        throw new Error('La sesión cambió mientras se preparaba la imagen.');
      }

      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob(result => result
          ? resolve(result)
          : reject(new Error('El navegador no pudo crear el archivo JPG.')), 'image/jpeg', 0.84);
      });
      const filename = `mgm-resumen-${year}.jpg`;
      const file = typeof File === 'function'
        ? new File([blob], filename, { type: 'image/jpeg' })
        : null;
      let canShareFile = false;
      const shareOnMobile = isAnnualSummaryMobileOrTablet();
      if (shareOnMobile && file && typeof navigator.share === 'function') {
        canShareFile = true;
      }
      if (canShareFile && typeof navigator.canShare === 'function') {
        try {
          canShareFile = navigator.canShare({ files: [file] });
        } catch (error) {
          console.warn('[MGM Resumen Anual] Compartir archivo no está disponible:', error);
        }
      }

      if (canShareFile) {
        try {
          await navigator.share({ files: [file], title: `Mi resumen MGM ${year}` });
          if (typeof window.showToast === 'function') {
            window.showToast('Resumen compartido.', 'fa-solid fa-circle-check');
          }
        } catch (error) {
          if (error.name === 'AbortError') return;
          console.warn('[MGM Resumen Anual] No se pudo abrir el menú para compartir:', error);
          downloadAnnualSummaryImage(blob, year);
          if (typeof window.showToast === 'function') {
            window.showToast('No se pudo abrir compartir; descargamos la imagen.', 'fa-solid fa-download');
          }
        }
      } else {
        downloadAnnualSummaryImage(blob, year);
        if (typeof window.showToast === 'function') {
          window.showToast('Imagen del resumen descargada.', 'fa-solid fa-download');
        }
      }
    } catch (error) {
      console.error('[MGM Resumen Anual] No se pudo crear la imagen:', error);
      if (typeof window.showToast === 'function') {
        window.showToast(error.message || 'No se pudo crear la imagen del resumen.', 'fa-solid fa-triangle-exclamation');
      }
    } finally {
      button.disabled = false;
      button.innerHTML = '<i class="fa-solid fa-share-nodes" aria-hidden="true"></i> Compartir resumen';
    }
  };

  async function loadAnnualSummary() {
    const requestId = ++annualSummaryRequestId;
    const client = state.authUser;
    renderAnnualSummary(client, client ? 'Actualizando tus historiales…' : '');
    if (!client || !client.cedula) return;

    const cedula = String(client.cedula);
    const sessionToken = state.sessionToken || 0;
    const year = getAnnualSummaryYear();
    const monthCount = Number(getPanamaDateParts().month);
    const months = Array.from({ length: monthCount }, (_, index) => index + 1);
    const monthRequests = months.map(month => {
      const monthKey = `${year}-${String(month).padStart(2, '0')}`;
      const url = `${CFG.MISIONES_GAS_URL}?action=get_month&cedula=${encodeURIComponent(cedula)}&mes=${encodeURIComponent(monthKey)}&_=${Date.now()}`;
      return fetchAnnualSummaryJson(url);
    });
    const surveyUrl = `${CFG.ENCUESTAS_GAS_URL}?action=get_annual_summary&cedula=${encodeURIComponent(cedula)}&year=${year}&_=${Date.now()}`;
    const endpoints = [
      fetchAnnualSummaryJson(CFG.PUNTOS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_client', cedula })
      }),
      fetchAnnualSummaryJson(`${CFG.MAESTRIA_GAS_URL}?action=get_maestria&cedula=${encodeURIComponent(cedula)}&_=${Date.now()}`),
      fetchAnnualSummaryJson(`${CFG.RMA_GAS_URL}?action=mis_rmas&cedula=${encodeURIComponent(cedula)}&_=${Date.now()}`),
      fetchAnnualSummaryJson(`${CFG.RASTREO_GAS_URL}?action=buscar_cedula&cedula=${encodeURIComponent(cedula)}&_=${Date.now()}`),
      Promise.all(monthRequests),
      fetchAnnualSummaryJson(surveyUrl)
    ];
    const results = await Promise.allSettled(endpoints);
    if (requestId !== annualSummaryRequestId || state.loggedOut || !state.authUser
      || String(state.authUser.cedula) !== cedula || (state.sessionToken || 0) !== sessionToken) return;

    const keys = ['points', 'coursesSource', 'rmaSource', 'shippingSource', 'missionsSource', 'surveysSource'];
    const sources = {};
    results.forEach((result, index) => {
      sources[keys[index]] = result.status === 'fulfilled' ? result.value : null;
      if (result.status === 'rejected') {
        console.warn(`[MGM Resumen Anual] Falló la fuente ${keys[index]}:`, result.reason);
      }
    });

    if (sources.points && sources.points.client) {
      state.authUser = { ...state.authUser, ...sources.points.client };
      try {
        localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));
      } catch (error) {
        console.warn('[MGM Resumen Anual] No se pudo guardar la sesión actualizada:', error);
      }
    }
    const activity = {};
    try {
      if (sources.missionsSource) activity.missions = buildAnnualMissionMetrics(sources.missionsSource, year);
    } catch (error) { console.warn('[MGM Resumen Anual] Misiones no disponible:', error); }
    try {
      if (sources.coursesSource) activity.courses = buildAnnualCourseMetrics(sources.coursesSource, year);
    } catch (error) { console.warn('[MGM Resumen Anual] Maestría no disponible:', error); }
    try {
      if (sources.rmaSource) activity.rmas = buildAnnualRmaMetrics(sources.rmaSource, year);
    } catch (error) { console.warn('[MGM Resumen Anual] RMA no disponible:', error); }
    try {
      if (sources.shippingSource) activity.shipping = buildAnnualShippingMetrics(sources.shippingSource, year);
    } catch (error) { console.warn('[MGM Resumen Anual] Rastreo no disponible:', error); }
    try {
      if (sources.surveysSource) activity.surveys = buildAnnualSurveyMetrics(sources.surveysSource, year);
    } catch (error) { console.warn('[MGM Resumen Anual] Encuestas no disponible:', error); }

    const hasUnavailableSources = !(sources.points && sources.points.client)
      || !activity.missions || !activity.courses || !activity.rmas || !activity.shipping || !activity.surveys;
    renderAnnualSummary(state.authUser, hasUnavailableSources
      ? 'Algunos historiales no están disponibles; las cifras restantes sí se actualizaron'
      : 'Resumen actualizado con los historiales disponibles', activity);
  }

  function applyMgmAppLogo(logoConfig) {
    const logos = document.querySelectorAll('.brand-logo-img, #install-logo, #mgm-global-loader img');
    if (!logos.length) return false;

    let logoUrl = DEFAULT_APP_LOGO_URL;
    if (logoConfig && typeof logoConfig === 'object') {
      const start = String(logoConfig.fecha_inicio || '');
      const end = String(logoConfig.fecha_fin || '');
      const now = new Date();
      const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const isActive = logoConfig.activa === true || ['true', 'si', 'sí', '1', 'yes'].includes(String(logoConfig.activa).trim().toLowerCase());
      const isValidDateRange = /^\d{4}-\d{2}-\d{2}$/.test(start) && /^\d{4}-\d{2}-\d{2}$/.test(end) && start <= end;
      if (isActive && isValidDateRange && today >= start && today <= end && /^https?:\/\/\S+$/i.test(String(logoConfig.logo_url || ''))) {
        logoUrl = String(logoConfig.logo_url).trim();
      }
    }

    logos.forEach(logo => {
      if (logo.src === logoUrl) return;
      logo.onerror = () => {
        logo.onerror = null;
        logo.src = DEFAULT_APP_LOGO_URL;
      };
      logo.src = logoUrl;
    });
    return true;
  }
  window.applyMgmAppLogo = applyMgmAppLogo;

  window.applyHomeNavConfig = function (items) {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || !Array.isArray(items)) return;
    const navItems = nav.querySelector('.nav-items') || nav;

    const validTabs = new Set(['home', 'puntos', 'premios', 'agenda', 'misiones', 'promos', 'rma', 'maestria', 'magie', 'toolbox', 'rastreo', 'fiesta', 'resumen-anual']);
    const ordered = items
      .filter(item => validTabs.has(String(item.id || '').toLowerCase()))
      .slice()
      .sort((a, b) => (parseInt(a.orden, 10) || 0) - (parseInt(b.orden, 10) || 0));

    ordered.forEach(item => {
      const tabId = String(item.id).toLowerCase();
      const button = nav.querySelector(`.nav-item[data-tab="${tabId}"]`);
      if (!button) return;

      const activeValue = String(item.activa).trim().toLowerCase();
      const visible = tabId === 'home' || item.activa === true || ['true', 'si', 'sí', '1', 'yes'].includes(activeValue);
      button.style.display = visible ? '' : 'none';
      button.classList.toggle('nav-anim-pulse', visible && String(item.animacion || '').trim().toLowerCase() === 'pulso');

      if (item.etiqueta) {
        const label = button.querySelector('.nav-label');
        if (label) label.textContent = item.etiqueta;
        button.setAttribute('aria-label', item.etiqueta);
      }

      if (visible) navItems.appendChild(button);
    });

    window.mgmHomeNavConfig = ordered;
  };

  function applyHomeCardsOrder(items) {
    const grid = document.querySelector('.quick-grid');
    if (!grid || !Array.isArray(items) || items.length === 0) return;

    const sorted = items.slice().sort((a, b) => (parseInt(a.orden, 10) || 0) - (parseInt(b.orden, 10) || 0));

    sorted.forEach(item => {
      const card = grid.querySelector(`.quick-card[data-card-id="${item.id}"]`);
      if (!card) return;

      const titleEl = card.querySelector('.card-title');
      if (String(item.id || '').toLowerCase() === 'resumen-anual' && titleEl) {
        titleEl.dataset.configuredTitle = String(item.titulo || '').trim();
      }

      const activaStr = String(item.activa).trim().toLowerCase();
      const visible = (item.activa === true || activaStr === 'true' || activaStr === 'si' || activaStr === 's\u00ED' || activaStr === 'sí' || activaStr === '1' || activaStr === 'yes');
      card.style.display = visible ? '' : 'none';

      if (item.titulo) {
        if (titleEl) {
          const badgeSpan = titleEl.querySelector('[data-home-card-badge]');
          if (badgeSpan) {
            titleEl.firstChild.textContent = item.titulo + ' ';
          } else {
            titleEl.textContent = item.titulo;
          }
        }
      }

      if (titleEl) {
        let badgeSpan = titleEl.querySelector('[data-home-card-badge]');
        const badgeText = String(item.badge || '').trim();
        if (badgeText) {
          if (!badgeSpan) {
            badgeSpan = document.createElement('span');
            badgeSpan.dataset.homeCardBadge = 'true';
            badgeSpan.style.cssText = 'font-size: 9.5px; background: #2563EB; color: white; padding: 1px 6px; border-radius: 6px; font-weight: 800; letter-spacing: 0.3px;';
            titleEl.appendChild(badgeSpan);
          }
          badgeSpan.textContent = badgeText;
        } else if (badgeSpan) {
          badgeSpan.remove();
        }
      }
    });

    sorted.forEach(item => {
      const activaStr = String(item.activa).trim().toLowerCase();
      const visible = (item.activa === true || activaStr === 'true' || activaStr === 'si' || activaStr === 's\u00ED' || activaStr === 'sí' || activaStr === '1' || activaStr === 'yes');
      if (!visible) return;
      const card = grid.querySelector(`.quick-card[data-card-id="${item.id}"]`);
      if (card) grid.appendChild(card);
    });
  }

  function applyHomeBlocksOrder(blocks, modo) {
    const homeView = document.getElementById('view-home');
    if (!homeView || !Array.isArray(blocks) || blocks.length === 0) return;

    let ordered = blocks.slice();
    if (!ordered.some(block => block.id === 'cierres')) {
      const authBlock = ordered.find(block => block.id === 'auth-banner');
      ordered.push({ id: 'cierres', orden: (parseInt(authBlock && authBlock.orden, 10) || 1) + 0.5, activa: true });
    }
    const isAleatorio = modo === 'aleatorio' || modo === 'rotar';

    if (isAleatorio) {
      const fixed = ['auth-banner', 'cierres'].map(id => ordered.find(block => block.id === id)).filter(Boolean);
      const others = ordered.filter(b => b.id !== 'auth-banner' && b.id !== 'cierres');
      for (let i = others.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = others[i]; others[i] = others[j]; others[j] = tmp;
      }
      ordered = fixed.concat(others);
    } else {
      ordered.sort((a, b) => (parseInt(a.orden, 10) || 0) - (parseInt(b.orden, 10) || 0));
    }

    ordered.forEach(b => {
      const el = homeView.querySelector(`[data-home-block="${b.id}"]`);
      if (!el) return;
      const activaStr = String(b.activa).trim().toLowerCase();
      const visible = (b.activa === undefined || b.activa === true || activaStr === 'true' || activaStr === 'si' || activaStr === 's\u00ED' || activaStr === 'sí' || activaStr === '1' || activaStr === 'yes');
      if (b.id === 'cierres') window.mgmClosureBlockEnabled = visible;
      if (!visible) {
        el.style.display = 'none';
      } else {
        if (el.id !== 'enc-banner' && b.id !== 'cierres') el.style.display = '';
      }
    });

    ordered.forEach(b => {
      const activaStr = String(b.activa).trim().toLowerCase();
      const visible = (b.activa === undefined || b.activa === true || activaStr === 'true' || activaStr === 'si' || activaStr === 's\u00ED' || activaStr === 'sí' || activaStr === '1' || activaStr === 'yes');
      if (!visible) return;
      const el = homeView.querySelector(`[data-home-block="${b.id}"]`);
      if (el) homeView.appendChild(el);
    });
  }

  async function loadHomeCardsOrder(customUrl) {
    try {
      const cachedBlocks = localStorage.getItem(CACHE_KEY_HOME_BLOCKS);
      if (cachedBlocks) {
        const parsed = JSON.parse(cachedBlocks);
        applyHomeBlocksOrder(parsed.blocks || parsed, parsed.modo || 'fijo');
      }
      const cachedCards = localStorage.getItem(CACHE_KEY_HOME_CARDS);
      if (cachedCards) {
        const cachedCardItems = JSON.parse(cachedCards);
        if (Array.isArray(cachedCardItems)) {
          applyHomeCardsOrder(cachedCardItems);
        }
      }
      const cachedNav = localStorage.getItem(CACHE_KEY_HOME_NAV);
      if (cachedNav) window.applyHomeNavConfig(JSON.parse(cachedNav));
      const cachedClosureNotice = localStorage.getItem(CACHE_KEY_CLOSURE_NOTICE);
      if (cachedClosureNotice) window.applyMgmClosureNotice(JSON.parse(cachedClosureNotice), false);
      const cachedAppLogo = localStorage.getItem(CACHE_KEY_APP_LOGO);
      if (cachedAppLogo) applyMgmAppLogo(JSON.parse(cachedAppLogo));
    } catch (error) {
      console.warn('[Home Config] No se pudo aplicar la configuración guardada localmente:', error);
    }

    const baseUrl = customUrl || CFG.UTILIDADES_GAS_URL;
    if (!baseUrl) return;

    try {
      const url = `${baseUrl}?action=get_home_config`;
      const res = await fetch(url);
      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (jsonErr) {
        console.warn('[Home Config] Respuesta no válida de Google Sheets (posible falta de doGet o nueva versión de implementación):', text.slice(0, 120));
        return;
      }

      if (data && data.success) {
        if (applyMgmHubFeatureConfig(data.funciones)) {
          localStorage.setItem(MGM_HUB_FEATURES_CACHE_KEY, JSON.stringify(MGM_HUB_FEATURES));
        }
        if (Array.isArray(data.nav) && data.nav.length > 0) {
          window.applyHomeNavConfig(data.nav);
          localStorage.setItem(CACHE_KEY_HOME_NAV, JSON.stringify(data.nav));
        }
        if (Array.isArray(data.cards) && data.cards.length > 0) {
          applyHomeCardsOrder(data.cards);
          localStorage.setItem(CACHE_KEY_HOME_CARDS, JSON.stringify(data.cards));
        }
        updateAnnualSummaryYear();
        if (Array.isArray(data.blocks) && data.blocks.length > 0) {
          const modo = data.modoBloques || data.modo || 'fijo';
          applyHomeBlocksOrder(data.blocks, modo);
          localStorage.setItem(CACHE_KEY_HOME_BLOCKS, JSON.stringify({ blocks: data.blocks, modo: modo }));
        }
        if (Object.prototype.hasOwnProperty.call(data, 'avisoCierre')) {
          window.applyMgmClosureNotice(data.avisoCierre);
          if (data.avisoCierreWarning) {
            console.warn('[Home Config] Aviso de cierre:', data.avisoCierreWarning);
          }
        }
        if (Object.prototype.hasOwnProperty.call(data, 'logo')) {
          applyMgmAppLogo(data.logo);
          if (data.logo) {
            localStorage.setItem(CACHE_KEY_APP_LOGO, JSON.stringify(data.logo));
          } else {
            localStorage.removeItem(CACHE_KEY_APP_LOGO);
          }
          if (data.logoWarning) console.warn('[Home Config] Configuración de logo:', data.logoWarning);
        }
      }
    } catch (err) {
      console.warn('[Home Config] Error al conectar con Google Sheets:', err);
    }
  }
  async function registerHomeImages(items) {
    if (typeof window.mgmRegisterHomeImageCache !== 'function') return;
    const imageUrls = items
      .map(item => item && item.imagen)
      .filter(url => typeof url === 'string' && /^https?:\/\//i.test(url));
    await window.mgmRegisterHomeImageCache(imageUrls);
  }

  async function loadHomePromos() {
    const render = () => {
      const slider = document.getElementById('home-promos-slider');
      if (!slider) return;

      if (state.promos.length === 0) {
        slider.innerHTML = `<div style="color: var(--text-muted); font-size: 12px; padding: 20px;">Próximamente promociones especiales.</div>`;
        return;
      }

      slider.innerHTML = state.promos.map((p, idx) => `
        <div class="promo-slide-item" onclick="openPromoDetail(${idx})" style="background:${promoPlaceholderBg(p.tipo)};">
          ${p.imagen ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy" decoding="async" onerror="this.style.display='none'">` : ''}
          <div class="promo-slide-badge">${promoPlaceholderEmoji(p.tipo)} ${p.nombre}</div>
        </div>`).join('');
    };

    if (state.promos.length === 0) {
      const cached = localStorage.getItem('MGM_CACHE_PROMOS');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.promos = sortPromosNewestFirst(Array.isArray(parsed) ? parsed.filter(isPromoActive) : []);
          await registerHomeImages(state.promos);
          render();
        } catch (error) {
          console.warn('[Promociones MGM] No se pudo leer la caché local:', error);
        }
      }

      fetchPromosFromGAS().then(async fresh => {
        if (Array.isArray(fresh)) {
          state.promos = sortPromosNewestFirst(fresh.filter(isPromoActive));
          localStorage.setItem('MGM_CACHE_PROMOS', JSON.stringify(state.promos));
          await registerHomeImages(state.promos);
          render();
        }
      });
    } else {
      render();
    }
  }

  async function loadAllPromos() {
    if (state.promos.length === 0) {
      const cached = localStorage.getItem('MGM_CACHE_PROMOS');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.promos = sortPromosNewestFirst(Array.isArray(parsed) ? parsed.filter(isPromoActive) : []);
          await registerHomeImages(state.promos);
          renderPromosGallery();
        } catch (error) {
          console.warn('[Promociones MGM] No se pudo leer la caché local:', error);
        }
      }

      const fresh = await fetchPromosFromGAS();
      if (Array.isArray(fresh)) {
        state.promos = sortPromosNewestFirst(fresh.filter(isPromoActive));
        localStorage.setItem('MGM_CACHE_PROMOS', JSON.stringify(state.promos));
        await registerHomeImages(state.promos);
        renderPromosGallery();
      }
    } else {
      renderPromosGallery();
    }
  }

  function renderPromosGallery() {
    const gallery = document.getElementById('promos-full-gallery');
    if (!gallery) return;
    const likes = JSON.parse(localStorage.getItem(K_LIKES) || '{}');

    if (state.promos.length === 0) {
      gallery.innerHTML = `<div style="text-align: center; padding: 40px; color: var(--text-muted);">
        <i class="fa-solid fa-sparkles" style="font-size: 36px; margin-bottom: 12px; color: var(--accent-gold);"></i>
        <p>Próximamente promociones exclusivas para ti.</p>
      </div>`;
      return;
    }

    gallery.innerHTML = state.promos.map((p, idx) => {
      const promoLikes = parseInt(p.likes || 0) + (likes[p.id] ? 1 : 0);
      return `
        <div class="promo-full-card" onclick="openPromoDetail(${idx})">
          <div class="promo-card-img-wrap" style="background:${promoPlaceholderBg(p.tipo)};">
            ${p.imagen
          ? `<img src="${p.imagen}" alt="${p.nombre}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
          : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:56px;">${promoPlaceholderEmoji(p.tipo)}</div>`
        }
          </div>
          <div class="promo-card-content">
            <div class="promo-card-title">${p.nombre}</div>
            <div class="promo-card-desc">${(p.descripcion || '').split('\n')[0]}</div>
            <div class="promo-card-footer">
              <span style="font-size: 11px; color: var(--text-muted);">📅 Promoción vigente</span>
              <button class="btn-like ${likes[p.id] ? 'liked' : ''}" onclick="togglePromoLike('${p.id}', this, event)">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="${likes[p.id] ? '#ef4444' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
                ${promoLikes}
              </button>
            </div>
          </div>
        </div>`;
    }).join('');
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO CATÁLOGO DE PREMIOS (CANJES POR PUNTOS)
  // ══════════════════════════════════════════════════════════════════════════════

  async function fetchRewardsFromGAS() {
    try {
      // Intentar primero vía GET al backend de puntos o URL dedicada
      let url = `${CFG.PREMIOS_GAS_URL}?action=get_rewards`;
      const res = await fetch(url);
      const data = await res.json();
      const list = Array.isArray(data) ? data : (data.rewards || data.premios || []);
      if (Array.isArray(list) && list.length > 0) {
        return list.map((r, idx) => ({
          id: r.id || ('REW_GAS_' + idx),
          nombre: r.nombre || r.name || r.titulo || `Premio MGM #${idx + 1}`,
          modelo: r.modelo || r.model || '',
          descripcion: r.descripcion || r.desc || '',
          puntos: parseInt(r.puntos || r.pts || r.puntos_costo || 0),
          imagen: r.imagen || r.img || r.imagen_url || '',
          link: r.link || r.url || r.enlace || r.ficha || '',
          fecha_inicio: r.fecha_inicio || '',
          fecha_fin: r.fecha_fin || r.validez || '',
          activo: r.activo || r.activa || 'SÍ',
          stock: r.stock || 'Disponible'
        })).filter(isRewardActive);
      }
    } catch (err) {
      console.warn('Error al conectar con PREMIOS_GAS_URL vía GET, intentando fallback:', err);
    }

    const resApi = await api('get_rewards');
    return (resApi.success && resApi.rewards && resApi.rewards.length > 0)
      ? resApi.rewards.filter(isRewardActive)
      : DEMO_REWARDS.filter(isRewardActive);
  }

  window.loadHomeRewards = async function () {
    const render = () => {
      const slider = document.getElementById('home-premios-slider');
      if (slider) {
        if (!state.rewards || state.rewards.length === 0) {
          slider.innerHTML = `<div style="color: var(--text-muted); font-size: 12px; padding: 20px;">Próximamente nuevo catálogo de premios disponibles.</div>`;
        } else {
          slider.innerHTML = state.rewards.map((r, idx) => {
            const validez = formatRewardValidez(r);
            const ptsFormatted = Number(r.puntos || 0).toLocaleString('es-PA');

            return `
            <div class="premio-slide-card" onclick="openRewardDetail(${idx}, 'home')">
              <div class="premio-card-img-wrap">
                ${r.imagen
                ? `<img src="${r.imagen}" alt="${r.nombre}" loading="lazy" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                     <div style="display:none; font-size:42px; color:#cbd5e1; align-items:center; justify-content:center; width:100%; height:100%;"><i class="fa-solid fa-gift"></i></div>`
                : `<div style="font-size:42px; color:#cbd5e1; display:flex; align-items:center; justify-content:center; width:100%; height:100%;"><i class="fa-solid fa-gift"></i></div>`
              }
                <div class="premio-pts-tag">
                  <i class="fa-solid fa-coins"></i> ${ptsFormatted} Pts
                </div>
              </div>

              ${r.modelo ? `<div class="premio-model-tag">MOD. ${r.modelo}</div>` : ''}
              <div class="premio-card-title">${r.nombre}</div>
              <div class="premio-card-desc">${(r.descripcion || '').split('\n')[0]}</div>

              <div class="premio-card-footer">
                <div class="premio-validez-text" style="color:${validez.color};">
                  ${validez.text}
                </div>
                <button class="premio-btn-action" onclick="event.stopPropagation(); openRewardDetail(${idx}, 'home');">
                  Canjear
                </button>
              </div>
            </div>`;
          }).join('');
        }
      }

      window.renderRewardGallery && window.renderRewardGallery();
    };

    if (!state.rewards || state.rewards.length === 0) {
      const cached = localStorage.getItem('MGM_CACHE_REWARDS');
      if (cached) {
        try {
          const parsed = JSON.parse(cached);
          state.rewards = Array.isArray(parsed) ? parsed.filter(isRewardActive) : [];
          await registerHomeImages(state.rewards);
          render();
        } catch (error) {
          console.warn('[Premios MGM] No se pudo leer la caché local:', error);
        }
      }

      fetchRewardsFromGAS().then(async fresh => {
        if (Array.isArray(fresh)) {
          state.rewards = fresh.filter(isRewardActive);
          localStorage.setItem('MGM_CACHE_REWARDS', JSON.stringify(state.rewards));
          await registerHomeImages(state.rewards);
          render();
        }
      });
    } else {
      render();
    }
  };

  window.renderRewardGallery = function () {
    const grid = document.getElementById('rewards-gallery-grid') || document.getElementById('premios-catalog-grid');
    if (!grid) return;

    if (!state.rewards || state.rewards.length === 0) {
      state.rewards = DEMO_REWARDS.filter(isRewardActive);
    }

    if (!state.rewards || state.rewards.length === 0) {
      grid.innerHTML = '<div class="rewards-gallery-empty">Próximamente aparecerá el catálogo completo de premios.</div>';
      return;
    }

    grid.innerHTML = state.rewards.map((r, idx) => {
      const status = (r.stock || '').toLowerCase().includes('agot') ? 'Agotado' : 'Disponible';
      const validez = formatRewardValidez(r);
      const ptsFormatted = Number(r.puntos || 0).toLocaleString('es-PA');
      const shortDesc = (r.descripcion || '').split('\n')[0].substring(0, 90);

      return `
        <article class="reward-gallery-card" onclick="openRewardDetail(${idx}, 'catalog')" aria-label="Abrir premio ${r.nombre}">
          <div class="reward-gallery-image-wrap">
            ${r.imagen
              ? `<img src="${r.imagen}" alt="${r.nombre}" loading="lazy" decoding="async" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                 <div class="reward-gallery-placeholder" style="display:none;"><i class="fa-solid fa-gift"></i></div>`
              : `<div class="reward-gallery-placeholder"><i class="fa-solid fa-gift"></i></div>`
            }
            <div class="reward-gallery-badge"><i class="fa-solid fa-coins"></i> ${ptsFormatted} Pts</div>
          </div>

          <div class="reward-gallery-body">
            <div class="reward-gallery-model">${r.modelo ? `MOD. ${r.modelo}` : 'PREMIO MGM'}</div>
            <h3>${r.nombre}</h3>
            <p>${shortDesc}</p>

            <div class="reward-gallery-meta">
              <span class="reward-gallery-status ${status === 'Agotado' ? 'soldout' : 'available'}">${status}</span>
              <span class="reward-gallery-validity ${validez.isExpiringSoon ? 'expiring-soon' : ''}" style="color:${validez.color};">${validez.text}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  };

  window.openRewardDetail = function (idx, source = 'catalog') {
    const r = state.rewards[idx];
    if (!r) return;
    state.activeRewardData = r;

    const isHomeModal = source === 'home';
    const modalId = isHomeModal ? 'modal-premio-detail-home' : 'modal-premio-detail';
    const fieldPrefix = isHomeModal ? 'home-modal-premio-' : 'modal-premio-';
    const modal = document.getElementById(modalId);
    if (!modal) return;
    const field = name => modal.querySelector(`#${fieldPrefix}${name}`);

    field('title').textContent = r.nombre;
    field('desc').textContent = r.descripcion || 'Sin descripción detallada disponible.';

    const modelEl = field('model');
    if (modelEl) {
      if (r.modelo) {
        modelEl.textContent = `MOD. ${r.modelo}`;
        modelEl.style.display = 'inline-block';
      } else {
        modelEl.style.display = 'none';
      }
    }

    const validez = formatRewardValidez(r);
    const valEl = field('validez');
    if (valEl) {
      valEl.textContent = validez.text;
      valEl.style.color = validez.color || 'var(--text-muted)';
    }

    const stockEl = field('stock');
    if (stockEl) {
      stockEl.textContent = r.stock || 'Disponible';
      stockEl.style.color = (r.stock && r.stock.toLowerCase().includes('agot')) ? '#dc2626' : '#16a34a';
      stockEl.style.background = (r.stock && r.stock.toLowerCase().includes('agot')) ? '#fef2f2' : '#f0fdf4';
    }

    const ptsBadge = field('pts-badge');
    const ptsFormatted = Number(r.puntos || 0).toLocaleString('es-PA');
    const usdVal = (Number(r.puntos || 0) * CFG.VAL_PUNTO).toFixed(2);
    if (ptsBadge) {
      ptsBadge.innerHTML = `<i class="fa-solid fa-coins"></i> ${ptsFormatted} Pts <span style="font-size:11px; opacity:0.85; font-weight:700;">($${usdVal} USD)</span>`;
    }

    const imgWrap = field('img-wrap');
    if (imgWrap) {
      if (r.imagen) {
        imgWrap.innerHTML = `
          <img src="${r.imagen}" alt="${r.nombre}" loading="lazy" decoding="async" style="max-width:100%; max-height:100%; object-fit:contain;"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
          <div style="display:none; font-size:60px; color:#cbd5e1; align-items:center; justify-content:center; width:100%; height:100%;"><i class="fa-solid fa-gift"></i></div>
        `;
      } else {
        imgWrap.innerHTML = `<div style="font-size:60px; color:#cbd5e1; display:flex; align-items:center; justify-content:center; width:100%; height:100%;"><i class="fa-solid fa-gift"></i></div>`;
      }
    }

    // Comparación dinámica con los puntos del usuario autenticado
    const statusBox = field('user-status');
    if (statusBox) {
      if (state.authUser) {
        const userPts = parseInt(state.authUser.puntos) || 0;
        const requiredPts = parseInt(r.puntos) || 0;
        const diff = userPts - requiredPts;

        if (diff >= 0) {
          statusBox.style.background = '#f0fdf4';
          statusBox.style.borderColor = '#bbf7d0';
          statusBox.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
              <span style="font-size:12px; color:#166534; font-weight:700;">Tu saldo disponible:</span>
              <strong style="font-size:14px; color:#15803d;">${userPts.toLocaleString('es-PA')} Pts</strong>
            </div>
            <div style="font-size:12.5px; color:#16a34a; font-weight:800;">
              🎉 ¡Te alcanza para canjear este premio! Te sobrarán ${diff.toLocaleString('es-PA')} Pts.
            </div>
          `;
        } else {
          statusBox.style.background = '#fffbeb';
          statusBox.style.borderColor = '#fde68a';
          statusBox.innerHTML = `
            <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:4px;">
              <span style="font-size:12px; color:#92400e; font-weight:700;">Tu saldo actual:</span>
              <strong style="font-size:14px; color:#b45309;">${userPts.toLocaleString('es-PA')} Pts</strong>
            </div>
            <div style="font-size:12.5px; color:#d97706; font-weight:700;">
              Te faltan <strong style="color:#b45309;">${Math.abs(diff).toLocaleString('es-PA')} Pts</strong> para alcanzar este premio. ¡Sigue acumulando en tus compras!
            </div>
          `;
        }
      } else {
        statusBox.style.background = 'var(--bg-surface)';
        statusBox.style.borderColor = 'var(--border-light)';
        statusBox.innerHTML = `
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span style="font-size:12px; color:var(--text-muted);">¿Tienes puntos acumulados?</span>
            <button onclick="closeAppModal('${modalId}'); openLoginModal();" style="background:transparent; border:none; color:var(--primary-blue); font-weight:800; font-size:12px; cursor:pointer; text-decoration:underline;">
              Iniciar sesión →
            </button>
          </div>
        `;
      }
    }

    // Botón 'Ver en tienda': mostrar u ocultar según si hay link
    const btnTienda = field('btn-tienda');
    if (btnTienda) {
      if (r.link) {
        btnTienda.href = r.link;
        btnTienda.style.display = 'inline-flex';
      } else {
        btnTienda.style.display = 'none';
      }
    }

    openAppModal(modalId);
  };

  window.actionCanjearPremio = function () {
    const r = state.activeRewardData;
    if (!r) return;

    const clienteNombre = state.authUser ? state.authUser.nombre : 'Cliente MGM';
    const clienteCedula = state.authUser ? state.authUser.cedula : 'Por verificar';
    const clientePuntos = state.authUser ? (state.authUser.puntos || 0).toLocaleString('es-PA') : 'Por verificar';
    const usdEquiv = (Number(r.puntos || 0) * CFG.VAL_PUNTO).toFixed(2);

    const msg = `*MGM HUB | SOLICITUD DE CANJE DE PREMIO* 🎁\n\n` +
      `¡Hola equipo MGM! Deseo solicitar el canje de este producto con mis puntos:\n\n` +
      `• *Premio:* ${r.nombre}\n` +
      (r.modelo ? `• *Modelo:* ${r.modelo}\n` : '') +
      `• *Costo:* ${Number(r.puntos).toLocaleString('es-PA')} Pts (Eq. $${usdEquiv} USD)\n` +
      `• *Cliente:* ${clienteNombre}\n` +
      `• *Cédula:* ${clienteCedula}\n` +
      `• *Saldo en cuenta:* ${clientePuntos} Pts\n\n` +
      `¿Me confirman por favor la disponibilidad en sucursal y la entrega? ¡Muchas gracias!`;

    const waUrl = new URL('https://rmaservicemgm-tech.github.io/mgmhub/wa.html');
    waUrl.searchParams.set('promo', `Canje de premio: ${r.nombre}`);
    waUrl.searchParams.set('text', msg);
    window.open(waUrl.toString(), '_blank');
  };

  window.actionRedimirPuntos = function () {
    const cliente = state.authUser;
    if (!cliente) {
      showToast('Inicia sesión en MGM Puntos para solicitar la redención de tu saldo.', 'fa-solid fa-circle-info');
      switchMainTab('puntos');
      return;
    }

    const puntos = Math.max(0, Math.floor(Number(cliente.puntos) || 0));
    const valorUSD = (puntos * CFG.VAL_PUNTO).toFixed(2);
    const msg = `*MGM HUB | SOLICITUD DE REDENCIÓN DE PUNTOS* 🎁\n\n` +
      `¡Hola equipo MGM! Deseo solicitar información para redimir mis puntos:\n\n` +
      `• *Cliente:* ${cliente.nombre || 'Cliente MGM'}\n` +
      `• *Cédula:* ${cliente.cedula || 'Por verificar'}\n` +
      `• *Saldo disponible:* ${puntos.toLocaleString('es-PA')} puntos ($${valorUSD} USD)\n\n` +
      `Por favor, indíquenme las opciones y el proceso para redimir mi saldo. ¡Gracias!`;

    const waUrl = new URL('https://rmaservicemgm-tech.github.io/mgmhub/wa.html');
    waUrl.searchParams.set('promo', 'Redención de MGM Puntos');
    waUrl.searchParams.set('text', msg);
    window.open(waUrl.toString(), '_blank');
  };

  window.sharePremio = function () {
    const r = state.activeRewardData;
    if (!r) return;
    const shareText = `🎁 ¡Mira este premio en MGM Hub! ${r.nombre} (${r.modelo || ''}) canjeable por ${Number(r.puntos).toLocaleString('es-PA')} MGM Puntos.`;
    const origin = window.location.origin || 'https://rmaservicemgm-tech.github.io';
    const shareUrl = new URL(window.location.pathname || '/', origin);
    shareUrl.searchParams.set('tab', 'rewards');
    shareUrl.searchParams.set('id', r.id || '');

    if (navigator.share) {
      navigator.share({
        title: r.nombre,
        text: shareText,
        url: shareUrl.toString()
      }).catch(() => { });
    } else {
      navigator.clipboard.writeText(shareText + ' ' + shareUrl.toString()).then(() => {
        showToast('Enlace y detalle del premio copiado al portapapeles.', 'fa-solid fa-copy');
      });
    }
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO AGENDA & CALENDARIO (AGENDA_GAS_URL)
  // ══════════════════════════════════════════════════════════════════════════════

  const MONTHS_ES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  function getPanamaDateParts() {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Panama', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = {};
    parts.forEach(part => { values[part.type] = part.value; });
    return values;
  }

  function getCurrentMissionMonth() {
    const parts = getPanamaDateParts();
    return `${parts.year}-${parts.month}`;
  }

  function getMissionMonthCacheKey(cedula, month) {
    const normalizedCedula = String(cedula || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    return `MGM_CACHE_MISSIONS_${normalizedCedula}_${month}`;
  }

  function readMissionMonthCache(cedula, month) {
    try {
      const cached = localStorage.getItem(getMissionMonthCacheKey(cedula, month));
      if (!cached) return null;
      const data = JSON.parse(cached);
      return data && data.success && data.mes === month && Array.isArray(data.dias) ? data : null;
    } catch (error) {
      console.warn('[MGM Misiones] No se pudo leer el calendario guardado:', error);
      return null;
    }
  }

  function saveMissionMonthCache(cedula, data) {
    if (!data || !data.mes || !Array.isArray(data.dias)) return;
    try {
      localStorage.setItem(getMissionMonthCacheKey(cedula, data.mes), JSON.stringify(data));
    } catch (error) {
      console.warn('[MGM Misiones] No se pudo guardar el calendario en caché:', error);
    }
  }

  function renderMissionsAccess() {
    const gate = document.getElementById('missions-login-gate');
    const content = document.getElementById('missions-content');
    if (!gate || !content) return;
    gate.style.display = state.authUser ? 'none' : 'block';
    content.style.display = state.authUser ? 'block' : 'none';
    if (!state.authUser) return;
    if (!state.missionsMonth) state.missionsMonth = getCurrentMissionMonth();
    renderMissionCalendar(state.missionsMonthData);
    if (window.mgmEncuestas && typeof window.mgmEncuestas.renderMisiones === 'function') {
      window.mgmEncuestas.renderMisiones();
    }
  }

  window.openMissionsLogin = function () {
    state.pendingMissionLogin = true;
    switchMainTab('puntos');
    setTimeout(() => document.getElementById('login-cedula')?.focus(), 200);
  };

  async function loadMissionMonth(month) {
    if (!state.authUser || !state.authUser.cedula) return;
    if (!CFG.MISIONES_GAS_URL || CFG.MISIONES_GAS_URL === 'URL_PENDIENTE_DE_DESPLIEGUE') {
      renderMissionsAccess();
      const status = document.getElementById('missions-checkin-status');
      if (status) status.textContent = 'El backend de Misiones requiere configuración y despliegue.';
      return;
    }

    state.missionsMonth = month;
    const cedula = String(state.authUser.cedula);
    const requestToken = ++state.missionsMonthRequestToken;
    const title = document.getElementById('missions-month-title');
    if (title) {
      const [year, monthNumber] = month.split('-').map(Number);
      title.textContent = `${MONTHS_ES[monthNumber - 1]} ${year}`;
    }

    const cachedData = readMissionMonthCache(cedula, month);
    if (cachedData) {
      state.missionsMonthData = cachedData;
      renderMissionCalendar(cachedData);
      const status = document.getElementById('missions-checkin-status');
      if (status) status.textContent = 'Actualizando calendario...';
    } else {
      renderMissionCalendar(null);
    }

    try {
      const url = `${CFG.MISIONES_GAS_URL}?action=get_month&cedula=${encodeURIComponent(cedula)}&mes=${encodeURIComponent(month)}&_=${Date.now()}`;
      const response = await fetch(url, { cache: 'no-store' });
      const data = await response.json();
      if (!data.success) throw new Error(data.message || 'No se pudo cargar el calendario.');
      if (state.activeTab !== 'misiones' || !state.authUser || String(state.authUser.cedula) !== cedula
        || state.missionsMonth !== month || state.missionsMonthRequestToken !== requestToken) return;
      state.missionsMonthData = data;
      saveMissionMonthCache(cedula, data);
      renderMissionCalendar(data);
    } catch (error) {
      console.warn('[MGM Misiones] Error cargando el mes:', error);
      if (!state.authUser || String(state.authUser.cedula) !== cedula
        || state.missionsMonth !== month || state.missionsMonthRequestToken !== requestToken) return;
      const status = document.getElementById('missions-checkin-status');
      if (status) {
        status.textContent = cachedData
          ? 'Mostrando el último calendario guardado; no se pudo sincronizar.'
          : 'No se pudo cargar el calendario. Verifica tu conexión.';
      }
    }
  }

  function renderMissionCalendar(data) {
    if (!state.authUser) return renderMissionsAccess();
    const grid = document.getElementById('missions-calendar-grid');
    if (!grid) return;
    const month = state.missionsMonth || getCurrentMissionMonth();
    const [year, monthNumber] = month.split('-').map(Number);
    const title = document.getElementById('missions-month-title');
    if (title) title.textContent = `${MONTHS_ES[monthNumber - 1]} ${year}`;

    const currentMonth = getCurrentMissionMonth();
    const todayParts = getPanamaDateParts();
    const today = `${todayParts.year}-${todayParts.month}-${todayParts.day}`;
    const dataIsLoaded = !!(data && data.mes === month);
    const registeredDays = new Set((dataIsLoaded ? data.dias : []).map(String));
    const firstDay = new Date(year, monthNumber - 1, 1).getDay();
    const daysInMonth = new Date(year, monthNumber, 0).getDate();
    let html = '';

    for (let i = 0; i < firstDay; i++) html += '<div class="cal-day-cell empty"></div>';
    for (let day = 1; day <= daysInMonth; day++) {
      const date = `${month}-${String(day).padStart(2, '0')}`;
      const isToday = date === today;
      const registered = registeredDays.has(date);
      html += `<div class="cal-day-cell ${isToday ? 'today' : ''} ${registered ? 'missions-registered' : ''}" aria-label="${date}${registered ? ', visita registrada' : ''}">
        <div class="cal-day-num">${day}</div>
        ${registered ? '<div class="missions-day-mark" title="Visita registrada"><i class="fa-solid fa-coins"></i></div>' : ''}
      </div>`;
    }
    grid.innerHTML = html;

    const count = document.getElementById('missions-visit-count');
    const pending = document.getElementById('missions-pending-points');
    const button = document.getElementById('missions-checkin-button');
    const status = document.getElementById('missions-checkin-status');
    if (count) count.textContent = String(registeredDays.size);
    if (pending) pending.textContent = `${month === currentMonth ? registeredDays.size : 0} puntos pendientes`;
    if (button) {
      const canRegisterToday = dataIsLoaded && month === currentMonth && !registeredDays.has(today);
      button.disabled = state.missionVisitPending || !canRegisterToday;
      button.innerHTML = state.missionVisitPending && registeredDays.has(today) && month === currentMonth
        ? '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...'
        : registeredDays.has(today) && month === currentMonth
        ? '<i class="fa-solid fa-circle-check"></i> Visita registrada'
        : '<i class="fa-solid fa-coins"></i> Registrar visita';
      if (month !== currentMonth) button.disabled = true;
    }
    if (status) {
      status.textContent = state.missionVisitPending
        ? 'Confirmando tu visita con el servidor...'
        : !dataIsLoaded
        ? 'Cargando calendario...'
        : (month !== currentMonth
          ? 'Este mes ya cerró. Los días no registrados se perdieron.'
          : (registeredDays.has(today) ? 'Tu visita de hoy ya está registrada.' : ''));
    }

    const prev = document.getElementById('missions-cal-prev');
    const next = document.getElementById('missions-cal-next');
    if (prev) prev.disabled = state.missionVisitPending;
    if (next) next.disabled = state.missionVisitPending || month >= currentMonth;
  }

  window.registerMissionVisit = async function () {
    if (state.missionVisitPending) return;
    if (!state.authUser || !state.authUser.cedula) {
      renderMissionsAccess();
      return;
    }
    if (!CFG.MISIONES_GAS_URL || CFG.MISIONES_GAS_URL === 'URL_PENDIENTE_DE_DESPLIEGUE') {
      showToast('El backend de Misiones aún no está configurado.', 'fa-solid fa-triangle-exclamation');
      return;
    }
    const button = document.getElementById('missions-checkin-button');
    const cedula = String(state.authUser.cedula);
    const sessionToken = state.sessionToken || 0;
    const month = getCurrentMissionMonth();
    const todayParts = getPanamaDateParts();
    const today = `${todayParts.year}-${todayParts.month}-${todayParts.day}`;
    const previousData = state.missionsMonthData && state.missionsMonthData.mes === month
      ? state.missionsMonthData
      : null;
    const optimisticDays = new Set((previousData ? previousData.dias : []).map(String));
    optimisticDays.add(today);
    const days = Array.from(optimisticDays).sort();
    state.missionVisitPending = true;
    state.missionsMonthRequestToken++;
    state.missionsMonthData = {
      ...(previousData || { success: true, mes: month }),
      dias: days,
      visitas: days.length,
      puntosPendientes: days.length,
      puntosPorVisitas: days.length,
      hoyRegistrado: true
    };
    renderMissionCalendar(state.missionsMonthData);
    if (button) button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...';

    try {
      const response = await fetch(CFG.MISIONES_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'register_visit', cedula: state.authUser.cedula })
      });
      const result = await response.json();
      if (state.loggedOut || !state.authUser || String(state.authUser.cedula) !== cedula
        || (state.sessionToken || 0) !== sessionToken) return;
      if (!result.success) throw new Error(result.message || 'No se pudo registrar la visita.');
      const confirmedMonth = result.month || state.missionsMonthData;
      const confirmedMonthName = result.mes || (confirmedMonth && confirmedMonth.mes);
      if (confirmedMonth && confirmedMonthName === month) {
        const confirmedDays = new Set((confirmedMonth.dias || []).map(String));
        confirmedDays.add(result.fecha || today);
        const confirmedDayList = Array.from(confirmedDays).sort();
        state.missionsMonth = month;
        state.missionsMonthData = {
          ...confirmedMonth,
          success: true,
          mes: month,
          dias: confirmedDayList,
          visitas: confirmedDayList.length,
          puntosPendientes: confirmedDayList.length,
          puntosPorVisitas: confirmedDayList.length,
          hoyRegistrado: confirmedDayList.includes(today)
        };
        saveMissionMonthCache(cedula, state.missionsMonthData);
      } else {
        state.missionsMonthData = null;
      }
      state.missionVisitPending = false;
      renderMissionCalendar(state.missionsMonthData);
      if (typeof showToast === 'function') showToast(result.alreadyRegistered ? 'La visita de hoy ya estaba registrada.' : 'Visita registrada: +1 punto pendiente.', 'fa-solid fa-coins');
    } catch (error) {
      console.warn('[MGM Misiones] Error registrando visita:', error);
      if (state.loggedOut || !state.authUser || String(state.authUser.cedula) !== cedula
        || (state.sessionToken || 0) !== sessionToken) return;
      state.missionsMonthData = previousData;
      renderMissionCalendar(previousData);
      await loadMissionMonth(month);
      if (state.loggedOut || !state.authUser || String(state.authUser.cedula) !== cedula
        || (state.sessionToken || 0) !== sessionToken) return;
      state.missionVisitPending = false;
      renderMissionCalendar(state.missionsMonthData);
      const visitConfirmed = !!(state.missionsMonthData && state.missionsMonthData.mes === month
        && Array.isArray(state.missionsMonthData.dias) && state.missionsMonthData.dias.includes(today));
      if (typeof showToast === 'function') {
        showToast(
          visitConfirmed ? 'Visita confirmada al sincronizar con el servidor.' : (error.message || 'No se pudo registrar la visita.'),
          visitConfirmed ? 'fa-solid fa-coins' : 'fa-solid fa-triangle-exclamation'
        );
      }
    } finally {
      if (state.authUser && String(state.authUser.cedula) === cedula
        && (state.sessionToken || 0) === sessionToken) {
        state.missionVisitPending = false;
        if (button && state.missionsMonthData) renderMissionCalendar(state.missionsMonthData);
      }
    }
  };

  function changeMissionMonth(offset) {
    if (state.missionVisitPending) return;
    const [year, month] = (state.missionsMonth || getCurrentMissionMonth()).split('-').map(Number);
    const changed = new Date(year, month - 1 + offset, 1);
    const nextMonth = `${changed.getFullYear()}-${String(changed.getMonth() + 1).padStart(2, '0')}`;
    if (nextMonth > getCurrentMissionMonth()) return;
    state.missionsMonthData = null;
    loadMissionMonth(nextMonth);
  }

  document.getElementById('missions-cal-prev')?.addEventListener('click', () => changeMissionMonth(-1));
  document.getElementById('missions-cal-next')?.addEventListener('click', () => changeMissionMonth(1));

  function formatEventUrl(rawLink) {
    if (!rawLink) return 'https://mgmpty.odoo.com/event';
    const trimmed = String(rawLink).trim();
    if (!trimmed) return 'https://mgmpty.odoo.com/event';

    // Si el enlace es solo un ID numérico de evento de Odoo (ej. '15')
    if (/^\d+$/.test(trimmed)) {
      return `https://mgmpty.odoo.com/event/${trimmed}/register`;
    }

    // Si ya tiene protocolo (https://, http://, wa.me, etc.) se respeta
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    // Si inicia con /, unimos con el dominio de Odoo
    if (trimmed.startsWith('/')) return `https://mgmpty.odoo.com${trimmed}`;

    // Agregar dominio a ruta relativa que viene en Columna L sin '/' inicial
    return `https://mgmpty.odoo.com/${trimmed}`;
  }

  async function fetchEventsFromGAS() {
    try {
      const res = await fetch(CFG.AGENDA_GAS_URL);
      const data = await res.json();
      if (data && typeof data === 'object') {
        const eventsList = [];
        if (!Array.isArray(data)) {
          for (const y in data) {
            for (const m in data[y]) {
              for (const d in data[y][m]) {
                const dayEvs = data[y][m][d];
                if (Array.isArray(dayEvs)) {
                  dayEvs.forEach((ev, idx) => {
                    const monthNum = String(parseInt(m) + 1).padStart(2, '0');
                    const dayNum = String(d).padStart(2, '0');
                    const dateStr = `${y}-${monthNum}-${dayNum}`;
                    // Prioridad de ID: campo id del GAS (col A del Sheet) → fallback generado
                    const evId = (ev.id !== undefined && ev.id !== null && String(ev.id).trim() !== '')
                      ? String(ev.id).trim()
                      : `EV_${y}_${parseInt(m) + 1}_${d}_${idx}`;
                    eventsList.push({
                      id: evId,
                      titulo: ev.title || 'Evento MGM',
                      categoria: (ev.type || 'training').toLowerCase(),
                      fecha: dateStr,
                      hora: ev.time || '10:00 AM',
                      duracion: '2h',
                      descripcion: ev.description || '',
                      costo: ev.price || 'Gratis',
                      lugar: ev.extra_2 || 'En línea',
                      cupos: ev.extra_1 || '20',
                      registro_url: formatEventUrl(ev.registro_url || ev.button_link || ev.link || ev.url || ev.formulario || ''),
                      button_text: ev.button_text || 'Reservar Cupo'
                    });
                  });
                }
              }
            }
          }
        } else {
          eventsList.push(...data.map((ev, idx) => ({
            id: ev.id || `EV_R_${idx}`,
            ...ev,
            registro_url: formatEventUrl(ev.registro_url || ev.button_link)
          })));
        }
        if (eventsList.length > 0) return eventsList;
      }
    } catch (err) {
      console.warn('Error consultando AGENDA_GAS_URL:', err);
    }
    return DEMO_EVENTS;
  }

  async function loadAgendaEvents() {
    const cached = localStorage.getItem('MGM_CACHE_EVENTS');
    if (cached) {
      try {
        state.agendaEvents = JSON.parse(cached);
        renderCalendar();
      } catch (e) { }
    }

    const fresh = await fetchEventsFromGAS();
    if (fresh && fresh !== DEMO_EVENTS) {
      state.agendaEvents = fresh;
      localStorage.setItem('MGM_CACHE_EVENTS', JSON.stringify(fresh));
      renderCalendar();
    } else if (!cached) {
      state.agendaEvents = DEMO_EVENTS;
      renderCalendar();
    }
  }

  function parseAgendaEventTime(value) {
    const pattern = /(\d{1,2}):(\d{2})\s*(a\.?\s*m\.?|p\.?\s*m\.?)?/gi;
    const matches = [];
    let match;
    while ((match = pattern.exec(String(value || ''))) !== null) {
      matches.push({
        hour: Number(match[1]),
        minute: Number(match[2]),
        period: match[3] ? (match[3].toLowerCase().includes('p') ? 'pm' : 'am') : ''
      });
    }
    if (!matches.length) return null;

    const period = matches[0].period || matches[matches.length - 1].period;
    const times = matches.map(time => {
      if (time.minute > 59) return null;
      let hour = time.hour;
      if (time.period || (period && hour >= 1 && hour <= 12)) {
        if (hour < 1 || hour > 12) return null;
        const meridiem = time.period || period;
        hour = hour % 12 + (meridiem === 'pm' ? 12 : 0);
      } else if (hour > 23) {
        return null;
      }
      return { hour, minute: time.minute };
    });
    if (times.some(time => !time)) return null;
    return times;
  }

  function getAgendaEventSchedule(event) {
    const dateParts = String(event.fecha || '').match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!dateParts) return null;
    const date = new Date(Number(dateParts[1]), Number(dateParts[2]) - 1, Number(dateParts[3]));
    if (date.getFullYear() !== Number(dateParts[1])
      || date.getMonth() !== Number(dateParts[2]) - 1
      || date.getDate() !== Number(dateParts[3])) return null;

    const times = parseAgendaEventTime(event.hora);
    const start = new Date(date);
    if (times) start.setHours(times[0].hour, times[0].minute, 0, 0);

    let end = null;
    if (times) {
      end = new Date(date);
      if (times.length > 1) {
        end.setHours(times[times.length - 1].hour, times[times.length - 1].minute, 0, 0);
        if (end <= start) end.setDate(end.getDate() + 1);
      } else {
        end.setTime(start.getTime() + 60 * 60 * 1000);
      }
    }
    return { date, start, end, hasTime: !!times };
  }

  function formatAgendaEventTime(value) {
    const times = parseAgendaEventTime(value);
    if (!times) return '';
    const formatTime = time => new Date(2000, 0, 1, time.hour, time.minute)
      .toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true });
    return times.length > 1
      ? `${formatTime(times[0])} - ${formatTime(times[times.length - 1])}`
      : formatTime(times[0]);
  }

  async function loadHomeNextEvent() {
    const render = () => {
      const events = state.agendaEvents;
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const now = new Date();
      const upcoming = events
        .filter(e => {
          const schedule = getAgendaEventSchedule(e);
          if (!schedule || schedule.date < today) return false;
          return !schedule.end || now < schedule.end;
        })
        .sort((a, b) => getAgendaEventSchedule(a).start - getAgendaEventSchedule(b).start);

      const banner = document.getElementById('home-event-banner');
      
      if (!upcoming.length) {
        if (banner) banner.style.display = 'none';
        return;
      }

      const next = upcoming[0];
      const schedule = getAgendaEventSchedule(next);
      const normalizeEventText = value => String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
      const eventDate = schedule.date;
      const eventTitle = normalizeEventText(next.titulo);
      const confirmedCourse = state.authUser && Array.isArray(state.myCourses)
        ? state.myCourses.find(course => {
            const courseId = String(course.id || '').trim().toLowerCase();
            const eventId = String(next.id || '').trim().toLowerCase();
            const sameId = !!courseId && !!eventId && courseId === eventId;
            const courseDate = parseSafeDate(course.fecha);
            const sameDate = courseDate && courseDate.toDateString() === eventDate.toDateString();
            const sameTitle = normalizeEventText(course.nombre) === eventTitle;
            return sameId || (sameTitle && sameDate);
          })
        : null;
      const cedula = state.authUser ? state.authUser.cedula : '';
      const safeTitulo = encodeURIComponent(next.titulo || '').replace(/%/g, '').substring(0, 15);
      const closedKey = 'mgm_evento_cerrado_' + safeTitulo + (cedula ? '_' + cedula : '');
      
      if (!confirmedCourse && localStorage.getItem(closedKey)) {
        if (banner) banner.style.display = 'none';
        return;
      } else {
        if (banner) {
          banner.style.display = '';
          banner.setAttribute('data-event-id', closedKey);
        }
      }


      const diff = daysUntil(next.fecha);

      // Detectar si el evento está en curso ahora mismo
      const isLive = schedule.hasTime && schedule.end && now >= schedule.start && now < schedule.end;
      const displayTime = formatAgendaEventTime(next.hora);

      const catMap = { webinar: 'Webinar Online 📺', training: 'Capacitación 🎯', curso: 'Certificación 🏆' };
      const catIconMap = {
        webinar: '<i class="fa-solid fa-desktop"></i>',
        training: '<i class="fa-solid fa-users"></i>',
        curso: '<i class="fa-solid fa-award"></i>'
      };

      const iconWrap = document.getElementById('home-event-icon-wrap');
      const badgeEl = document.getElementById('home-event-badge');
      const titleEl = document.getElementById('home-event-title');
      const timeEl  = document.getElementById('home-event-time');
      const accessEl = document.getElementById('home-event-access');
      const dismissEl = document.getElementById('home-event-dismiss');

      if (iconWrap) {
        iconWrap.innerHTML = confirmedCourse
          ? '<i class="fa-solid fa-circle-check"></i>'
          : isLive
          ? '<i class="fa-solid fa-tower-broadcast"></i>'
          : (catIconMap[next.categoria] || '<i class="fa-solid fa-calendar-days"></i>');
      }

      if (badgeEl) {
        badgeEl.innerHTML = confirmedCourse
          ? '<i class="fa-solid fa-circle-check"></i> CUPO CONFIRMADO'
          : isLive
          ? '<i class="fa-solid fa-circle" style="color:#22c55e;"></i> EN VIVO'
          : `<i class="fa-solid fa-bolt"></i> ${catMap[next.categoria] || 'Evento MGM'}`;
        badgeEl.classList.toggle('badge-live', isLive && !confirmedCourse);
        badgeEl.classList.toggle('badge-confirmed', !!confirmedCourse);
      }

      if (accessEl) {
        const meetUrl = String(confirmedCourse?.meet || '').trim();
        if (/^https?:\/\//i.test(meetUrl)) {
          accessEl.href = meetUrl;
          accessEl.style.display = 'inline-flex';
        } else {
          accessEl.removeAttribute('href');
          accessEl.style.display = 'none';
        }
      }
      if (dismissEl) dismissEl.style.display = confirmedCourse ? 'none' : 'flex';

      if (titleEl) titleEl.textContent = next.titulo;

      if (timeEl) {
        if (isLive) {
          const pulse = document.createElement('span');
          pulse.className = 'live-pulse';
          timeEl.replaceChildren(pulse, document.createTextNode(`¡EN VIVO AHORA!${displayTime ? ' — ' + displayTime : ''}`));
          timeEl.classList.add('live-time');
        } else {
          timeEl.classList.remove('live-time');
          const remainingMs = schedule.start.getTime() - now.getTime();
          if (schedule.hasTime && remainingMs > 0 && remainingMs <= 24 * 60 * 60 * 1000) {
            const remainingMinutes = Math.max(1, Math.ceil(remainingMs / 60000));
            const hours = Math.floor(remainingMinutes / 60);
            const minutes = remainingMinutes % 60;
            const countdown = hours && minutes
              ? `Faltan ${hours} h ${minutes} min`
              : hours
                ? `Faltan ${hours} h`
                : `Faltan ${minutes} min`;
            timeEl.textContent = `${countdown}${displayTime ? ' — ' + displayTime : ''}`;
          } else if (diff === 0) {
            timeEl.textContent = displayTime ? `🔴 ¡HOY a las ${displayTime}!` : '🔴 ¡HOY!';
          } else if (diff === 1) {
            timeEl.textContent = displayTime ? `⏰ Mañana a las ${displayTime}` : '⏰ Mañana';
          } else {
            timeEl.textContent = `En ${diff} días${displayTime ? ' — ' + displayTime : ''}`;
          }
        }
      }

      // Estilo del banner según estado
      if (banner) {
        banner.classList.toggle('banner-live', isLive && !confirmedCourse);
        banner.classList.toggle('banner-confirmed', !!confirmedCourse);
        banner.style.cursor = confirmedCourse ? 'default' : 'pointer';
        banner.onclick = confirmedCourse ? null : () => {
          if (typeof window.navigateTo === 'function') {
            window.navigateTo(`agenda:${next.id}`);
          } else {
            switchMainTab('agenda');
          }
        };
      }
    };

    if (state.agendaEvents.length === 0) {
      const cached = localStorage.getItem('MGM_CACHE_EVENTS');
      if (cached) {
        try {
          state.agendaEvents = JSON.parse(cached);
          render();
        } catch (e) { }
      }

      fetchEventsFromGAS().then(fresh => {
        if (fresh && fresh !== DEMO_EVENTS) {
          state.agendaEvents = fresh;
          localStorage.setItem('MGM_CACHE_EVENTS', JSON.stringify(fresh));
          render();
        } else if (!cached) {
          state.agendaEvents = DEMO_EVENTS;
          render();
        }
      });
    } else {
      render();
    }

    // Auto-actualizar el banner cada minuto por si el evento termina
    if (!window.mgmBannerInterval) {
      window.mgmBannerInterval = setInterval(() => {
        const homeView = document.getElementById('view-home');
        if (homeView && homeView.classList.contains('active') && state.agendaEvents.length > 0) {
          loadHomeNextEvent();
        }
      }, 60000);
    }
  }

  function renderCalendar() {
    const year = state.calYear;
    const month = state.calMonth;
    const titleEl = document.getElementById('cal-month-title');
    if (titleEl) titleEl.textContent = `${MONTHS_ES[month]} ${year}`;

    const grid = document.getElementById('cal-grid-days-container');
    if (!grid) return;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

    const filteredEvents = state.agendaEvents.filter(e => {
      const eDate = new Date(e.fecha + 'T00:00:00');
      return eDate.getFullYear() === year && eDate.getMonth() === month &&
        (state.activeEventFilter === 'all' || e.categoria === state.activeEventFilter);
    });

    const eventsByDay = {};
    filteredEvents.forEach(e => {
      const day = parseInt(e.fecha.split('-')[2]);
      if (!eventsByDay[day]) eventsByDay[day] = [];
      eventsByDay[day].push(e);
    });

    let html = '';
    for (let i = 0; i < firstDay; i++) {
      html += `<div class="cal-day-cell empty"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const isToday = dateStr === todayStr;
      const eventsToday = eventsByDay[d] || [];

      html += `<div class="cal-day-cell ${isToday ? 'today' : ''}">
        <div class="cal-day-num">${d}</div>
        ${eventsToday.map(ev => `
          <div class="cal-event-pill ${ev.categoria}" onclick="openEventDetail('${ev.id}')" title="${ev.titulo}">
            ${ev.titulo.substring(0, 10)}…
          </div>`).join('')}
      </div>`;
    }

    grid.innerHTML = html;
  }

  window.filterEvents = function (cat, el) {
    state.activeEventFilter = cat;
    document.querySelectorAll('.filter-pill').forEach(p => p.classList.remove('active'));
    if (el) el.classList.add('active');
    renderCalendar();
  };

  document.getElementById('btn-cal-prev')?.addEventListener('click', () => {
    if (state.calMonth === 0) { state.calYear--; state.calMonth = 11; }
    else state.calMonth--;
    renderCalendar();
  });

  document.getElementById('btn-cal-next')?.addEventListener('click', () => {
    if (state.calMonth === 11) { state.calYear++; state.calMonth = 0; }
    else state.calMonth++;
    renderCalendar();
  });

  window.openEventDetail = function (eventId) {
    const searchId = String(eventId).toLowerCase().trim();

    // 1) Coincidencia exacta por ID (case-insensitive)
    let ev = state.agendaEvents.find(e => String(e.id).toLowerCase().trim() === searchId);

    // 2) Coincidencia parcial: el ID del evento contiene el buscado o viceversa
    if (!ev) {
      ev = state.agendaEvents.find(e =>
        String(e.id).toLowerCase().includes(searchId) ||
        searchId.includes(String(e.id).toLowerCase().trim())
      );
    }

    // 3) Búsqueda por título (útil cuando el ID no viene del GAS)
    if (!ev) {
      ev = state.agendaEvents.find(e =>
        String(e.titulo).toLowerCase().includes(searchId)
      );
    }

    if (!ev) {
      console.warn('[MGM] openEventDetail: no se encontró evento con id:', eventId, '| eventos disponibles:', state.agendaEvents.map(e => e.id));
      return;
    }
    state.activeEventData = ev;

    document.getElementById('modal-event-cat').textContent = ev.categoria?.toUpperCase() || 'EVENTO';
    document.getElementById('modal-event-title').textContent = ev.titulo;
    document.getElementById('modal-event-desc').textContent = ev.descripcion;
    document.getElementById('modal-event-date').innerHTML = `<strong>${formatDateDisplay(ev.fecha)}</strong>`;
    document.getElementById('modal-event-time').innerHTML = `<strong>${ev.hora || '—'} (${ev.duracion || '—'})</strong>`;
    document.getElementById('modal-event-cost').innerHTML = `<strong>${ev.costo || '—'}</strong>`;
    document.getElementById('modal-event-place').innerHTML = `<strong>${ev.lugar || '—'}</strong>`;

    const btnReserve = document.getElementById('modal-event-btn-reserve');
    if (btnReserve) {
      let eventIsPast = false;
      try {
        const today = new Date();
        const eventDate = new Date(ev.fecha + 'T00:00:00');
        today.setHours(0,0,0,0);
        
        if (eventDate < today) {
          eventIsPast = true;
        } else if (eventDate.getTime() === today.getTime() && ev.hora) {
          const timeMatches = ev.hora.match(/\d{1,2}:\d{2}/g);
          if (timeMatches && timeMatches.length > 0) {
            const firstTime = timeMatches[0];
            const [h, m] = firstTime.split(':').map(Number);
            const eventStartTime = new Date();
            eventStartTime.setHours(h, m, 0, 0);
            if (new Date() > eventStartTime) {
              eventIsPast = true;
            }
          }
        }
      } catch (e) {
        console.warn('Error verificando fecha:', e);
      }

      if (eventIsPast) {
        btnReserve.removeAttribute('href');
        btnReserve.style.pointerEvents = 'none';
        btnReserve.style.background = '#94a3b8';
        btnReserve.style.borderColor = '#94a3b8';
        btnReserve.style.color = '#ffffff';
        btnReserve.innerHTML = '<i class="fa-solid fa-clock-rotate-left"></i> Evento expirado';
      } else {
        btnReserve.href = formatEventUrl(ev.registro_url || ev.button_link);
        btnReserve.style.pointerEvents = 'auto';
        btnReserve.style.background = '';
        btnReserve.style.borderColor = '';
        btnReserve.style.color = '';
        btnReserve.innerHTML = `<i class="fa-solid fa-ticket"></i> ${ev.button_text || 'Reservar Cupo'}`;
      }
    }

    const deepLinkInput = document.getElementById('modal-event-deeplink-input');
    if (deepLinkInput) {
      deepLinkInput.value = `${window.location.origin}${window.location.pathname}?tab=agenda&id=${ev.id}`;
    }

    openAppModal('modal-event-detail');
  };

  window.copyEventDeepLink = function () {
    const input = document.getElementById('modal-event-deeplink-input');
    if (input) {
      navigator.clipboard.writeText(input.value).then(() => {
        if (typeof showToast === 'function') {
          showToast('¡Enlace directo copiado!', 'fa-solid fa-clipboard-check');
        }
      });
    }
  };

  window.openEventQR = function () {
    const ev = state.activeEventData;
    if (!ev) return;
    const url = formatEventUrl(ev.qr_url || ev.registro_url || ev.button_link);
    const qrSrc = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
    document.getElementById('qr-image-src').src = qrSrc;
    closeAppModal('modal-event-detail');
    openAppModal('modal-event-qr');
  };

  window.openEventShare = function () {
    closeAppModal('modal-event-detail');
    openAppModal('modal-event-share');
  };

  window.shareAction = function (platform) {
    const ev = state.activeEventData;
    if (!ev) return;
    const url = formatEventUrl(ev.registro_url || ev.button_link);
    const text = `📅 ${ev.titulo}\n🗓️ ${formatDateDisplay(ev.fecha)} · ${ev.hora}\n📍 ${ev.lugar}\n\nRegistro: ${url}`;
    const encoded = encodeURIComponent(text);
    if (platform === 'wa') window.open(`https://wa.me/?text=${encoded}`, '_blank');
    if (platform === 'mail') window.open(`mailto:?subject=${encodeURIComponent(ev.titulo)}&body=${encoded}`, '_blank');
    if (platform === 'copy') { navigator.clipboard.writeText(text).then(() => showToast('¡Texto copiado!', 'fa-solid fa-clipboard-check')); }
    if (platform === 'cal') {
      // Parsear hora del evento (formato "HH:MM - HH:MM" o "HH:MM")
      // Panamá es UTC-5, así que sumamos 5h para convertir a UTC
      const PANAMA_OFFSET = 5 * 60; // minutos
      const dateStr = ev.fecha; // YYYY-MM-DD

      function toGCalDate(dateYMD, timeStr) {
        // timeStr: "HH:MM"
        const [h, m] = timeStr.trim().split(':').map(Number);
        if (isNaN(h) || isNaN(m)) return null;
        // Sumar offset UTC-5 → UTC
        const totalMin = h * 60 + m + PANAMA_OFFSET;
        const utcH = Math.floor(totalMin / 60) % 24;
        const utcM = totalMin % 60;
        // Si la hora UTC supera medianoche, avanzar el día
        const dayCarry = Math.floor((h * 60 + m + PANAMA_OFFSET) / (24 * 60));
        let [y, mo, d] = dateYMD.split('-').map(Number);
        d += dayCarry;
        const dt = new Date(y, mo - 1, d);
        const yy = dt.getFullYear();
        const mm = String(dt.getMonth() + 1).padStart(2, '0');
        const dd = String(dt.getDate()).padStart(2, '0');
        return `${yy}${mm}${dd}T${String(utcH).padStart(2, '0')}${String(utcM).padStart(2, '0')}00Z`;
      }

      let calDates;
      const horaRaw = (ev.hora || '').trim(); // "10:00 - 11:00" o "10:00 – 11:00"
      const horaMatch = horaRaw.replace('–', '-').split('-');
      const startParsed = horaMatch[0] ? toGCalDate(dateStr, horaMatch[0]) : null;
      const endParsed = horaMatch[1] ? toGCalDate(dateStr, horaMatch[1]) : null;

      if (startParsed && endParsed) {
        calDates = `${startParsed}/${endParsed}`;
      } else if (startParsed) {
        // Sin hora fin: asumir 1 hora de duración
        const endFallback = toGCalDate(dateStr, (parseInt(horaMatch[0]) + 1) + ':' + (horaMatch[0].split(':')[1] || '00'));
        calDates = `${startParsed}/${endFallback || startParsed}`;
      } else {
        // Sin hora: evento de todo el día
        const d = dateStr.replace(/-/g, '');
        calDates = `${d}/${d}`;
      }

      const calDetails = [
        ev.descripcion || '',
        ev.lugar ? `📍 ${ev.lugar}` : '',
        ev.costo ? `💲 ${ev.costo}` : ''
      ].filter(Boolean).join('\n');

      window.open(
        `https://calendar.google.com/calendar/render?action=TEMPLATE` +
        `&text=${encodeURIComponent(ev.titulo)}` +
        `&dates=${calDates}` +
        `&details=${encodeURIComponent(calDetails)}` +
        `&location=${encodeURIComponent(ev.lugar || '')}`,
        '_blank'
      );
    }
    closeAppModal('modal-event-share');
  };

  window.closeEventBanner = function () {
    const banner = document.getElementById('home-event-banner');
    if (banner) {
      banner.style.display = 'none';
      const eventId = banner.getAttribute('data-event-id');
      if (eventId) localStorage.setItem(eventId, 'true');
    }
    closeAppModal('modal-confirm-banner');
  };

  window.promptCloseEventBanner = function () {
    var btnOk = document.getElementById('btn-confirm-banner-ok');
    if (btnOk) {
      btnOk.onclick = window.closeEventBanner;
    }
    openAppModal('modal-confirm-banner');
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // MIS CAPACITACIONES INSCRITAS (Cuenta del Usuario con cuenta regresiva & Meet)
  // ══════════════════════════════════════════════════════════════════════════════

  async function loadMyCourses() {
    renderMyCourses(); // Renderizar lo que haya en caché inmediatamente

    if (!state.authUser || !state.authUser.cedula) return;
    if (CFG.NOTIFS_GAS_URL === 'URL_TEMPORAL_PENDIENTE') return;

    try {
      const res = await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_my_courses', cedula: state.authUser.cedula })
      }).then(r => r.json());

      if (res && res.success && Array.isArray(res.courses)) {
        state.myCourses = res.courses;
        localStorage.setItem(K_MY_COURSES, JSON.stringify(res.courses));
        renderMyCourses();
        if (state.agendaEvents.length > 0) loadHomeNextEvent();
      }
    } catch (err) {
      console.warn('[MGM Hub] Error consultando mis capacitaciones:', err);
    }
  }

  function renderMyCourses() {
    const listEl = document.getElementById('my-courses-list');
    const countEl = document.getElementById('my-courses-count');
    if (!listEl) return;

    // Caso 1: Usuario no autenticado
    if (!state.authUser || !state.authUser.cedula) {
      if (countEl) countEl.style.display = 'none';
      listEl.innerHTML = `
        <div class="my-courses-unauth">
          <div class="my-courses-empty-icon"><i class="fa-solid fa-id-card" style="color: #6366f1;"></i></div>
          <div class="my-courses-empty-title">¿Ya te inscribiste a un curso?</div>
          <div class="my-courses-empty-desc">
            Inicia sesión con tu cédula en <strong>MGM Puntos</strong> para ver aquí tus cursos confirmados, enlaces a Google Meet y recordatorios en vivo.
          </div>
          <button class="btn-submit" onclick="switchMainTab('puntos')" style="margin-top: 14px; width: auto; padding: 9px 18px; font-size: 13px; display: inline-flex; align-items: center; gap: 6px;">
            <i class="fa-solid fa-arrow-right-to-bracket"></i> Iniciar Sesión con mi Cédula
          </button>
        </div>
      `;
      return;
    }

    // Caso 2: Autenticado pero sin cursos inscritos
    if (!state.myCourses || state.myCourses.length === 0) {
      if (countEl) countEl.style.display = 'none';
      listEl.innerHTML = `
        <div class="my-courses-empty">
          <div class="my-courses-empty-icon">📅</div>
          <div class="my-courses-empty-title">Aún no tienes cursos inscritos</div>
          <div class="my-courses-empty-desc">
            Elige una capacitación en el calendario de arriba y toca <strong>"Reservar Cupo"</strong> para registrarte. Tus eventos aparecerán aquí automáticamente.
          </div>
        </div>
      `;
      return;
    }

    // Caso 3: Tiene cursos inscritos
    if (countEl) {
      countEl.textContent = state.myCourses.length;
      countEl.style.display = 'inline-flex';
    }

    const ahora = new Date();

    listEl.innerHTML = state.myCourses.map(course => {
      const fechaEv = parseSafeDate(course.fecha);
      const isFechaValida = !!fechaEv;

      let countdownHtml = '';

      if (isFechaValida) {
        const diffMs = fechaEv.getTime() - ahora.getTime();
        const diffHoras = diffMs / (1000 * 60 * 60);
        const diffDias = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

        const esHoy = ahora.toDateString() === fechaEv.toDateString();
        const manana = new Date(ahora);
        manana.setDate(manana.getDate() + 1);
        const esManana = manana.toDateString() === fechaEv.toDateString();

        if (diffMs <= 0 && diffMs > -7200000) {
          countdownHtml = `<div class="my-course-countdown-pill days-live"><i class="fa-solid fa-satellite-dish"></i> ¡EN VIVO AHORA!</div>`;
        } else if (diffMs <= -7200000) {
          countdownHtml = `<div class="my-course-countdown-pill days-past"><i class="fa-solid fa-check"></i> Evento Finalizado</div>`;
        } else if (diffHoras > 0 && diffHoras < 1) {
          const minRestantes = Math.max(1, Math.round(diffMs / 60000));
          countdownHtml = `<div class="my-course-countdown-pill days-today"><i class="fa-solid fa-bell"></i> ¡Inicia en ${minRestantes} min!</div>`;
        } else if (esHoy) {
          countdownHtml = `<div class="my-course-countdown-pill days-today"><i class="fa-solid fa-fire"></i> ¡HOY a las ${formatEventTime(course.fecha)}!</div>`;
        } else if (esManana) {
          countdownHtml = `<div class="my-course-countdown-pill days-soon"><i class="fa-solid fa-clock"></i> Mañana a las ${formatEventTime(course.fecha)}</div>`;
        } else if (diffDias <= 3) {
          countdownHtml = `<div class="my-course-countdown-pill days-soon"><i class="fa-solid fa-hourglass-half"></i> Faltan ${diffDias} días</div>`;
        } else {
          countdownHtml = `<div class="my-course-countdown-pill days-normal"><i class="fa-regular fa-calendar"></i> Faltan ${diffDias} días</div>`;
        }
      }

      const meetBtnHtml = course.meet ? `
        <a href="${course.meet}" target="_blank" class="btn-meet-join">
          <i class="fa-solid fa-video"></i> Entrar al curso
        </a>
      ` : `
        <button class="btn-meet-join" onclick="showToast('Enlace disponible próximamente', 'fa-solid fa-circle-info')">
          <i class="fa-solid fa-circle-info"></i> Enlace disponible pronto
        </button>
      `;

      return `
        <div class="my-course-card">
          <div class="my-course-top-row">
            <span class="my-course-badge-enrolled">
              <i class="fa-solid fa-circle-check"></i> Cupo Confirmado
            </span>
            ${course.codigo ? `<span class="my-course-code" title="Código de registro">${course.codigo}</span>` : ''}
          </div>

          <div class="my-course-title">${course.nombre}</div>

          <div class="my-course-meta-row">
            <div class="my-course-meta-item">
              <i class="fa-solid fa-calendar-day" style="color: var(--primary-blue);"></i>
              <span>${formatDateDisplay(course.fecha)}</span>
            </div>
            ${isFechaValida ? `
            <div class="my-course-meta-item">
              <i class="fa-solid fa-clock" style="color: var(--text-muted);"></i>
              <span>${formatEventTime(course.fecha)}</span>
            </div>` : ''}
          </div>

          ${countdownHtml}

          <div class="my-course-actions-row">
            ${meetBtnHtml}
            ${course.meet ? `
            <button class="btn-course-action-icon" onclick="copyEventMeet('${course.meet}')" title="Copiar enlace de Meet">
              <i class="fa-regular fa-copy"></i>
            </button>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  function formatEventTime(fechaStr) {
    const d = parseSafeDate(fechaStr);
    if (!d) return '09:00 AM';
    try {
      return d.toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit', hour12: true });
    } catch (e) {
      return '09:00 AM';
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO: PUNTOS DE MAESTRÍA & HORAS TÉCNICAS (ACCESO PRIVADO POR CÉDULA)
  // ══════════════════════════════════════════════════════════════════════════════

  async function loadMaestriaData(forceRefresh = false) {
    const unauthBox = document.getElementById('maestria-unauth-box');
    const authContent = document.getElementById('maestria-auth-content');
    const reloadIcon = document.getElementById('maestria-reload-icon');

    // 1. Verificar si el usuario ha iniciado sesión
    const authUser = state.authUser || JSON.parse(localStorage.getItem(K_AUTH) || 'null');

    if (!authUser || !authUser.cedula) {
      if (unauthBox) unauthBox.style.display = 'block';
      if (authContent) authContent.style.display = 'none';
      return;
    }

    if (unauthBox) unauthBox.style.display = 'none';
    if (authContent) authContent.style.display = 'block';

    const cedula = String(authUser.cedula).trim();
    if (reloadIcon) reloadIcon.classList.add('fa-spin');

    const cacheKey = `MGM_CACHE_MAESTRIA_${cedula.replace(/[^a-zA-Z0-9]/g, '')}`;

    if (!forceRefresh) {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        try {
          const data = JSON.parse(cached);
          renderMaestriaUI(data);
        } catch(e) {}
      }
    }

    try {
      const url = `${CFG.MAESTRIA_GAS_URL}?action=get_maestria&cedula=${encodeURIComponent(cedula)}`;
      const res = await fetch(url);
      const data = await res.json();
      if (data && data.success) {
        localStorage.setItem(cacheKey, JSON.stringify(data));
        renderMaestriaUI(data);
      } else {
        if (typeof showToast === 'function') showToast(data.message || 'No se encontraron registros', 'fa-solid fa-circle-info');
      }
    } catch(err) {
      console.warn('[MGM Maestría] Error consultando backend:', err);
    } finally {
      if (reloadIcon) reloadIcon.classList.remove('fa-spin');
    }
  }

  function renderMaestriaUI(data) {
    if (!data) return;

    // 1. Hero Card
    const nameLbl = document.getElementById('maestria-name-lbl');
    const companyLbl = document.getElementById('maestria-company-text');
    const statusLbl = document.getElementById('maestria-status-lbl');
    const kpiHoras = document.getElementById('maestria-kpi-horas');
    const kpiPuntos = document.getElementById('maestria-kpi-puntos');
    const kpiCursos = document.getElementById('maestria-kpi-cursos');
    const cursosCountBadge = document.getElementById('maestria-cursos-badge-count');

    if (nameLbl) nameLbl.textContent = data.nombre || (state.authUser ? state.authUser.nombre : 'Técnico MGM');
    if (companyLbl) companyLbl.textContent = data.empresa || 'Empresa Integradora';
    let estatus = data.estatus ? String(data.estatus).trim() : '';
    const initialStatuses = [
      'técnico en proceso', 'tecnico en proceso',
      'técnico en progreso', 'tecnico en progreso',
      'técnico registrado', 'tecnico registrado',
      'en proceso', 'en progreso', 'inicial'
    ];
    if (!estatus || initialStatuses.includes(estatus.toLowerCase())) {
      estatus = 'Especialista';
    }
    if (statusLbl) statusLbl.textContent = estatus;
    if (kpiHoras) kpiHoras.textContent = `${data.total_horas || 0}h`;
    if (kpiPuntos) kpiPuntos.textContent = `${data.total_puntos || 0}`;
    if (kpiCursos) kpiCursos.textContent = `${data.total_cursos || 0}`;
    if (cursosCountBadge) cursosCountBadge.textContent = `${data.total_cursos || 0}`;

    // 1.1 Minigráficos de periodicidad (30 días, 3 meses, 5 meses)
    const m1CursosEl = document.getElementById('maestria-m1-cursos');
    const m1UnitEl = document.getElementById('maestria-m1-unit');
    const m1SubEl = document.getElementById('maestria-m1-sub');

    const m3CursosEl = document.getElementById('maestria-m3-cursos');
    const m3UnitEl = document.getElementById('maestria-m3-unit');
    const m3SubEl = document.getElementById('maestria-m3-sub');

    const m5CursosEl = document.getElementById('maestria-m5-cursos');
    const m5UnitEl = document.getElementById('maestria-m5-unit');
    const m5SubEl = document.getElementById('maestria-m5-sub');

    if (m1CursosEl && m3CursosEl && m5CursosEl) {
      let c30 = 0, p30 = 0, h30 = 0;
      let c90 = 0, p90 = 0, h90 = 0;
      let c150 = 0, p150 = 0, h150 = 0;

      const now = new Date();

      const parseDate = value => parseAnnualSummaryDate(value, getAnnualSummaryYear());

      if (Array.isArray(data.historial) && data.historial.length > 0) {
        data.historial.forEach(c => {
          const d = parseDate(c.fecha);
          const pts = parseInt(c.puntos, 10) || 0;
          const hrs = parseFloat(c.horas) || 0;
          if (d) {
            const diffDays = (now - d) / (1000 * 60 * 60 * 24);
            if (diffDays <= 30 && diffDays >= -7) {
              c30++; p30 += pts; h30 += hrs;
            }
            if (diffDays <= 90 && diffDays >= -7) {
              c90++; p90 += pts; h90 += hrs;
            }
            if (diffDays <= 180 && diffDays >= -7) {
              c150++; p150 += pts; h150 += hrs;
            }
          }
        });
      } else if (data.total_cursos > 0) {
        const tot = data.total_cursos || 0;
        const pts = data.total_puntos || 0;
        const hrs = data.total_horas || 0;
        c30 = tot; p30 = pts; h30 = hrs;
        c90 = tot; p90 = pts; h90 = hrs;
        c150 = tot; p150 = pts; h150 = hrs;
      }

      m1CursosEl.textContent = c30;
      if (m1UnitEl) m1UnitEl.textContent = c30 === 1 ? 'CURSO' : 'CURSOS';
      if (m1SubEl) m1SubEl.textContent = `+${p30} pts · ${h30}h`;

      m3CursosEl.textContent = c90;
      if (m3UnitEl) m3UnitEl.textContent = c90 === 1 ? 'CURSO' : 'CURSOS';
      if (m3SubEl) m3SubEl.textContent = `+${p90} pts · ${h90}h`;

      m5CursosEl.textContent = c150;
      if (m5UnitEl) m5UnitEl.textContent = c150 === 1 ? 'CURSO' : 'CURSOS';
      if (m5SubEl) m5SubEl.textContent = `+${p150} pts · ${h150}h`;
    }

    // 2. Experiencia por Rama Técnica
    const ramasList = document.getElementById('maestria-ramas-list');
    if (ramasList && data.ramas) {
      let ramasHtml = '';
      const ramasArray = Object.keys(data.ramas).map(k => ({ key: k, ...data.ramas[k] }))
        .filter(r => r.cursos > 0 || r.horas > 0 || ['cctv', 'acceso', 'alarmas', 'redes'].includes(r.key));

      ramasArray.forEach(r => {
        const pct = Math.min(100, Math.round((r.horas / 10) * 100));
        ramasHtml += `
          <div class="maestria-rama-row">
            <div class="maestria-rama-head">
              <span><i class="fa-solid ${r.icono || 'fa-tag'}" style="color: ${r.color || '#0284c7'}; margin-right: 6px;"></i> ${r.nombre}</span>
              <span style="color: ${r.color || '#0284c7'}; font-weight: 800;">${r.horas}h <span style="font-size:11px; color:#64748b; font-weight:600;">(${r.cursos} ${r.cursos === 1 ? 'curso' : 'cursos'})</span></span>
            </div>
            <div class="maestria-rama-track">
              <div class="maestria-rama-bar" style="width: ${Math.max(6, pct)}%; background: ${r.color || '#0284c7'};"></div>
            </div>
          </div>
        `;
      });
      ramasList.innerHTML = ramasHtml || '<p style="font-size:12px; color:#64748b;">Sin horas registradas aún en las ramas técnicas.</p>';
    }

    // 3. Historial de Cursos Acreditados
    const histContainer = document.getElementById('maestria-historial-container');
    if (histContainer) {
      const filtersEl = document.getElementById('maestria-course-filters');
      if (filtersEl) filtersEl.style.display = Array.isArray(data.historial) && data.historial.length > 1 ? 'grid' : 'none';
      if (!data.historial || data.historial.length === 0) {
        histContainer.innerHTML = `
          <div style="text-align: center; padding: 25px 15px; color: #64748b;">
            <i class="fa-solid fa-graduation-cap" style="font-size: 32px; opacity: 0.35; margin-bottom: 8px;"></i>
            <p style="font-size: 13px; margin: 0;">No tienes cursos acreditados registrados aún.</p>
          </div>
        `;
        return;
      }

      const courseHistory = data.historial.slice();
      const sortSelect = document.getElementById('maestria-course-sort');
      const brandSelect = document.getElementById('maestria-course-brand');
      const branchSelect = document.getElementById('maestria-course-branch');

      const fillFilterOptions = (select, defaultLabel, values) => {
        if (!select) return;
        const previousValue = select.value;
        select.replaceChildren();
        const defaultOption = document.createElement('option');
        defaultOption.value = '';
        defaultOption.textContent = defaultLabel;
        select.appendChild(defaultOption);
        values.forEach(value => {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = value;
          select.appendChild(option);
        });
        if (values.includes(previousValue)) select.value = previousValue;
      };

      const uniqueValues = values => [...new Set(values
        .map(value => String(value || '').trim())
        .filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
      fillFilterOptions(brandSelect, 'Todas las marcas', uniqueValues(courseHistory.map(course => course.marca)));
      fillFilterOptions(branchSelect, 'Todas las ramas', uniqueValues(courseHistory.map(course => course.categoria)));

      const parseCourseDate = value => {
        if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
        const text = String(value || '').trim();
        if (!text) return null;

        let match = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
        if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
        match = text.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})/);
        if (match) {
          let year = Number(match[3]);
          if (year < 100) year += 2000;
          return new Date(year, Number(match[2]) - 1, Number(match[1]));
        }

        const spanishDate = text.match(/\b(\d{1,2})\s+de\s+([a-záéíóúñ]+)(?:\s+de\s+(\d{4}))?/i);
        if (spanishDate) {
          const months = { enero: 0, febrero: 1, marzo: 2, abril: 3, mayo: 4, junio: 5, julio: 6, agosto: 7, septiembre: 8, setiembre: 8, octubre: 9, noviembre: 10, diciembre: 11 };
          const month = months[spanishDate[2].toLowerCase()];
          if (month !== undefined) return new Date(Number(spanishDate[3] || new Date().getFullYear()), month, Number(spanishDate[1]));
        }

        const parsed = new Date(text);
        return isNaN(parsed.getTime()) ? null : parsed;
      };

      const catBadgeStyles = {
        cctv: { bg: '#dbeafe', color: '#1d4ed8', icon: 'fa-video' },
        acceso: { bg: '#d1fae5', color: '#047857', icon: 'fa-id-badge' },
        alarmas: { bg: '#fef3c7', color: '#b45309', icon: 'fa-shield-halved' },
        redes: { bg: '#e0e7ff', color: '#4338ca', icon: 'fa-network-wired' },
        telefonia: { bg: '#ede9fe', color: '#6d28d9', icon: 'fa-phone-volume' },
        energia: { bg: '#fef9c3', color: '#a16207', icon: 'fa-bolt' },
        general: { bg: '#f1f5f9', color: '#475569', icon: 'fa-graduation-cap' }
      };

      const formatCourseDateDisplay = value => {
        const text = String(value || '—');
        const timeMatches = Array.from(text.matchAll(/\d{1,2}:\d{2}(?:\s*(?:a\.?\s*m\.?|p\.?\s*m\.?))?/gi));
        if (!timeMatches.length) return text;

        const firstTime = timeMatches[0];
        const lastTime = timeMatches[timeMatches.length - 1];
        const rangeEnd = lastTime.index + lastTime[0].length;
        const formattedTime = formatAgendaEventTime(text.slice(firstTime.index, rangeEnd));
        return formattedTime
          ? text.slice(0, firstTime.index) + formattedTime + text.slice(rangeEnd)
          : text;
      };

      const renderFilteredHistory = () => {
        const selectedBrand = (brandSelect?.value || '').toLowerCase();
        const selectedBranch = (branchSelect?.value || '').toLowerCase();
        const filtered = courseHistory.filter(course =>
          (!selectedBrand || String(course.marca || '').trim().toLowerCase() === selectedBrand) &&
          (!selectedBranch || String(course.categoria || '').trim().toLowerCase() === selectedBranch)
        );
        const direction = sortSelect?.value === 'oldest' ? 1 : -1;
        filtered.sort((a, b) => {
          const dateA = parseCourseDate(a.fecha)?.getTime() ?? null;
          const dateB = parseCourseDate(b.fecha)?.getTime() ?? null;
          if (dateA === null) return dateB === null ? 0 : 1;
          if (dateB === null) return -1;
          return (dateA - dateB) * direction;
        });

        if (filtered.length === 0) {
          histContainer.innerHTML = '<p class="maestria-course-filter-empty">No hay cursos para estos filtros.</p>';
          return;
        }

        histContainer.innerHTML = filtered.map(course => {
          const style = catBadgeStyles[course.categoria] || catBadgeStyles.general;
          const courseDateDisplay = formatCourseDateDisplay(course.fecha);
          return `
            <div class="maestria-course-card">
              <div class="maestria-course-icon" style="background: ${style.bg}; color: ${style.color};">
                <i class="fa-solid ${style.icon}"></i>
              </div>
              <div class="maestria-course-info">
                <span class="maestria-course-tag" style="background: ${style.bg}; color: ${style.color};">
                  ${course.categoria ? course.categoria.toUpperCase() : 'CURSO'} &middot; ${course.marca || 'MGM'}
                </span>
                <div class="maestria-course-title">${course.titulo}</div>
                <div class="maestria-course-meta">
                  <span><i class="fa-regular fa-calendar"></i> ${courseDateDisplay}</span>
                  <span><i class="fa-solid fa-clock"></i> ${course.horas}h duraci&#243;n</span>
                  <span style="color: #16a34a; font-weight: 700;"><i class="fa-solid fa-circle-check"></i> +${course.puntos} pts</span>
                </div>
              </div>
            </div>
          `;
        }).join('');
      };

      [sortSelect, brandSelect, branchSelect].forEach(select => {
        if (select) select.onchange = renderFilteredHistory;
      });
      renderFilteredHistory();
    }
  }

  window.loadMaestriaData = loadMaestriaData;

  window.copyEventMeet = function (url) {
    if (!url) return;
    navigator.clipboard.writeText(url).then(() => {
      showToast('¡Enlace de Meet copiado!', 'fa-solid fa-clipboard-check');
    });
  };

  window.handlePromoLinkClick = function (event, enlace) {
    if (!enlace) return;
    try {
      const url = new URL(enlace);
      if (url.searchParams.has('tab') && (url.hostname.includes('github.io') || url.hostname.includes('mgmpty') || url.pathname.includes('index.html'))) {
        event.preventDefault();
        event.stopPropagation();
        const tab = url.searchParams.get('tab');
        const sub = url.searchParams.get('sub') || url.searchParams.get('id');

        if (typeof closeCopySheet === 'function') closeCopySheet();
        if (typeof closePromoDetail === 'function') closePromoDetail();
        const section = sub ? `${tab}:${sub}` : tab;
        if (typeof window.navigateTo === 'function') window.navigateTo(section);
        else if (typeof switchMainTab === 'function') switchMainTab(tab);
        return;
      }
    } catch (e) { }
    event.stopPropagation();
  };

  window.toggleFeedVideo = function (wrapper) {
    const video = wrapper.querySelector('video');
    if (!video) return;
    if (video.paused) {
      video.play();
      wrapper.classList.remove('is-paused');
    } else {
      video.pause();
      wrapper.classList.add('is-paused');
    }
  };

  window.toggleFeedVideoMute = function (btn, event) {
    event.stopPropagation();
    const wrapper = btn.closest('.cli-video-wrapper');
    const video = wrapper.querySelector('video');
    if (!video) return;
    video.muted = !video.muted;
    btn.innerHTML = video.muted ? '<i class="fa-solid fa-volume-xmark"></i>' : '<i class="fa-solid fa-volume-high"></i>';
  };

  window.openPromoDetail = function (idx) {
    const modal = document.getElementById('modal-promo-feed');
    const feed = document.getElementById('cli-modal-feed');
    if (!modal || !feed || !state.promos) return;

    const likes = JSON.parse(localStorage.getItem(K_LIKES) || '{}');

    feed.innerHTML = state.promos.map((p, i) => {
      const totalLikes = parseInt(p.likes || 0) + (likes[p.id] ? 1 : 0);
      const isLiked = !!likes[p.id];
      const descPreview = (p.descripcion || '').replace(/\n/g, ' ').substring(0, 80);

      return `
      <div class="cli-feed-item" id="promo-feed-${i}">
        ${p.video
          ? `<div class="cli-video-wrapper" onclick="toggleFeedVideo(this)">
                <video src="${p.video}" poster="${p.imagen}" preload="auto" autoplay loop muted playsinline class="cli-feed-video"></video>
                <div class="cli-video-center-controls">
                  <button class="cli-play-overlay"><i class="fa-solid fa-play"></i></button>
                  <button class="cli-mute-overlay" onclick="toggleFeedVideoMute(this, event)"><i class="fa-solid fa-volume-xmark"></i></button>
                </div>
              </div>`
          : p.imagen
            ? `<img class="cli-feed-img" src="${p.imagen}" alt="${p.nombre}" loading="lazy" decoding="async" onerror="this.style.display='none'">`
            : `<div class="cli-feed-img-placeholder" style="background:${promoPlaceholderBg(p.tipo)};">${promoPlaceholderEmoji(p.tipo)}</div>`
        }
        <div class="cli-feed-gradient"></div>

        <!-- Info inferior izquierda -->
        <div class="cli-feed-info">
          <span class="cli-feed-type">${(p.tipo || 'Especial').toUpperCase()}</span>
          <div class="cli-feed-title">${p.nombre}</div>
          <div class="cli-feed-caption">${descPreview}</div>
          ${p.enlace ? `<a href="${p.enlace}" target="_blank" class="cli-feed-link-btn" onclick="handlePromoLinkClick(event, '${p.enlace}')"><i class="fa-solid fa-link"></i> Ver enlace</a>` : ''}
          <button class="cli-feed-more-btn" onclick="openCopySheet('${p.id}', '${encodeURIComponent(p.nombre)}', '${encodeURIComponent(p.descripcion || '')}', '${p.fecha_inicio || ''}', '${p.fecha_fin || ''}', '${encodeURIComponent(p.enlace || '')}')">...más</button>
        </div>

        <!-- Botones de acción derecha -->
        <div class="cli-feed-actions">
          <!-- Like -->
          <button class="cli-action-btn ${isLiked ? 'liked' : ''}" id="like-btn-${i}"
            onclick="toggleReelsLike('${p.id}', ${i}, ${totalLikes}, this)">
            <i class="fa-${isLiked ? 'solid' : 'regular'} fa-heart"></i>
            <span id="like-count-${i}">${totalLikes}</span>
          </button>
          <!-- Comentarios (abre el sheet) -->
          <button class="cli-action-btn"
            onclick="openCopySheet('${p.id}', '${encodeURIComponent(p.nombre)}', '${encodeURIComponent(p.descripcion || '')}', '${p.fecha_inicio || ''}', '${p.fecha_fin || ''}', '${encodeURIComponent(p.enlace || '')}')">
            <i class="fa-regular fa-comment"></i>
            <span>Comentar</span>
          </button>
          <!-- Compartir nativo -->
          <button class="cli-action-btn"
            onclick="sharePromo('${p.id}', '${encodeURIComponent(p.nombre)}', '${encodeURIComponent(p.descripcion || '')}')">
            <i class="fa-solid fa-share-nodes"></i>
            <span>Compartir</span>
          </button>
          <!-- WhatsApp -->
          <button class="cli-action-btn wa-btn"
            onclick="promptWhatsApp('${p.id}', '${encodeURIComponent(p.nombre)}')">
            <i class="fa-brands fa-whatsapp"></i>
            <span>Consultar</span>
          </button>
        </div>
      </div>`;
    }).join('');

    modal.style.display = 'flex';
    setTimeout(() => {
      const target = document.getElementById('promo-feed-' + idx);
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 50);

    // Observer para videos (reproducir solo el visible)
    if (window._feedVideoObserver) {
      window._feedVideoObserver.disconnect();
    }
    window._feedVideoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const wrapper = entry.target.querySelector('.cli-video-wrapper');
        if (!wrapper) return;
        const video = wrapper.querySelector('video');
        if (!video) return;

        if (entry.isIntersecting) {
          video.play().catch(e => console.warn('Autoplay prevented', e));
          wrapper.classList.remove('is-paused');
        } else {
          video.pause();
          wrapper.classList.add('is-paused');
        }
      });
    }, {
      root: feed,
      threshold: 0.6 // Al menos 60% visible para reproducir
    });

    // Observar cada item
    feed.querySelectorAll('.cli-feed-item').forEach(item => {
      window._feedVideoObserver.observe(item);
    });
  };

  // — Like dentro del feed Reels (sin confetti de posición ya que es overlay)
  window.toggleReelsLike = function (promoId, itemIdx, currentCount, btn) {
    const likes = JSON.parse(localStorage.getItem(K_LIKES) || '{}');
    const wasLiked = !!likes[promoId];
    likes[promoId] = !wasLiked;
    localStorage.setItem(K_LIKES, JSON.stringify(likes));

    const icon = btn.querySelector('i');
    const countEl = document.getElementById('like-count-' + itemIdx);

    let current = parseInt(countEl?.textContent || '0');

    if (likes[promoId]) {
      btn.classList.add('liked');
      icon.className = 'fa-solid fa-heart';
      if (countEl) countEl.textContent = current + 1;
      mgmConfetti.burst(window.innerWidth - 40, window.innerHeight * 0.45);
      // Sync al GAS
      fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'add_like', promoId })
      }).catch(() => { });
    } else {
      btn.classList.remove('liked');
      icon.className = 'fa-regular fa-heart';
      if (countEl) countEl.textContent = Math.max(0, current - 1);
    }
  };

  // — Abrir bottom sheet con copy completo
  let _activeCopyPromoId = null;

  window.openCopySheet = function (id, encTitle, encDesc, fi, ff, encEnlace) {
    _activeCopyPromoId = id;
    document.getElementById('cli-copy-title').textContent = decodeURIComponent(encTitle);
    document.getElementById('cli-copy-desc').textContent = decodeURIComponent(encDesc);

    const enlaceDecoded = encEnlace ? decodeURIComponent(encEnlace) : '';
    const linkEl = document.getElementById('cli-copy-link');
    if (linkEl) {
      if (enlaceDecoded) {
        linkEl.href = enlaceDecoded;
        linkEl.onclick = (e) => handlePromoLinkClick(e, enlaceDecoded);
        linkEl.style.display = 'inline-flex';
      } else {
        linkEl.style.display = 'none';
        linkEl.onclick = null;
      }
    }

    // Ocultar fechas si no las hay
    const datesEl = document.getElementById('cli-copy-dates');
    if (datesEl) datesEl.textContent = (fi && fi !== 'undefined') ? `📅 Válida: ${fi} — ${ff}` : '';

    // Cargar comentarios
    const listEl = document.getElementById('cli-copy-comments-list');
    listEl.innerHTML = '<div style="color: var(--text-muted); font-size: 12px; padding: 8px;">Cargando...</div>';
    loadSheetComments(id, listEl);

    document.getElementById('cli-copy-sheet').classList.add('open');
  };

  window.closeCopySheet = function () {
    document.getElementById('cli-copy-sheet').classList.remove('open');
    document.getElementById('cli-copy-comment-input').value = '';
    _activeCopyPromoId = null;
  };

  async function loadSheetComments(promoId, listEl) {
    if (!listEl) listEl = document.getElementById('cli-copy-comments-list');
    if (!listEl) return;

    // 1. Mostrar comentarios locales inmediatamente (sin esperar la red)
    const renderList = (comments) => {
      if (!comments || comments.length === 0) {
        listEl.innerHTML = '<div style="color:var(--text-muted);text-align:center;font-size:12px;padding:16px;">Sin comentarios aún. ¡Sé el primero!</div>';
        return;
      }
      listEl.innerHTML = comments.map(c =>
        `<div style="margin-bottom:10px; padding-bottom:8px; border-bottom:1px solid var(--border-light);">
          <div style="font-weight:800; font-size:12px; color:var(--primary-blue); margin-bottom:2px;">${c.nombre}</div>
          <div style="font-size:13px; color:var(--text-body);">${c.texto}</div>
        </div>`
      ).join('');
    };

    const local = JSON.parse(localStorage.getItem('mgm_comments_' + promoId) || '[]');
    renderList(local);

    // 2. Intentar sincronizar con GAS en segundo plano
    try {
      const response = await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_comments', promoId })
      });
      const res = await response.json();

      if (res && res.success && Array.isArray(res.comments) && res.comments.length > 0) {
        // Merge: combinar comentarios GAS + local (evitar duplicados por texto+nombre)
        const merged = [...res.comments];
        local.forEach(lc => {
          const exists = merged.some(gc => gc.nombre === lc.nombre && gc.texto === lc.texto);
          if (!exists) merged.push(lc);
        });
        // Actualizar localStorage con la version del GAS como base
        localStorage.setItem('mgm_comments_' + promoId, JSON.stringify(merged));
        renderList(merged);
      }
    } catch (e) {
      // Silencioso: ya mostramos el fallback local
      console.warn('[MGM] GAS comentarios no disponible, mostrando locales:', e.message);
    }
  }

  // — Sistema de Toasts
  window.showToast = function (msg, icon = 'fa-solid fa-circle-info') {
    let toast = document.getElementById('mgm-toast-el');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'mgm-toast-el';
      toast.className = 'mgm-toast';
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="${icon}"></i> <span>${msg}</span>`;
    // Forzar reflow para que la animación funcione si ya estaba en pantalla
    void toast.offsetWidth;
    toast.classList.add('show');

    // Limpiar timeout anterior si existe
    if (toast.hideTimeout) clearTimeout(toast.hideTimeout);
    toast.hideTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  };

  window.postCommentFromSheet = async function () {
    if (!state.authUser) {
      showToast('Inicia sesión para comentar.', 'fa-solid fa-lock');
      openLoginModal();   // Se abre encima del feed (z-index 8000 > 3000)
      return;
    }
    const promoId = _activeCopyPromoId;
    if (!promoId) return;
    const input = document.getElementById('cli-copy-comment-input');
    const texto = input.value.trim();
    if (!texto) return;
    input.value = '';

    const listEl = document.getElementById('cli-copy-comments-list');
    if (listEl.innerHTML.includes('Sin comentarios')) listEl.innerHTML = '';
    listEl.innerHTML += `<div style="margin-bottom:8px; opacity:0.7;"><strong style="color:var(--text-dark);">${state.authUser.nombre}:</strong> <span style="color:var(--text-body);">${texto}</span></div>`;
    listEl.scrollTop = listEl.scrollHeight;

    try {
      await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'add_comment', promoId, nombre: state.authUser.nombre, texto })
      });
    } catch (e) { }

    const local = JSON.parse(localStorage.getItem('mgm_comments_' + promoId) || '[]');
    local.push({ nombre: state.authUser.nombre, texto });
    localStorage.setItem('mgm_comments_' + promoId, JSON.stringify(local));
    loadSheetComments(promoId, listEl);
  };


  window.closePromoDetail = function () {
    const modal = document.getElementById('modal-promo-feed');
    if (modal) {
      modal.style.display = 'none';
      document.getElementById('cli-modal-feed').innerHTML = ''; // Limpiar la memoria
      if (window._feedVideoObserver) {
        window._feedVideoObserver.disconnect();
      }
    }
  };

  window.togglePromoLike = function (promoId, btn, ev) {
    ev.stopPropagation();
    const likes = JSON.parse(localStorage.getItem(K_LIKES) || '{}');
    const wasLiked = !!likes[promoId];
    likes[promoId] = !likes[promoId];
    localStorage.setItem(K_LIKES, JSON.stringify(likes));
    const svg = btn.querySelector('svg');
    if (svg) svg.setAttribute('fill', likes[promoId] ? '#ef4444' : 'none');
    btn.classList.toggle('liked', !!likes[promoId]);
    const promo = state.promos.find(p => p.id === promoId);
    if (promo) {
      const base = parseInt(promo.likes || 0);
      btn.querySelector('span') && (btn.lastChild.textContent = base + (likes[promoId] ? 1 : 0));
    }
    // ❤️ Mini-burst en el punto del click al dar like
    if (!wasLiked && likes[promoId]) {
      const rect = btn.getBoundingClientRect();
      mgmConfetti.burst(rect.left + rect.width / 2, rect.top + rect.height / 2);
    }
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // PROMOS: COMPARTIR, WHATSAPP Y COMENTARIOS
  // ══════════════════════════════════════════════════════════════════════════════

  window.sharePromo = function (id, encTitle, encDesc) {
    const title = decodeURIComponent(encTitle);
    const text = decodeURIComponent(encDesc).substring(0, 100) + '...';
    const url = window.location.href.split('?')[0] + `?tab=promos&id=${id}`;

    if (navigator.share) {
      navigator.share({
        title,
        text: `¡Mira esta promo en MGM Hub!\n${title}\n${text}`,
        url
      }).catch(err => console.warn('Share error:', err));
    } else {
      showToast('Tu navegador no soporta compartir nativo.', 'fa-solid fa-triangle-exclamation');
    }
  };

  let activeWaPromoText = '';
  let activeWaPromoName = 'General';

  const ASESORES_WA = [
    { nombre: 'Luris', tel: '62540412' },
    { nombre: 'Kity',  tel: '60090401' }
  ];

  function getNextWaAdvisor() {
    const lastIndex = parseInt(localStorage.getItem('MGM_WA_LAST_TURN') || '-1', 10);
    const nextIndex = (isNaN(lastIndex) || lastIndex < 0 || lastIndex >= ASESORES_WA.length)
      ? (Math.random() < 0.5 ? 0 : 1)
      : ((lastIndex + 1) % ASESORES_WA.length);
    localStorage.setItem('MGM_WA_LAST_TURN', nextIndex.toString());
    return ASESORES_WA[nextIndex];
  }

  function registrarClicEnGAS(asesorNombre, promoNombre, telefono) {
    try {
      if (!CFG.ROTADOR_WA_GAS_URL) return;
      const telParam = telefono ? `&tel=${encodeURIComponent('507' + telefono)}` : '';
      const pingUrl = `${CFG.ROTADOR_WA_GAS_URL}?promo=${encodeURIComponent(promoNombre || activeWaPromoName)}&asesor=${encodeURIComponent(asesorNombre || 'Auto')}${telParam}&format=json`;
      const img = new Image();
      img.src = pingUrl;
    } catch (e) {
      console.warn('Error registrando clic de WhatsApp en GAS:', e);
    }
  }

  window.promptWhatsApp = function (id, encTitle) {
    const titulo = decodeURIComponent(encTitle || '');
    activeWaPromoName = titulo || 'General';
    activeWaPromoText = `Hola, quisiera mas informacion sobre la promocion: ${titulo}`;
    openAppModal('modal-wa-selector');
  };

  window.sendWaConsult = function (number, nombreAsesor) {
    if (!activeWaPromoText) activeWaPromoText = 'Hola, vi una promoción en MGM Hub y deseo más información.';
    registrarClicEnGAS(nombreAsesor || number, activeWaPromoName, number);
    window.open(`https://wa.me/507${number}?text=${encodeURIComponent(activeWaPromoText)}`, '_blank');
    closeAppModal('modal-wa-selector');
  };

  window.sendWaConsultAuto = function () {
    const elegido = getNextWaAdvisor();
    sendWaConsult(elegido.tel, elegido.nombre);
  };

  window.toggleComments = function (promoId, ev) {
    ev.stopPropagation();
    const section = document.getElementById('comments-section-' + promoId);
    if (!section) return;

    if (section.style.display === 'none') {
      section.style.display = 'block';
      loadCardComments(promoId);
    } else {
      section.style.display = 'none';
    }
  };

  async function loadCardComments(promoId) {
    const listEl = document.getElementById('comments-list-' + promoId);
    if (!listEl) return;

    const renderList = (comments) => {
      if (!comments || comments.length === 0) {
        listEl.innerHTML = `<div style="color: var(--text-muted); text-align: center; font-size: 12px; padding: 10px;">Aún no hay comentarios. Sé el primero.</div>`;
        return;
      }
      listEl.innerHTML = comments.map(c => `
        <div style="margin-bottom: 6px;">
          <strong style="color: var(--text-dark);">${c.nombre}:</strong>
          <span style="color: var(--text-body);">${c.texto}</span>
        </div>`
      ).join('');
    };

    // 1. Mostrar locales primero
    const local = JSON.parse(localStorage.getItem('mgm_comments_' + promoId) || '[]');
    renderList(local);

    // 2. Intentar GAS en segundo plano
    try {
      const response = await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_comments', promoId })
      });
      const res = await response.json();

      if (res && res.success && Array.isArray(res.comments) && res.comments.length > 0) {
        const merged = [...res.comments];
        local.forEach(lc => {
          const exists = merged.some(gc => gc.nombre === lc.nombre && gc.texto === lc.texto);
          if (!exists) merged.push(lc);
        });
        localStorage.setItem('mgm_comments_' + promoId, JSON.stringify(merged));
        renderList(merged);
      }
    } catch (err) {
      console.warn('[MGM] GAS card-comments no disponible:', err.message);
    }
  }

  window.postComment = async function (promoId) {
    if (!state.authUser) {
      showToast('Debes iniciar sesión para comentar.', 'fa-solid fa-lock');
      openLoginModal();
      return;
    }

    const input = document.getElementById('comment-input-' + promoId);
    const texto = input.value.trim();
    if (!texto) return;

    input.value = '';

    // UI instantánea (Optimistic UI)
    const listEl = document.getElementById('comments-list-' + promoId);
    if (listEl.innerHTML.includes('Aún no hay comentarios')) listEl.innerHTML = '';
    listEl.innerHTML += `
      <div style="margin-bottom: 6px; opacity: 0.7;">
        <strong style="color: var(--text-dark);">${state.authUser.nombre}:</strong> <span style="color: var(--text-body);">${texto}</span>
      </div>
    `;
    listEl.scrollTop = listEl.scrollHeight;

    try {
      await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'add_comment', promoId, nombre: state.authUser.nombre, texto })
      });
    } catch (e) { }

    // Fallback guardar local
    const localComments = JSON.parse(localStorage.getItem('mgm_comments_' + promoId) || '[]');
    localComments.push({ nombre: state.authUser.nombre, texto });
    localStorage.setItem('mgm_comments_' + promoId, JSON.stringify(localComments));

    loadCardComments(promoId);
  };

  window.toggleModalPromoLike = function () {
    const p = state.activePromoData;
    if (!p) return;
    const likes = JSON.parse(localStorage.getItem(K_LIKES) || '{}');
    likes[p.id] = !likes[p.id];
    localStorage.setItem(K_LIKES, JSON.stringify(likes));
    const base = parseInt(p.likes || 0);
    document.getElementById('modal-promo-likes-count').textContent = `${base + (likes[p.id] ? 1 : 0)}`;
    document.getElementById('modal-promo-like-btn').classList.toggle('liked', !!likes[p.id]);
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // SPLASHSCREEN / PROMO INTERSTITIAL (SPLASH_GAS_URL)
  // ══════════════════════════════════════════════════════════════════════════════

  window.closeSplashOption = function (option) {
    const el = document.getElementById('imou-splash');
    if (el) { el.style.display = 'none'; el.classList.remove('show'); }

    if (option === 'today') {
      localStorage.setItem(K_SPLASH, new Date().toDateString());
    } else if (option === 'session') {
      sessionStorage.setItem('mgm_splash_session', 'hidden');
    }
  };

  window.toggleSplashSettings = function () {
    const menu = document.getElementById('splash-settings-menu');
    if (menu) menu.classList.toggle('show');
  };

  window.closeSplashWidget = function () {
    closeSplashOption('session'); // Por defecto se oculta en esta sesión
  };

  function isSplashCampaignActive(campaign) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (campaign.fecha_inicio) {
      const start = new Date(campaign.fecha_inicio);
      if (!isNaN(start.getTime()) && today < start) return false;
    }
    if (campaign.fecha_fin) {
      const end = new Date(campaign.fecha_fin);
      if (!isNaN(end.getTime()) && today > end) return false;
    }
    return true;
  }

  function getCachedSplashCampaigns() {
    const cachedValue = localStorage.getItem(K_SPLASH_CAMPAIGNS_CACHE);
    if (!cachedValue) return null;

    try {
      const cached = JSON.parse(cachedValue);
      if (cached.date === new Date().toDateString() && Array.isArray(cached.campaigns)) {
        return cached.campaigns;
      }
    } catch (error) {
      console.warn('[MGM] Se descartó la caché inválida de campañas Splash:', error);
    }

    localStorage.removeItem(K_SPLASH_CAMPAIGNS_CACHE);
    return null;
  }

  function cacheSplashCampaigns(campaigns) {
    localStorage.setItem(K_SPLASH_CAMPAIGNS_CACHE, JSON.stringify({
      date: new Date().toDateString(),
      campaigns
    }));
  }

  function resolveSplashInternalTarget(link) {
    const rawLink = String(link || '').trim();
    if (!rawLink || /^(ext|url|link|odoo):/i.test(rawLink)) return '';
    const looksLikeAppUrl = /^webapp:\/\//i.test(rawLink)
      || /^https?:\/\//i.test(rawLink)
      || /^[/?]/.test(rawLink);

    const internalTabs = new Set([
      'home', 'inicio', 'puntos', 'maestria', 'agenda', 'misiones', 'premios', 'rewards',
      'promo', 'promos', 'rma', 'rastreo', 'asesoria', 'soporte', 'toolbox',
      'toolbox-calculadora-almacenamiento', 'toolbox-conversor-tecnico',
      'toolbox-calculadora-ups', 'toolbox-calculadora-voltaje',
      'toolbox-calculadora-inalambrica', 'toolbox-calculadora-netport',
      'toolbox-calculadora-dori', 'toolbox-calculadora-poe', 'toolbox-enlaces',
      'radio', 'party', 'fiesta', 'magie'
    ]);

    if (!looksLikeAppUrl && !isExternalUrl(rawLink)) {
      const tab = rawLink.split(':')[0].trim().toLowerCase();
      return internalTabs.has(tab) ? rawLink : '';
    }

    try {
      const normalizedLink = rawLink.replace(/^webapp:/i, 'https:');
      const targetUrl = new URL(normalizedLink, window.location.href);
      const appPath = new URL('./index.html', window.location.href).pathname
        .replace(/index\.html$/i, '')
        .replace(/\/+$/, '');
      const targetPath = targetUrl.pathname
        .replace(/index\.html$/i, '')
        .replace(/\/+$/, '');
      if (targetUrl.origin !== window.location.origin || targetPath !== appPath) return '';

      const tab = String(targetUrl.searchParams.get('tab') || '').trim().toLowerCase();
      if (!internalTabs.has(tab)) return '';

      const sub = targetUrl.searchParams.get('sub') || targetUrl.searchParams.get('id') || '';
      const email = targetUrl.searchParams.get('email') || '';
      if (email) window._pendingRmaEmail = email;
      return sub ? `${tab}:${sub}` : tab;
    } catch (error) {
      console.warn('[MGM] No se pudo interpretar el enlace del splash:', error);
      return '';
    }
  }

  function presentSplashCampaign(campaign, delay) {
    const imgEl = document.getElementById('splash-img');
    const wrapEl = document.getElementById('splash-content-wrap');
    const splashEl = document.getElementById('imou-splash');
    if (!imgEl || !wrapEl || !splashEl || !campaign.imagen_url) return false;

    if (imgEl.dataset.splashImageUrl !== campaign.imagen_url) {
      imgEl.dataset.splashImageUrl = campaign.imagen_url;
      imgEl.src = campaign.imagen_url;
    }
    splashEl.style.display = '';
    wrapEl.onclick = null;
    const cleanLink = String(campaign.enlace || '').toLowerCase();
    if (cleanLink.includes('#magie')) {
      wrapEl.onclick = event => {
        event.preventDefault();
        openMagieChatModal();
        closeSplashOption('session');
      };
    } else if (campaign.enlace && campaign.enlace !== '#') {
      const internalTarget = resolveSplashInternalTarget(campaign.enlace);
      wrapEl.onclick = event => {
        event.preventDefault();
        if (internalTarget) {
          closeSplashOption('session');
          navigateTo(internalTarget);
        } else if (isExternalUrl(campaign.enlace)) {
          window.open(formatExternalUrl(campaign.enlace), '_blank', 'noopener,noreferrer');
        }
      };
    }

    setTimeout(() => {
      splashEl.classList.add('show');
      const confettiValue = String(campaign.confeti || '').trim().toLowerCase();
      const shouldCelebrate = campaign.confeti === true || ['si', 'sí', 'true', '1', 'yes'].includes(confettiValue);
      if (shouldCelebrate && typeof mgmConfetti !== 'undefined') {
        const colors = Array.isArray(campaign.colores_confeti)
          ? campaign.colores_confeti
          : String(campaign.colores_confeti || '').split(/[,;\s]+/);
        mgmConfetti.campaign(colors);
      }
    }, delay);
    return true;
  }

  window.openSplashCampaign = async function (campaignId) {
    const id = String(campaignId || '').trim();
    if (!id) throw new Error('Falta el ID de la campaña.');
    const normalizeCampaignId = value => String(value || '').trim().toLowerCase().replace(/^splash[-:_\s]*/, '');

    const fetchCampaigns = async function () {
      const url = new URL(CFG.SPLASH_GAS_URL);
      url.searchParams.set('plataforma', 'app');
      const response = await fetch(url.href);
      if (!response.ok) throw new Error('Respuesta HTTP ' + response.status);
      const campaigns = await response.json();
      if (!Array.isArray(campaigns)) throw new Error('Respuesta inválida del backend de campañas.');
      cacheSplashCampaigns(campaigns);
      return campaigns;
    };
    const findCampaign = campaigns => campaigns.find(item =>
      String(item.id || '').trim().toLowerCase() === id.toLowerCase()
    ) || campaigns.find(item =>
      normalizeCampaignId(item.id) === normalizeCampaignId(id)
    );

    let campaigns = getCachedSplashCampaigns() || [];
    let campaign = findCampaign(campaigns);
    if (!campaign) {
      campaigns = await fetchCampaigns();
      campaign = findCampaign(campaigns);
    }
    if (!campaign || !isSplashCampaignActive(campaign)) {
      throw new Error('La campaña no existe, no está visible en la app o está fuera de vigencia.');
    }

    closeAppModal('modal-notifications');
    if (!presentSplashCampaign(campaign, 0)) throw new Error('La campaña no tiene una imagen configurada.');
  };

  async function checkAndShowSplash() {
    if (!CFG.SPLASH_ENABLED) return;
    const lastShown = localStorage.getItem(K_SPLASH);
    if (lastShown === new Date().toDateString()) return;
    if (sessionStorage.getItem('mgm_splash_session') === 'hidden') return;

    try {
      const url = new URL(CFG.SPLASH_GAS_URL);
      url.searchParams.set('plataforma', 'app');
      const res = await fetch(url.href);
      if (!res.ok) throw new Error('Respuesta HTTP ' + res.status);
      const data = await res.json();
      if (!Array.isArray(data)) throw new Error('Respuesta inválida del backend de campañas.');
      cacheSplashCampaigns(data);
      const listado = data;
      const hoyEsSabado = new Date().getDay() === 6;

      const activas = listado.filter(isSplashCampaignActive);

      let pool = [];
      if (hoyEsSabado) {
        const soloSabado = activas.filter(c => String(c.es_sabado).toUpperCase() === 'SI' || c.es_sabado === true);
        const diarias = activas.filter(c => !soloSabado.includes(c));
        pool = [...diarias, ...soloSabado, ...soloSabado];
      } else {
        pool = activas.filter(c => String(c.es_sabado).toUpperCase() !== 'SI' && c.es_sabado !== true);
      }

      if (pool.length > 0) {
        const maxPriority = Math.max(...pool.map(c => Number(c.prioridad) || 0));
        const candidates = maxPriority > 0 ? pool.filter(c => (Number(c.prioridad) || 0) === maxPriority) : pool;
        const elegida = candidates[Math.floor(Math.random() * candidates.length)];
        presentSplashCampaign(elegida, 1200);
      }
    } catch (err) {
      console.warn('Splash GAS fetch warning:', err);
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // PWA: SERVICE WORKER
  // ══════════════════════════════════════════════════════════════════════════════

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(err => console.warn('SW register failed:', err));
    });
  }

  // ==========================================================================
  // SETTINGS & USER INFO
  // ==========================================================================

  let oneSignalPushSettingListenerBound = false;
  let oneSignalPushToggleInFlight = false;
  const MAGGY_BUBBLE_ENABLED_KEY = 'mgm_maggy_bubble_enabled';
  const MAGGY_BUBBLE_HIDDEN_KEY = 'mgm_maggy_bubble_hidden';
  const MAGGY_BUBBLE_POSITION_KEY = 'mgm_maggy_bubble_position';
  const MAGGY_BUBBLE_PROMO_INDEX_KEY = 'mgm_maggy_app_promo_idx';
  const MAGGY_BUBBLE_GAS_URL = 'https://script.google.com/macros/s/AKfycbyi70iSCI_1yL1Vmv4ljwVZFVkYhA3O6bnXFl5_-laNHGFtnOn1jral83LVIGZ1texIFA/exec';
  let maggyBubblePromoPromise = null;
  let maggyBubbleDragState = null;
  let maggyBubbleToggleToken = 0;

  function setMaggyBubbleStatus(message) {
    const status = document.getElementById('set-maggy-bubble-status');
    if (status) status.textContent = message;
  }

  function isSafeMaggyPromoUrl(value) {
    try {
      const url = new URL(String(value || ''), window.location.href);
      return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : '';
    } catch (error) {
      return '';
    }
  }

  async function loadMaggyBubblePromo() {
    if (maggyBubblePromoPromise) return maggyBubblePromoPromise;
    maggyBubblePromoPromise = (async () => {
      const response = await fetch(MAGGY_BUBBLE_GAS_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const result = await response.json();
      if (!result || result.status !== 'success' || !Array.isArray(result.data)) {
        throw new Error('Respuesta inválida del servicio de novedades.');
      }

      const promos = result.data.map(promo => ({
        title: String(promo && promo.titulo || '').trim(),
        badge: String(promo && promo.badge || 'NOVEDAD').trim(),
        url: isSafeMaggyPromoUrl(promo && promo.enlace)
      })).filter(promo => promo.title && promo.url);
      if (!promos.length) return false;

      let index = 0;
      try {
        const previousIndex = parseInt(sessionStorage.getItem(MAGGY_BUBBLE_PROMO_INDEX_KEY) || '-1', 10);
        index = Number.isInteger(previousIndex) && previousIndex >= 0
          ? (previousIndex + 1) % promos.length
          : 0;
        sessionStorage.setItem(MAGGY_BUBBLE_PROMO_INDEX_KEY, String(index));
      } catch (error) {
        console.warn('[MGM Hub] No se pudo guardar la rotación de novedades:', error);
      }

      const promo = promos[index];
      document.getElementById('mgm-maggy-app-title').textContent = promo.title;
      document.getElementById('mgm-maggy-app-badge').textContent = promo.badge;
      document.getElementById('mgm-maggy-app-link').href = promo.url;
      return true;
    })();

    try {
      return await maggyBubblePromoPromise;
    } catch (error) {
      maggyBubblePromoPromise = null;
      throw error;
    }
  }

  function restoreMaggyBubblePosition(wrapper) {
    try {
      const position = JSON.parse(sessionStorage.getItem(MAGGY_BUBBLE_POSITION_KEY) || 'null');
      if (!position || !Number.isFinite(position.left) || !Number.isFinite(position.top)) return;
      const maxLeft = Math.max(10, window.innerWidth - wrapper.offsetWidth - 10);
      const maxTop = Math.max(10, window.innerHeight - wrapper.offsetHeight - 10);
      wrapper.style.left = `${Math.min(Math.max(position.left, 10), maxLeft)}px`;
      wrapper.style.top = `${Math.min(Math.max(position.top, 10), maxTop)}px`;
      wrapper.style.right = 'auto';
    } catch (error) {
      console.warn('[MGM Hub] No se pudo restaurar la posición de la burbuja:', error);
    }
  }

  function bindMaggyBubbleDragging(wrapper) {
    const handle = wrapper.querySelector('.maggy-bubble-card');
    if (!handle || handle.dataset.dragReady === 'true') return;

    handle.addEventListener('pointerdown', event => {
      if (event.target.closest('.maggy-bubble-close')) return;
      const rect = wrapper.getBoundingClientRect();
      maggyBubbleDragState = {
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        left: rect.left,
        top: rect.top,
        moved: false
      };
      handle.setPointerCapture(event.pointerId);
    });

    handle.addEventListener('pointermove', event => {
      if (!maggyBubbleDragState || maggyBubbleDragState.pointerId !== event.pointerId) return;
      const dx = event.clientX - maggyBubbleDragState.startX;
      const dy = event.clientY - maggyBubbleDragState.startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) maggyBubbleDragState.moved = true;
      if (!maggyBubbleDragState.moved) return;

      event.preventDefault();
      const maxLeft = Math.max(10, window.innerWidth - wrapper.offsetWidth - 10);
      const maxTop = Math.max(10, window.innerHeight - wrapper.offsetHeight - 10);
      wrapper.style.left = `${Math.min(Math.max(maggyBubbleDragState.left + dx, 10), maxLeft)}px`;
      wrapper.style.top = `${Math.min(Math.max(maggyBubbleDragState.top + dy, 10), maxTop)}px`;
      wrapper.style.right = 'auto';
    });

    const finishDrag = event => {
      if (!maggyBubbleDragState || maggyBubbleDragState.pointerId !== event.pointerId) return;
      const moved = maggyBubbleDragState.moved;
      maggyBubbleDragState = null;
      if (moved) {
        const rect = wrapper.getBoundingClientRect();
        try {
          sessionStorage.setItem(MAGGY_BUBBLE_POSITION_KEY, JSON.stringify({ left: rect.left, top: rect.top }));
        } catch (error) {
          console.warn('[MGM Hub] No se pudo guardar la posición de la burbuja:', error);
        }
        wrapper.dataset.moved = 'true';
        setTimeout(() => { delete wrapper.dataset.moved; }, 0);
      }
    };
    handle.addEventListener('pointerup', finishDrag);
    handle.addEventListener('pointercancel', finishDrag);
    const link = wrapper.querySelector('.maggy-bubble-link');
    if (link) {
      link.addEventListener('click', event => {
        if (wrapper.dataset.moved === 'true') {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        const internalTarget = resolveSplashInternalTarget(link.href);
        if (internalTarget) {
          event.preventDefault();
          navigateTo(internalTarget);
        }
      });
    }
    handle.dataset.dragReady = 'true';
    restoreMaggyBubblePosition(wrapper);
  }

  window.closeMaggyBubbleForSession = function () {
    const wrapper = document.getElementById('mgm-maggy-app-bubble');
    if (wrapper) wrapper.style.display = 'none';
    setMaggyBubbleStatus('Oculta hasta que cierre esta sesión.');
    try {
      sessionStorage.setItem(MAGGY_BUBBLE_HIDDEN_KEY, 'true');
    } catch (error) {
      console.warn('[MGM Hub] No se pudo guardar el cierre temporal de novedades:', error);
    }
  };

  window.toggleMaggyBubble = async function (toggle) {
    if (!toggle) return;
    const enabled = toggle.checked;
    const toggleToken = ++maggyBubbleToggleToken;
    try {
      localStorage.setItem(MAGGY_BUBBLE_ENABLED_KEY, enabled ? 'true' : 'false');
    } catch (error) {
      toggle.checked = !enabled;
      setMaggyBubbleStatus('No se pudo guardar esta preferencia en el dispositivo.');
      console.error('[MGM Hub] No se pudo guardar la preferencia de novedades:', error);
      return;
    }

    const wrapper = document.getElementById('mgm-maggy-app-bubble');
    if (!enabled) {
      if (wrapper) wrapper.style.display = 'none';
      setMaggyBubbleStatus('Desactivada en este dispositivo.');
      return;
    }

    try {
      sessionStorage.removeItem(MAGGY_BUBBLE_HIDDEN_KEY);
    } catch (error) {
      console.warn('[MGM Hub] No se pudo limpiar el cierre temporal de novedades:', error);
    }

    try {
      if (wrapper) {
        bindMaggyBubbleDragging(wrapper);
        wrapper.style.display = 'flex';
      }
      setMaggyBubbleStatus('Cargando novedades...');
      const hasPromo = await loadMaggyBubblePromo();
      if (toggleToken !== maggyBubbleToggleToken) return;
      if (!hasPromo) {
        if (wrapper) wrapper.style.display = 'none';
        setMaggyBubbleStatus('No hay novedades disponibles en este momento.');
        return;
      }
      if (wrapper) wrapper.style.display = 'flex';
      setMaggyBubbleStatus('Activa en este dispositivo.');
    } catch (error) {
      if (toggleToken !== maggyBubbleToggleToken) return;
      if (wrapper) wrapper.style.display = 'none';
      setMaggyBubbleStatus('No se pudieron cargar las novedades. Inténtalo más tarde.');
      console.error('[MGM Hub] No se pudo cargar la burbuja de novedades:', error);
    }
  };

  function initMaggyBubble() {
    const toggle = document.getElementById('set-maggy-bubble');
    const wrapper = document.getElementById('mgm-maggy-app-bubble');
    if (!toggle || !wrapper) return;

    let enabled = false;
    try {
      enabled = localStorage.getItem(MAGGY_BUBBLE_ENABLED_KEY) === 'true';
    } catch (error) {
      console.error('[MGM Hub] No se pudo leer la preferencia de novedades:', error);
    }
    toggle.checked = enabled;
    if (!enabled) {
      wrapper.style.display = 'none';
      setMaggyBubbleStatus('Desactivada en este dispositivo.');
      return;
    }

    try {
      if (sessionStorage.getItem(MAGGY_BUBBLE_HIDDEN_KEY) === 'true') {
        wrapper.style.display = 'none';
        setMaggyBubbleStatus('Oculta hasta que cierre esta sesión.');
        return;
      }
    } catch (error) {
      console.warn('[MGM Hub] No se pudo leer el cierre temporal de novedades:', error);
    }

    bindMaggyBubbleDragging(wrapper);
    window.toggleMaggyBubble(toggle);
  }

  function renderDevicePushSetting(optedIn) {
    const toggle = document.getElementById('set-push-device');
    const status = document.getElementById('set-push-device-status');
    if (!toggle || !status) return;

    const subscribed = Boolean(optedIn);
    toggle.checked = subscribed;
    window.mgmOneSignalSubscribed = subscribed;

    if ('Notification' in window && Notification.permission === 'denied') {
      status.textContent = 'Bloqueado por los permisos de Chrome o del dispositivo.';
    } else if (subscribed) {
      status.textContent = 'Activo para este navegador y dispositivo.';
    } else {
      status.textContent = 'Desactivado en este dispositivo; no recibirá push.';
    }
  }

  async function refreshDevicePushSetting() {
    const toggle = document.getElementById('set-push-device');
    const status = document.getElementById('set-push-device-status');
    if (!toggle || !status) return;

    toggle.disabled = true;
    status.textContent = 'Consultando estado de OneSignal...';
    try {
      const OneSignal = await window.mgmOneSignalReady;
      const subscription = OneSignal.User.PushSubscription;
      renderDevicePushSetting(subscription.optedIn);

      if (!oneSignalPushSettingListenerBound) {
        subscription.addEventListener('change', event => {
          renderDevicePushSetting(event.current.optedIn);
        });
        oneSignalPushSettingListenerBound = true;
      }
    } catch (error) {
      toggle.checked = false;
      status.textContent = 'No se pudo consultar la suscripción Push.';
      console.error('[MGM Hub] No se pudo consultar el estado Push del dispositivo:', error);
    } finally {
      toggle.disabled = false;
    }
  }

  window.toggleDevicePush = async function (toggle) {
    if (!toggle || oneSignalPushToggleInFlight) return;

    const requestedOptIn = toggle.checked;
    const previousOptIn = !requestedOptIn;
    if (requestedOptIn && 'Notification' in window && Notification.permission === 'denied') {
      renderDevicePushSetting(false);
      alert('Las notificaciones están bloqueadas en Chrome o en los ajustes del dispositivo. Actívalas allí y vuelve a intentarlo.');
      return;
    }

    oneSignalPushToggleInFlight = true;
    toggle.disabled = true;
    const status = document.getElementById('set-push-device-status');
    if (status) status.textContent = requestedOptIn
      ? 'Activando push en este dispositivo...'
      : 'Desactivando push en este dispositivo...';

    try {
      const OneSignal = await window.mgmOneSignalReady;
      const subscription = OneSignal.User.PushSubscription;
      if (requestedOptIn) {
        await subscription.optIn();
      } else {
        await subscription.optOut();
      }

      const subscribed = Boolean(subscription.optedIn);
      if (subscribed !== requestedOptIn) {
        throw new Error('OneSignal no confirmó el cambio de suscripción.');
      }
      renderDevicePushSetting(subscribed);
      if (subscribed) mgmConfetti.bell();
    } catch (error) {
      renderDevicePushSetting(previousOptIn);
      console.error('[MGM Hub] No se pudo actualizar la suscripción Push:', error);
      alert('No se pudo actualizar la suscripción Push. Revisa los permisos de este dispositivo e inténtalo nuevamente.');
    } finally {
      oneSignalPushToggleInFlight = false;
      toggle.disabled = false;
    }
  };

  let screenOrientationLockActive = false;
  let screenOrientationLockUnsupported = false;

  function getScreenOrientation() {
    return window.screen && window.screen.orientation;
  }

  function syncScreenOrientationSetting() {
    const toggle = document.getElementById('set-orientation-lock');
    const status = document.getElementById('set-orientation-lock-status');
    if (!toggle || !status) return;

    const orientation = getScreenOrientation();
    const supported = !screenOrientationLockUnsupported && orientation
      && typeof orientation.lock === 'function'
      && typeof orientation.unlock === 'function';

    toggle.checked = screenOrientationLockActive;
    toggle.disabled = !supported && !screenOrientationLockActive;
    status.textContent = screenOrientationLockActive
      ? 'Bloqueo activo para la orientación actual.'
      : supported
        ? 'Bloquea la orientación actual mientras la app está abierta.'
        : 'Este navegador no permite bloquear la orientación desde la app.';
  }

  window.toggleScreenOrientationLock = async function (toggle) {
    const status = document.getElementById('set-orientation-lock-status');
    const orientation = getScreenOrientation();
    if (!toggle || !status) return;

    if (!toggle.checked) {
      try {
        if (orientation && typeof orientation.unlock === 'function') orientation.unlock();
        screenOrientationLockActive = false;
        syncScreenOrientationSetting();
      } catch (error) {
        toggle.checked = true;
        status.textContent = 'No se pudo liberar la orientación. Inténtalo nuevamente.';
        console.error('[MGM Hub] No se pudo liberar la orientación:', error);
        if (typeof window.showToast === 'function') {
          window.showToast('No se pudo liberar la orientación.', 'fa-solid fa-triangle-exclamation');
        }
      }
      return;
    }

    if (!orientation || typeof orientation.lock !== 'function' || typeof orientation.unlock !== 'function') {
      screenOrientationLockActive = false;
      syncScreenOrientationSetting();
      return;
    }

    const isLandscape = typeof orientation.type === 'string'
      ? orientation.type.startsWith('landscape')
      : window.matchMedia('(orientation: landscape)').matches;
    const target = isLandscape ? 'landscape' : 'portrait';
    toggle.disabled = true;
    let unsupported = false;

    try {
      await orientation.lock(target);
      screenOrientationLockActive = true;
      toggle.checked = true;
      status.textContent = `Rotación bloqueada en modo ${isLandscape ? 'horizontal' : 'vertical'}.`;
    } catch (error) {
      screenOrientationLockActive = false;
      unsupported = !!error && error.name === 'NotSupportedError';
      screenOrientationLockUnsupported = unsupported;
      toggle.checked = false;
      status.textContent = unsupported
        ? 'Este navegador o dispositivo no admite bloquear la orientación.'
        : error && error.name === 'SecurityError'
          ? 'Instala y abre la app desde la pantalla de inicio para bloquear la orientación.'
          : 'No se pudo bloquear la orientación. Inténtalo nuevamente.';
      console.warn('[MGM Hub] No se pudo bloquear la orientación:', error);
      if (typeof window.showToast === 'function') {
        window.showToast('El navegador no permitió bloquear la orientación.', 'fa-solid fa-triangle-exclamation');
      }
    } finally {
      toggle.disabled = unsupported;
    }
  };

  function initializeSettingsAccordions() {
    const settingsFooter = document.getElementById('mgm-footer-container');
    const sections = Array.from(document.querySelectorAll('#modal-settings .settings-section'));
    sections.sort((a, b) => {
      const orderA = parseInt(a.dataset.settingsOrder || '999', 10);
      const orderB = parseInt(b.dataset.settingsOrder || '999', 10);
      return orderA - orderB;
    });
    if (settingsFooter) {
      sections.forEach(section => {
        if (section.parentElement === settingsFooter.parentElement) {
          settingsFooter.parentElement.insertBefore(section, settingsFooter);
        }
      });
    }

    const sectionDetails = {
      'Pantalla y Widgets': {
        icon: 'fa-mobile-screen-button',
        summary: 'Preferencias de pantalla y widgets del inicio',
      },
      'Novedades': {
        icon: 'fa-bullhorn',
        summary: 'Activa o desactiva la burbuja de novedades MGM',
      },
      'Notificaciones Push': {
        icon: 'fa-bell',
        summary: 'Configura avisos de MGM y de este dispositivo',
      },
      'MGM Labs': {
        icon: 'fa-flask',
        summary: 'Integraciones opcionales, como Telegram',
      },
      'Apariencia': {
        icon: 'fa-palette',
        summary: 'Personaliza el tema y los colores de la aplicación',
      },
      'Mi Cuenta': {
        icon: 'fa-circle-user',
        summary: 'Actualiza tu correo electrónico y teléfono',
      },
      'Privacidad y Sesión': {
        icon: 'fa-lock',
        summary: 'Cierra sesión o limpia el caché de la aplicación',
      },
      'Distribución': {
        icon: 'fa-download',
        summary: 'Instala MGM Hub o consulta las plataformas disponibles',
      },
      'Ayuda y soporte': {
        icon: 'fa-circle-question',
        summary: 'Consulta respuestas frecuentes o contacta al equipo MGM',
      },
    };
    sections.forEach((section, index) => {
      if (section.dataset.settingsAccordionReady === 'true') return;

      const heading = section.firstElementChild;
      if (!heading || !heading.classList.contains('settings-subtitle')) return;
      const title = heading.textContent.trim();
      const details = sectionDetails[title] || {
        icon: 'fa-gear',
        summary: 'Opciones de configuración',
      };

      const panel = document.createElement('div');
      panel.className = 'settings-accordion-panel';
      panel.id = section.id
        ? section.id + '-panel'
        : 'settings-accordion-panel-' + (index + 1);
      panel.hidden = true;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'settings-accordion-trigger';
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', panel.id);

      const icon = document.createElement('i');
      icon.className = 'fa-solid ' + details.icon + ' settings-accordion-icon';
      icon.setAttribute('aria-hidden', 'true');
      trigger.appendChild(icon);

      const copy = document.createElement('span');
      copy.className = 'settings-accordion-copy';
      const titleElement = document.createElement('span');
      titleElement.className = 'settings-accordion-title';
      titleElement.textContent = title;
      const summary = document.createElement('span');
      summary.className = 'setting-desc';
      summary.textContent = details.summary;
      copy.append(titleElement, summary);
      trigger.appendChild(copy);

      heading.textContent = '';
      heading.appendChild(trigger);

      let child = heading.nextSibling;
      while (child) {
        const next = child.nextSibling;
        panel.appendChild(child);
        child = next;
      }
      section.appendChild(panel);
      section.dataset.settingsAccordionReady = 'true';
      trigger.addEventListener('click', function() {
        setSettingsAccordion(section, trigger.getAttribute('aria-expanded') !== 'true');
      });
    });
  }

  function setSettingsAccordion(section, expanded) {
    const trigger = section && section.querySelector('.settings-accordion-trigger');
    if (!trigger) return;

    document.querySelectorAll('#modal-settings .settings-accordion-trigger').forEach(button => {
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      const isExpanded = button === trigger && expanded;
      button.setAttribute('aria-expanded', String(isExpanded));
      if (panel) panel.hidden = !isExpanded;
    });
  }

  function collapseSettingsAccordions() {
    document.querySelectorAll('#modal-settings .settings-accordion-trigger').forEach(button => {
      button.setAttribute('aria-expanded', 'false');
      const panel = document.getElementById(button.getAttribute('aria-controls'));
      if (panel) panel.hidden = true;
    });
  }

  window.openDistributionModal = function() {
    const status = document.getElementById('distribution-install-status');
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (status) {
      status.textContent = isInstalled
        ? 'MGM Hub ya está instalada en este dispositivo.'
        : 'La instalación PWA está disponible desde los navegadores compatibles.';
    }
    openAppModal('modal-distribution');
  };

  window.installMgmHubPwa = async function() {
    const isInstalled = window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    const status = document.getElementById('distribution-install-status');
    if (isInstalled) {
      if (status) status.textContent = 'MGM Hub ya está instalada en este dispositivo.';
      return;
    }

    if (typeof window.triggerPwaInstall === 'function') {
      const result = await window.triggerPwaInstall();
      if (result !== null) return;
    }
    window.showDistributionInstructions('current');
  };

  window.showDistributionInstructions = function(platform) {
    const status = document.getElementById('distribution-install-status');
    if (!status) return;

    const userAgent = navigator.userAgent || '';
    let instructions = '';
    if (platform === 'safari' || (/iphone|ipad|ipod/i.test(userAgent) && !window.MSStream)) {
      instructions = 'En Safari, toca Compartir y selecciona “Añadir a pantalla de inicio”.';
    } else if (platform === 'firefox' || /firefox/i.test(userAgent)) {
      instructions = 'En Firefox móvil, abre el menú y selecciona “Instalar” o “Añadir a pantalla de inicio”.';
    } else {
      instructions = 'Abre el menú del navegador y selecciona “Instalar MGM Hub” o “Instalar esta página como aplicación”.';
    }
    status.textContent = instructions;
  };

  window.openSettingsModal = function () {
    initializeSettingsAccordions();
    collapseSettingsAccordions();
    syncScreenOrientationSetting();
    const isAuthenticated = !!state.authUser;
    document.querySelectorAll('#modal-settings [data-settings-auth="true"]').forEach(section => {
      section.style.display = isAuthenticated ? '' : 'none';
    });

    if (isAuthenticated) {
      document.getElementById('set-email').value = state.authUser.correo || '';
      document.getElementById('set-phone').value = state.authUser.telefono || '';
      const helpEmail = document.getElementById('help-contact-email');
      if (helpEmail) helpEmail.value = state.authUser.correo || '';

      const pref = state.authUser.preferencias || { global: true, puntos: true, rma: true, promos: true, agenda: true, encuestas: true };
      document.getElementById('set-notif-global').checked = !!pref.global;
      document.getElementById('set-notif-puntos').checked = !!pref.puntos;
      document.getElementById('set-notif-rma').checked = !!pref.rma;
      document.getElementById('set-notif-promos').checked = !!pref.promos;

      const chkAgenda = document.getElementById('set-notif-agenda');
      if (chkAgenda) chkAgenda.checked = pref.agenda !== false;

      const chkEncuestas = document.getElementById('set-notif-encuestas');
      if (chkEncuestas) chkEncuestas.checked = pref.encuestas !== false;

      refreshDevicePushSetting();
      refreshTelegramStatus();
    }
    if (typeof window.syncMgmThemeControls === 'function') window.syncMgmThemeControls();
    openAppModal('modal-settings');
    if (isAuthenticated && getTelegramCodeExpiry()) {
      scrollTelegramVerificationIntoView();
    }
  };

  const helpContactForm = document.getElementById('form-help-contact');
  if (helpContactForm) {
    helpContactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!helpContactForm.reportValidity()) return;

      const topic = document.getElementById('help-contact-topic').value.trim();
      const name = document.getElementById('help-contact-name').value.trim();
      const email = document.getElementById('help-contact-email').value.trim();
      const message = document.getElementById('help-contact-message').value.trim();
      const section = state.activeTab || 'No especificada';
      const subject = 'MGM Hub - ' + topic;
      const body = [
        'Hola, necesito ayuda con MGM Hub.',
        '',
        'Tema: ' + topic,
        'Nombre: ' + (name || 'No indicado'),
        'Correo para responder: ' + (email || 'No indicado'),
        'Sección de la app: ' + section,
        '',
        'Consulta:',
        message,
        '',
        'No incluir contraseñas ni datos sensibles.'
      ].join('\n');
      const status = document.getElementById('help-email-status');
      status.textContent = 'Se abrirá tu aplicación de correo con el mensaje preparado. Revísalo y pulsa Enviar.';
      window.location.href = 'mailto:web@mgmlinet.net?subject='
        + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    });
  }

  const TELEGRAM_CODE_TTL_MS = 10 * 60 * 1000;

  function getTelegramClientKey() {
    if (!state.authUser || !state.authUser.cedula) return '';
    return localStorage.getItem('mgm_telegram_client_key_' + state.authUser.cedula) || '';
  }

  function getTelegramCodeStorageKey() {
    if (!state.authUser || !state.authUser.cedula) return '';
    return 'mgm_telegram_code_expires_' + state.authUser.cedula;
  }

  function getTelegramCodeExpiry() {
    const key = getTelegramCodeStorageKey();
    if (!key) return 0;
    const expiresAt = Number(localStorage.getItem(key) || 0);
    if (!Number.isFinite(expiresAt) || expiresAt <= Date.now()) {
      localStorage.removeItem(key);
      return 0;
    }
    return expiresAt;
  }

  function markTelegramCodePending() {
    const key = getTelegramCodeStorageKey();
    if (key) localStorage.setItem(key, String(Date.now() + TELEGRAM_CODE_TTL_MS));
  }

  function clearTelegramCodePending() {
    const key = getTelegramCodeStorageKey();
    if (key) localStorage.removeItem(key);
  }

  function scrollTelegramVerificationIntoView() {
    const verificationGroup = document.getElementById('telegram-verification-group');
    if (!verificationGroup) return;
    const settingsSection = verificationGroup.closest('.settings-section');
    if (settingsSection) setSettingsAccordion(settingsSection, true);
    window.requestAnimationFrame(function() {
      verificationGroup.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const codeInput = document.getElementById('telegram-link-code');
      if (codeInput && !codeInput.hidden) codeInput.focus();
    });
  }

  async function requestTelegramBackend(action, payload) {
    if (!CFG.TELEGRAM_LABS_GAS_URL || CFG.TELEGRAM_LABS_GAS_URL === 'URL_TELEGRAM_LABS_GAS_PENDIENTE') {
      throw new Error('El backend de Telegram Labs aún no está desplegado.');
    }

    const response = await fetch(CFG.TELEGRAM_LABS_GAS_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action: action }, payload || {}))
    });
    if (!response.ok) throw new Error('El backend respondió HTTP ' + response.status + '.');

    const result = await response.json();
    if (!result || !result.success) {
      throw new Error(result && result.message ? result.message : 'No se pudo completar la acción de Telegram.');
    }
    return result;
  }

  function setTelegramStatus(message, isError) {
    const status = document.getElementById('telegram-link-status');
    if (!status) return;
    status.textContent = message;
    status.style.color = isError ? '#dc2626' : '';
  }

  function setTelegramControlVisibility(connected, pending, recovering) {
    const preferences = document.getElementById('telegram-preferences');
    const verificationGroup = document.getElementById('telegram-verification-group');
    const disconnectRow = document.getElementById('telegram-disconnect-row');
    const openBotRow = document.getElementById('telegram-open-bot-row');
    const refreshRow = document.getElementById('telegram-refresh-row');
    const sendCodeButton = document.getElementById('telegram-send-code');
    const verifyCodeButton = document.getElementById('telegram-verify-code');
    const codeInput = document.getElementById('telegram-link-code');
    const codeHelp = document.getElementById('telegram-code-help');
    const codePending = !connected && !pending && !!getTelegramCodeExpiry();

    if (preferences) preferences.disabled = !connected;
    if (verificationGroup) verificationGroup.style.display = connected || pending ? 'none' : '';
    if (disconnectRow) disconnectRow.style.display = connected ? 'flex' : 'none';
    if (openBotRow) openBotRow.style.display = pending ? 'flex' : 'none';
    if (refreshRow) refreshRow.style.display = pending ? 'flex' : 'none';
    if (sendCodeButton) sendCodeButton.hidden = connected || pending || codePending;
    if (sendCodeButton) sendCodeButton.textContent = recovering ? 'Recuperar acceso' : 'Enviar código';
    if (verifyCodeButton) verifyCodeButton.hidden = !codePending;
    if (codeInput) codeInput.hidden = !codePending;
    if (codeHelp && recovering) {
      codeHelp.textContent = 'Telegram ya está vinculado. Verifica el correo de tu cuenta MGM para recuperar el control desde este dispositivo.';
    } else if (codeHelp) {
      codeHelp.textContent = 'El código se envía al correo registrado en tu cuenta MGM y vence en 10 minutos.';
    }
  }

  function applyTelegramSettings(settings) {
    const controls = {
      enabled: 'telegram-pref-enabled',
      global: 'telegram-pref-global',
      puntos: 'telegram-pref-puntos',
      rma: 'telegram-pref-rma',
      rastreo: 'telegram-pref-rastreo',
      promos: 'telegram-pref-promos',
      agenda: 'telegram-pref-agenda',
      encuestas: 'telegram-pref-encuestas',
      otros: 'telegram-pref-otros'
    };
    Object.keys(controls).forEach(function(key) {
      const input = document.getElementById(controls[key]);
      if (input) input.checked = !!settings[key];
    });
  }

  window.startTelegramLink = async function () {
    if (!state.authUser || !state.authUser.cedula) return;
    const button = document.getElementById('telegram-send-code');
    const codeInput = document.getElementById('telegram-link-code');
    if (button) button.disabled = true;

    try {
      const result = await requestTelegramBackend('telegram_start_link', {
        cedula: state.authUser.cedula
      });
      markTelegramCodePending();
      setTelegramControlVisibility(false, false);
      if (codeInput) {
        codeInput.value = '';
      }
      setTelegramStatus(result.message || 'Revisa el correo registrado en tu cuenta MGM.');
      scrollTelegramVerificationIntoView();
    } catch (error) {
      setTelegramStatus(error.message || 'No se pudo enviar el código de verificación.', true);
    } finally {
      if (button) button.disabled = false;
    }
  };

  window.verifyTelegramLink = async function () {
    if (!state.authUser || !state.authUser.cedula) return;
    const codeInput = document.getElementById('telegram-link-code');
    const code = codeInput ? codeInput.value.trim() : '';
    const verifyButton = document.getElementById('telegram-verify-code');
    if (!/^\d{6}$/.test(code)) {
      setTelegramStatus('Ingresa el código de seis dígitos que recibiste por correo.', true);
      return;
    }
    if (verifyButton) verifyButton.disabled = true;

    try {
      const result = await requestTelegramBackend('telegram_verify_link', {
        cedula: state.authUser.cedula,
        code: code
      });
      if (!result.clientKey) throw new Error('El backend no devolvió una clave de conexión válida.');
      if (result.connected) {
        localStorage.setItem(
          'mgm_telegram_client_key_' + state.authUser.cedula,
          result.clientKey
        );
        clearTelegramCodePending();
        setTelegramControlVisibility(true, false);
        applyTelegramSettings(result.settings || {});
        setTelegramStatus(result.message || 'Acceso recuperado. Telegram continúa vinculado a tu cuenta.');
        return;
      }

      const botUrl = new URL(result.botUrl);
      if (botUrl.protocol !== 'https:' || botUrl.hostname !== 't.me') {
        throw new Error('El backend devolvió un enlace de Telegram inválido.');
      }
      localStorage.setItem(
        'mgm_telegram_client_key_' + state.authUser.cedula,
        result.clientKey
      );
      clearTelegramCodePending();
      const link = document.getElementById('telegram-open-bot');
      const openBotRow = document.getElementById('telegram-open-bot-row');
      const refreshRow = document.getElementById('telegram-refresh-row');
      const verificationGroup = document.getElementById('telegram-verification-group');
      if (link) link.href = botUrl.toString();
      if (openBotRow) openBotRow.style.display = 'flex';
      if (refreshRow) refreshRow.style.display = 'flex';
      if (verificationGroup) verificationGroup.style.display = 'none';
      if (codeInput) codeInput.hidden = true;
      if (verifyButton) verifyButton.hidden = true;
      setTelegramStatus('Correo verificado. Abre el bot y pulsa Iniciar para completar la conexión.');
    } catch (error) {
      const message = String(error.message || '');
      if (message.toLowerCase().includes('venció') || message.toLowerCase().includes('no es válido')) {
        clearTelegramCodePending();
        setTelegramControlVisibility(false, false);
      }
      setTelegramStatus(error.message || 'No se pudo verificar el código.', true);
    } finally {
      if (verifyButton) verifyButton.disabled = false;
    }
  };

  window.refreshTelegramStatus = async function () {
    if (!state.authUser || !state.authUser.cedula) return;
    const clientKey = getTelegramClientKey();
    if (!clientKey) {
      try {
        const result = await requestTelegramBackend('telegram_status', {
          cedula: state.authUser.cedula
        });
        if (result.connected) {
          setTelegramControlVisibility(false, false, true);
          setTelegramStatus('Telegram ya está vinculado. Verifica tu correo para recuperar el control de esta conexión.');
        } else {
          setTelegramControlVisibility(false, false);
          setTelegramStatus(
            getTelegramCodeExpiry()
              ? 'Ingresa el código enviado a tu correo para continuar.'
              : 'Conecta tu cuenta mediante el código enviado a tu correo.'
          );
        }
      } catch (error) {
        console.error('[Telegram] No se pudo consultar la conexión existente:', error);
        setTelegramControlVisibility(false, false);
        setTelegramStatus(error.message || 'No se pudo consultar la conexión de Telegram.', true);
      }
      return;
    }

    const refreshButton = document.getElementById('telegram-refresh-button');
    const originalButtonText = refreshButton ? refreshButton.textContent : '';
    if (refreshButton) {
      refreshButton.disabled = true;
      refreshButton.textContent = 'Consultando...';
    }
    setTelegramStatus('Consultando el estado de Telegram...');

    try {
      const result = await requestTelegramBackend('telegram_status', {
        cedula: state.authUser.cedula,
        clientKey: clientKey
      });
      if (result.connected && result.requiresRecovery) {
        localStorage.removeItem('mgm_telegram_client_key_' + state.authUser.cedula);
        setTelegramControlVisibility(false, false, true);
        setTelegramStatus('Telegram sigue vinculado, pero esta sesión necesita recuperar el acceso mediante correo.');
        return;
      }
      setTelegramControlVisibility(!!result.connected, !!result.pending);
      if (result.connected) {
        applyTelegramSettings(result.settings || {});
        setTelegramStatus('Telegram está vinculado a tu cuenta MGM.');
      } else if (result.pending) {
        setTelegramStatus('Esperando que pulses Iniciar en el bot de Telegram.');
      } else {
        localStorage.removeItem('mgm_telegram_client_key_' + state.authUser.cedula);
        setTelegramControlVisibility(false, false);
        setTelegramStatus('Telegram ya no está vinculado. Solicita un código para conectarlo nuevamente.');
      }
    } catch (error) {
      console.error('[Telegram] No se pudo actualizar el estado de vinculación:', error);
      setTelegramStatus(error.message || 'No se pudo consultar la conexión de Telegram.', true);
    } finally {
      if (refreshButton) {
        refreshButton.disabled = false;
        refreshButton.textContent = originalButtonText || 'Actualizar';
      }
    }
  };

  window.saveTelegramSettings = async function () {
    if (!state.authUser || !state.authUser.cedula) return;
    const fieldset = document.getElementById('telegram-preferences');
    const clientKey = getTelegramClientKey();
    if (!fieldset || fieldset.disabled || !clientKey) return;

    const keys = ['enabled', 'global', 'puntos', 'rma', 'rastreo', 'promos', 'agenda', 'encuestas', 'otros'];
    const settings = {};
    keys.forEach(function(key) {
      const input = document.getElementById('telegram-pref-' + key);
      settings[key] = !!(input && input.checked);
    });
    fieldset.disabled = true;

    try {
      const result = await requestTelegramBackend('telegram_save_settings', {
        cedula: state.authUser.cedula,
        clientKey: clientKey,
        settings: settings
      });
      applyTelegramSettings(result.settings || settings);
      fieldset.disabled = false;
      setTelegramStatus('Preferencias de Telegram guardadas.');
    } catch (error) {
      setTelegramStatus(error.message || 'No se pudieron guardar las preferencias.', true);
      await refreshTelegramStatus();
    }
  };

  window.disconnectTelegram = async function () {
    if (!state.authUser || !state.authUser.cedula) return;
    if (!window.confirm('¿Desconectar Telegram de tu cuenta MGM?')) return;
    const clientKey = getTelegramClientKey();

    try {
      await requestTelegramBackend('telegram_unlink', {
        cedula: state.authUser.cedula,
        clientKey: clientKey
      });
      localStorage.removeItem('mgm_telegram_client_key_' + state.authUser.cedula);
      setTelegramControlVisibility(false, false);
      setTelegramStatus('Telegram se desconectó de tu cuenta.');
      const codeInput = document.getElementById('telegram-link-code');
      if (codeInput) codeInput.hidden = false;
    } catch (error) {
      setTelegramStatus(error.message || 'No se pudo desconectar Telegram.', true);
    }
  };

  window.updateUserPreferences = function () {
    if (!state.authUser) return;

    let isGlobal = document.getElementById('set-notif-global').checked;
    
    let pref = {
      global: isGlobal,
      puntos: document.getElementById('set-notif-puntos').checked,
      rma: document.getElementById('set-notif-rma').checked,
      promos: document.getElementById('set-notif-promos').checked
    };
    
    let chkAgenda = document.getElementById('set-notif-agenda');
    if (chkAgenda) pref.agenda = chkAgenda.checked;
    
    let chkEncuestas = document.getElementById('set-notif-encuestas');
    if (chkEncuestas) pref.encuestas = chkEncuestas.checked;

    state.authUser.preferencias = pref; // Actualizar estado local inmediato

    // Enviar a backend
    sendUserUpdateToBackend({ preferencias: pref }, 'Preferencias guardadas');
  };

  function clearClientSessionData() {
    state.sessionToken = (state.sessionToken || 0) + 1;
    state.loggedOut = true;
    if (state.authUser && state.authUser.cedula) {
      localStorage.removeItem('mgm_telegram_client_key_' + state.authUser.cedula);
    }
    state.authUser = null;
    logoutOneSignalIdentity();
    logoutOneSignalIdentity();
    state.missionsMonth = '';
    state.missionsMonthData = null;
    state.missionsMonthRequestToken++;
    state.missionVisitPending = false;
    state.myCourses = [];
    state.notifications = [];
    state.clearedNotifs = [];
    state.seenNotifs = [];

    [K_AUTH, K_LAST_ACTIVITY, K_MY_COURSES, K_NOTIFS, K_CLEARED_NOTIFS, K_SEEN_NOTIFS].forEach(key => {
      localStorage.removeItem(key);
    });
    sessionStorage.removeItem('mgm_bday_modal');

    document.querySelectorAll('.app-modal.active').forEach(modal => {
      modal.classList.remove('active');
      modal.style.zIndex = '';
      modal.style.position = '';
      modal.style.inset = '';
    });

    const eventBanner = document.getElementById('home-event-banner');
    if (eventBanner) eventBanner.style.display = 'none';
    const eventAccess = document.getElementById('home-event-access');
    if (eventAccess) eventAccess.removeAttribute('href');
    const birthdayBanner = document.getElementById('home-bday-banner');
    if (birthdayBanner) birthdayBanner.style.display = 'none';

    renderMyCourses();
    renderNotifications();
    updateNotifBadge();
    updateHeaderUserIcon();
    updateHomeAuthBanner();
    updatePuntosAuthViews();
    renderMissionsAccess();
  }

  window.logoutUser = function () {
    openAppModal('modal-confirm-logout');
  };

  window.confirmLogoutUser = function () {
    clearClientSessionData();
    if (typeof showToast === 'function') showToast("Cerrando sesión...", "fa-solid fa-spinner fa-spin");
    setTimeout(() => location.replace(location.pathname), 600);
  };

  window.clearAppCache = function () {
    openAppModal('modal-confirm-cache');
  };

  window.confirmClearAppCache = function () {
    // Remover todo excepto auth y preferencias de encuestas cerradas
    let keysToKeep = [K_AUTH, 'mgm_enc_closed_'];
    let keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      let key = localStorage.key(i);
      if (key && !keysToKeep.some(k => key.includes(k))) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
    closeAppModal('modal-confirm-cache');
    closeAppModal('modal-settings');
    if (typeof showToast === 'function') showToast("Caché limpiada correctamente", "fa-solid fa-broom");
    setTimeout(() => location.reload(), 1000);
  };

  window.updateUserInfoField = function (field) {
    if (!state.authUser) return;

    let val = '';
    let payload = {};

    if (field === 'email') {
      val = document.getElementById('set-email').value.trim();
      if (!val) { showToast('Ingresa un correo válido', 'error'); return; }
      payload.correo = val;
    } else if (field === 'phone') {
      val = document.getElementById('set-phone').value.trim();
      if (!val) { showToast('Ingresa un teléfono válido', 'error'); return; }
      payload.telefono = val;
    }

    showMgmLoader('Actualizando...');
    sendUserUpdateToBackend(payload, 'Información actualizada');
  };

  function sendUserUpdateToBackend(payload, successMsg) {
    if (!state.authUser) return;

    payload.action = 'update_user_info';
    payload.cedula = state.authUser.cedula;

    fetch(CFG.PUNTOS_GAS_URL, {
      method: 'POST',
      body: JSON.stringify(payload),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }
    })
      .then(r => r.json())
      .then(res => {
        hideMgmLoader();
        if (res.success && res.client) {
          setClientSession(res.client, 'update');
          showToast(successMsg, 'success');
        } else {
          showToast(res.message || 'Error al actualizar', 'error');
        }
      })
      .catch(err => {
        hideMgmLoader();
        showToast('Error de conexión', 'error');
        console.error(err);
      });
  }

  window.openLoginModal = function () {
    const isAuth = !!state.authUser;
    document.getElementById('login-view-unauth').style.display = isAuth ? 'none' : 'block';
    document.getElementById('login-view-auth').style.display = isAuth ? 'block' : 'none';

    if (isAuth) {
      updateAuthModalProfile();

      // Mostrar botón de notificaciones si no tienen permiso concedido
      const btnNotifs = document.getElementById('btn-enable-notifs');
      if (btnNotifs && Notification.permission !== 'granted') {
        btnNotifs.style.display = 'block';
      } else if (btnNotifs) {
        btnNotifs.style.display = 'none';
      }
    }

    const modal = document.getElementById('modal-user-login');
    if (modal) modal.classList.add('active');
  };

  window.submitLogin = async function () {
    const input = document.getElementById('login-cedula-input').value.trim();
    const errorMsg = document.getElementById('login-error-msg');
    const btn = document.getElementById('btn-login-submit');

    if (!input) {
      errorMsg.textContent = 'Por favor ingresa tu cédula o correo.';
      errorMsg.style.display = 'block';
      return;
    }

    errorMsg.style.display = 'none';
    btn.textContent = 'Verificando...';
    btn.disabled = true;

    try {
      const res = await fetch(CFG.PUNTOS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_client', cedula: input })
      }).then(r => r.json());

      if (res.success && res.client) {
        setClientSession(res.client, 'login');
        openLoginModal(); // Recargar modal a vista autenticada
      } else {
        errorMsg.textContent = res.message || 'Credenciales no encontradas en MGM Puntos.';
        errorMsg.style.display = 'block';
      }
    } catch (err) {
      // Fallback offline / demo para propósitos de prueba si GAS falla
      console.warn('Fallback login');
      const c = state.clients.find(x => x.cedula === input || x.correo === input);
      if (c) {
        setClientSession(c, 'login');
        openLoginModal();
      } else {
        errorMsg.textContent = 'Error de conexión. Intenta nuevamente.';
        errorMsg.style.display = 'block';
      }
    }

    btn.textContent = 'Ingresar a MGM Hub';
    btn.disabled = false;
  };

  function checkAndSendWelcomeNotification(nombre) {
    // La bienvenida se gestiona de forma centralizada y única en el backend de Google Sheets (WELCOME_<CEDULA>)
    // Se recibe sincronizada automáticamente vía checkNotifications() y se emite solo una vez.
  }

  window.logoutClient = function () {
    clearClientSessionData();

    // Sincronizar encuestas (limpiar caché de usuario y cargar vista genérica)
    if (typeof window.mgmEncuestas !== 'undefined') {
      window.mgmEncuestas.ocultarBanner();
      window.mgmEncuestas.init();
    }
    if (typeof showToast === 'function') showToast("Cerrando sesión...", "fa-solid fa-spinner fa-spin");
    setTimeout(() => location.replace(location.pathname), 600);
  };

  function updateHeaderUserIcon() {
    const btn = document.getElementById('btn-user-login');
    if (!btn) return;
    if (state.authUser) {
      if (state.authUser.avatar) {
        btn.innerHTML = `<img src="${state.authUser.avatar}" alt="Avatar" class="header-user-avatar">`;
        btn.style.padding = '0';
        btn.style.border = '2px solid #0ea5e9';
      } else {
        btn.innerHTML = `<span style="font-weight:800;font-size:14px;color:#0ea5e9;">${state.authUser.nombre.charAt(0).toUpperCase()}</span>`;
        btn.style.padding = '';
        btn.style.border = '2px solid #0ea5e9';
      }
    } else {
      btn.innerHTML = `<i class="fa-regular fa-user"></i>`;
      btn.style.padding = '';
      btn.style.border = '';
    }
  }

  // Sincronizar datos y foto en el modal de perfil
  function updateAuthModalProfile() {
    if (!state.authUser) return;
    const initEl = document.getElementById('auth-initials');
    const imgEl = document.getElementById('auth-avatar-img');
    const nameEl = document.getElementById('auth-name');
    const cedEl = document.getElementById('auth-cedula');
    const ptosEl = document.getElementById('auth-puntos');

    if (nameEl) nameEl.textContent = state.authUser.nombre || '---';
    if (cedEl) cedEl.textContent = state.authUser.cedula ? `Cédula: ${state.authUser.cedula}` : '---';
    if (ptosEl) ptosEl.textContent = (state.authUser.puntos || 0).toLocaleString('es-PA');

    if (state.authUser.avatar) {
      if (imgEl) {
        imgEl.src = state.authUser.avatar;
        imgEl.style.display = 'block';
      }
      if (initEl) initEl.style.display = 'none';
    } else {
      if (initEl) {
        initEl.textContent = (state.authUser.nombre || 'M').charAt(0).toUpperCase();
        initEl.style.display = 'flex';
      }
      if (imgEl) imgEl.style.display = 'none';
    }
  }

  /**
   * Comprime y recorta la imagen en el cliente para que pese lo mínimo posible (~15KB - 25KB)
   * Recorte centrado 1:1, resolución 256x256 px, compresión JPEG 80%.
   */
  function compressAndCropAvatar(file, targetSize = 256, quality = 0.8) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        return reject(new Error('Por favor selecciona un archivo de imagen válido (JPG, PNG, WebP).'));
      }
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
      reader.onload = e => {
        const img = new Image();
        img.onerror = () => reject(new Error('Error al procesar la imagen seleccionada.'));
        img.onload = () => {
          try {
            const canvas = document.createElement('canvas');
            canvas.width = targetSize;
            canvas.height = targetSize;
            const ctx = canvas.getContext('2d');

            // Recorte cuadrado centrado 1:1 para evitar deformaciones
            const minDim = Math.min(img.width, img.height);
            const sx = (img.width - minDim) / 2;
            const sy = (img.height - minDim) / 2;

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = 'high';
            ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, targetSize, targetSize);

            // Generar JPEG comprimido
            const dataUrl = canvas.toDataURL('image/jpeg', quality);
            resolve(dataUrl);
          } catch (err) {
            reject(err);
          }
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    });
  }

  /**
   * Manejador de subida de avatar disparado desde el modal de perfil
   */
  window.handleAvatarSelected = async function (event) {
    const file = event.target.files && event.target.files[0];
    if (!file) return;

    if (!state.authUser) {
      alert('Debes iniciar sesión para actualizar tu foto de perfil.');
      return;
    }

    const feedbackEl = document.getElementById('avatar-upload-feedback');
    const imgEl = document.getElementById('auth-avatar-img');
    const initEl = document.getElementById('auth-initials');

    if (feedbackEl) {
      feedbackEl.style.display = 'block';
      feedbackEl.style.background = '#f0f9ff';
      feedbackEl.style.color = '#0284c7';
      feedbackEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Optimizando foto de perfil...';
    }

    try {
      // 1. Tratamiento y compresión en cliente a peso mínimo (~20KB)
      const compressedDataUrl = await compressAndCropAvatar(file, 256, 0.8);

      // 2. Feedback inmediato en toda la interfaz (0ms de latencia)
      if (imgEl) {
        imgEl.src = compressedDataUrl;
        imgEl.style.display = 'block';
      }
      if (initEl) initEl.style.display = 'none';

      state.authUser.avatar = compressedDataUrl;
      localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));

      updateHeaderUserIcon();
      updateHomeAuthBanner();

      if (feedbackEl) {
        feedbackEl.style.background = '#f0fdf4';
        feedbackEl.style.color = '#15803d';
        feedbackEl.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Guardando...';
      }

      // 3. Envío al backend de Google Apps Script (Carpeta Drive 1wKgyYIkGVUWz25DC9P56uTx9Pr92dsxb)
      const cedula = (state.authUser.cedula || '').toString().trim();
      const payload = {
        action: 'upload_avatar',
        cedula: cedula,
        nombre: state.authUser.nombre || '',
        base64: compressedDataUrl
      };

      let targetUrl = CFG.NOTIFS_GAS_URL;
      if (!targetUrl || targetUrl === 'URL_TEMPORAL_PENDIENTE') {
        targetUrl = CFG.PUNTOS_GAS_URL;
      }

      try {
        const res = await fetch(targetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        const json = await res.json();
        if (json && json.success && (json.avatarUrl || json.viewUrl)) {
          state.authUser.avatarDriveUrl = json.avatarUrl || json.viewUrl;
          localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));
        }
      } catch (uploadErr) {
        console.warn('Aviso: guardado local completado; sincronización en segundo plano con Drive pendiente:', uploadErr);
      }

      if (feedbackEl) {
        feedbackEl.style.background = '#f0fdf4';
        feedbackEl.style.color = '#15803d';
        feedbackEl.innerHTML = '✅ ¡Foto de perfil guardada exitosamente!';
        setTimeout(() => {
          if (feedbackEl) feedbackEl.style.display = 'none';
        }, 3500);
      }

    } catch (err) {
      console.error('Error al actualizar avatar:', err);
      if (feedbackEl) {
        feedbackEl.style.background = '#fef2f2';
        feedbackEl.style.color = '#b91c1c';
        feedbackEl.innerHTML = '❌ ' + (err.message || 'Error al procesar la imagen');
      }
    } finally {
      event.target.value = '';
    }
  };

  /**
   * Sincroniza la foto de perfil desde el backend de Notificaciones.
   * Siempre sobrescribe el caché local con la versión del servidor,
   * para que los cambios hechos en PC aparezcan en el móvil y viceversa.
   */
  async function syncUserAvatarFromBackend(cedula) {
    if (!cedula || !CFG.NOTIFS_GAS_URL || CFG.NOTIFS_GAS_URL === 'URL_TEMPORAL_PENDIENTE') return;
    try {
      const res = await fetch(`${CFG.NOTIFS_GAS_URL}?action=get_avatar&cedula=${encodeURIComponent(cedula)}`);
      const data = await res.json();
      if (data && data.success && data.avatarUrl) {
        if (state.authUser && state.authUser.cedula === cedula) {
          // Actualizar tanto avatar (para display inmediato) como avatarDriveUrl (persistencia)
          state.authUser.avatar = data.avatarUrl;
          state.authUser.avatarDriveUrl = data.avatarUrl;
          localStorage.setItem(K_AUTH, JSON.stringify(state.authUser));
          updateHeaderUserIcon();
          updateHomeAuthBanner();
          updateAuthModalProfile();
        }
      }
    } catch (err) {
      console.warn('[MGM] Sincronización de avatar no disponible:', err);
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // NOTIFICATIONS (LOCAL + TRACKING BACKEND)
  // ══════════════════════════════════════════════════════════════════════════════

  window.openNotificationsPanel = function () {
    openAppModal('modal-notifications');
    renderNotifications();
    // Ocultar badge al abrir el panel (marcar como vistas)
    const badge = document.getElementById('notif-badge');
    if (badge) badge.style.display = 'none';

    // Trackear apertura del panel
    if (state.authUser) {
      trackUserActivity(state.authUser.cedula, state.authUser.nombre, 'Abrir_Notificaciones');
    }
  };

  // Solicitar permiso de notificaciones nativas del navegador
  window.requestNotificationPermission = async function () {
    if (!('Notification' in window)) {
      alert('Tu navegador no soporta notificaciones del sistema.');
      return;
    }

    if (Notification.permission === 'denied') {
      alert('Las notificaciones están bloqueadas en la configuración del navegador. Actívalas allí y vuelve a intentarlo.');
      return;
    }

    try {
      const OneSignal = await window.mgmOneSignalReady;
      await OneSignal.User.PushSubscription.optIn();
      if (!OneSignal.User.PushSubscription.optedIn) {
        alert('No se pudo activar la suscripción a notificaciones. Inténtalo nuevamente.');
        return;
      }
      window.mgmOneSignalSubscribed = true;

      mgmConfetti.bell();
      openLoginModal();
      if (state.authUser) {
        registerDeviceForNotifs(state.authUser.cedula, state.authUser.nombre);
      }
    } catch (error) {
      console.error('[MGM Hub] Error al activar OneSignal:', error);
      alert('No se pudo activar OneSignal. Revisa tu conexión e inténtalo nuevamente.');
    }
  };

  // Disparar una notificación nativa del navegador/sistema
  function fireNativeNotif(title, body, targetUrl) {
    if (Notification.permission !== 'granted') return;
    const show = function () {
      if (window.mgmOneSignalSubscribed) return;
      try {
        const options = {
          body,
          icon: new URL('./icon-512.png', window.location.href).href,
          badge: new URL('./notification-badge.png', window.location.href).href,
          vibrate: [200, 100, 200],
          data: { url: targetUrl || '' }
        };

        // Service Worker notification (funciona en móvil como PWA)
        if (navigator.serviceWorker && navigator.serviceWorker.controller) {
          navigator.serviceWorker.ready.then(reg => {
            reg.showNotification(title, options);
          }).catch(() => {
            const notif = new Notification(title, options);
            if (targetUrl) {
              notif.onclick = () => { window.focus(); navigateTo(targetUrl); notif.close(); };
            }
          });
        } else {
          const notif = new Notification(title, options);
          if (targetUrl) {
            notif.onclick = () => { window.focus(); navigateTo(targetUrl); notif.close(); };
          }
        }
      } catch (e) { console.warn('Notif error:', e); }
    };

    if (window.mgmOneSignalReady) {
      window.mgmOneSignalReady.then(OneSignal => {
        window.mgmOneSignalSubscribed = Boolean(OneSignal.User.PushSubscription.optedIn);
        show();
      }).catch(error => {
        console.warn('[MGM Hub] OneSignal no disponible; usando notificación local.', error);
        show();
      });
    } else {
      show();
    }
  }

  // Registrar dispositivo en el Sheet de Tracking
  async function registerDeviceForNotifs(cedula, nombre) {
    trackUserActivity(cedula, nombre, 'dispositivo');
  }

  let notificationsRequestInFlight = false;

  // Consultar notificaciones del backend
  async function checkNotifications() {
    if (CFG.NOTIFS_GAS_URL === 'URL_TEMPORAL_PENDIENTE' || notificationsRequestInFlight) return;
    notificationsRequestInFlight = true;
    // Capturar token antes de la petición async
    const tokenSnapshot = state.sessionToken || 0;
    try {
      const cedula = state.authUser ? state.authUser.cedula : 'ANONIMO';
      const email = (state.authUser && state.authUser.email) ? state.authUser.email : '';
      const nombre = (state.authUser && state.authUser.nombre) ? state.authUser.nombre : '';
      const res = await fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'get_notifications', cedula, email, nombre })
      }).then(r => r.json());

      // ⚠️ GUARD: Si el usuario cerró sesión mientras esperaba la respuesta, descartar
      if (state.loggedOut || (state.sessionToken || 0) !== tokenSnapshot) {
        console.log('[MGM] Notificaciones descartadas: sesión cerrada durante la petición.');
        return;
      }

      if (res.success) {
        let hasChanged = false;

        // 1. Sincronizar IDs borrados en otros dispositivos
        if (Array.isArray(res.clearedIds)) {
          let newCleared = false;
          res.clearedIds.forEach(id => {
            const sId = String(id);
            if (!state.clearedNotifs.includes(sId)) {
              state.clearedNotifs.push(sId);
              newCleared = true;
            }
          });
          if (newCleared) {
            localStorage.setItem(K_CLEARED_NOTIFS, JSON.stringify(state.clearedNotifs));
          }
        }

        // 2. Sincronizar eliminaciones: descartar cualquier notificación local que esté en clearedNotifs
        // o que ya no exista en el servidor (salvo transacciones de puntos no borradas)
        const serverIds = Array.isArray(res.notifications) ? res.notifications.map(n => String(n.id)) : [];
        const originalLength = state.notifications.length;
        state.notifications = state.notifications.filter(localNotif => {
          const localId = String(localNotif.id);
          if (state.clearedNotifs.includes(localId)) return false;
          if (String(localNotif.title || '').trim() === 'Nuevos Puntos MGM!') return false;
          // Las notificaciones detalladas de transacciones se reconstruyen del historial
          // de puntos y no tienen una fila espejo en el backend de notificaciones.
          if (localId.startsWith('pts_')) return true;
          return serverIds.includes(localId);
        });

        if (state.notifications.length !== originalLength) {
          hasChanged = true;
        }

        // Agregar nuevas notificaciones o actualizar existentes
        res.notifications.forEach(rawN => {
          const rawTitle = String(rawN.title || rawN.titulo || '').trim();
          if (rawTitle === 'Nuevos Puntos MGM!') return;

          // Normalizar campos: el GAS puede devolver titulo/mensaje o title/body, y seccion/url/enlace/link
          // Si no viene fecha, la extraemos del timestamp embebido en el ID (ej: RMA-2026-0018-1726344000000)
          let parsedDate = rawN.date || rawN.fecha || '';
          if (parsedDate) {
            const d = new Date(parsedDate);
            if (!isNaN(d.getTime())) {
              const yyyy = d.getFullYear();
              const mm = String(d.getMonth() + 1).padStart(2, '0');
              const dd = String(d.getDate()).padStart(2, '0');
              const hh = String(d.getHours()).padStart(2, '0');
              const min = String(d.getMinutes()).padStart(2, '0');
              parsedDate = `${yyyy}-${mm}-${dd} ${hh}:${min}`;
            }
          } else {
            const tsMatch = String(rawN.id || '').match(/-(\d{10,13})$/);
            const d = tsMatch ? new Date(parseInt(tsMatch[1]).toString().length <= 10 ? parseInt(tsMatch[1]) * 1000 : parseInt(tsMatch[1])) : new Date();
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            const hh = String(d.getHours()).padStart(2, '0');
            const min = String(d.getMinutes()).padStart(2, '0');
            parsedDate = `${yyyy}-${mm}-${dd} ${hh}:${min}`;
          }
          const n = {
            id: rawN.id,
            title: rawN.title || rawN.titulo || '',
            body: rawN.body || rawN.mensaje || '',
            date: parsedDate,
            seccion: (rawN.seccion || rawN.enlace || rawN.url || rawN.link || '').trim(),
            url: (rawN.url || rawN.enlace || rawN.link || '').trim(),
            fecha_inicio: rawN.fecha_inicio || rawN.inicio || '',
            fecha_fin: rawN.fecha_fin || rawN.fin || rawN.expiracion || ''
          };

          const stringId = String(n.id);
          const alreadyExists = state.notifications.some(existing => String(existing.id) === stringId);
          const isCleared = state.clearedNotifs.includes(stringId);

          if (!alreadyExists && !isCleared) {
            state.notifications.unshift(n);
            hasChanged = true;

            // ── Verificar ventana de tiempo ANTES de disparar push/toast ──
            // Si fecha_inicio existe y aún no ha llegado, la notif queda en la
            // campanita pero NO se lanza al sistema operativo todavía.
            const nowMs = Date.now();
            let enVentana = true;
            if (n.fecha_inicio) {
              let fiStr = String(n.fecha_inicio).trim();
              // Soportar "YYYY-MM-DD HH:mm" y "DD/MM/YYYY HH:mm"
              if (fiStr.includes('/')) {
                const parts = fiStr.split(/[\/ :]/);
                // DD/MM/YYYY [HH:mm[:ss]]
                if (parts.length >= 3 && parts[0].length <= 2) {
                  const d = parts[0].padStart(2, '0');
                  const m = parts[1].padStart(2, '0');
                  const y = parts[2];
                  const hh = parts[3] ? parts[3].padStart(2, '0') : '00';
                  const mm = parts[4] ? parts[4].padStart(2, '0') : '00';
                  fiStr = `${y}-${m}-${d}T${hh}:${mm}:00`;
                }
              } else {
                // "YYYY-MM-DD HH:mm" → ISO
                fiStr = fiStr.replace(' ', 'T');
                if (fiStr.length === 10) fiStr += 'T00:00:00'; // solo fecha
              }
              const fi = new Date(fiStr);
              if (!isNaN(fi.getTime()) && nowMs < fi.getTime()) {
                enVentana = false; // Aún no es su hora
              }
            }
            if (n.fecha_fin) {
              let ffStr = String(n.fecha_fin).trim();
              if (ffStr.includes('/')) {
                const parts = ffStr.split(/[\/ :]/);
                if (parts.length >= 3 && parts[0].length <= 2) {
                  const d = parts[0].padStart(2, '0');
                  const m = parts[1].padStart(2, '0');
                  const y = parts[2];
                  const hh = parts[3] ? parts[3].padStart(2, '0') : '23';
                  const mm = parts[4] ? parts[4].padStart(2, '0') : '59';
                  ffStr = `${y}-${m}-${d}T${hh}:${mm}:59`;
                }
              } else {
                ffStr = ffStr.replace(' ', 'T');
                if (ffStr.length === 10) ffStr += 'T23:59:59';
              }
              const ff = new Date(ffStr);
              if (!isNaN(ff.getTime()) && nowMs > ff.getTime()) {
                enVentana = false; // Ya expiró
              }
            }

            // Solo disparar push nativo y toast si estamos dentro de la ventana
            // y nunca lo hemos disparado en este dispositivo
            if (enVentana && !state.seenNotifs.includes(stringId)) {
              state.seenNotifs.push(stringId);
              localStorage.setItem(K_SEEN_NOTIFS, JSON.stringify(state.seenNotifs));

              // Disparar notificación nativa del sistema
              fireNativeNotif(n.title || 'MGM', n.body || '', n.seccion || n.url || '');
              // Mostrar Toast visual en la app
              if (typeof showToast === 'function') {
                showToast(n.title || 'Nueva notificación de MGM', 'fa-solid fa-bell');
              }
            }
            // Si !enVentana: la notif ya está en state.notifications (campanita visible)
            // pero NO se disparó push. En la siguiente revisión periódica, cuando
            // llegue la fecha_inicio, entrará al bloque alreadyExists=true y NO
            // disparará push. Para capturar ese momento necesitamos el scheduler abajo.
          } else if (alreadyExists) {
            // Actualizar si hay cambios en el texto o destino
            const existingIdx = state.notifications.findIndex(existing => String(existing.id) === stringId);
            if (existingIdx !== -1) {
              const existingNotif = state.notifications[existingIdx];
              if (existingNotif.title !== n.title || existingNotif.body !== n.body || existingNotif.seccion !== n.seccion || existingNotif.url !== n.url) {
                state.notifications[existingIdx] = n;
                hasChanged = true;
              }
            }
          }
        });

        // Helper para parsear fechas robustamente (soporta YYYY-MM-DD, DD/MM/YYYY HH:mm, y fechas ISO)
        const parseDateRobust = (dateStr, isEnd) => {
          let str = String(dateStr || '').trim();
          if (!str) return null;
          // Separar parte de fecha de la hora si viene junto
          const spaceIdx = str.indexOf(' ');
          const hasTime = spaceIdx !== -1;
          const datePart = hasTime ? str.substring(0, spaceIdx) : str.split('T')[0];
          const timePart = hasTime ? str.substring(spaceIdx + 1) : (str.includes('T') ? str.substring(str.indexOf('T') + 1) : '');
          let normalDate = datePart;
          // Convertir DD/MM/YYYY → YYYY-MM-DD
          if (normalDate.includes('/')) {
            const parts = normalDate.split('/');
            if (parts.length === 3 && parts[0].length <= 2) {
              normalDate = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
            }
          }
          const timeStr = timePart || (isEnd ? '23:59:59' : '00:00:00');
          return new Date(`${normalDate}T${timeStr}`);
        };

        // ── Limpiar SOLO las que ya EXPIRARON (fecha_fin pasada) ──────────────
        // Las que aún NO han comenzado (fecha_inicio futura) se MANTIENEN en el
        // estado para que el scheduler pueda dispararlas en hora exacta.
        const todayForNotifs = new Date();
        const finalLength = state.notifications.length;
        state.notifications = state.notifications.filter(n => {
          if (n.fecha_fin) {
            const ff = parseDateRobust(n.fecha_fin, true);
            if (ff && !isNaN(ff.getTime()) && todayForNotifs > ff) return false; // Expirada
          }
          return true; // Activa o futura → mantener
        });

        if (state.notifications.length !== finalLength) {
          hasChanged = true;
        }

        // Ordenar: más recientes primero (por fecha parseada, fallback al ID)
        state.notifications.sort((a, b) => {
          const parseForSort = (d) => {
            if (!d) return 0;
            const parsed = new Date(String(d).replace(/^(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1'));
            return isNaN(parsed.getTime()) ? 0 : parsed.getTime();
          };
          return parseForSort(b.date) - parseForSort(a.date);
        });

        if (hasChanged) {
          localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
          updateNotifBadge();
          renderNotifications(); // Re-renderizar por si el panel está abierto
        }
      }
    } catch (e) {
      console.warn('[MGM Hub] Error al consultar notificaciones:', e);
    } finally {
      notificationsRequestInFlight = false;
    }
  }

  // Chequear notificaciones y puntos cada vez que el usuario vuelve a abrir la app (vuelve al tab)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      checkNotifications();
      if (state.authUser) autoLoadPuntosDashboard();
    }
  });

  // Consultar notificaciones periódicamente mientras la app está abierta.
  setInterval(() => {
    if (state.authUser && document.visibilityState === 'visible') {
      checkNotifications();
    }
  }, 60000);

  // Chequeo periódico en segundo plano cada 20 segundos si la app está visible
  setInterval(() => {
    if (state.authUser && document.visibilityState === 'visible') {
      autoLoadPuntosDashboard();
    }
  }, 20000);

  // ── Scheduler de notificaciones programadas (cada 60 segundos) ───────────────
  // Detecta notificaciones que acaban de entrar en su ventana de tiempo (fecha_inicio)
  // y dispara el push nativo exactamente en ese momento, sin importar si la app
  // estaba abierta cuando se descargó la notif del backend.
  setInterval(() => {
    if (!state.authUser) return;
    let cambio = false;
    state.notifications.forEach(n => {
      const stringId = String(n.id);
      // Si ya fue disparada anteriormente, no repetir
      if (state.seenNotifs.includes(stringId)) return;
      // Si no está en ventana todavía, no disparar
      if (!notifEnVentana(n)) return;
      // ¡Llegó su hora! Marcar como vista y disparar
      state.seenNotifs.push(stringId);
      localStorage.setItem(K_SEEN_NOTIFS, JSON.stringify(state.seenNotifs));
      fireNativeNotif(n.title || 'MGM', n.body || '', n.seccion || n.url || '');
      if (typeof showToast === 'function') {
        showToast(n.title || 'Nueva notificación de MGM', 'fa-solid fa-bell');
      }
      cambio = true;
    });
    if (cambio) {
      updateNotifBadge();
      renderNotifications();
    }
  }, 60000);

  // Helper compartido: verifica si una notif ya está en su ventana de tiempo activa
  function notifEnVentana(n) {
    const nowMs = Date.now();
    if (n.fecha_inicio) {
      let str = String(n.fecha_inicio).trim();
      if (str.includes('/')) {
        const parts = str.split(/[\/ :]/);
        if (parts.length >= 3 && parts[0].length <= 2) {
          str = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}T${parts[3] ? parts[3].padStart(2, '0') : '00'}:${parts[4] ? parts[4].padStart(2, '0') : '00'}:00`;
        }
      } else {
        str = str.replace(' ', 'T');
        if (str.length === 10) str += 'T00:00:00';
      }
      const fi = new Date(str);
      if (!isNaN(fi.getTime()) && nowMs < fi.getTime()) return false; // Aún no empieza
    }
    if (n.fecha_fin) {
      let str = String(n.fecha_fin).trim();
      if (str.includes('/')) {
        const parts = str.split(/[\/ :]/);
        if (parts.length >= 3 && parts[0].length <= 2) {
          str = `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}T${parts[3] ? parts[3].padStart(2, '0') : '23'}:${parts[4] ? parts[4].padStart(2, '0') : '59'}:59`;
        }
      } else {
        str = str.replace(' ', 'T');
        if (str.length === 10) str += 'T23:59:59';
      }
      const ff = new Date(str);
      if (!isNaN(ff.getTime()) && nowMs > ff.getTime()) return false; // Expirada
    }
    return true;
  }

  function getNotificationTargetSection(notification) {
    const section = String(notification.seccion || '').trim();
    if (section) return section;

    const rawUrl = String(notification.url || '').trim();
    if (!rawUrl) return '';
    try {
      const targetUrl = new URL(rawUrl, window.location.href);
      if (targetUrl.origin === window.location.origin) {
        const tab = targetUrl.searchParams.get('tab') || targetUrl.searchParams.get('seccion');
        if (tab) {
          const sub = targetUrl.searchParams.get('sub') || targetUrl.searchParams.get('id');
          return sub ? `${tab}:${sub}` : tab;
        }
      }
    } catch (error) {
      console.warn('[MGM Notificaciones] No se pudo interpretar la sección destino:', error);
    }
    return rawUrl;
  }

  // Actualizar el globito rojo de la campana (solo cuenta notifs en ventana de tiempo)
  function updateNotifBadge() {
    const badge = document.getElementById('notif-badge');
    if (!badge) return;
    const count = state.notifications.filter(n => notifEnVentana(n)).length;
    if (count > 0) {
      badge.textContent = count > 9 ? '9+' : String(count);
      badge.style.display = 'inline-flex';
    } else {
      badge.style.display = 'none';
    }

    // Actualizar burbujas de los iconos del home
    const counts = { puntos: 0, premios: 0, agenda: 0, misiones: 0, maestria: 0, promos: 0, rma: 0, rastreo: 0, magie: 0, toolbox: 0, fiesta: 0, 'resumen-anual': 0 };

    const notifsActivas = state.notifications.filter(n => notifEnVentana(n));
    notifsActivas.forEach(n => {
      let seccion = getNotificationTargetSection(n);
      const titleLower = (n.title || '').toLowerCase();
      const bodyLower = (n.body || '').toLowerCase();
      const combinedText = `${titleLower} ${bodyLower}`;
      const hasWord = (rx) => rx.test(combinedText);

      if (seccion.toLowerCase() === 'puntos:maestria') {
        seccion = 'maestria';
      }

      if (!seccion) {
        if (hasWord(/\b(maestr[ií]a|horas?\s+t[eé]cnicas?|horas?\s+de\s+experiencia|acreditaci[oó]n)\b/i)) seccion = 'maestria';
        else
        if (hasWord(/\b(rma|garant[ií]a|garantias|taller|reparaci[oó]n|reparar|equipo)\b/i)) seccion = 'rma';
        else if (hasWord(/\b(misi[oó]n(?:es)?|encuestas?|visitas?\s+diarias?)\b/i)) seccion = 'misiones';
        else if (hasWord(/\b(punto|puntos|cumplea[nñ]os|redim|canje|canjear|saldo|acredit|ajuste)\b/i)) seccion = 'puntos';
        else if (hasWord(/\b(promo|oferta|descuento|rebaja|remate)\b/i)) seccion = 'promos';
        else if (hasWord(/\b(evento|webinar|curso|capacitaci[oó]n|charla|certificaci[oó]n)\b/i)) seccion = 'agenda';
        else if (hasWord(/\b(magie|asistente|bot|ia|cotiza|cotizaci[oó]n)\b/i)) seccion = 'magie';
        else if (hasWord(/\b(toolbox|herramienta|c[aá]lculo|calculadora|ups|almacenamiento)\b/i)) seccion = 'toolbox';
        else if (hasWord(/\b(fiesta|radio|m[uú]sica|dj|mix)\b/i)) seccion = 'fiesta';
        else if (hasWord(/\b(rastreo|env[ií]o|paquete|despacho|entregado|bodega|transporte)\b/i)) seccion = 'rastreo';
      }

      const secBase = seccion.split(':')[0].toLowerCase();
      if (counts[secBase] !== undefined) {
        counts[secBase]++;
      } else if (hasWord(/\b(rastreo|env[ií]o|paquete|despacho|entregado|bodega|transporte)\b/i)) {
        counts.rastreo++;
      }
    });

    for (const [key, val] of Object.entries(counts)) {
      const b = document.getElementById('badge-home-' + key);
      if (b) {
        b.textContent = val > 9 ? '9+' : String(val);
        b.style.display = val > 0 ? 'flex' : 'none';
      }
    }
  }

  // Añadir notificación local (ej. Evaluación RMA)
  window.addLocalNotification = function (notif) {
    const stringId = String(notif.id);
    const alreadyExists = state.notifications.some(n => String(n.id) === stringId);
    if (!alreadyExists && !state.clearedNotifs.includes(stringId)) {
      state.notifications.unshift({
        id: notif.id,
        title: notif.title,
        body: notif.message,
        date: new Date().toISOString(),
        seccion: notif.seccion || '',
        url: ''
      });
      localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
      renderNotifications();
      updateNotifBadge();
    }
  };

  // Limpiar cola de mensajes (Borrar todos) — abre modal elegante
  window.clearNotifications = function () {
    if (state.notifications.length === 0) return;
    // Abre el modal de confirmación elegante (en lugar del confirm() nativo)
    openAppModal('modal-confirm-clear');
  };

  // Borrado individual de una sola notificación (una a la vez) con sincronización multidispositivo
  window.dismissNotification = function (notifId, e) {
    if (e && e.stopPropagation) {
      e.stopPropagation();
    }
    const stringId = String(notifId);

    // Remover del estado local
    state.notifications = state.notifications.filter(n => String(n.id) !== stringId);
    if (!state.clearedNotifs.includes(stringId)) {
      state.clearedNotifs.push(stringId);
    }
    localStorage.setItem(K_CLEARED_NOTIFS, JSON.stringify(state.clearedNotifs));
    localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
    renderNotifications();
    updateNotifBadge();

    // Sincronizar borrado con el backend para que los demás dispositivos no la muestren
    if (state.authUser && state.authUser.cedula &&
      CFG.NOTIFS_GAS_URL && CFG.NOTIFS_GAS_URL !== 'URL_TEMPORAL_PENDIENTE') {
      fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'clear_notifications',
          cedula: state.authUser.cedula,
          notifIds: [stringId]
        })
      }).catch(err => console.warn('[MGM] Error sincronizando borrado individual:', err));
    }
  };

  // Ejecuta el borrado masivo real (llamado desde el botón "Eliminar" del modal)
  window.confirmClearNotifications = function () {
    // Cerrar el modal de confirmación
    closeAppModal('modal-confirm-clear');

    // Filtrar solo las notificaciones activas para borrar
    const notifsActivas = state.notifications.filter(n => notifEnVentana(n));
    const idsToClear = notifsActivas.map(n => String(n.id));
    if (idsToClear.length === 0) return;

    // Guardar las IDs borradas localmente para que no vuelvan a aparecer del backend
    idsToClear.forEach(stringId => {
      if (!state.clearedNotifs.includes(stringId)) {
        state.clearedNotifs.push(stringId);
      }
    });
    localStorage.setItem(K_CLEARED_NOTIFS, JSON.stringify(state.clearedNotifs));

    // Mantener en el estado solo las notificaciones programadas a futuro (no activas aún)
    state.notifications = state.notifications.filter(n => !notifEnVentana(n));
    localStorage.setItem(K_NOTIFS, JSON.stringify(state.notifications));
    renderNotifications();
    updateNotifBadge();

    // Sincronizar borrado masivo con el backend para que otros dispositivos no vean estas notificaciones
    if (state.authUser && state.authUser.cedula &&
      CFG.NOTIFS_GAS_URL && CFG.NOTIFS_GAS_URL !== 'URL_TEMPORAL_PENDIENTE') {
      fetch(CFG.NOTIFS_GAS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({
          action: 'clear_notifications',
          cedula: state.authUser.cedula,
          notifIds: idsToClear
        })
      }).catch(err => console.warn('[MGM] No se pudo sincronizar borrado masivo de notificaciones:', err));
    }
  };

  // Manejador centralizado y seguro para el clic en notificaciones
  window.handleNotificationClick = function (notifId) {
    const notif = state.notifications.find(item => String(item.id) === String(notifId));
    if (!notif) return;

    // Notificación de cumpleaños → abrir modal especial con confeti
    if (notif.type === 'bday' || String(notifId).startsWith('bday_')) {
      closeAppModal('modal-notifications');
      if (typeof window.showBirthdayModal === 'function') window.showBirthdayModal(notif.isSundayMoved);
      if (state.authUser) trackUserActivity(state.authUser.cedula, state.authUser.nombre, 'Click_Notificacion: Cumpleaños');
      return;
    }

    const target = (notif.seccion || notif.url || '').trim();
    if (target) {
      closeAppModal('modal-notifications');
      if (state.authUser) trackUserActivity(state.authUser.cedula, state.authUser.nombre, 'Click_Notificacion: ' + target);
      navigateTo(target);
    }

  };

  // Modal de cumpleaños: mensaje personalizado + confeti
  window.showBirthdayModal = function (isSundayMoved) {
    const textEl = document.getElementById('modal-birthday-text');
    if (textEl) {
      textEl.innerHTML = isSundayMoved
        ? 'Como tu cumpleaños cayó domingo, <strong>¡hoy lunes es tu día especial!</strong> Tienes un <strong>10% de descuento en todas tus compras hoy</strong> en nuestras sucursales de MGM.'
        : '¡Hoy es tu día especial! Queremos celebrarlo contigo otorgándote un <strong>10% de descuento en todas tus compras hoy</strong> en nuestras sucursales de MGM.';
    }
    openAppModal('modal-birthday');
    setTimeout(() => { if (typeof mgmConfetti !== 'undefined' && mgmConfetti.birthday) mgmConfetti.birthday(); }, 400);
  };

  // Renderizar la lista de notificaciones en el panel
  function renderNotifications() {
    const list = document.getElementById('notif-list');
    if (!list) return;

    // Solo mostrar notificaciones dentro de su ventana de tiempo activa
    const visibles = state.notifications.filter(n => notifEnVentana(n));

    if (visibles.length === 0) {
      list.innerHTML = `
        <div style="text-align:center; padding:40px 20px;">
          <div style="font-size:40px; margin-bottom:12px;">✅</div>
          <div style="font-size:15px; font-weight:800; color:var(--text-dark); margin-bottom:8px;">¡Estás al día!</div>
          <div style="font-size:13px; color:var(--text-muted); line-height:1.7;">
            No tienes notificaciones pendientes.<br>
            Aquí aparecerán promociones exclusivas,<br>alertas de puntos y mensajes de MGM.
          </div>
        </div>`;
      return;
    }

    // Configuración visual por sección destino
    const SECC_CFG = {
      'resumen-anual': { icon: 'fa-chart-pie', color: '#4f46e5', badgeText: '✨ Resumen anual', badgeBg: '#e0e7ff', badgeTxt: '#4338ca' },
      maestria: { icon: 'fa-award', color: '#d97706', badgeText: '🎖️ Maestría', badgeBg: '#fef3c7', badgeTxt: '#b45309' },
      rastreo: { icon: 'fa-box-open', color: '#0284c7', badgeText: '📦 Rastreo', badgeBg: '#e0f2fe', badgeTxt: '#0369a1' },
      magie: { icon: 'fa-robot', color: '#8b5cf6', badgeText: '🤖 Magie IA', badgeBg: '#ede9fe', badgeTxt: '#6d28d9' },
      toolbox: { icon: 'fa-toolbox', color: '#4f46e5', badgeText: '🧰 Toolbox', badgeBg: '#e0e7ff', badgeTxt: '#3730a3' },
      fiesta: { icon: 'fa-music', color: '#f59e0b', badgeText: '📻 Fiesta', badgeBg: '#fef3c7', badgeTxt: '#b45309' },
      puntos: { icon: 'fa-star', color: '#f59e0b', badgeText: '⭐ Puntos', badgeBg: '#fef3c7', badgeTxt: '#b45309' },
      splash: { icon: 'fa-image', color: '#7c3aed', badgeText: '🖼️ Campaña MGM', badgeBg: '#ede9fe', badgeTxt: '#6d28d9' },
      premios: { icon: 'fa-gift', color: '#10b981', badgeText: '🎁 Premios', badgeBg: '#d1fae5', badgeTxt: '#065f46' },
      agenda: { icon: 'fa-calendar-days', color: '#6366f1', badgeText: '📅 Agenda', badgeBg: '#ede9fe', badgeTxt: '#5b21b6' },
      misiones: { icon: 'fa-bullseye', color: '#d97706', badgeText: '🎯 Misiones', badgeBg: '#fef3c7', badgeTxt: '#b45309' },
      promos: { icon: 'fa-fire', color: '#ef4444', badgeText: '🔥 Promo', badgeBg: '#fee2e2', badgeTxt: '#b91c1c' },
      rma: { icon: 'fa-screwdriver-wrench', color: '#0f766e', badgeText: '🔧 Mi RMA', badgeBg: '#ccfbf1', badgeTxt: '#0f766e' },
      external: { icon: 'fa-arrow-up-right-from-square', color: '#005bbb', badgeText: '🌐 MGM Web ↗', badgeBg: '#e8f1ff', badgeTxt: '#005bbb' },
      default: { icon: 'fa-circle-info', color: '#0ea5e9', badgeText: null, badgeBg: null, badgeTxt: null }
    };

    list.innerHTML = visibles.map(n => {
      // Usar campo seccion o url del backend; fallback: inferir por contenido
      let seccion = getNotificationTargetSection(n);
      const titleLower = (n.title || '').toLowerCase();
      const bodyLower = (n.body || '').toLowerCase();
      const combinedText = `${titleLower} ${bodyLower}`;

      // Helper para comprobar palabras completas de forma segura
      const hasWord = (rx) => rx.test(combinedText);

      // Si no viene sección del backend, inferirla por palabras clave
      if (seccion.toLowerCase() === 'puntos:maestria') {
        seccion = 'maestria';
      }
      if (/^(misi[oó]n|misiones)$/i.test(seccion)) {
        seccion = 'misiones';
      }

      if (!seccion) {
        if (hasWord(/\b(maestr[ií]a|horas?\s+t[eé]cnicas?|horas?\s+de\s+experiencia|acreditaci[oó]n)\b/i)) {
          seccion = 'maestria';
        } else if (hasWord(/\b(misi[oó]n(?:es)?|constancia|visita\s+diaria|registro\s+diario|punto\s+diario|reclama\s+tu\s+punto)\b/i)) {
          seccion = 'misiones';
        } else
        if (hasWord(/\b(rma|garant[ií]a|garantias|taller|reparaci[oó]n|reparar|equipo)\b/i)) {
          seccion = 'rma';
        } else if (hasWord(/\b(premio|premios|beneficio(?:s)?\s+por\s+puntos|puntos\s+para\s+canjear|catalogo\s+de\s+premios|canje(?:s)?\s+de\s+premio|redimi[oa]s?\s+un\s+premio)\b/i)) {
          seccion = 'premios';
          seccion = 'puntos:cuenta';
        } else if (hasWord(/\b(promo|oferta|descuento|rebaja|remate)\b/i)) {
          seccion = 'promos';
        } else if (hasWord(/\b(evento|webinar|curso|capacitaci[oó]n|charla|certificaci[oó]n)\b/i)) {
          seccion = 'agenda';
        } else if (hasWord(/\b(rastreo|env[ií]o|paquete|despacho|entregado|bodega|transporte)\b/i)) {
          seccion = 'rastreo';
        } else if (hasWord(/\b(magie|asistente|bot|ia|cotiza|cotizaci[oó]n)\b/i)) {
          seccion = 'magie';
        } else if (hasWord(/\b(toolbox|herramienta|c[aá]lculo|calculadora|ups|almacenamiento)\b/i)) {
          seccion = 'toolbox';
        } else if (hasWord(/\b(fiesta|radio|m[uú]sica|dj|mix)\b/i)) {
          seccion = 'fiesta';
        }
      }

      const isExternal = isExternalUrl(seccion);
      const tab = isExternal ? 'external' : seccion.split(':')[0].toLowerCase();
      const baseCfg = SECC_CFG[tab] || SECC_CFG.default;

      // Icono y badge base
      let itemIcon = n.icon || baseCfg.icon;
      let itemColor = n.iconColor || baseCfg.color;
      let itemBadgeText = n.badgeText || baseCfg.badgeText;
      let itemBadgeBg = n.badgeBg || baseCfg.badgeBg;
      let itemBadgeTxt = n.badgeTxt || baseCfg.badgeTxt;

      if (isExternal) {
        const lowerSec = seccion.toLowerCase();
        if (lowerSec.includes('wa.me') || lowerSec.includes('whatsapp')) {
          itemIcon = 'fa-brands fa-whatsapp';
          itemColor = '#22c55e';
          itemBadgeText = '💬 WhatsApp ↗';
          itemBadgeBg = '#dcfce7';
          itemBadgeTxt = '#15803d';
        } else if (lowerSec.includes('meet.google') || lowerSec.includes('zoom.us') || lowerSec.includes('teams.live')) {
          itemIcon = 'fa-video';
          itemColor = '#0284c7';
          itemBadgeText = '📹 Reunión ↗';
          itemBadgeBg = '#e0f2fe';
          itemBadgeTxt = '#0369a1';
        } else if (lowerSec.includes('odoo') || lowerSec.includes('mgm') || seccion.startsWith('/')) {
          itemIcon = 'fa-arrow-up-right-from-square';
          itemColor = '#005bbb';
          itemBadgeText = '🌐 MGM Web ↗';
          itemBadgeBg = '#e8f1ff';
          itemBadgeTxt = '#005bbb';
        } else {
          itemIcon = 'fa-arrow-up-right-from-square';
          itemColor = '#0ea5e9';
          itemBadgeText = '🌐 Ver enlace ↗';
          itemBadgeBg = '#f0f9ff';
          itemBadgeTxt = '#0284c7';
        }
      } else if (!n.badgeText) {
        // Refinar insignia y estilo visual según el tipo específico de evento/alerta interna

        // 1. Registro diario y constancia de Misiones
        if (tab === 'misiones' || hasWord(/\b(misi[oó]n(?:es)?|constancia|visita\s+diaria|registro\s+diario|punto\s+diario|reclama\s+tu\s+punto)\b/i)) {
          itemIcon = 'fa-bullseye';
          itemColor = '#d97706';
          itemBadgeText = '🎯 Misiones';
          itemBadgeBg = '#fef3c7';
          itemBadgeTxt = '#b45309';
        }
        // 2. RMA / Garantías / Taller técnico
        else if (tab === 'rma' || hasWord(/\b(rma|garant[ií]a|garantias|taller\s+rma|taller|reparaci[oó]n)\b/i)) {
          itemIcon = 'fa-screwdriver-wrench';
          itemColor = '#0f766e';
          itemBadgeText = '🔧 Mi RMA';
          itemBadgeBg = '#ccfbf1';
          itemBadgeTxt = '#0f766e';
        }
        // 3. Premios y canjes por puntos
        else if (tab === 'premios' || hasWord(/\b(premio|premios|redim|canje|canjeado|canjeaste|canjear|recompensa|beneficio(?:s)?\s+por\s+puntos|puntos\s+para\s+canjear)\b/i)) {
          itemIcon = 'fa-gift';
          itemColor = '#10b981';
          itemBadgeText = '🎁 Premios';
          itemBadgeBg = '#d1fae5';
          itemBadgeTxt = '#065f46';
        }
        // 4. Devolución de mercadería / Nota de crédito comercial (\bnc\b como palabra entera, ¡NUNCA .includes('nc')!)
        else if (hasWord(/\b(devoluci[oó]n|devoluciones|nota(?:s)? de cr[eé]dito|\bnc\b)\b/i)) {
          itemIcon = 'fa-file-invoice-dollar';
          itemColor = '#ef4444';
          itemBadgeText = '📋 Devolución';
          itemBadgeBg = '#fee2e2';
          itemBadgeTxt = '#991b1b';
        }
        // 5. Ajustes de saldo de puntos
        else if (hasWord(/\b(ajuste|ajustes)\b/i)) {
          const isFavor = hasWord(/\b(favor|acredit|bono|\(\+\))\b/i);
          itemIcon = isFavor ? 'fa-award' : 'fa-sliders';
          itemColor = isFavor ? '#8b5cf6' : '#f59e0b';
          itemBadgeText = isFavor ? '✨ Ajuste (+)' : '⚠️ Ajuste (-)';
          itemBadgeBg = isFavor ? '#ede9fe' : '#fef3c7';
          itemBadgeTxt = isFavor ? '#5b21b6' : '#92400e';
        }
        // 6. Cumpleaños del cliente
        else if (hasWord(/\b(cumplea[nñ]os|aniversario)\b/i)) {
          itemIcon = 'fa-cake-candles';
          itemColor = '#ec4899';
          itemBadgeText = '🎂 Cumpleaños';
          itemBadgeBg = '#fce7f3';
          itemBadgeTxt = '#9d174d';
        }
        // 7. Bienvenida a MGM Hub
        else if (hasWord(/\b(bienvenid[oa]s?)\b/i)) {
          itemIcon = 'fa-hand-peace';
          itemColor = '#6366f1';
          itemBadgeText = '🎉 Bienvenida';
          itemBadgeBg = '#e0e7ff';
          itemBadgeTxt = '#4338ca';
        }
        // 8. Cursos y capacitaciones
        else if (hasWord(/\b(curso|cursos|capacitaci[oó]n|capacitaciones|certificaci[oó]n|webinar)\b/i)) {
          itemIcon = 'fa-graduation-cap';
          itemColor = '#005bbb';
          itemBadgeText = '🎓 Capacitación';
          itemBadgeBg = '#e8f1ff';
          itemBadgeTxt = '#005bbb';
        }
        // 9. Puntos de Maestría y Horas Técnicas
        else if (tab === 'maestria' || hasWord(/\b(maestr[ií]a|horas?\s+t[eé]cnicas?|horas?\s+de\s+experiencia|acreditaci[oó]n)\b/i)) {
          itemIcon = 'fa-award';
          itemColor = '#d97706';
          itemBadgeText = '🎖️ Maestría';
          itemBadgeBg = '#fef3c7';
          itemBadgeTxt = '#b45309';
        }
      }

      const isBirthdayNotif = n.type === 'bday' || String(n.id).startsWith('bday_');
      const isClickable = !!seccion || isBirthdayNotif;
      const safeId = String(n.id).replace(/'/g, "\\'");

      const clickAttr = isClickable
        ? `onclick="handleNotificationClick('${safeId}')" style="cursor:pointer;"`
        : '';

      const hoverIn = `this.style.boxShadow='0 4px 14px rgba(0,33,74,0.13)'; ${isClickable ? "this.style.transform='translateY(-1px)';" : ''}`;
      const hoverOut = `this.style.boxShadow='0 2px 6px rgba(0,33,74,0.05)'; this.style.transform='translateY(0)';`;

      const iconClass = itemIcon.includes('fa-') && !itemIcon.includes('fa-solid') && !itemIcon.includes('fa-brands') && !itemIcon.includes('fa-regular')
        ? `fa-solid ${itemIcon}`
        : itemIcon;

      return `
      <div ${clickAttr}
        style="position:relative; background:var(--bg-surface); border:1px solid var(--border-light); border-radius:12px; padding:14px; margin-bottom:10px; box-shadow:var(--shadow-xs); transition: box-shadow 0.2s, transform 0.2s;"
        onmouseover="${hoverIn}" onmouseout="${hoverOut}">
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
          <i class="${iconClass}" style="color:${itemColor}; font-size:14px;"></i>
          <div style="font-size:14px; font-weight:800; color:var(--text-dark); flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis;">${n.title || 'Sin Título'}</div>
          ${itemBadgeText ? `<span style="font-size:10px; background:${itemBadgeBg}; color:${itemBadgeTxt}; padding:2px 7px; border-radius:20px; font-weight:700; white-space:nowrap;">${itemBadgeText}</span>` : ''}
          <button type="button" onclick="dismissNotification('${safeId}', event)" title="Eliminar notificación"
            style="background:none; border:none; color:var(--text-subtle); cursor:pointer; padding:3px 6px; border-radius:6px; font-size:13px; display:inline-flex; align-items:center; justify-content:center; transition:color 0.15s, background 0.15s; margin-left:4px;"
            onmouseover="this.style.color='#ef4444'; this.style.background='rgba(239,68,68,0.1)';"
            onmouseout="this.style.color='var(--text-subtle)'; this.style.background='none';">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div style="font-size:13px; color:var(--text-muted); line-height:1.5;">${n.body || ''}</div>
        <div style="font-size:11px; color:var(--text-subtle); margin-top:8px; text-align:right;">${n.date || ''}</div>
      </div>`;
    }).join('');
  }

  // ══════════════════════════════════════════════════════════════════════════════
  // INIT — ARRANCA LA APP MGM HUB
  // ══════════════════════════════════════════════════════════════════════════════

  async function init() {
    loadMgmHubFeatureConfig();
    initMgmLogoEasterEgg();
    initMaggyBubble();

    const urlParams = new URLSearchParams(window.location.search);
    const refParam = urlParams.get('ref');
    const deepTab = urlParams.get('tab');
    const deepSub = urlParams.get('sub') || urlParams.get('id');
    const deepEmail = urlParams.get('email') || '';

    // ── Verificar expiración de sesión por inactividad (30 días) ─────────────
    if (state.authUser) {
      const lastActivity = parseInt(localStorage.getItem(K_LAST_ACTIVITY) || '0');
      const ahora = Date.now();
      if (lastActivity && (ahora - lastActivity) > SESSION_MAX_MS) {
        // Sesión expirada: limpiar silenciosamente
        console.log('[MGM Hub] Sesión expirada por inactividad (30 días). Cerrando...');
        state.sessionToken = (state.sessionToken || 0) + 1;
        state.loggedOut = true;
        state.authUser = null;
        localStorage.removeItem(K_AUTH);
        localStorage.removeItem(K_NOTIFS);
        localStorage.removeItem(K_CLEARED_NOTIFS);
        localStorage.removeItem(K_SEEN_NOTIFS);
        localStorage.removeItem(K_MY_COURSES);
        localStorage.removeItem(K_LAST_ACTIVITY);
        state.notifications = [];
        state.clearedNotifs = [];
        state.myCourses = [];
        renderMissionsAccess();
      } else {
        // Sesión válida: actualizar timestamp de última actividad
        localStorage.setItem(K_LAST_ACTIVITY, String(ahora));
      }
    }
    showMgmEntryGreeting(state.authUser);

    // Capturar código de referido de URL si existe
    if (refParam) {
      try {
        sessionStorage.setItem('mgm_ref_code', refParam);
      } catch (e) { console.error('Error saving ref code', e); }
      // Navegar a registro si no hay sesión activa
      if (!state.authUser) {
        navigateTo('puntos:registro');
      } else {
        switchMainTab('home');
      }
    } else if (!deepTab) {
      switchMainTab('home');
    }

    // Inicializar estado de UI autenticación
    updateHeaderUserIcon();
    updateHomeAuthBanner();
    updatePuntosAuthViews();

    // Si el usuario está autenticado, registrar visita en tracking sheet y refrescar puntos
    if (state.authUser) {
      trackUserActivity(state.authUser.cedula, state.authUser.nombre, 'app_open');
      syncOneSignalIdentity(state.authUser.oneSignalExternalId);
      autoLoadPuntosDashboard();
      loadMyCourses();
      // Siempre sincronizar foto de perfil desde el backend (multi-dispositivo)
      syncUserAvatarFromBackend(state.authUser.cedula);
    } else {
      renderMyCourses();
    }

    // Actualizar badge visual con las locales
    updateNotifBadge();

    // Consultar nuevas notificaciones
    checkNotifications();

    const homeDataLoads = [
      loadHomePromos(),
      loadHomeRewards(),
      loadHomeNextEvent(),
      loadHomeCardsOrder()          // ← Orden de tarjetas desde Sheet "Utilidades"
    ];
    Promise.allSettled(homeDataLoads).then(results => {
      results.forEach((result, index) => {
        if (result.status === 'rejected') {
          console.warn(`[MGM Hub] No se pudo completar la carga de inicio #${index + 1}:`, result.reason);
        }
      });
    });

    if (!deepTab) checkAndShowSplash();

    // ── DEEP LINK: Leer parámetros de URL al arrancar la app ──────────────────────
    // Ejemplos: ?tab=puntos&sub=registro | ?tab=agenda&id=EV001 | ?tab=misiones | ?tab=promos&id=P001
    // QR RMA:   ?tab=rma&sub=RMA-2026-0001&email=cliente@email.com
    // Modo Fiesta: ?tab=party
    if (deepTab) {
      // Si hay email en la URL (viene del QR), guardarlo para que navigateTo lo use
      if (deepEmail) window._pendingRmaEmail = deepEmail;
      const section = deepSub ? `${deepTab}:${deepSub}` : deepTab;
      if (typeof window.showMgmLoader === 'function') window.showMgmLoader('Cargando sección...');
      navigateTo(section);
      history.replaceState({}, document.title, window.location.pathname);
      initializeAppBackNavigation();
      if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
    } else {
      initializeAppBackNavigation();
    }

    // ── SERVICE WORKER: Escuchar mensajes de navegación desde notificaciones ─
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', event => {
        if (event.data && event.data.type === 'NAVIGATE_TO' && event.data.seccion) {
          navigateTo(event.data.seccion);
        }
      });
    }
  }


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

/* ==========================================================================
   MÓDULO RMA — CONSULTA DE GARANTÍA (Global, fuera del IIFE principal)
   Endpoint: mismo GAS de Notificaciones (action=get_rma)
   ========================================================================== */
(function () {
  'use strict';

  // URL del backend — usa el mismo GAS de Notificaciones
  const RMA_GAS_URL = window.CFG.RMA_GAS_URL;

  // Mapa de estados → { clase CSS, icono, progreso % }
  const ESTADO_MAP = {
    'recibido': { cls: 'recibido', icon: 'fa-inbox', progress: 15, label: 'Recibido' },
    'en diagnóstico': { cls: 'diagnostico', icon: 'fa-microscope', progress: 35, label: 'En Diagnóstico' },
    'en diagnóstico': { cls: 'diagnostico', icon: 'fa-microscope', progress: 35, label: 'En Diagnóstico' },
    'en diagnostico': { cls: 'diagnostico', icon: 'fa-microscope', progress: 35, label: 'En Diagnóstico' },
    'en reparación': { cls: 'reparacion', icon: 'fa-screwdriver-wrench', progress: 55, label: 'En Reparación' },
    'en reparacion': { cls: 'reparacion', icon: 'fa-screwdriver-wrench', progress: 55, label: 'En Reparación' },
    'espera de repuesto': { cls: 'espera-repuesto', icon: 'fa-clock', progress: 50, label: 'Espera Repuesto' },
    'listo para retirar': { cls: 'listo', icon: 'fa-circle-check', progress: 90, label: 'Listo para Retirar' },
    'entregado': { cls: 'entregado', icon: 'fa-check-double', progress: 100, label: 'Entregado' },
    'sin garantía': { cls: 'sin-garantia', icon: 'fa-triangle-exclamation', progress: 0, label: 'Sin Garantía' },
    'sin garantia': { cls: 'sin-garantia', icon: 'fa-triangle-exclamation', progress: 0, label: 'Sin Garantía' },
  };

  function getEstadoInfo(rawEstado) {
    if (!rawEstado) return { cls: 'default', icon: 'fa-circle-question', progress: 0, label: rawEstado || 'Desconocido' };
    const key = rawEstado.trim().toLowerCase();
    return ESTADO_MAP[key] || { cls: 'default', icon: 'fa-circle-question', progress: 20, label: rawEstado };
  }

  function rmaSetLoading(on) {
    const btn = document.getElementById('rma-search-btn');
    if (!btn) return;
    btn.disabled = on;
    btn.innerHTML = on
      ? '<i class="fa-solid fa-spinner fa-spin"></i><span>Consultando...</span>'
      : '<i class="fa-solid fa-search"></i><span>Consultar Estado</span>';
  }

  function rmaShowError(msg) {
    const el = document.getElementById('rma-error-msg');
    if (!el) return;
    el.textContent = msg;
    el.style.display = 'block';
  }

  function rmaHideError() {
    const el = document.getElementById('rma-error-msg');
    if (el) el.style.display = 'none';
  }

  function buildRmaCard(item) {
    const estado = getEstadoInfo(item.estado);
    const fechaIngreso = item.fecha_ingreso || item.fecha || '—';
    const modelo = item.modelo || item.producto || item.equipo || '—';
    const serial = item.serial || item.numero_serie || item.serie || '';
    const falla = item.falla || item.descripcion || '—';
    const tecnico = item.tecnico || item.responsable || '—';
    const rmaNum = item.rma || item.numero_rma || item.id || '';

    return `
      <div class="rma-card">
        <div class="rma-card-header">
          <div class="rma-card-icon">
            <i class="fa-solid ${estado.icon}"></i>
          </div>
          <div style="flex:1; min-width:0;">
            <div class="rma-card-model" title="${modelo}">${modelo}</div>
            ${serial ? `<div class="rma-card-serial">S/N: ${serial}</div>` : ''}
            ${rmaNum ? `<div class="rma-card-serial">RMA #${rmaNum}</div>` : ''}
          </div>
          <span class="rma-badge ${estado.cls}">
            <i class="fa-solid ${estado.icon}" style="font-size:10px;"></i>
            ${estado.label}
          </span>
        </div>
        <div class="rma-tracker">
          <div class="rma-tracker-progress" style="width:${Math.min(estado.progress, 100)}%;"></div>
          <div class="rma-step ${estado.progress >= 15 ? 'completed' : ''} ${estado.progress === 15 ? 'active' : ''}">
            <div class="rma-step-icon"><i class="fa-solid fa-inbox"></i></div>
            <div class="rma-step-label">Recibido</div>
          </div>
          <div class="rma-step ${estado.progress >= 35 ? 'completed' : ''} ${estado.progress === 35 ? 'active' : ''}">
            <div class="rma-step-icon"><i class="fa-solid fa-microscope"></i></div>
            <div class="rma-step-label">Diagnóstico</div>
          </div>
          <div class="rma-step ${estado.progress >= 50 ? 'completed' : ''} ${estado.progress === 50 || estado.progress === 55 ? 'active' : ''}">
            <div class="rma-step-icon"><i class="fa-solid fa-screwdriver-wrench"></i></div>
            <div class="rma-step-label">Reparación</div>
          </div>
          <div class="rma-step ${estado.progress >= 90 ? 'completed' : ''} ${estado.progress === 90 || estado.progress === 100 ? 'active' : ''}">
            <div class="rma-step-icon"><i class="fa-solid fa-check-double"></i></div>
            <div class="rma-step-label">Finalizado</div>
          </div>
        </div>
        <div class="rma-card-body">
          <div class="rma-info-row">
            <span class="rma-info-label"><i class="fa-solid fa-calendar-day" style="margin-right:5px;color:#4F46E5;"></i>Ingreso</span>
            <span class="rma-info-value">${fechaIngreso}</span>
          </div>
          <div class="rma-info-row">
            <span class="rma-info-label"><i class="fa-solid fa-comment-dots" style="margin-right:5px;color:#4F46E5;"></i>Falla</span>
            <span class="rma-info-value" style="white-space:normal;line-height:1.4;">${falla}</span>
          </div>
          ${tecnico !== '—' ? `
          <div class="rma-info-row">
            <span class="rma-info-label"><i class="fa-solid fa-user-gear" style="margin-right:5px;color:#4F46E5;"></i>Técnico</span>
            <span class="rma-info-value">${tecnico}</span>
          </div>` : ''}
        </div>
      </div>`;
  }

  window.buscarRMA = function () {
    const input = document.getElementById('rma-cedula-input');
    if (!input) return;
    const cedula = input.value.trim();
    if (!cedula) {
      rmaShowError('Por favor ingresa tu cédula o RUC.');
      return;
    }
    rmaHideError();
    rmaSetLoading(true);
    if (typeof window.showMgmLoader === 'function') window.showMgmLoader('Consultando equipo...');

    const url = `${RMA_GAS_URL}?action=get_rma&cedula=${encodeURIComponent(cedula)}`;

    // Mostrar spinner provisional mientras carga
    const resultSection = document.getElementById('rma-result-section');
    const searchCard = document.querySelector('.rma-search-card');
    const cardsList = document.getElementById('rma-cards-list');
    const resultSub = document.getElementById('rma-result-sub');

    if (cardsList) cardsList.innerHTML = '<div class="rma-spinner">Consultando base de datos...</div>';
    if (resultSection) resultSection.style.display = 'block';

    fetch(url)
      .then(r => r.json())
      .then(data => {
        if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
        rmaSetLoading(false);

        // Normalizar respuesta — admite { data: [...] } o array directo
        let items = Array.isArray(data) ? data : (data.data || data.rmas || data.result || []);

        if (!items.length) {
          if (cardsList) cardsList.innerHTML = `
            <div style="text-align:center;padding:30px 16px;">
              <i class="fa-solid fa-box-open" style="font-size:40px;color:#e0e7ff;margin-bottom:14px;display:block;"></i>
              <div style="font-size:14px;font-weight:700;color:var(--text-dark);margin-bottom:6px;">Sin equipos en servicio</div>
              <div style="font-size:12px;color:var(--text-muted);">No encontramos RMAs activos para <strong>${cedula}</strong>.<br>Si crees que es un error, contáctanos por WhatsApp.</div>
            </div>`;
          if (resultSub) resultSub.textContent = `Cédula: ${cedula}`;
          if (searchCard) searchCard.style.display = 'none';
          return;
        }

        if (searchCard) searchCard.style.display = 'none';
        if (resultSub) resultSub.textContent = `${items.length} equipo${items.length !== 1 ? 's' : ''} encontrado${items.length !== 1 ? 's' : ''} para ${cedula}`;
        if (cardsList) cardsList.innerHTML = items.map(buildRmaCard).join('');
      })
      .catch(err => {
        if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
        rmaSetLoading(false);
        console.error('[RMA]', err);
        if (resultSection) resultSection.style.display = 'none';
        rmaShowError('No se pudo conectar al servidor. Verifica tu conexión e intenta de nuevo.');
      });
  };

  window.rmaVolverBusqueda = function () {
    const resultSection = document.getElementById('rma-result-section');
    const searchCard = document.querySelector('.rma-search-card');
    const cardsList = document.getElementById('rma-cards-list');
    const input = document.getElementById('rma-cedula-input');

    if (resultSection) resultSection.style.display = 'none';
    if (searchCard) searchCard.style.display = 'flex';
    if (cardsList) cardsList.innerHTML = '';
    if (input) { input.value = ''; input.focus(); }
    rmaHideError();
  };

  // Permitir buscar con Enter
  document.addEventListener('DOMContentLoaded', function () {
    const input = document.getElementById('rma-cedula-input');
    if (input) {
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') window.buscarRMA();
      });
    }
  });

})();

// ══════════════════════════════════════════════════════════════════════════════
// MÓDULO: CALCULADORA DE ALMACENAMIENTO CCTV
// Se inicializa cuando el usuario navega a la vista toolbox:calculadora-almacenamiento
// ══════════════════════════════════════════════════════════════════════════════
(function () {
  'use strict';

  // URL del Apps Script que devuelve discos del inventario MGM
  const STORAGE_CALC_GAS = "https://script.google.com/macros/s/AKfycbwwSvsAwud-fzGHdr9ylMLaU24unDUE9ixcK1D0lPFVT9PVbgp6vEn0UkaQgZn5Bp4vpQ/exec";

  // Tabla de bitrates base (kbps) por resolución y codec (cámaras IP)
  const bitrateTable = {
    digital: {
      "720": { h264: 2048, h265: 1536, h265p: 1024, mjpeg: 8000 },
      "1080": { h264: 4096, h265: 3072, h265p: 2048, mjpeg: 16000 },
      "3000": { h264: 6144, h265: 4608, h265p: 3072, mjpeg: 24000 },
      "4000": { h264: 8192, h265: 6144, h265p: 4096, mjpeg: 32000 },
      "5000": { h264: 10240, h265: 7168, h265p: 5120, mjpeg: 40000 },
      "8000": { h264: 16384, h265: 10240, h265p: 8192, mjpeg: 64000 },
      "12000": { h264: 24576, h265: 16384, h265p: 12288, mjpeg: 96000 }
    },
    analog: {
      "720p": 2048, "1080p": 3072, "4MP": 5120, "5MP": 6144, "4K": 8192
    }
  };

  // Factores de modo de grabación (porcentaje del tiempo activo)
  const modeFactors = {
    continuous: 1,
    motion: 0.35,
    events: 0.15,
    work8: 0.33,
    work12: 0.50
  };

  // Estado de la calculadora
  let _discoSeleccionado = null;
  let _mostrarPrecioEnPDF = false;
  let _calcInitialized = false;

  // ─── Inicializar calculadora cuando el usuario llega a esa vista ───────────
  function initCalc() {
    const addBtn = document.getElementById('addCam');
    const calcBtn = document.getElementById('btnCalcular');
    const pdfBtn = document.getElementById('btnPDF');

    if (!addBtn) return; // DOM no listo todavia

    // Limpiar listeners previos clonando el nodo (evita duplicados)
    const newAdd = addBtn.cloneNode(true);
    const newCalc = calcBtn ? calcBtn.cloneNode(true) : null;
    const newPdf = pdfBtn ? pdfBtn.cloneNode(true) : null;
    addBtn.parentNode.replaceChild(newAdd, addBtn);
    if (calcBtn && newCalc) calcBtn.parentNode.replaceChild(newCalc, calcBtn);
    if (pdfBtn && newPdf) pdfBtn.parentNode.replaceChild(newPdf, pdfBtn);

    newAdd.addEventListener('click', addCameraRow);
    if (newCalc) newCalc.addEventListener('click', calcularTotal);
    if (newPdf) newPdf.addEventListener('click', generarPDF);

    // Limpiar lista y resultado de sesiones previas
    const camList = document.getElementById('camList');
    const resBox = document.getElementById('resultadoBox');
    if (camList) camList.innerHTML = '';
    if (resBox) resBox.style.display = 'none';

    // Agregar primera fila de camara por defecto
    addCameraRow();
  }

  // ─── Agregar una fila de cámara ───────────────────────────────────────────
  function addCameraRow() {
    const container = document.getElementById('camList');
    if (!container) return;
    const index = container.children.length + 1;
    const div = document.createElement('div');
    div.className = 'cam-row';
    div.style.cssText = 'background:#fff; border:1px solid #dee2e6; border-radius:12px; padding:16px; margin-bottom:16px; position:relative; transition:0.2s;';
    div.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid #eee; padding-bottom:10px;">
        <span style="font-weight:700; color:var(--primary-blue); font-size:13px;">CAMARA #${index}</span>
        <button style="background:#dc3545; color:white; border:none; border-radius:6px; padding:5px 10px; cursor:pointer; font-size:12px; font-weight:600;" onclick="this.parentElement.parentElement.remove(); calcRenumerar();">Eliminar</button>
      </div>
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:12px;">
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Tecnologia</label>
          <select class="tipo" onchange="calcActualizarRes(this)" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
            <option value="digital">IP / Red</option>
            <option value="analog">Analogica HD (TVI/CVI)</option>
          </select>
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Resolucion</label>
          <select class="res" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;"></select>
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Compresion</label>
          <select class="codec" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
            <option value="h265p">H.265+</option>
            <option value="h265">H.265</option>
            <option value="h264">H.264</option>
            <option value="mjpeg">MJPEG</option>
          </select>
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">FPS</label>
          <input type="number" class="fps" value="15" min="1" max="60" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Complejidad Escena</label>
          <select class="scene" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
            <option value="0.6">Baja (Pasillo)</option>
            <option value="1" selected>Media (Oficina)</option>
            <option value="1.4">Alta (Trafico)</option>
            <option value="2.0">Extrema (Casino)</option>
          </select>
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Modo Grabacion</label>
          <select class="mode" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
            <option value="continuous">24/7 Continua</option>
            <option value="motion">Movimiento</option>
            <option value="events">IA / Cruce Linea</option>
            <option value="work8">Horario Laboral (8h)</option>
            <option value="work12">Dia completo (12h)</option>
          </select>
        </div>
        <div>
          <label style="font-size:10px; font-weight:700; text-transform:uppercase; color:#555; margin-bottom:4px; display:block;">Bitrate Manual (kbps)</label>
          <input type="number" class="customBR" placeholder="Opcional" style="width:100%; padding:9px; border-radius:6px; border:1px solid #ced4da; font-size:13px; background:#fff;">
        </div>
      </div>
    `;
    container.appendChild(div);
    // Inicializar las opciones de resolución
    calcActualizarRes(div.querySelector('.tipo'));
  }

  // ─── Actualizar opciones de resolución según tecnología ───────────────────
  window.calcActualizarRes = function (select) {
    const row = select.closest('.cam-row');
    const resSelect = row.querySelector('.res');
    const codecSelect = row.querySelector('.codec');
    resSelect.innerHTML = '';
    if (select.value === 'digital') {
      const ops = [
        { v: "720", t: "1MP / 720p" },
        { v: "1080", t: "2MP / 1080p" },
        { v: "3000", t: "3MP" },
        { v: "4000", t: "4MP" },
        { v: "5000", t: "5MP" },
        { v: "8000", t: "8MP / 4K" },
        { v: "12000", t: "12MP / Pro" }
      ];
      ops.forEach(o => resSelect.add(new Option(o.t, o.v)));
      codecSelect.disabled = false;
    } else {
      const ops = [
        { v: "720p", t: "720p HD" },
        { v: "1080p", t: "1080p HD" },
        { v: "4MP", t: "4MP HD" },
        { v: "5MP", t: "5MP HD" },
        { v: "4K", t: "8MP 4K" }
      ];
      ops.forEach(o => resSelect.add(new Option(o.t, o.v)));
      codecSelect.value = 'h264';
      codecSelect.disabled = true;
    }
  };

  // ─── Renumerar cámaras tras eliminar ─────────────────────────────────────
  window.calcRenumerar = function () {
    document.querySelectorAll('.cam-row').forEach((r, i) => {
      const span = r.querySelector('span');
      if (span) span.textContent = 'CAMARA #' + (i + 1);
    });
  };

  // ─── Calcular total de almacenamiento ────────────────────────────────────
  function calcularTotal() {
    const days = parseInt(document.getElementById('days').value) || 1;
    let totalNeto = 0;
    const filas = [];

    document.querySelectorAll('.cam-row').forEach((row, i) => {
      const tipo = row.querySelector('.tipo').value;
      const res = row.querySelector('.res').value;
      const codec = row.querySelector('.codec').value;
      const fps = parseInt(row.querySelector('.fps').value) || 1;
      const scene = parseFloat(row.querySelector('.scene').value);
      const mode = row.querySelector('.mode').value;
      const custom = row.querySelector('.customBR').value;

      let br = custom
        ? parseInt(custom)
        : (tipo === 'digital' ? bitrateTable.digital[res][codec] : bitrateTable.analog[res]);

      br = br * (fps / 30) * scene;

      const tb = (br * 3600 * 24 * days * modeFactors[mode]) / (8 * 1024 * 1024 * 1024);
      totalNeto += tb;

      filas.push([
        i + 1,
        row.querySelector('.res').selectedOptions[0].text,
        tipo === 'analog' ? 'H.264/5 (DVR)' : codec.toUpperCase(),
        fps,
        row.querySelector('.scene').selectedOptions[0].text,
        row.querySelector('.mode').selectedOptions[0].text,
        Math.round(br).toLocaleString() + ' kbps',
        tb.toFixed(2)
      ]);
    });

    // Factor de seguridad: 9% overhead de formato de disco
    const totalConSeguridad = totalNeto / 0.91;

    // Mostrar resultados
    const resultadoBox = document.getElementById('resultadoBox');
    if (resultadoBox) resultadoBox.style.display = 'block';

    const resNeto = document.getElementById('resNeto');
    const resDiscos = document.getElementById('resDiscos');
    if (resNeto) resNeto.textContent = totalNeto.toFixed(2) + ' TB';
    if (resDiscos) resDiscos.textContent = Math.ceil(totalConSeguridad) + ' TB Reales';

    // Renderizar tabla de detalle
    const tbody = document.querySelector('#tablaDetalle tbody');
    if (tbody) {
      tbody.innerHTML = filas.map(f =>
        `<tr>${f.map((td, ci) => {
          const align = ci === 0 || ci === 3 ? 'center' : ci >= 6 ? 'right' : 'left';
          const bold = ci === 7 ? 'font-weight:700; color:#0c4a6e;' : '';
          return `<td style="padding:7px 8px; border-bottom:1px solid #f0f0f0; text-align:${align}; ${bold}">${td}</td>`;
        }).join('')}</tr>`
      ).join('');
    }

    // Consultar inventario MGM
    halarInventarioMGM(totalConSeguridad * 1024);
  }

  // ─── Consultar inventario de discos en MGM ────────────────────────────────
  function halarInventarioMGM(capGB) {
    const container = document.getElementById('listaDiscos');
    const loading = document.getElementById('loadingMGM');
    const titulo = document.getElementById('tituloRecomendaciones');
    if (!container) return;

    if (loading) loading.style.display = 'block';
    if (titulo) titulo.style.display = 'none';
    container.innerHTML = '';
    _discoSeleccionado = null;

    fetch(`${STORAGE_CALC_GAS}?gb=${Math.round(capGB)}`)
      .then(r => r.json())
      .then(discos => {
        if (loading) loading.style.display = 'none';
        if (!discos || !discos.length) return;

        if (titulo) titulo.style.display = 'block';

        discos.forEach(d => {
          const unidades = Math.ceil(capGB / d.capacidad);
          const card = document.createElement('div');
          card.style.cssText = 'background:white; border:2px solid #e2e8f0; padding:14px; border-radius:10px; cursor:pointer; transition:0.2s;';
          card.innerHTML = `
            <div style="font-weight:700; font-size:13px; color:#333; margin-bottom:4px;">${d.modelo}</div>
            <div style="font-size:11px; color:var(--primary-blue); margin-bottom:4px;">SKU: ${d.sku} | ${d.capacidad / 1024}TB</div>
            <div style="font-weight:700; color:#dc3545; font-size:12px; margin-bottom:4px;">Se requieren: <strong>${unidades}</strong> unidad(es)</div>
            <div style="font-weight:700; color:#10b981; font-size:13px; margin-bottom:8px;">P. Unitario: $${parseFloat(d.precio).toFixed(2)}</div>
            <label style="font-size:10px; display:flex; align-items:center; gap:5px; color:#555; cursor:pointer;">
              <input type="checkbox" class="chk-precio" style="cursor:pointer;"> Incluir precio en PDF
            </label>
          `;

          card.addEventListener('click', function (e) {
            if (e.target.type === 'checkbox') {
              _mostrarPrecioEnPDF = e.target.checked;
              return;
            }
            document.querySelectorAll('#listaDiscos > div').forEach(c => {
              c.style.border = '2px solid #e2e8f0';
              c.style.background = 'white';
            });
            card.style.border = '2px solid var(--primary-blue)';
            card.style.background = '#eff6ff';
            _discoSeleccionado = { ...d, qty: unidades };
            _mostrarPrecioEnPDF = card.querySelector('.chk-precio').checked;
          });

          container.appendChild(card);
        });
      })
      .catch(err => {
        if (loading) loading.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error al conectar con inventario MGM.';
        console.error('[MGM Calc] Error inventario:', err);
      });
  }

  // ─── Generar PDF de cotización ────────────────────────────────────────────
  function generarPDF() {
    if (typeof window.jspdf === 'undefined') {
      if (typeof showToast === 'function') showToast('PDF no disponible: verifique conexion a internet.', 'fa-solid fa-triangle-exclamation');
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const client = (document.getElementById('clientName') || {}).value || 'Cliente General';
    const logoUrl = 'https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png';

    // Header azul
    doc.setFillColor(26, 115, 232);
    doc.rect(0, 0, 210, 45, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.text('MGM SEGURIDAD', 15, 20);
    doc.setFontSize(10);
    doc.text('REPORTE TECNICO DE ALMACENAMIENTO DIGITAL', 15, 30);
    doc.text(`PROYECTO: ${client.toUpperCase()}`, 15, 38);

    try { doc.addImage(logoUrl, 'PNG', 160, 8, 35, 30); } catch (e) { }

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    const dias = (document.getElementById('days') || {}).value || '?';
    const totalSugerido = (document.getElementById('resDiscos') || {}).textContent || '?';
    doc.text(`Dias de Respaldo: ${dias}`, 15, 55);
    doc.text(`Espacio Total Requerido: ${totalSugerido}`, 15, 63);

    let startYTable = 75;
    if (_discoSeleccionado) {
      doc.setFontSize(10);
      doc.setFont(undefined, 'bold');
      let txtEquipo = `EQUIPO SUGERIDO: (${_discoSeleccionado.qty}) ${_discoSeleccionado.modelo} [${_discoSeleccionado.sku}]`;
      if (_mostrarPrecioEnPDF) {
        const totalUSD = (_discoSeleccionado.qty * parseFloat(_discoSeleccionado.precio)).toFixed(2);
        txtEquipo += ` | Total: $${totalUSD}`;
      }
      doc.text(txtEquipo, 15, 72);
      doc.setFont(undefined, 'normal');
      startYTable = 80;
    }

    doc.autoTable({
      html: '#tablaDetalle',
      startY: startYTable,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [26, 115, 232] },
      margin: { top: startYTable }
    });

    const finalY = doc.lastAutoTable.finalY + 15;
    doc.setFontSize(8);
    doc.setTextColor(120);
    const legal = 'AVISO TECNICO: Este calculo es una simulacion basada en algoritmos de compresion estandar. MGM no garantiza la duracion exacta. Consulte en mgmpty.odoo.com.';
    doc.text(legal, 15, finalY, { maxWidth: 180 });

    doc.save(`MGM_Almacenamiento_${client.replace(/\s/g, '_')}.pdf`);
    if (typeof showToast === 'function') {
      showToast('¡PDF de almacenamiento generado y descargado exitosamente!', 'fa-solid fa-file-pdf');
    }
  }

  // ─── Gancho: escuchar cambios de tab para inicializar la calculadora ──────
  const _origSwitch = window.switchMainTab;
  window.switchMainTab = function (tabName) {
    if (_origSwitch) _origSwitch(tabName);
    if (tabName === 'toolbox-calculadora-almacenamiento') {
      // Guard de autenticacion: usa localStorage como los demas modulos
      const _authData = localStorage.getItem('mgm_auth_user');
      if (!_authData) {
        const viewEl = document.getElementById('view-toolbox');
        document.querySelectorAll('.view-container').forEach(v => v.classList.remove('active'));
        if (viewEl) viewEl.classList.add('active');
        if (typeof showToast === 'function') showToast('Debes iniciar sesion para usar las Calculadoras Tecnicas.', 'fa-solid fa-lock');
        return;
      }
      // Usuario autenticado: inicializar calculadora cada vez que se abre
      initCalc();
    }
  };

  // Easter egg en consola (igual que la versión standalone)
  (function () {
    const fontP = "font-family:'Segoe UI',sans-serif;";
    const fontM = "font-family:'Cascadia Code',monospace;";
    console.log(
      "%cDREAMS STORAGE%cCAPACITY ENGINE%cTIER-3 READY%c",
      `${fontP} background:#001B2E; color:#2ECC71; padding:6px 12px; font-weight:900; border-radius:4px 0 0 4px;`,
      `${fontP} background:#2ECC71; color:#001B2E; padding:6px 12px; font-weight:800;`,
      `${fontP} background:#102A43; color:#FFF; padding:6px 12px; border-radius:0 4px 4px 0;`,
      "padding-left:10px;"
    );
    console.log(
      `%c» %cALGORITHM:%c Predictive Retention Modeling\n» %cPAYLOAD:%c Bitrate & Framerate Analysis\n» %cAUTHOR:%c Malloy Ruiz | MGM Tecno Sistemas 2026`,
      `${fontM} color:#486581;`, `color:#2ECC71; font-weight:bold;`, `${fontM} color:#486581;`,
      `${fontM} color:#486581;`, `color:#2ECC71; font-weight:bold;`, `${fontM} color:#486581;`,
      `color:#2ECC71; font-weight:bold;`, `${fontM} color:#486581;`
    );
  })();

})();

// â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
// ══════════════════════════════════════════════════════════════════════════
// MÓDULO: CONVERSOR TÉCNICO
// ══════════════════════════════════════════════════════════════════════════
(function () {
  let _convInitialized = false;

  const C = {
    "Longitud": { icon: "fa-ruler-horizontal", hint: "Longitudes habituales en instalación.", units: { "Milímetros (mm)": 1, "Centímetros (cm)": 10, "Metros (m)": 100, "Kilómetros (km)": 100000, "Pulgadas (in)": 25.4, "Pies (ft)": 304.8, "Yardas (yd)": 914.4, "Millas (mi)": 1609344 } },
    "Área": { icon: "fa-vector-square", hint: "1 m² = 1,000,000 mm².", units: { "mm²": 1, "cm²": 100, "m²": 1000000, "pulgadas²": 645.16, "pies²": 92903.04, "hectáreas": 100000000 } },
    "Volumen": { icon: "fa-cube", hint: "Conversión de volumen.", units: { "mL": 1, "Litros (L)": 1000, "cm³": 1, "m³": 1000000, "Pulgadas³": 16.387064, "Pies³": 28316.846592, "Galones US": 3785.411784 } },
    "Peso": { icon: "fa-weight-hanging", hint: "Masa/peso expresado en unidades habituales.", units: { "Gramos (g)": 1, "Kilogramos (kg)": 1000, "Toneladas (t)": 1000000, "Onzas (oz)": 28.349523125, "Libras (lb)": 453.59237 } },
    "Temperatura": { icon: "fa-thermometer-half", hint: "Conversión exacta entre °C, °F y Kelvin.", units: { "°C": "C", "°F": "F", "Kelvin (K)": "K" }, special: "temperature" },
    "Voltaje": { icon: "fa-bolt", hint: "Voltaje eléctrico.", units: { "Microvoltios (µV)": 0.000001, "Milivoltios (mV)": 0.001, "Voltios (V)": 1, "Kilovoltios (kV)": 1000 } },
    "Corriente": { icon: "fa-wave-square", hint: "Corriente eléctrica.", units: { "Microamperios (µA)": 0.000001, "Miliamperios (mA)": 0.001, "Amperios (A)": 1, "Kiloamperios (kA)": 1000 } },
    "Potencia": { icon: "fa-plug", hint: "Potencia eléctrica y mecánica.", units: { "Milivatios (mW)": 0.001, "Vatios (W)": 1, "Kilovatios (kW)": 1000, "Megavatios (MW)": 1000000, "Caballos de fuerza (HP)": 745.699872 } },
    "Energía": { icon: "fa-battery-three-quarters", hint: "Energía.", units: { "Milijulios (mJ)": 0.001, "Julios (J)": 1, "Wh": 3600, "kWh": 3600000, "MWh": 3600000000 } },
    "Resistencia": { icon: "fa-resistor", hint: "Resistencia eléctrica.", units: { "Miliohmios (mΩ)": 0.001, "Ohmios (Ω)": 1, "Kiloohmios (kΩ)": 1000, "Megaohmios (MΩ)": 1000000 } },
    "Frecuencia": { icon: "fa-signal", hint: "Frecuencia de señales y equipos.", units: { "Hz": 1, "kHz": 1000, "MHz": 1000000, "GHz": 1000000000 } },
    "Datos": { icon: "fa-database", hint: "Conversión decimal de capacidad de datos.", units: { "bits": 0.125, "Bytes (B)": 1, "KB": 1000, "MB": 1000000, "GB": 1000000000, "TB": 1000000000000, "KiB": 1024, "MiB": 1048576, "GiB": 1073741824, "TiB": 1099511627776 } },
    "Velocidad de red": { icon: "fa-network-wired", hint: "Velocidades de transmisión: bps, Kbps, Mbps y Gbps.", units: { "bps": 1, "Kbps": 1000, "Mbps": 1000000, "Gbps": 1000000000 } },
    "Tiempo": { icon: "fa-clock", hint: "Tiempo.", units: { "Milisegundos (ms)": 0.001, "Segundos (s)": 1, "Minutos (min)": 60, "Horas (h)": 3600, "Días": 86400 } },
    "Presión": { icon: "fa-gauge", hint: "Presión.", units: { "Pa": 1, "kPa": 1000, "bar": 100000, "PSI": 6894.757293, "atm": 101325 } },
    "Flujo": { icon: "fa-faucet", hint: "Flujo volumétrico.", units: { "L/s": 1, "L/min": 0.0166666666667, "m³/h": 0.277777777778, "CFM": 0.471947443 } },
    "Iluminación": { icon: "fa-lightbulb", hint: "Unidades fotométricas.", units: { "Lux (lx)": 1, "Kilolux (klx)": 1000 } },
    "Ángulo": { icon: "fa-drafting-compass", hint: "Ángulos.", units: { "Grados (°)": 1, "Radianes (rad)": 57.2957795131 } },
    "dBm / potencia": { icon: "fa-chart-bar", hint: "dBm es potencia logarítmica.", units: { "mW": 1, "W": 1000, "dBm": "dBm" }, special: "dbm" },
    "AWG / cable": { icon: "fa-cable-car", hint: "Equivalencias nominales AWG ↔ diámetro ↔ área del conductor.", units: {}, special: "awg" }
  };

  const awg = [
    ["0000 (4/0)", 11.684, 107.219], ["000 (3/0)", 10.405, 85.029], ["00 (2/0)", 9.266, 67.431], ["0 (1/0)", 8.251, 53.475],
    ["1", 7.348, 42.408], ["2", 6.544, 33.631], ["3", 5.827, 26.670], ["4", 5.189, 21.150], ["5", 4.621, 16.770], ["6", 4.115, 13.300],
    ["7", 3.665, 10.550], ["8", 3.264, 8.370], ["9", 2.906, 6.630], ["10", 2.588, 5.260], ["11", 2.305, 4.170], ["12", 2.053, 3.310],
    ["13", 1.828, 2.620], ["14", 1.628, 2.080], ["15", 1.450, 1.650], ["16", 1.291, 1.310], ["17", 1.150, 1.040], ["18", 1.024, 0.823],
    ["19", 0.912, 0.653], ["20", 0.812, 0.518], ["21", 0.723, 0.410], ["22", 0.644, 0.326], ["23", 0.573, 0.258], ["24", 0.511, 0.205],
    ["25", 0.455, 0.162], ["26", 0.405, 0.129], ["27", 0.361, 0.102], ["28", 0.321, 0.0810], ["29", 0.287, 0.0642], ["30", 0.255, 0.0509],
    ["31", 0.227, 0.0404], ["32", 0.202, 0.0320], ["33", 0.180, 0.0254], ["34", 0.160, 0.0201], ["35", 0.143, 0.0169], ["36", 0.127, 0.0127],
    ["37", 0.114, 0.0100], ["38", 0.101, 0.0080], ["39", 0.0897, 0.0063], ["40", 0.0799, 0.0050]
  ];

  let currentCat = "Longitud";

  function populateCategories(filter = "") {
    const catEl = document.getElementById("conv-categories");
    if (!catEl) return;
    catEl.innerHTML = "";
    Object.keys(C).filter(x => x.toLowerCase().includes(filter.toLowerCase()) || Object.keys(C[x].units).some(u => u.toLowerCase().includes(filter.toLowerCase())))
      .forEach(x => {
        const b = document.createElement("button");
        b.className = "conv-cat-btn" + (x === currentCat ? " active" : "");
        const icon = C[x].icon || "fa-circle";
        b.innerHTML = '<i class="fas ' + icon + ' cat-icon"></i><span>' + x + '</span>';
        b.onclick = () => selectCategory(x);
        catEl.appendChild(b);
      });
  }

  function selectCategory(cat) {
    currentCat = cat;
    const searchEl = document.getElementById("conv-search");
    if (searchEl) populateCategories(searchEl.value);

    const data = C[cat];
    const fromEl = document.getElementById("conv-from");
    const toEl = document.getElementById("conv-to");
    if (!fromEl || !toEl) return;

    fromEl.innerHTML = ""; toEl.innerHTML = "";

    if (data.special === "awg") {
      ["AWG", "Diámetro (mm)", "Área (mm²)"].forEach(u => { fromEl.add(new Option(u, u)); toEl.add(new Option(u, u)); });
    } else {
      Object.keys(data.units).forEach(u => { fromEl.add(new Option(u, u)); toEl.add(new Option(u, u)); });
    }

    if (toEl.options.length > 1) toEl.selectedIndex = 1;
    const hintEl = document.getElementById("conv-hint");
    if (hintEl) hintEl.textContent = data.hint || "";

    convert();
  }

  function tempConvert(v, a, b) {
    let c = a === "°C" ? v : a === "°F" ? (v - 32) * 5 / 9 : v - 273.15;
    return b === "°C" ? c : b === "°F" ? c * 9 / 5 + 32 : c + 273.15;
  }
  function dbmToMw(v) { return Math.pow(10, v / 10); }
  function mwToDbm(v) { return 10 * Math.log10(v); }
  function dbmConvert(v, a, b) {
    let mw = a === "dBm" ? dbmToMw(v) : a === "W" ? v * 1000 : v;
    return b === "dBm" ? mwToDbm(mw) : b === "W" ? mw / 1000 : mw;
  }
  function awgConvert(v, a, b) {
    if (a === b) return v;
    if (a === "AWG") {
      const row = awg.find(r => Math.abs(parseFloat(r[0]) === v));
      if (!row) return NaN;
      return b === "Diámetro (mm)" ? row[1] : row[2];
    }
    let row = awg.reduce((best, r) => Math.abs(r[b === "Diámetro (mm)" ? 1 : 2] - v) < Math.abs(best[b === "Diámetro (mm)" ? 1 : 2] - v) ? r : best, awg[0]);
    return parseFloat(row[0].replace(/[^\d.-]/g, "")) || 0;
  }

  function formatNum(n) {
    if (!Number.isFinite(n)) return "Valor no válido";
    const abs = Math.abs(n);
    if (abs !== 0 && (abs < 0.000001 || abs >= 1e12)) return n.toExponential(6);
    return new Intl.NumberFormat("es-PA", { maximumFractionDigits: 8 }).format(n);
  }

  function convert() {
    const valueEl = document.getElementById("conv-value");
    const fromEl = document.getElementById("conv-from");
    const toEl = document.getElementById("conv-to");
    const resEl = document.getElementById("conv-result");
    const resLbl = document.getElementById("conv-resultLabel");
    if (!valueEl || !fromEl || !toEl || !resEl || !resLbl) return;

    const data = C[currentCat], v = parseFloat(valueEl.value);
    if (Number.isNaN(v)) { resEl.textContent = "—"; return; }

    let out;
    if (data.special === "temperature") out = tempConvert(v, fromEl.value, toEl.value);
    else if (data.special === "dbm") out = dbmConvert(v, fromEl.value, toEl.value);
    else if (data.special === "awg") out = awgConvert(v, fromEl.value, toEl.value);
    else {
      const base = v * data.units[fromEl.value];
      out = base / data.units[toEl.value];
    }

    const formatted = formatNum(out);
    resEl.textContent = formatted + " " + toEl.value;
    resLbl.textContent = v + " " + fromEl.value + " =";
  }

  function initConversor() {
    if (_convInitialized) return;

    const searchEl = document.getElementById("conv-search");
    const valueEl = document.getElementById("conv-value");
    const fromEl = document.getElementById("conv-from");
    const toEl = document.getElementById("conv-to");
    const swapEl = document.getElementById("conv-swap");

    if (searchEl) searchEl.addEventListener("input", e => populateCategories(e.target.value));
    [valueEl, fromEl, toEl].forEach(e => { if (e) e.addEventListener("input", convert); });

    if (swapEl) {
      swapEl.onclick = () => {
        const x = fromEl.value; fromEl.value = toEl.value; toEl.value = x; convert();
      };
    }

    document.querySelectorAll(".conversor-module .conv-tab").forEach(t => {
      t.onclick = () => {
        document.querySelectorAll(".conversor-module .conv-tab").forEach(x => x.classList.remove("active"));
        document.querySelectorAll(".conversor-module .conv-panel").forEach(x => x.classList.remove("active"));
        t.classList.add("active");
        document.getElementById(t.dataset.tab).classList.add("active");
      };
    });

    populateCategories();
    selectCategory(currentCat);
    _convInitialized = true;
  }

  // Calculadora segura dentro del conversor
  let calcExpr = "";
  window.calcInput = function (x) {
    if (x === "%") x = "/100";
    calcExpr += x;
    const d = document.getElementById("conv-calcDisplay");
    if (d) d.value = calcExpr || "0";
  };
  window.calcClear = function () { calcExpr = ""; const d = document.getElementById("conv-calcDisplay"); if (d) d.value = "0"; };
  window.calcBack = function () { calcExpr = calcExpr.slice(0, -1); const d = document.getElementById("conv-calcDisplay"); if (d) d.value = calcExpr || "0"; };
  window.calcEqual = function () {
    try {
      if (!/^[0-9+\-*/().\s]+$/.test(calcExpr)) throw Error();
      const result = Function('"use strict";return (' + calcExpr + ')')();
      if (!Number.isFinite(result)) throw Error();
      calcExpr = String(result);
      const d = document.getElementById("conv-calcDisplay");
      if (d) d.value = result;
    } catch (e) {
      const d = document.getElementById("conv-calcDisplay");
      if (d) d.value = "Error";
      calcExpr = "";
      if (typeof showToast === 'function') {
        showToast('Expresión matemática inválida', 'fa-solid fa-triangle-exclamation');
      }
    }
  };

  // Teclado para calculadora
  document.addEventListener("keydown", e => {
    // Solo si el tab activo es toolbox-conversor-tecnico y panel es calculadora
    const mainView = document.getElementById("view-toolbox-conversor-tecnico");
    const calcPanel = document.getElementById("calc-panel");
    if (!mainView || !mainView.classList.contains("active")) return;
    if (!calcPanel || !calcPanel.classList.contains("active")) return;

    if (document.activeElement.tagName === "INPUT" && document.activeElement.id !== "conv-calcDisplay") return;
    if (/[0-9+\-*/().%]/.test(e.key)) calcInput(e.key);
    else if (e.key === "Enter") calcEqual();
    else if (e.key === "Backspace") calcBack();
    else if (e.key === "Escape") calcClear();
  });

  // Guard e inicialización de la pestaña
  const _origSwitchConv = window.switchMainTab;
  window.switchMainTab = function (tabName) {
    if (_origSwitchConv) _origSwitchConv(tabName);
    if (tabName === 'toolbox-conversor-tecnico') {
      const _authData = localStorage.getItem('mgm_auth_user');
      if (!_authData) {
        const viewEl = document.getElementById('view-toolbox');
        document.querySelectorAll('.view-container').forEach(v => v.classList.remove('active'));
        if (viewEl) viewEl.classList.add('active');
        if (typeof showToast === 'function') showToast('Debes iniciar sesion para usar las Calculadoras Tecnicas.', 'fa-solid fa-lock');
        return;
      }
      setTimeout(initConversor, 50);
    }
  };

})();


// ══════════════════════════════════════════════════════════════════════════
//  CALCULADORA UPS — gancho de navegacion (mismo patron que almacenamiento)
// ══════════════════════════════════════════════════════════════════════════
(function () {
  var _origSwitchUps = window.switchMainTab;
  window.switchMainTab = function (tabName) {
    if (_origSwitchUps) _origSwitchUps(tabName);
    if (tabName === 'toolbox-calculadora-ups') {
      var _authData = localStorage.getItem('mgm_auth_user');
      if (!_authData) {
        var viewEl = document.getElementById('view-toolbox');
        document.querySelectorAll('.view-container').forEach(function (v) { v.classList.remove('active'); });
        if (viewEl) viewEl.classList.add('active');
        if (typeof showToast === 'function') showToast('Debes iniciar sesion para usar las Calculadoras Tecnicas.', 'fa-solid fa-lock');
        return;
      }
    }
  };
})();

// ══════════════════════════════════════════════════════════════════════════
//  OFFLINE SUPPORT LOGIC
// ══════════════════════════════════════════════════════════════════════════
(function () {
  function updateOnlineStatus() {
    const offlineIcon = document.getElementById('offline-icon');
    if (!navigator.onLine) {
      if (offlineIcon) offlineIcon.style.display = 'inline-block';
      if (typeof window.showToast === 'function') {
        window.showToast("Estás desconectado. El contenido cargado está guardado.", "fa-solid fa-wifi-slash");
      }
    } else {
      if (offlineIcon) offlineIcon.style.display = 'none';
      if (typeof window.showToast === 'function') {
        window.showToast("Conexión restaurada.", "success");
      }
    }
  }

  window.addEventListener('online', updateOnlineStatus);
  window.addEventListener('offline', updateOnlineStatus);

  // Initial check
  if (!navigator.onLine) {
    const offlineIcon = document.getElementById('offline-icon');
    if (offlineIcon) offlineIcon.style.display = 'inline-block';
  }
})();

// ==========================================
// MÓDULO DE REFERIDOS — Funciones Globales
// ==========================================

async function renderReferidosPanel(cedula, refCodeFromClient) {
  if (!cedula) return;

  // Mostrar código de referido en la tarjeta
  const refCodeEl = document.getElementById('dash-ref-code');
  const shareBtn = document.getElementById('btn-share-whatsapp');

  // Generar código local si el backend aún no lo devuelve
  const refCode = refCodeFromClient || ('MGM-' + (cedula.toString().replace(/[^0-9]/g, '').slice(-4) || '0000'));

  if (refCodeEl) refCodeEl.textContent = refCode;

  const appUrl = window.location.origin + window.location.pathname;
  const link = `${appUrl}?ref=${encodeURIComponent(refCode)}`;
  const msg = encodeURIComponent(`¡Hola! Te invito a unirte al programa de puntos MGM. Usa mi código *${refCode}* al registrarte y gana 300 puntos de bienvenida (al comprar  o mas) 🎁:\n${link}`);
  if (shareBtn) shareBtn.href = `https://wa.me/?text=${msg}`;

  const qrContainer = document.getElementById('qr-code-container');
  const qrImg = document.getElementById('ref-qr-img');
  if (qrContainer && qrImg) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(link)}`;
    qrContainer.style.display = 'block';
    qrImg.style.cursor = 'pointer';
    qrImg.onclick = () => openReferralQRModal(`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(link)}`, refCode);
  }

  // Guardar link para copyReferralCode
  try { sessionStorage.setItem('mgm_my_ref_link', link); } catch (e) { }

  // Obtener lista de referidos del GAS
  const container = document.getElementById('ref-list-container');
  const statsEl = document.getElementById('dash-ref-stats');
  const ptsTotalEl = document.getElementById('dash-ref-pts-total');

  try {
    const CFG_URL = 'https://script.google.com/macros/s/AKfycbwV90SCVdMrMgE1Vlev3rdpcqMJlVwCV5du_MGJ-BtV5Di8LMY9UroYD7dXhWBXyI2yGw/exec';
    if (!CFG_URL) return;

    const res = await fetch(CFG_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ action: 'get_referidos', cedula })
    }).then(r => r.json());

    if (res.success && res.referidos && res.referidos.length > 0) {
      let totalPts = 0;
      container.innerHTML = res.referidos.map(r => {
        const inicial = (r.nombre || '?')[0].toUpperCase();
        const completado = r.estado === 'completado';
        if (completado) totalPts += (r.puntosGanados || 0);
        return `
          <div class="ref-list-item">
            <div class="ref-avatar">${inicial}</div>
            <div class="ref-info">
              <div class="ref-name">${r.nombre}</div>
              <div class="ref-date">${r.fecha || ''} &nbsp; <span class="ref-status-badge ${completado ? 'completado' : 'pendiente'}">${completado ? 'Completado' : 'Pendiente'}</span></div>
            </div>
            <div class="ref-pts ${completado ? 'ganados' : 'pendientes'}">
              ${completado ? '+' + (r.puntosGanados || 300) + ' pts' : 'Pendiente'}
            </div>
          </div>`;
      }).join('');

      if (totalPts > 0 && statsEl && ptsTotalEl) {
        ptsTotalEl.textContent = totalPts.toLocaleString('es-PA');
        statsEl.style.display = 'block';
      }
    }
  } catch (e) {
    console.warn('[MGM Referidos] Error cargando referidos:', e);
  }
}

function copyReferralCode() {
  try {
    const link = sessionStorage.getItem('mgm_my_ref_link') || '';
    if (!link) return;
    navigator.clipboard.writeText(link).then(() => {
      const el = document.getElementById('dash-ref-code');
      const orig = el ? el.textContent : '';
      if (el) el.textContent = '¡Copiado!';
      setTimeout(() => { if (el) el.textContent = orig; }, 1800);
    });
  } catch (e) { }
}

// ==========================================
// REFERRAL FULL SCREEN QR & WAKE LOCK LOGIC
// ==========================================
let qrWakeLock = null;

async function requestQRWakeLock() {
  try {
    if ('wakeLock' in navigator) {
      qrWakeLock = await navigator.wakeLock.request('screen');
    }
  } catch (err) {
    console.log('Wake Lock API not supported or denied:', err);
  }
}

function releaseQRWakeLock() {
  if (qrWakeLock !== null) {
    qrWakeLock.release().then(() => {
      qrWakeLock = null;
    });
  }
}

window.openReferralQRModal = function (qrSrc, refCode) {
  const qrImg = document.getElementById('modal-ref-qr-img');
  const codeDisplay = document.getElementById('modal-ref-code-display');

  if (qrImg) qrImg.src = qrSrc;
  if (codeDisplay) codeDisplay.textContent = refCode;

  openAppModal('modal-referral-qr');
  requestQRWakeLock();
};

window.closeReferralQRModal = function () {
  closeAppModal('modal-referral-qr');
  releaseQRWakeLock();
};

// ══════════════════════════════════════════════════════════════════════════════
// MODO FIESTA — LÓGICA COMPLETA (Radios, Spotify, Chat, Promo-Audio por hora)
// ══════════════════════════════════════════════════════════════════════════════
(function () {

  // ── Estado ────────────────────────────────────────────────────────────────
  window.mgmEmisoras = [];    // Expuesto globalmente para deeplinks
  let emisoras = window.mgmEmisoras;     // Radios en vivo
  let spotifyItems = [];     // Playlists Spotify
  let promoTracks = [];     // Audios promocionales (hoja Playlist)
  let currentMode = 'radio'; // 'radio' | 'spotify'
  let currentRadio = null;
  let currentSpotify = null;
  let hls = null;
  let isPlaying = false;
  let timerInterval = null;
  let secondsElapsed = 0;
  let hasInitialized = false;

  // Claves de caché localStorage para Modo Fiesta
  const K_CACHE_RADIOS = 'MGM_CACHE_RADIOS';
  const K_CACHE_FIESTA = 'MGM_CACHE_FIESTA_PROMOS';

  // Promo-audio en Modo Fiesta: cada hora se pausa la radio y suena un promo
  let partyPromoInterval = null;
  let partyPromoIndex = 0;
  let isPlayingPartyPromo = false;
  const PARTY_PROMO_INTERVAL_MS = 60 * 60 * 1000; // 1 hora

  // Chat polling
  let chatPollInterval = null;
  let lastChatCount = 0;
  const CHAT_POLL_MS = 8000;

  // ── Elementos DOM ─────────────────────────────────────────────────────────
  const partyAudio = document.getElementById('party-audio-player');
  const heroImg = document.getElementById('party-hero-img');
  const heroTitle = document.getElementById('party-hero-title');
  const heroSub = document.getElementById('party-hero-sub');
  const heroPlayBtn = document.getElementById('party-hero-play-btn');
  const heroTag = document.getElementById('party-hero-tag');
  const miniPlayer = document.getElementById('party-mini-player');
  const miniImg = document.getElementById('party-mini-img');
  const miniTitle = document.getElementById('party-mini-title');
  const miniSub = document.getElementById('party-mini-sub');
  const miniPlayBtn = document.getElementById('party-mini-play-btn');
  const miniCloseBtn = document.getElementById('party-mini-close-btn');
  const stationsList = document.getElementById('party-stations-list');
  const spotifyList = document.getElementById('party-spotify-list');
  const spotifyPanel = document.getElementById('party-spotify-panel');
  const spotifyEmbed = document.getElementById('party-spotify-embed');
  const timeCount = document.getElementById('party-time-count');
  const tabRadioBtn = document.getElementById('party-tab-radio');
  const tabSpotifyBtn = document.getElementById('party-tab-spotify');
  const tabChatBtn = document.getElementById('party-tab-chat');
  const tabRadioPanel = document.getElementById('party-panel-radio');
  const tabSpotifyPanel = document.getElementById('party-panel-spotify');
  const tabChatPanel = document.getElementById('party-panel-chat');
  const promoNotice = document.getElementById('party-promo-notice');

  // ── Tabs internos del Modo Fiesta ─────────────────────────────────────────
  function switchPartyTab(tab) {
    [tabRadioPanel].forEach(p => p && p.classList.add('hidden'));
    [tabRadioBtn].forEach(b => b && b.classList.remove('active'));
    if (tab === 'radio') { tabRadioPanel?.classList.remove('hidden'); tabRadioBtn?.classList.add('active'); }
  }

  if (tabRadioBtn) tabRadioBtn.onclick = () => switchPartyTab('radio');

  // ── Carga inicial ─────────────────────────────────────────────────────────
  async function initPartyData() {
    try {
      if (typeof window.showMgmLoader === 'function') window.showMgmLoader('Cargando Modo Fiesta...');

      // ── Cargar caché inmediato antes del fetch ────────────────────────────
      const cachedRadios = localStorage.getItem(K_CACHE_RADIOS);
      if (cachedRadios) {
        try {
          const r = JSON.parse(cachedRadios);
          if (Array.isArray(r) && r.length > 0) { emisoras = r; window.mgmEmisoras = r; renderRadioList(); }
        } catch (e) { }
      }
      const cachedPromos = localStorage.getItem(K_CACHE_FIESTA);
      if (cachedPromos) {
        try {
          const p = JSON.parse(cachedPromos);
          if (Array.isArray(p) && p.length > 0) {
            promoTracks = p;
            // Pre-cargar promo inicial si no hay radio jugando aún
            if (!isPlaying && !currentRadio && promoTracks.length > 0) {
              playNextPartyPromo(true);
            }
          }
        } catch (e) { }
      }

      // Carga paralela: radios, spotify, promos-audio
      const gasUrl = CFG.RADIOS_GAS_URL && CFG.RADIOS_GAS_URL !== 'PENDIENTE_RADIOS_GAS_URL'
        ? CFG.RADIOS_GAS_URL : null;

      const safeJson = url => fetch(url).then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.json();
      });

      const [radiosRes, spotifyRes, promoRes] = await Promise.allSettled([
        gasUrl ? safeJson(`${gasUrl}?action=radios`) : Promise.resolve([]),
        gasUrl ? safeJson(`${gasUrl}?action=spotify`) : Promise.resolve([]),
        safeJson(`${CFG.AUDIO_GAS_URL}?action=playlist`)
      ]);

      // Radios — siempre cargamos algo (fallback si hay error)
      if (radiosRes.status === 'fulfilled' && Array.isArray(radiosRes.value) && radiosRes.value.length > 0) {
        if (radiosRes.value[0].nombre || radiosRes.value[0].Emisora) {
          emisoras = radiosRes.value;
          window.mgmEmisoras = emisoras;
          localStorage.setItem(K_CACHE_RADIOS, JSON.stringify(emisoras));
        } else {
          console.warn('[PartyMode] Respuesta inesperada del GAS. Usando fallback.');
          if (!emisoras.length) { emisoras = EMISORAS_FALLBACK; window.mgmEmisoras = emisoras; }
        }
      } else {
        console.warn('[PartyMode] Radios no disponibles. Usando fallback. Razón:', radiosRes.reason || 'vacío');
        if (!emisoras.length) { emisoras = EMISORAS_FALLBACK; window.mgmEmisoras = emisoras; }
      }

      // Spotify
      if (spotifyRes.status === 'fulfilled' && Array.isArray(spotifyRes.value)) {
        spotifyItems = spotifyRes.value;
      }

      // Promo tracks — no bloquea si falla
      if (promoRes.status === 'fulfilled' && Array.isArray(promoRes.value)) {
        const freshPromos = promoRes.value.map(t => ({
          title: t.title || t.titulo || 'MGM Audio',
          artist: t.artist || t.artista || 'MGM',
          src: t.url || t.src || '',
          cover: t.cover || t.imagen || 'https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png'
        })).filter(t => t.src);
        if (freshPromos.length > 0) {
          promoTracks = freshPromos;
          localStorage.setItem(K_CACHE_FIESTA, JSON.stringify(promoTracks));
        }
      } else {
        console.warn('[PartyMode] Promos no disponibles:', promoRes.reason || 'vacío');
      }

    } catch (e) {
      console.error('[PartyMode] Error crítico en initPartyData:', e);
      emisoras = EMISORAS_FALLBACK; // garantizamos siempre tener radios
    } finally {
      if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
      // Ocultar el mini-bar de promos normales (evita doble reproductor)
      document.getElementById('audio-mini-bar')?.classList.add('hidden');
      // Siempre renderizamos, aunque haya fallado algo
      renderRadioList();
      renderSpotifyList();
      // Solo reproducir promo al inicio si no se cargó ya desde caché
      const alreadyStarted = isPlaying || isPlayingPartyPromo || currentRadio;
      if (!alreadyStarted) {
        if (promoTracks.length > 0) {
          playNextPartyPromo(true); // true = modo inicio: vuelve a radio[0] al terminar
        } else if (emisoras.length > 0) {
          selectRadio(emisoras[0], false);
        }
      }
      startPartyPromoSchedule();
    }
  }

  // ── Radios ────────────────────────────────────────────────────────────────
  function renderRadioList() {
    if (!stationsList) return;
    stationsList.innerHTML = '';
    if (!emisoras.length) {
      stationsList.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted)">No hay radios disponibles.</div>';
      return;
    }
    emisoras.forEach(item => {
      const isCurrent = currentRadio && currentRadio.id === item.id;
      const card = document.createElement('div');
      card.className = `station-card ${isCurrent ? 'active' : ''}`;
      card.onclick = () => selectRadio(item, true);
      card.innerHTML = `
        <div class="card-left">
          <div class="card-thumb"><img src="${item.logo}" alt="${item.nombre}" loading="lazy" onerror="this.src='https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png'"></div>
          <div class="card-info">
            <span class="card-name ${isCurrent ? 'active-text' : ''}">${item.nombre}</span>
            <span class="card-freq">${item.freq || 'Online'} • Panamá</span>
          </div>
        </div>
        <button class="card-more-btn" title="Opciones"><i class="fa-solid fa-ellipsis-vertical"></i></button>
      `;
      stationsList.appendChild(card);
    });
  }

  window.partySelectRadio = function (radio, autoPlay = true) { return selectRadio(radio, autoPlay); };
  function selectRadio(radio, autoPlay = true) {
    // Si está reproduciendo un promo, detenerlo
    if (isPlayingPartyPromo) stopPartyPromo();

    currentMode = 'radio';
    currentRadio = radio;
    currentSpotify = null;
    hideSpotifyEmbed();
    updateHeroUI({ nombre: radio.nombre, sub: `${radio.freq || 'Online'} • EN VIVO`, logo: radio.logo, isLive: true });
    renderRadioList();
    secondsElapsed = 0;
    updateTimerDisplay();

    // Desactivar audio-bar de promos cuando está el Modo Fiesta activo
    document.getElementById('audio-mini-bar')?.classList.add('hidden');

    if (hls) { hls.destroy(); hls = null; }

    if (autoPlay) {
      if (radio.isHls && typeof Hls !== 'undefined' && Hls.isSupported()) {
        hls = new Hls();
        hls.loadSource(radio.url);
        hls.attachMedia(partyAudio);
        hls.on(Hls.Events.MANIFEST_PARSED, () => partyAudio.play().catch(e => { console.warn(e); setPlayState(false); }));
      } else if (radio.isHls && partyAudio.canPlayType('application/vnd.apple.mpegurl')) {
        partyAudio.src = radio.url;
        partyAudio.play().catch(e => { console.warn(e); setPlayState(false); });
      } else {
        partyAudio.src = radio.url;
        partyAudio.play().catch(e => { console.warn(e); setPlayState(false); });
      }
    } else {
      if (radio.isHls && typeof Hls !== 'undefined' && Hls.isSupported()) {
        hls = new Hls(); hls.loadSource(radio.url); hls.attachMedia(partyAudio);
      } else {
        partyAudio.src = radio.url;
      }
    }
  }

  // ── Botón Random ─────────────────────────────────────────────────────────
  window.partyPlayRandom = function () {
    if (!emisoras.length) return;
    const pool = emisoras.filter(r => !currentRadio || r.id !== currentRadio.id);
    const pick = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : emisoras[0];
    selectRadio(pick, true);
    if (typeof showToast === 'function') showToast(`🎲 Cambiando a: ${pick.nombre}`, 'fa-solid fa-shuffle');
  };

  // ── Spotify ───────────────────────────────────────────────────────────────
  function renderSpotifyList() {
    if (!spotifyList) return;
    spotifyList.innerHTML = '';
    if (!spotifyItems.length) {
      spotifyList.innerHTML = '<div style="text-align:center;padding:24px;color:var(--text-muted)">No hay playlists de Spotify configuradas.<br><small>Agrega entradas en la hoja "Spotify List".</small></div>';
      return;
    }
    spotifyItems.forEach(item => {
      const isActive = currentSpotify && currentSpotify.id === item.id;
      const card = document.createElement('div');
      card.className = `station-card ${isActive ? 'active' : ''}`;
      card.onclick = () => selectSpotify(item);
      card.innerHTML = `
        <div class="card-left">
          <div class="card-thumb" style="background:#1DB954;border-color:#1DB954;">
            <img src="${item.logo}" alt="${item.nombre}" loading="lazy" onerror="this.src='https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png'" style="object-fit:cover">
          </div>
          <div class="card-info">
            <span class="card-name ${isActive ? 'active-text' : ''}"><i class="fa-brands fa-spotify" style="color:#1DB954;margin-right:4px"></i>${item.nombre}</span>
            <span class="card-freq">${item.tipo || 'playlist'} • Spotify</span>
          </div>
        </div>
        <div style="color:#1DB954;font-size:20px;padding:8px"><i class="fa-brands fa-spotify"></i></div>
      `;
      spotifyList.appendChild(card);
    });
  }

  function getSpotifyEmbedUrl(spotifyUrl) {
    // Convierte cualquier URL de Spotify en URL de embed
    // https://open.spotify.com/playlist/xxx → https://open.spotify.com/embed/playlist/xxx
    try {
      const url = new URL(spotifyUrl);
      const path = url.pathname; // /playlist/xxx o /track/xxx o /album/xxx
      return `https://open.spotify.com/embed${path}?utm_source=generator&theme=0`;
    } catch (e) {
      // Si ya es un embed ID directo
      if (spotifyUrl.includes('embed')) return spotifyUrl;
      return `https://open.spotify.com/embed/playlist/${spotifyUrl}?utm_source=generator&theme=0`;
    }
  }

  function selectSpotify(item) {
    // Pausa la radio cuando se abre Spotify
    if (isPlayingPartyPromo) stopPartyPromo();
    partyAudio.pause();
    currentMode = 'spotify';
    currentSpotify = item;
    updateHeroUI({ nombre: item.nombre, sub: `${item.tipo || 'playlist'} • Spotify`, logo: item.logo, isLive: false });
    renderSpotifyList();

    // Mostrar el embed de Spotify
    if (spotifyPanel) spotifyPanel.classList.remove('hidden');
    if (spotifyEmbed) {
      spotifyEmbed.src = getSpotifyEmbedUrl(item.spotifyUrl);
    }
    document.getElementById('audio-mini-bar')?.classList.add('hidden');
  }

  function hideSpotifyEmbed() {
    if (spotifyPanel) spotifyPanel.classList.add('hidden');
    if (spotifyEmbed) spotifyEmbed.src = '';
  }

  // ── Reproductor Compartido ─────────────────────────────────────────────────
  function updateHeroUI({ nombre, sub, logo, isLive }) {
    if (heroImg) heroImg.src = logo;
    if (heroTitle) heroTitle.textContent = nombre;
    if (heroSub) heroSub.textContent = sub;
    if (heroTag) heroTag.textContent = isLive ? '⚡ EN VIVO' : '♫ SPOTIFY';
    if (miniImg) miniImg.src = logo;
    if (miniTitle) miniTitle.textContent = nombre;
    if (miniSub) miniSub.textContent = isLive ? '● EN VIVO' : '♫ Spotify';
    if (miniPlayer) miniPlayer.style.display = 'flex';
  }

  function togglePlay() {
    if (currentMode === 'spotify') return; // Spotify se controla desde su embed
    if (!currentRadio && emisoras.length > 0) { selectRadio(emisoras[0], true); return; }
    if (isPlaying) partyAudio.pause();
    else partyAudio.play().catch(e => console.warn(e));
  }

  function setPlayState(playing) {
    isPlaying = playing;
    const icon = playing ? '<i class="fa-solid fa-pause"></i>' : '<i class="fa-solid fa-play"></i>';
    if (heroPlayBtn) heroPlayBtn.innerHTML = icon;
    if (miniPlayBtn) miniPlayBtn.innerHTML = icon;
    if (playing) { if (miniPlayer) miniPlayer.style.display = 'flex'; startTimer(); }
    else stopTimer();
  }

  function startTimer() {
    stopTimer();
    timerInterval = setInterval(() => { secondsElapsed++; updateTimerDisplay(); }, 1000);
  }
  function stopTimer() { if (timerInterval) clearInterval(timerInterval); }
  function updateTimerDisplay() {
    if (!timeCount) return;
    const m = Math.floor(secondsElapsed / 60), s = secondsElapsed % 60;
    timeCount.textContent = `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  if (heroPlayBtn) heroPlayBtn.onclick = togglePlay;
  if (miniPlayBtn) miniPlayBtn.onclick = togglePlay;

  // Botón cerrar mini player
  if (miniCloseBtn) {
    miniCloseBtn.onclick = () => {
      partyAudio.pause();
      isPlaying = false;
      stopTimer();
      stopPartyPromoSchedule();
      if (miniPlayer) miniPlayer.style.display = 'none';
      // Restablecer audio-bar de promos
      document.getElementById('audio-mini-bar')?.classList.remove('hidden');
    };
  }

  if (partyAudio) {
    partyAudio.onplay = () => setPlayState(true);
    partyAudio.onpause = () => setPlayState(false);
    partyAudio.onerror = () => setPlayState(false);
  }

  // ── Promo-audio cada hora en Modo Fiesta ──────────────────────────────────
  // Cuando Modo Fiesta está activo: cada hora pausa la radio, reproduce un promo,
  // luego vuelve a la radio automáticamente.
  function startPartyPromoSchedule() {
    stopPartyPromoSchedule();
    if (!promoTracks.length) return;
    partyPromoInterval = setInterval(() => {
      playNextPartyPromo();
    }, PARTY_PROMO_INTERVAL_MS);
  }

  function stopPartyPromoSchedule() {
    if (partyPromoInterval) clearInterval(partyPromoInterval);
    partyPromoInterval = null;
  }

  function playNextPartyPromo(isInit = false) {
    if (!promoTracks.length) {
      // Si no hay promos y es el inicio, cargamos la primera radio sin autoplay
      if (isInit && emisoras.length > 0) selectRadio(emisoras[0], false);
      return;
    }
    const randomIndex = Math.floor(Math.random() * promoTracks.length);
    const track = promoTracks[randomIndex];
    isPlayingPartyPromo = true;

    // En inicio no hay radio guardada; al terminar cargamos emisoras[0] sin autoplay
    const savedRadio = isInit ? null : currentRadio;
    const wasPlaying = isInit ? false : isPlaying;

    // Pausa cualquier stream previo
    if (hls) { hls.destroy(); hls = null; }
    partyAudio.pause();

    // Mostrar aviso en hero
    if (promoNotice) {
      promoNotice.textContent = '📢 Audio MGM';
      promoNotice.style.display = 'block';
    }
    updateHeroUI({ nombre: track.title, sub: track.artist, logo: track.cover, isLive: false });
    if (miniPlayer) miniPlayer.style.display = 'flex';

    // Reproducir promo — el audio ya fue desbloqueado en initPartyMode()
    partyAudio.src = track.src;
    partyAudio.load();
    partyAudio.play().catch(e => {
      console.warn('[PartyPromo] Autoplay bloqueado, mostrando botón play:', e);
      // Si el autoplay falla, el usuario ve el hero con botón play manual
      setPlayState(false);
    });

    // Cuando termine → volver a la radio
    const onPromoEnd = () => {
      partyAudio.removeEventListener('ended', onPromoEnd);
      isPlayingPartyPromo = false;
      if (promoNotice) promoNotice.style.display = 'none';
      if (isInit) {
        // Primer arranque: hacer autoplay de la primera radio tras el promo de bienvenida
        if (emisoras.length > 0) selectRadio(emisoras[0], true);
      } else if (savedRadio) {
        if (wasPlaying) selectRadio(savedRadio, true);
        else selectRadio(savedRadio, false);
      }
    };
    partyAudio.addEventListener('ended', onPromoEnd);
  }

  function stopPartyPromo() {
    isPlayingPartyPromo = false;
    partyAudio.pause();
    partyAudio.removeAttribute('src');
    if (promoNotice) promoNotice.style.display = 'none';
  }

  // ── Chat ──────────────────────────────────────────────────────────────────
  async function loadChat() {
    const gasUrl = CFG.RADIOS_GAS_URL && CFG.RADIOS_GAS_URL !== 'PENDIENTE_RADIOS_GAS_URL'
      ? CFG.RADIOS_GAS_URL : null;
    if (!gasUrl) { renderChatOffline(); return; }

    try {
      const res = await fetch(`${gasUrl}?action=chat`);
      const msgs = await res.json();
      renderChatMessages(Array.isArray(msgs) ? msgs : []);
    } catch (e) {
      console.warn('[Chat] Error:', e);
    }
  }

  function renderChatOffline() {
    const container = document.getElementById('party-chat-messages');
    if (container) container.innerHTML = '<div class="party-chat-offline">⚙️ Chat no disponible. Configura RADIOS_GAS_URL.</div>';
  }

  function renderChatMessages(msgs) {
    const container = document.getElementById('party-chat-messages');
    if (!container) return;
    if (!msgs.length) {
      container.innerHTML = '<div class="party-chat-empty">💬 Sin mensajes hoy. ¡Sé el primero!</div>';
      return;
    }
    const myName = (state?.authUser?.nombre || localStorage.getItem('mgm_chat_name') || '').trim();
    container.innerHTML = msgs.map(m => {
      const isMe = myName && m.nombre === myName;
      const hora = m.ts ? new Date(m.ts).toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' }) : '';
      return `
        <div class="party-chat-msg ${isMe ? 'me' : 'them'}">
          ${!isMe ? `<div class="party-chat-author">${m.nombre}</div>` : ''}
          <div class="party-chat-bubble">${escapeHtml(m.mensaje)}</div>
          <div class="party-chat-time">${hora}</div>
        </div>
      `;
    }).join('');
    container.scrollTop = container.scrollHeight;
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.sendPartyChat = async function () {
    const input = document.getElementById('party-chat-input');
    const mensaje = input ? input.value.trim() : '';
    if (!mensaje) return;

    const gasUrl = CFG.RADIOS_GAS_URL && CFG.RADIOS_GAS_URL !== 'PENDIENTE_RADIOS_GAS_URL'
      ? CFG.RADIOS_GAS_URL : null;
    if (!gasUrl) { if (typeof showToast === 'function') showToast('Chat no disponible.', 'fa-solid fa-circle-exclamation'); return; }

    const nombre = (state?.authUser?.nombre || localStorage.getItem('mgm_chat_name') || 'Invitado').trim();
    const cedula = state?.authUser?.cedula || '';

    // Optimistic UI
    const container = document.getElementById('party-chat-messages');
    if (container) {
      const emptyEl = container.querySelector('.party-chat-empty');
      if (emptyEl) emptyEl.remove();
      const hora = new Date().toLocaleTimeString('es-PA', { hour: '2-digit', minute: '2-digit' });
      container.innerHTML += `<div class="party-chat-msg me"><div class="party-chat-bubble">${escapeHtml(mensaje)}</div><div class="party-chat-time">${hora}</div></div>`;
      container.scrollTop = container.scrollHeight;
    }
    if (input) input.value = '';

    try {
      await fetch(gasUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: 'chat_send', nombre, mensaje, cedula })
      });
    } catch (e) { console.warn('[Chat] Error enviando:', e); }
  };

  // ── Hook en tab switching ──────────────────────────────────────────────────
  const _orig = window.switchMainTab;
  if (typeof _orig === 'function') {
    window.switchMainTab = function (tabName) {
      _orig(tabName);
      if (tabName === 'party') {
        // Ocultar mini-bar de promos normal cuando entra Modo Fiesta
        document.getElementById('audio-mini-bar')?.classList.add('hidden');
        if (!hasInitialized) {
          hasInitialized = true;
          initPartyData();
        }
      } else {
        // Al salir de Modo Fiesta: pausar party, restablecer mini-bar de promos
        stopPartyPromoSchedule();
        if (typeof partyAudio !== 'undefined' && partyAudio) partyAudio.pause();
        document.getElementById('audio-mini-bar')?.classList.remove('hidden');
      }
    };
  }

  window.initPartyMode = function () {
    // ⚠️ AUTOPLAY FIX: Los navegadores bloquean audio si no hay gesto del usuario.
    // Desbloqueamos el elemento de audio SINCÓNICAMENTE en el mismo clic.
    if (partyAudio && !partyAudio._unlocked) {
      partyAudio.muted = true;
      partyAudio.play().then(() => {
        partyAudio.pause();
        partyAudio.muted = false;
        partyAudio.currentTime = 0;
        partyAudio._unlocked = true;
      }).catch(() => {
        // En Safari móvil puede fallar igual — el usuario deberá pulsar play manualmente
        partyAudio.muted = false;
        partyAudio._unlocked = true;
      });
    }

    if (!hasInitialized) { hasInitialized = true; initPartyData(); }
    if (typeof window.switchMainTab === 'function') window.switchMainTab('party');
  };

  // ── Fallback de emisoras hardcodeadas ────────────────────────────────────
  const EMISORAS_FALLBACK = [
    { id: 1, nombre: 'Super Q FM', freq: '90.5 FM', url: 'https://sqserver.superqpanama.net:8005/superqpanama', logo: 'https://www.dropbox.com/scl/fi/qy3byy8j6jjy8g8sdjh5t/super-q-fm.webp?rlkey=63wpvscqhigec1gygiscuzb6a&st=q4v5oah4&raw=1', isHls: false },
    { id: 2, nombre: 'Tropi Q', freq: '99.7 FM', url: 'https://www.streaming507.net:8140/stream', logo: 'https://www.dropbox.com/scl/fi/njbuxdn3knw3kd7ltcdky/tropi-q.webp?rlkey=y9zgnk8k71x050qjbop4y1p0m&st=88rrlpet&raw=1', isHls: false },
    { id: 3, nombre: 'Fabulosa Estéreo', freq: '100.5 FM', url: 'https://servidor24-1.brlogic.com:7018/live', logo: 'https://www.dropbox.com/scl/fi/m9dswoee6gcmrycl3xkv5/fabulosa-estereo.webp?rlkey=gbmzowm7byzvjqnqgfmp7x6wb&st=p0m5wme0&raw=1', isHls: false },
    { id: 4, nombre: 'Caliente', freq: '96.9 FM', url: 'https://s9.stweb.tv/thinkindot-fast-2/live/playlist.m3u8', logo: 'https://www.dropbox.com/scl/fi/ykp1jg3jj19oc5axcmf68/caliente-radio.webp?rlkey=jy8smgfw5ubi4ee47uyc9hl87&st=7tazfj3v&raw=1', isHls: true },
    { id: 5, nombre: 'La Exitosa', freq: '95.3 FM', url: 'https://stream-280.surfernetwork.com/k7qfxuec8e9uv', logo: 'https://www.dropbox.com/scl/fi/rskllf6acpb4a1jag6frc/la-exitosa.webp?rlkey=oet4qvpgi9zxvopo4ehykz7z5&st=cr64clnf&raw=1', isHls: false },
    { id: 6, nombre: 'La Mega', freq: '98.1 FM', url: 'https://usest-sp1.golivestream.net/8022/stream', logo: 'https://www.dropbox.com/scl/fi/kur6v7aysqi2gvhqbd6qh/la-mega-981-fm.webp?rlkey=wd7buytaaq5vk3w6lyesro8d0&st=ui5s8qk1&raw=1', isHls: false },
    { id: 7, nombre: 'FM Lo Nuestro', freq: '102.1 FM', url: 'https://www.streaming507.net:8136/stream', logo: 'https://www.dropbox.com/scl/fi/9y4g34gndxmj5v1z56ep9/lo-nuestro-1021.webp?rlkey=gnwt91rm8v8w363jxbdkh2zkq&st=p1sbvc29&raw=1', isHls: false },
    { id: 8, nombre: 'La KY', freq: '92.5 FM', url: 'https://18163.live.streamtheworld.com/LAKY_PANAMA.mp3', logo: 'https://www.dropbox.com/scl/fi/sbnq1k3vjmyn7u7wruo6m/la-ky.webp?rlkey=euuvvkzpu7bduyudv0ft8w36c&st=rbn48q4y&raw=1', isHls: false },
    { id: 9, nombre: 'WAO', freq: '97.1 FM', url: 'https://stream-179.zeno.fm/g7ayu7wbr2zuv', logo: 'https://www.dropbox.com/scl/fi/yctrvxzu27enbhky4pxlf/wao-9712.webp?rlkey=a1waf6l012zqoc0mou8rt2xy0&st=cj0aznei&raw=1', isHls: false },
    { id: 10, nombre: 'Quiubo Estéreo', freq: '103.3 FM', url: 'https://14623.live.streamtheworld.com/QUBO.mp3', logo: 'https://www.dropbox.com/scl/fi/5hohjp4puegs9me0fsa07/quiubo-estereo.webp?rlkey=k4unnguk4xalhdl5ragcnrvxa&st=w1x7z1wx&raw=1', isHls: false },
    { id: 11, nombre: 'Panama Hit Radio', freq: 'Online', url: 'https://www.streaming507.net:8024/stream', logo: 'https://www.dropbox.com/scl/fi/g0nec9icf98862bt33a44/panama-hit-radio.webp?rlkey=z40pdi1swldb27hx0q6oho2vp&st=uqgc33er&raw=1', isHls: false },
    { id: 12, nombre: 'Theurbanflow507', freq: 'Online', url: 'https://radio.chatarrarecords.com/listen/theurbanflow507.net/radio.mp3', logo: 'https://www.dropbox.com/scl/fi/qlo4kqt6nne3sl2m39rr5/theurbanflow507.webp?rlkey=mc411a2ivdcg0y63prkf5lunv&st=k4nop25b&raw=1', isHls: false },
    { id: 13, nombre: 'Marbella Stereo', freq: '104.3 FM', url: 'https://sonic.host-live.com:10839/stream', logo: 'https://www.dropbox.com/scl/fi/pba2hu4cm1fzlpr9mdevu/marbella-stereo.webp?rlkey=qbvll0kavqpvr2st6ng6a8ykv&st=jq6iiwh5&raw=1', isHls: false },
    { id: 14, nombre: 'Play', freq: '103.7 FM', url: 'https://playerservices.streamtheworld.com/api/livestream-redirect/PLAY_PANAMA.mp3', logo: 'https://www.dropbox.com/scl/fi/xn6jtv6097y8beh05il5f/play.webp?rlkey=f4bj36p5cvwl6pydyfedbx6sd&st=fw8dktyt&raw=1', isHls: false },
    { id: 15, nombre: 'FM 99', freq: '99.3 FM', url: 'https://c34.radioboss.fm/stream/969', logo: 'https://www.dropbox.com/scl/fi/9mg6unzojz3ccyz8qt64d/fm99.webp?rlkey=dlnujiemgcbh1ew3q9ludwtor&st=5selgm1w&raw=1', isHls: false },
    { id: 16, nombre: 'Wakala Radio', freq: 'Online', url: 'https://wakalaradio.radioca.st/stream', logo: 'https://www.dropbox.com/scl/fi/mdon1hgxrw1roesbdfvmy/wakala-radio.webp?rlkey=91vk78tv3utr9o7h8ujlbouep&st=ujvxkmel&raw=1', isHls: false },
    { id: 17, nombre: 'La Tipik', freq: '107.3 FM', url: 'https://stream.mixesurbanospty.com:8090/tipik.mp3', logo: 'https://www.dropbox.com/scl/fi/vorm7mmijk0coooiqmtvr/la-tipik.webp?rlkey=cykebvrlm98whbm43s66muw61&st=zfce31ph&raw=1', isHls: false },
    { id: 18, nombre: 'Mixes Azuero', freq: 'Online', url: 'https://stream.zeno.fm/zpft5vns4tzuv', logo: 'https://www.dropbox.com/scl/fi/uq4l8sndjw8jmia313s4e/mixes-azuero-radio-panama.webp?rlkey=pnewg6e7pynsj67sbj319zwig&st=61x8vzt2&raw=1', isHls: false },
    { id: 19, nombre: 'Ep3 Radio - Reventon', freq: 'Online', url: 'https://radiostream.interven.ca/listen/elpincay/radio.mp3', logo: 'https://www.dropbox.com/scl/fi/bzjkxp7oisig26z9nbgla/ep3-radio-reventon.webp?rlkey=fihq6atkdyomsqlf6veiit4lc&st=r72z6xc6&raw=1', isHls: false },
    { id: 20, nombre: 'Rockeros Online', freq: 'Online', url: 'https://stream.zeno.fm/ds3c8nx8yuquv', logo: 'https://www.dropbox.com/scl/fi/u9myr05zcenq2uaoi58m5/rockeros-online-radio.webp?rlkey=xaaxb3yam1mv8am712czzrpuh&st=afgtw2h3&raw=1', isHls: false }
  ];

})();
/* ==========================================================================
   MÓDULO RASTREO — SEGUIMIENTO DE DESPACHOS (Global)
   Endpoint: RASTREO_GAS_URL
   ========================================================================== */
(function () {
  'use strict';

  // URL del backend (Debe reemplazarse con el despliegue de rastreo_backend.gs)
  const RASTREO_GAS_URL = window.CFG.RASTREO_GAS_URL;

  // Mapa de estados de Rastreo → { clase CSS, icono, progress % }
  const RASTREO_ESTADO_MAP = {
    '1': { cls: 'recibido', icon: 'fa-box', progress: 25, label: 'Pago Confirmado' },
    '2': { cls: 'diagnostico', icon: 'fa-boxes-packing', progress: 50, label: 'Empacado / Preparando' },
    '3': { cls: 'reparacion', icon: 'fa-truck-fast', progress: 75, label: 'En Camino' },
    '4': { cls: 'entregado', icon: 'fa-check-double', progress: 100, label: 'Completado' }
  };

  function getRastreoEstadoInfo(rawEstado) {
    if (!rawEstado) return { cls: 'default', icon: 'fa-circle-question', progress: 0, label: rawEstado || 'Desconocido' };
    const key = String(rawEstado).trim();
    return RASTREO_ESTADO_MAP[key] || { cls: 'default', icon: 'fa-circle-question', progress: 20, label: 'Actualizado' };
  }

  function rastreoSetLoading(on) {
    const btn = document.querySelector('#rastreoConsultaForm button[type="submit"]');
    if (!btn) return;
    btn.disabled = on;
    const spanText = btn.querySelector('span:first-child');
    if (spanText) spanText.textContent = on ? 'Buscando Paquete...' : 'Rastrear Pedido';
  }

  function rastreoShowError(msg) {
    const resultDiv = document.getElementById("rastreo-resultado");
    if (!resultDiv) return;
    resultDiv.innerHTML = `
      <div class="error-msg" style="background: #FEF2F2; color: #991B1B; padding: 20px; border-radius: 16px; border: 1px solid #FECACA; display: flex; align-items: center; gap: 16px;">
        <div class="error-icon" style="background: #FEE2E2; color: #EF4444; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><span class="material-icons-round">error_outline</span></div>
        <div>
          <strong style="font-size:16px;">Paquete no encontrado</strong><br>
          <span style="font-size:14px;opacity:0.9;">${msg || 'Verifica que el número de rastreo y correo sean correctos.'}</span>
        </div>
      </div>`;
  }

  // Tarjeta compacta para la lista de paquetes del usuario logueado
  function buildRastreoCard(item) {
    const estado = getRastreoEstadoInfo(item.estado);
    const fechaActualizacion = item.fecha_actualizacion || '—';
    const transporte = item.transportista || '—';
    const guia = item.num_guia || '';
    const numRastreo = item.id_rastreo || '';
    const isDone = estado.progress === 100;

    return `
      <div class="rma-item-card" onclick="window.consultarRastreoAutomatico('${numRastreo}', '${item.email || item.cedula}')" style="cursor:pointer;">
        <div class="rma-card-top">
          <span class="rma-code-tag" style="color:#0284C7; background:#E0F2FE; border-color:#BAE6FD;">${numRastreo}</span>
          <span class="rma-status-chip ${isDone ? 'done' : 'progress'}">
            <i class="fa-solid ${estado.icon}"></i> ${estado.label}
          </span>
        </div>
        <div class="rma-product-name" style="font-size: 13px; color: #334155;">Factura: ${item.factura || 'N/A'}</div>
        <div class="rma-issue-preview" style="border-left-color: #38BDF8;">Transporte: ${transporte} ${guia ? ' (Guía: ' + guia + ')' : ''}</div>
        <div class="rma-card-bottom">
          <span class="rma-card-date"><i class="fa-regular fa-clock" style="margin-right:4px;"></i>${fechaActualizacion}</span>
          <div class="rma-card-actions">
            ${isDone ? `
              <button class="btn-action-ver" onclick="event.stopPropagation(); window.quitarRastreoDeLista('${numRastreo}', true)" style="background: var(--bg-card-alt); color: #EF4444; border: 1px solid #FECACA; padding: 6px 10px;">
                <i class="fa-regular fa-trash-can" style="margin-right: 5px; font-size: 12px;"></i>Borrar
              </button>
              <button class="btn-action-ver" onclick="event.stopPropagation(); window.quitarRastreoDeLista('${numRastreo}', false)" style="background: var(--bg-card-alt); color: var(--text-dark); border: 1px solid var(--border-light); padding: 6px 10px;">
                <i class="fa-solid fa-box-archive" style="margin-right: 5px; font-size: 12px;"></i>Archivar
              </button>
            ` : ''}
            <button class="btn-action-ver" style="background: linear-gradient(135deg, #0284C7, #0369A1);">Ver Seguimiento</button>
          </div>
        </div>
      </div>`;
  }

  window.toggleManualRastreoSearch = function () {
    const form = document.getElementById("rastreoConsultaForm");
    const icon = document.getElementById("manualRastreoToggleIcon");
    if (!form) return;
    if (form.style.display === "none" || !form.style.display) {
      form.style.display = "block";
      if (icon) icon.textContent = "expand_less";
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      form.style.display = "none";
      if (icon) icon.textContent = "expand_more";
    }
  };

  window.cerrarDetalleRastreo = function () {
    const res = document.getElementById("rastreo-resultado");
    if (res) res.innerHTML = "";
    const dashboard = document.getElementById("rastreoUserDashboard");
    if (dashboard) dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function getRastreoCurrentUser() {
    try {
      return JSON.parse(localStorage.getItem('mgm_auth_user')) || (window.state && window.state.authUser);
    } catch (error) {
      console.warn('No se pudo leer la cuenta para gestionar el archivo de rastreo:', error);
      return null;
    }
  }

  async function postRastreoArchiveAction(payload) {
    const response = await fetch(RASTREO_GAS_URL, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    const result = await response.json();
    if (!response.ok || !result || !result.success) {
      throw new Error(result && result.message ? result.message : 'No se pudo actualizar el archivo de rastreo.');
    }
    return result;
  }

  window.archivarRastreoCompartido = async function (idRastreo) {
    const user = getRastreoCurrentUser();
    const identificador = user && (user.cedula || user.email);
    if (!identificador) throw new Error('Inicia sesión para archivar este paquete.');
    return postRastreoArchiveAction({
      action: 'archivar_rastreo',
      id_rastreo: idRastreo,
      identificador: identificador
    });
  };

  window.restaurarRastreosArchivados = async function (idRastreo) {
    const user = getRastreoCurrentUser();
    const identificador = user && (user.cedula || user.email);
    if (!identificador) throw new Error('Inicia sesión para restaurar paquetes archivados.');

    try {
      await postRastreoArchiveAction({
        action: 'restaurar_rastreo',
        id_rastreo: idRastreo || '',
        identificador: identificador
      });
      if (typeof window.closeAppModal === 'function') window.closeAppModal('modal-rastreo-archivados');
      if (typeof window.loadUserActiveRastreos === 'function') await window.loadUserActiveRastreos();
      if (typeof window.showToast === 'function') {
        window.showToast(idRastreo ? 'Paquete restaurado.' : 'Paquetes restaurados.', 'fa-solid fa-box-open');
      }
    } catch (error) {
      console.error('No se pudieron restaurar los paquetes archivados:', error);
      if (typeof window.showToast === 'function') {
        window.showToast(error.message || 'No se pudieron restaurar los paquetes.', 'fa-solid fa-triangle-exclamation');
      }
    }
  };

  window.quitarRastreoDeLista = function (rastreo, isDelete) {
    const modal = document.getElementById('modal-confirm-quitar-rma');
    if (!modal) {
      // Fallback si no está el modal en el DOM
      if (!confirm(isDelete ? '¿Seguro que deseas borrar este paquete de tu historial permanentemente?' : '¿Deseas archivar este paquete?')) return;
      const action = isDelete
        ? Promise.resolve().then(() => {
            const list = JSON.parse(localStorage.getItem('mgm_deleted_rastreos') || '[]');
            if (!list.includes(rastreo)) {
              list.push(rastreo);
              localStorage.setItem('mgm_deleted_rastreos', JSON.stringify(list));
            }
          })
        : window.archivarRastreoCompartido(rastreo);
      action.then(() => {
        if (window.loadUserActiveRastreos) window.loadUserActiveRastreos();
      }).catch(error => {
        console.error('Error modificando rastreo:', error);
        if (typeof window.showToast === 'function') {
          window.showToast(error.message || 'No se pudo archivar el paquete.', 'fa-solid fa-triangle-exclamation');
        }
      });
      return;
    }

    const titleEl = document.getElementById('modal-quitar-title');
    const descEl = document.getElementById('modal-quitar-desc');
    const rmaLabel = document.getElementById('modal-quitar-rma-number');
    const iconWrap = document.getElementById('modal-quitar-icon-wrapper');
    const iconEl = document.getElementById('modal-quitar-icon');
    const btnOk = document.getElementById('btn-quitar-rma-ok');

    if (rmaLabel) rmaLabel.textContent = rastreo;

    if (isDelete) {
      if (titleEl) titleEl.textContent = '¿Borrar paquete permanentemente?';
      if (descEl) descEl.innerHTML = 'El paquete <strong id="modal-quitar-rma-number" style="color: var(--primary-blue);">' + rastreo + '</strong> será eliminado permanentemente de tu historial local.';
      if (iconWrap) { iconWrap.style.background = 'linear-gradient(135deg, #fee2e2, #fecaca)'; iconWrap.style.borderColor = '#fca5a5'; }
      if (iconEl) { iconEl.className = 'fa-regular fa-trash-can'; iconEl.style.color = '#ef4444'; }
      if (btnOk) { btnOk.innerHTML = '<i class="fa-regular fa-trash-can" style="margin-right: 5px; font-size: 12px;"></i>Borrar'; btnOk.style.color = '#ef4444'; }
    } else {
      if (titleEl) titleEl.textContent = '¿Archivar paquete?';
      if (descEl) descEl.innerHTML = 'El paquete <strong id="modal-quitar-rma-number" style="color: var(--primary-blue);">' + rastreo + '</strong> será retirado de tu vista principal.<br>Podrás restaurarlo luego.';
      if (iconWrap) { iconWrap.style.background = 'linear-gradient(135deg, #dbeafe, #bfdbfe)'; iconWrap.style.borderColor = '#93c5fd'; }
      if (iconEl) { iconEl.className = 'fa-solid fa-box-archive'; iconEl.style.color = '#3b82f6'; }
      if (btnOk) { btnOk.innerHTML = '<i class="fa-solid fa-box-archive" style="margin-right: 5px; font-size: 12px;"></i>Archivar'; btnOk.style.color = '#3b82f6'; }
    }

    if (btnOk) {
      btnOk.onclick = async function () {
        modal.classList.remove('active');
        try {
          if (isDelete) {
            const list = JSON.parse(localStorage.getItem('mgm_deleted_rastreos') || '[]');
            if (!list.includes(rastreo)) {
              list.push(rastreo);
              localStorage.setItem('mgm_deleted_rastreos', JSON.stringify(list));
            }
          } else {
            await window.archivarRastreoCompartido(rastreo);
          }
          if (window.loadUserActiveRastreos) window.loadUserActiveRastreos();
        } catch (error) {
          console.error('Error modificando rastreo:', error);
          if (typeof window.showToast === 'function') {
            window.showToast(error.message || 'No se pudo archivar el paquete.', 'fa-solid fa-triangle-exclamation');
          }
        }
      };
    }
    
    modal.classList.add('active');
  };

  window.consultarRastreoAutomatico = function (rastreo, email) {
    const form = document.getElementById("rastreoConsultaForm");
    if (form) {
      form.rastreo.value = rastreo;
      form.email.value = email;
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Cargar paquetes activos para el cliente logueado
  window.loadUserActiveRastreos = async function () {
    const container = document.getElementById("rastreoUserDashboard");
    const consultaForm = document.getElementById("rastreoConsultaForm");
    const toggleWrap = document.getElementById("manualRastreoSearchToggleWrap");
    const headerTitle = document.getElementById("rastreoHeaderTitle");
    const headerSubtitle = document.getElementById("rastreoHeaderSubtitle");
    const headerBadge = document.getElementById("rastreoHeaderUserBadge");

    let user = null;
    try { user = JSON.parse(localStorage.getItem('mgm_auth_user')) || (window.state && window.state.authUser); } catch (e) { }

    if (!user) {
      // Cliente no logueado
      if (container) container.style.display = "none";
      if (consultaForm) consultaForm.style.display = "block";
      if (toggleWrap) toggleWrap.style.display = "none";
      if (headerTitle) headerTitle.textContent = "Rastrear Pedido";
      if (headerSubtitle) headerSubtitle.textContent = "Ingresa los datos para ver el estado de tu envío";
      if (headerBadge) headerBadge.innerHTML = "";
      return;
    }

    // Cliente Logueado
    if (headerTitle) headerTitle.textContent = "Mis Pedidos";
    if (headerSubtitle) headerSubtitle.textContent = "Seguimiento de tus envíos";
    if (headerBadge) {
      headerBadge.innerHTML = `<span class="rma-user-badge-header" style="background:#E0F2FE; color:#0369A1;"><i class="fa-solid fa-circle-user"></i> ${user.nombre || 'Mi Cuenta'}</span>`;
    }

    if (container) {
      container.style.display = "block";
      container.innerHTML = `<div style="text-align:center; padding: 20px; color: #64748b;"><i class="fa-solid fa-spinner fa-spin" style="margin-right:8px;"></i>Buscando tus envíos...</div>`;
    }
    if (consultaForm) consultaForm.style.display = "none";
    if (toggleWrap) toggleWrap.style.display = "block";

    try {
      const query = new URLSearchParams({
        action: 'buscar_cedula',
        cedula: user.cedula || '',
        email: user.email || ''
      });
      const response = await fetch(`${RASTREO_GAS_URL}?${query.toString()}`);
      const payload = await response.json();
      if (!response.ok || !payload || payload.success === false || !Array.isArray(payload.data)) {
        throw new Error(payload && payload.message ? payload.message : 'No se pudieron cargar tus envíos.');
      }

      const ownedItems = payload.data;
      const itemIds = new Set(ownedItems.map(item => String(item.id_rastreo || '').trim().toUpperCase()));
      const deleted = new Set();
      let legacyDismissed = [];
      try {
        JSON.parse(localStorage.getItem('mgm_deleted_rastreos') || '[]')
          .forEach(id => deleted.add(String(id || '').trim().toUpperCase()));
        legacyDismissed = JSON.parse(localStorage.getItem('mgm_dismissed_rastreos') || '[]')
          .map(id => String(id || '').trim())
          .filter(id => itemIds.has(id.toUpperCase()));
      } catch (error) {
        console.warn('No se pudieron leer las listas locales anteriores de rastreo:', error);
      }

      const archivedIds = new Set(
        Array.isArray(payload.archivados)
          ? payload.archivados.map(id => String(id || '').trim().toUpperCase()).filter(Boolean)
          : []
      );

      const pendingLegacyIds = legacyDismissed.filter(id => !archivedIds.has(id.toUpperCase()));
      if (pendingLegacyIds.length) {
        try {
          const migrated = await fetch(RASTREO_GAS_URL, {
            method: 'POST',
            body: JSON.stringify({
              action: 'archivar_rastreos',
              ids: pendingLegacyIds,
              identificador: user.cedula || user.email
            })
          });
          const migrationResult = await migrated.json();
          if (!migrated.ok || !migrationResult || !Array.isArray(migrationResult.archivados)) {
            throw new Error(migrationResult && migrationResult.message ? migrationResult.message : 'No se pudieron sincronizar los archivados anteriores.');
          }
          migrationResult.archivados.forEach(id => archivedIds.add(String(id).trim().toUpperCase()));
          const migratedIds = new Set(migrationResult.archivados.map(id => String(id).trim().toUpperCase()));
          legacyDismissed = legacyDismissed.filter(id => !migratedIds.has(id.toUpperCase()));
          if (legacyDismissed.length) localStorage.setItem('mgm_dismissed_rastreos', JSON.stringify(legacyDismissed));
          else localStorage.removeItem('mgm_dismissed_rastreos');
          if (migrationResult.errores && migrationResult.errores.length) {
            console.warn('Algunos archivados locales de rastreo no pudieron sincronizarse:', migrationResult.errores);
          }
        } catch (error) {
          console.warn('No se pudieron sincronizar todavía los archivados locales de rastreo:', error);
        }
      }

      legacyDismissed.forEach(id => archivedIds.add(id.toUpperCase()));
      const archivedItems = ownedItems.filter(item => {
        const id = String(item.id_rastreo || '').trim().toUpperCase();
        return id && archivedIds.has(id) && !deleted.has(id);
      });
      const visibleItems = ownedItems.filter(item => {
        const id = String(item.id_rastreo || '').trim().toUpperCase();
        return id && !archivedIds.has(id) && !deleted.has(id);
      });

      const escapeHtml = value => String(value == null ? '' : value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      })[character]);
      const archivedSection = archivedItems.length ? `
        <button type="button" class="rma-open-archives rastreo-open-archives" style="
          display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;
          margin-top:12px;padding:12px 14px;background:var(--bg-surface);
          border:1px solid var(--border-light);border-radius:14px;color:var(--text-dark);
          font:inherit;font-size:13px;font-weight:700;cursor:pointer;">
          <span><i class="fa-solid fa-box-archive" style="margin-right:7px;color:#0284C7;"></i>
            Envíos archivados (${archivedItems.length})</span>
          <span style="color:#0284C7;white-space:nowrap;">Abrir <i class="fa-solid fa-chevron-right" style="font-size:10px;"></i></span>
        </button>` : '';

      const archiveModal = document.getElementById('modal-rastreo-archivados');
      const archiveList = document.getElementById('rastreo-archived-list');
      const archiveCount = document.getElementById('rastreo-archived-count');
      const restoreAllButton = document.getElementById('rastreo-restore-all');
      if (archiveList) {
        archiveList.innerHTML = archivedItems.map(item => `
          <div class="rma-item-card rastreo-archived-item" style="margin-bottom:10px;">
            <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:10px;">
              <div style="min-width:0;">
                <div style="font-weight:800;color:var(--text-main);">${escapeHtml(item.id_rastreo)}</div>
                <div style="font-size:12px;color:var(--text-muted);margin-top:4px;">
                  Factura: ${escapeHtml(item.factura || 'N/A')} · ${escapeHtml(getRastreoEstadoInfo(item.estado).label)}
                </div>
                <div style="font-size:11px;color:var(--text-muted);margin-top:3px;">
                  ${escapeHtml(item.fecha_completado || item.fecha_actualizacion || '')}
                </div>
              </div>
              <button type="button" class="btn-action-ver rma-archive-action rastreo-restore-one"
                data-rastreo="${escapeHtml(item.id_rastreo)}" style="flex-shrink:0;">
                <i class="fa-solid fa-rotate-left" aria-hidden="true"></i>
                <span>Restaurar</span>
              </button>
            </div>
          </div>
        `).join('') || '<div style="padding:24px;text-align:center;color:var(--text-muted);">No hay envíos archivados.</div>';
        archiveList.querySelectorAll('.rastreo-restore-one').forEach(button => {
          button.addEventListener('click', () => window.restaurarRastreosArchivados(button.dataset.rastreo));
        });
      }
      if (archiveCount) archiveCount.textContent = String(archivedItems.length);
      if (restoreAllButton) {
        restoreAllButton.style.display = archivedItems.length > 1 ? 'inline-flex' : 'none';
        restoreAllButton.parentElement.style.display = archivedItems.length > 1 ? 'block' : 'none';
        restoreAllButton.onclick = () => window.restaurarRastreosArchivados();
      }

      if (container) {
        container.innerHTML = visibleItems.length
          ? `<div class="rma-equipos-list">${visibleItems.map(buildRastreoCard).join('')}</div>`
          : `<div style="background:#F8FAFC;border:1px dashed #CBD5E1;border-radius:16px;padding:30px 20px;text-align:center;">
              <div style="background:#E2E8F0;width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;color:#64748B;">
                <span class="material-icons-round" style="font-size:24px;">inventory_2</span>
              </div>
              <h4 style="margin:0 0 6px;font-size:15px;color:#334155;">Sin envíos activos</h4>
              <p style="margin:0;font-size:13px;color:#64748B;line-height:1.4;">Tus paquetes completados se conservan en el archivo.</p>
            </div>`;
        if (archivedSection) {
          container.insertAdjacentHTML('beforeend', archivedSection);
          const openButton = container.querySelector('.rastreo-open-archives');
          if (openButton && archiveModal) {
            openButton.addEventListener('click', () => {
              if (typeof window.openAppModal === 'function') window.openAppModal('modal-rastreo-archivados');
              else archiveModal.classList.add('active');
            });
          }
        }
      }
    } catch (error) {
      console.error('No se pudieron cargar los envíos del cliente:', error);
      if (container) {
        container.innerHTML = '<div style="color:#EF4444;text-align:center;padding:15px;font-size:13px;"></div>';
        container.firstElementChild.textContent = error.message || 'Error de conexión con el servidor.';
      }
    }
  };

  // Manejo del Submit del formulario
  const consultaForm = document.getElementById("rastreoConsultaForm");
  if (consultaForm) {
    consultaForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const rastreo = consultaForm.rastreo.value.trim();
      const email = consultaForm.email.value.trim();
      const isTrackingId = /^TRK-[A-Z0-9-]+$/i.test(rastreo);
      const loader = document.getElementById("rastreo-loader");
      const resultDiv = document.getElementById("rastreo-resultado");

      consultaForm.querySelectorAll(".field").forEach(f => f.classList.remove("error"));
      if (!rastreo) consultaForm.rastreo.parentElement.classList.add("error");
      if (!email && !isTrackingId) consultaForm.email.parentElement.classList.add("error");
      if (!rastreo || (!email && !isTrackingId)) return;

      resultDiv.innerHTML = "";
      loader.classList.remove("hidden");
      rastreoSetLoading(true);

      try {
        const lookupUrl = `${RASTREO_GAS_URL}?action=buscar_factura&factura=${encodeURIComponent(rastreo)}`
          + (email ? `&email=${encodeURIComponent(email)}` : '');
        const res = await fetch(lookupUrl);
        const payload = await res.json();

        loader.classList.add("hidden");
        rastreoSetLoading(false);

        if (!payload.success || !payload.data || payload.data.length === 0) {
          rastreoShowError();
          return;
        }

        const data = payload.data[0]; // Usamos el primer match
        const infoEstado = getRastreoEstadoInfo(data.estado);
        const isComplete = infoEstado.progress === 100;
        const historial = data.historial || [];

        let timelineHtml = '';
        if (historial.length > 0) {
          timelineHtml = `
            <div class="timeline-section">
              <div class="timeline-title">
                <span class="material-icons-round" style="color:#0284C7;">route</span>
                Ruta del Envío
              </div>
              <div class="timeline-track">
                ${historial.map((h, idx) => {
            const isLatest = idx === historial.length - 1;
            const hInfo = getRastreoEstadoInfo(h.estado);
            const isDone = hInfo.progress === 100;
            const stepClass = isDone ? 'done' : (isLatest ? 'latest' : '');
            const iconName = isDone ? 'task_alt' : (isLatest ? 'pending' : 'check');

            // Sobrescribir colores en el style para que match con Rastreo
            const styleOverride = isLatest ? 'background: #0284C7; border-color: #0284C7;' : '';
            const boxOverride = isLatest ? 'box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.2);' : '';

            return `
                    <div class="timeline-step ${stepClass}">
                      <div class="timeline-dot" style="${styleOverride} ${boxOverride}">
                        <span class="material-icons-round" style="font-size:11px; ${isLatest ? 'color:white;' : ''}">${iconName}</span>
                      </div>
                      <div class="timeline-header">
                        <span class="timeline-estado">${hInfo.label}</span>
                        <span class="timeline-fecha">${h.fecha || ''}</span>
                      </div>
                      ${h.notas ? `<div class="timeline-notas">${h.notas}</div>` : ''}
                    </div>`;
          }).join('')}
              </div>
            </div>`;
        }

        resultDiv.innerHTML = `
          <div class="estado-box" style="border-top: 4px solid ${isComplete ? '#10B981' : '#0284C7'};">
            <div class="estado-header">
              <span class="rma-badge" style="background:#E0F2FE; color:#0369A1;"><span class="material-icons-round" style="font-size:14px;vertical-align:middle;margin-right:4px;">local_shipping</span>${data.id_rastreo}</span>
              <span class="material-icons-round" style="color:${isComplete ? '#10B981' : '#0284C7'};opacity:0.2;font-size:32px;">verified</span>
            </div>
            <div class="estado-title">Estado del Pedido</div>
            <h3 class="estado-value" style="background:linear-gradient(135deg, ${isComplete ? '#059669, #10B981' : '#0369A1, #0284C7'}); -webkit-background-clip:text; -webkit-text-fill-color:transparent;">${infoEstado.label}</h3>
            
            <!-- Barra de Progreso Tracker Visual -->
            <div class="rma-tracker">
              <div class="rma-tracker-progress" style="width:${Math.min(infoEstado.progress, 100)}%; background: ${isComplete ? '#10B981' : '#0284C7'};"></div>
              
              <div class="rma-step ${infoEstado.progress >= 25 ? 'completed' : ''} ${infoEstado.progress === 25 ? 'active' : ''}">
                <div class="rma-step-icon" style="${infoEstado.progress > 25 ? 'background:#10B981;border-color:#10B981;color:white;' : ''} ${infoEstado.progress === 25 ? 'background:#0284C7;border-color:#0284C7;color:white;box-shadow:0 0 10px rgba(2,132,199,0.4);' : ''}"><i class="fa-solid fa-box"></i></div>
                <div class="rma-step-label">Pagado</div>
              </div>
              <div class="rma-step ${infoEstado.progress >= 50 ? 'completed' : ''} ${infoEstado.progress === 50 ? 'active' : ''}">
                <div class="rma-step-icon" style="${infoEstado.progress > 50 ? 'background:#10B981;border-color:#10B981;color:white;' : ''} ${infoEstado.progress === 50 ? 'background:#0284C7;border-color:#0284C7;color:white;box-shadow:0 0 10px rgba(2,132,199,0.4);' : ''}"><i class="fa-solid fa-boxes-packing"></i></div>
                <div class="rma-step-label">Empacado</div>
              </div>
              <div class="rma-step ${infoEstado.progress >= 75 ? 'completed' : ''} ${infoEstado.progress === 75 ? 'active' : ''}">
                <div class="rma-step-icon" style="${infoEstado.progress > 75 ? 'background:#10B981;border-color:#10B981;color:white;' : ''} ${infoEstado.progress === 75 ? 'background:#0284C7;border-color:#0284C7;color:white;box-shadow:0 0 10px rgba(2,132,199,0.4);' : ''}"><i class="fa-solid fa-truck-fast"></i></div>
                <div class="rma-step-label">Camino</div>
              </div>
              <div class="rma-step ${infoEstado.progress >= 100 ? 'completed' : ''} ${infoEstado.progress === 100 ? 'active' : ''}">
                <div class="rma-step-icon" style="${infoEstado.progress >= 100 ? 'background:#10B981;border-color:#10B981;color:white;box-shadow:0 0 10px rgba(16,185,129,0.4);' : ''}"><i class="fa-solid fa-check-double"></i></div>
                <div class="rma-step-label">Entregado</div>
              </div>
            </div>

            <div class="info-list" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px;">
              <div class="info-item">
                <span class="material-icons-round info-icon" style="color:#0284C7;">receipt_long</span>
                <div class="info-content">
                  <div class="info-label">Factura / Referencia</div>
                  <p class="info-text">${data.factura || 'N/A'}</p>
                </div>
              </div>
              <div class="info-item">
                <span class="material-icons-round info-icon" style="color:#0284C7;">person</span>
                <div class="info-content">
                  <div class="info-label">Destinatario</div>
                  <p class="info-text">${data.cliente_nombre || 'N/A'}</p>
                </div>
              </div>
              <div class="info-item">
                <span class="material-icons-round info-icon" style="color:#0284C7;">local_shipping</span>
                <div class="info-content">
                  <div class="info-label">Transportista Asignado</div>
                  <p class="info-text">${data.transportista || 'N/A'}</p>
                </div>
              </div>
              ${data.num_guia ? `
              <div class="info-item">
                <span class="material-icons-round info-icon" style="color:#10B981;">tag</span>
                <div class="info-content">
                  <div class="info-label" style="color:#065F46;">Número de Guía</div>
                  <p class="info-text" style="font-weight:bold; color:#047857;">${data.num_guia}</p>
                </div>
              </div>` : ''}
            </div>

            ${data.notas && (!historial || historial.length === 0) ? `
            <div class="notes-box">
              <span class="material-icons-round info-icon">speaker_notes</span>
              <div class="info-content">
                <div class="info-label" style="color:#475569;">Novedades del Envío</div>
                <p class="info-text" style="color:#334155;">${data.notas}</p>
              </div>
            </div>` : ''}
            
            ${timelineHtml}

            ${infoEstado.progress === 75 ? `
            <div style="text-align:center; margin-top:20px;">
              <button type="button" id="btn-confirmar-recepcion" onclick="window.confirmarRecepcionRastreo('${data.id_rastreo}', '${email}')"
                style="background:linear-gradient(135deg, #10B981, #059669); color:white; border:none; padding:12px 24px; border-radius:12px; font-size:15px; font-weight:800; cursor:pointer; display:inline-flex; align-items:center; gap:8px; box-shadow:0 4px 12px rgba(16,185,129,0.3); transition:all 0.2s;">
                <span class="material-icons-round">task_alt</span>
                <span>¡Ya recibí mi paquete!</span>
              </button>
              <p style="font-size:11px; color:#64748B; margin-top:8px;">Haz clic aquí únicamente cuando tengas el paquete en tus manos.</p>
            </div>` : ''}

            <div style="text-align:center; margin-top:16px;">
              <button type="button" onclick="window.cerrarDetalleRastreo()"
                style="background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; padding:9px 18px; border-radius:12px; font-size:13px; font-weight:700; cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
                <span class="material-icons-round" style="font-size:16px;">keyboard_arrow_up</span>
                <span>Ocultar Detalle</span>
              </button>
            </div>
          </div>`;
      } catch (err) {
        loader.classList.add("hidden");
        rastreoSetLoading(false);
        rastreoShowError("Error de conexión al servidor.");
      }
    });
  }

  function ensureRastreoConfirmModal() {
    let m = document.getElementById('modal-rastreo-confirm');
    if (!m) {
      m = document.createElement('div');
      m.className = 'app-modal';
      m.id = 'modal-rastreo-confirm';
      m.style.zIndex = '9500';
      m.innerHTML = `
        <div class="modal-content-card" style="max-width: 320px; padding: 0; overflow: hidden; border-radius: 22px;">
          <div style="background: linear-gradient(135deg, #eff6ff 0%, #f0f9ff 100%); padding: 28px 24px 20px; text-align: center; border-bottom: 1px solid var(--border-light);">
            <div style="width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #dbeafe, #bfdbfe); border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center; margin: 0 auto 14px; box-shadow: 0 4px 16px rgba(59,130,246,0.18);">
              <i class="fa-solid fa-box-open" style="font-size: 24px; color: #3b82f6;"></i>
            </div>
            <h3 style="font-size: 17px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px;">Confirmar Entrega</h3>
            <p style="font-size: 13px; color: var(--text-muted); margin: 0; line-height: 1.5;">¿Confirmas que recibiste tu paquete en buenas condiciones?<br>Esta acción no se puede deshacer.</p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; background: #fff;">
            <button onclick="closeAppModal('modal-rastreo-confirm')" style="padding: 16px 12px; background: #fff; border: none; border-right: 1px solid var(--border-light); font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 700; color: var(--text-muted); cursor: pointer; transition: background 0.18s, color 0.18s; border-radius: 0 0 0 22px;" onmouseover="this.style.background='#f8fafc'; this.style.color='var(--text-body)'" onmouseout="this.style.background='#fff'; this.style.color='var(--text-muted)'">
              <i class="fa-solid fa-xmark" style="margin-right: 5px; font-size: 12px;"></i>Cancelar
            </button>
            <button id="btn-rastreo-confirm-ok" style="padding: 16px 12px; background: #fff; border: none; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 800; color: #3b82f6; cursor: pointer; transition: background 0.18s, color 0.18s; border-radius: 0 0 22px 0;" onmouseover="this.style.background='#eff6ff'; this.style.color='#2563eb'" onmouseout="this.style.background='#fff'; this.style.color='#3b82f6'">
              <i class="fa-solid fa-check" style="margin-right: 5px; font-size: 12px;"></i>Confirmar
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(m);
    }
  }

  function showRastreoAlert(title, message, isSuccess) {
    let m = document.getElementById('modal-rastreo-alert');
    if (!m) {
      m = document.createElement('div');
      m.className = 'app-modal';
      m.id = 'modal-rastreo-alert';
      m.style.zIndex = '9500';
      m.innerHTML = `
        <div class="modal-content-card" style="max-width: 320px; padding: 0; overflow: hidden; border-radius: 22px;">
          <div id="rastreo-alert-header" style="padding: 28px 24px 20px; text-align: center; border-bottom: 1px solid var(--border-light);">
            <div id="rastreo-alert-icon-wrap" style="width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 14px;">
              <i id="rastreo-alert-icon" style="font-size: 24px;"></i>
            </div>
            <h3 id="rastreo-alert-title" style="font-size: 17px; font-weight: 800; color: var(--text-dark); margin: 0 0 6px;"></h3>
            <p id="rastreo-alert-msg" style="font-size: 13px; color: var(--text-muted); margin: 0; line-height: 1.5;"></p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr; background: #fff;">
            <button onclick="closeAppModal('modal-rastreo-alert')" style="padding: 16px 12px; background: #fff; border: none; font-family: 'Outfit', sans-serif; font-size: 14px; font-weight: 800; color: var(--text-dark); cursor: pointer; transition: background 0.18s, color 0.18s; border-radius: 0 0 22px 22px;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'">
              Aceptar
            </button>
          </div>
        </div>
      `;
      document.body.appendChild(m);
    }

    const header = document.getElementById('rastreo-alert-header');
    const iconWrap = document.getElementById('rastreo-alert-icon-wrap');
    const icon = document.getElementById('rastreo-alert-icon');

    if (isSuccess) {
      header.style.background = 'linear-gradient(135deg, #f0fdf4 0%, #fcfdfa 100%)';
      iconWrap.style.background = 'linear-gradient(135deg, #dcfce7, #bbf7d0)';
      iconWrap.style.border = '2px solid #86efac';
      iconWrap.style.boxShadow = '0 4px 16px rgba(34,197,94,0.18)';
      icon.className = 'fa-solid fa-check';
      icon.style.color = '#22c55e';
    } else {
      header.style.background = 'linear-gradient(135deg, #fff1f2 0%, #fef9ec 100%)';
      iconWrap.style.background = 'linear-gradient(135deg, #fef2f2, #fee2e2)';
      iconWrap.style.border = '2px solid #fca5a5';
      iconWrap.style.boxShadow = '0 4px 16px rgba(239,68,68,0.18)';
      icon.className = 'fa-solid fa-xmark';
      icon.style.color = '#ef4444';
    }

    document.getElementById('rastreo-alert-title').innerHTML = title;
    document.getElementById('rastreo-alert-msg').innerHTML = message;

    openAppModal('modal-rastreo-alert');
  }

  window.confirmarRecepcionRastreo = function (id_rastreo, email) {
    ensureRastreoConfirmModal();
    const btnOk = document.getElementById("btn-rastreo-confirm-ok");
    btnOk.onclick = async () => {
      closeAppModal('modal-rastreo-confirm');

      const btn = document.getElementById("btn-confirmar-recepcion");
      if (btn) { btn.disabled = true; btn.innerHTML = "Confirmando..."; }

      try {
        const res = await fetch(RASTREO_GAS_URL, {
          method: 'POST',
          body: JSON.stringify({
            action: "cliente_confirma_entrega",
            id_rastreo: id_rastreo,
            email: email
          })
        });
        const data = await res.json();
        if (data.success) {
          showRastreoAlert("¡Excelente!", "Gracias por confirmar la entrega.", true);
          // Refrescar el form para que aparezca como completado
          const form = document.getElementById("rastreoConsultaForm");
          if (form) form.dispatchEvent(new Event("submit"));
        } else {
          showRastreoAlert("Ocurrió un problema", data.message, false);
          if (btn) { btn.disabled = false; btn.innerHTML = '<span class="material-icons-round">task_alt</span><span>¡Ya recibí mi paquete!</span>'; }
        }
      } catch (err) {
        showRastreoAlert("Error", "Error de conexión con el servidor.", false);
        if (btn) { btn.disabled = false; btn.innerHTML = '<span class="material-icons-round">task_alt</span><span>¡Ya recibí mi paquete!</span>'; }
      }
    };
    openAppModal('modal-rastreo-confirm');
  };

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO: ADVERTENCIA DE RESETEO DE PUNTOS EN DICIEMBRE
  // ══════════════════════════════════════════════════════════════════════════════
  document.addEventListener('DOMContentLoaded', () => {
    const currentMonth = new Date().getMonth();
    // Si es diciembre (11)
    if (currentMonth === 11) {
      const puntosView = document.getElementById('view-puntos');
      const puntosSubnav = puntosView && puntosView.querySelector('.puntos-subnav');
      if (!puntosSubnav || document.getElementById('puntos-expiration-banner')) return;

      const warningBanner = document.createElement('div');
      warningBanner.id = 'puntos-expiration-banner';
      warningBanner.style.backgroundColor = '#fff3cd';
      warningBanner.style.color = '#856404';
      warningBanner.style.padding = '12px';
      warningBanner.style.textAlign = 'center';
      warningBanner.style.fontWeight = 'bold';
      warningBanner.style.margin = '10px 15px';
      warningBanner.style.borderRadius = '8px';
      warningBanner.style.border = '1px solid #ffeeba';
      warningBanner.textContent = '⚠️ Recuerda que tus puntos vencerán y volverán a cero el 31 de diciembre. ¡Aprovecha y canjéalos pronto!';

      puntosSubnav.insertAdjacentElement('afterend', warningBanner);
    }
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO: CALCULADORA DE CAÍDA DE VOLTAJE (TOOLBOX)
  // ══════════════════════════════════════════════════════════════════════════════
  document.addEventListener('DOMContentLoaded', () => {
    // Resistencias Ω/m a 20°C
    const resBase = {
      cobre: { 14: 0.0082, 16: 0.0131, 18: 0.0209, 20: 0.0333, 22: 0.0529, 24: 0.0842 },
      cca: { 14: 0.0135, 16: 0.0216, 18: 0.0345, 20: 0.0549, 22: 0.0873, 24: 0.1389 }
    };

    const btnAddDev = document.getElementById("vdAddDev");
    const btnCalcular = document.getElementById("vdBtnCalcular");
    const btnPDF = document.getElementById("vdBtnPDF");

    if (btnAddDev) btnAddDev.addEventListener("click", addDeviceRow);
    if (btnCalcular) btnCalcular.addEventListener("click", calcularVoltaje);
    if (btnPDF) btnPDF.addEventListener("click", generarPDF);

    function addDeviceRow() {
      const container = document.getElementById("vdDeviceList");
      if (!container) return;
      const index = container.children.length + 1;
      const div = document.createElement("div");
      div.className = "vd-cam-row";
      div.innerHTML = `
        <div class="vd-cam-header">
          <span style="font-weight:bold; color:var(--primary-blue);">EQUIPO #${index}</span>
          <button class="vd-btn vd-btn-danger" onclick="this.parentElement.parentElement.remove(); window.vdRenumerar();">X</button>
        </div>
        <div class="vd-cam-grid">
          <div><label>Tipo</label><select class="vd-tipo">
            <option value="Cámara IP">Cámara IP</option>
            <option value="Cámara Análoga">Cámara Análoga</option>
            <option value="PTZ">Domo PTZ</option>
            <option value="Maglock">Cerradura Magnética</option>
            <option value="Biométrico">Biométrico</option>
            <option value="Radio">Radio Enlace</option>
          </select></div>
          <div><label>V. Fuente (V)</label><input type="number" class="vd-voltaje" value="12"></div>
          <div><label>Consumo (Watts)</label><input type="number" class="vd-watts" value="10"></div>
          <div><label>Distancia (m)</label><input type="number" class="vd-dist" value="25"></div>
          <div><label>Calibre (AWG)</label><select class="vd-awg">
            <option value="14">14 AWG</option>
            <option value="16">16 AWG</option>
            <option value="18" selected>18 AWG</option>
            <option value="20">20 AWG</option>
            <option value="22">22 AWG</option>
            <option value="24">24 AWG (UTP)</option>
          </select></div>
          <div><label>Conductor</label><select class="vd-cond">
            <option value="cobre">Cobre 100%</option>
            <option value="cca">CCA (Aleación)</option>
          </select></div>
        </div>
      `;
      container.appendChild(div);
    }

    window.vdRenumerar = function () {
      document.querySelectorAll(".vd-cam-row").forEach((r, i) => r.querySelector(".vd-cam-header span").innerText = "EQUIPO #" + (i + 1));
    };

    function calcularVoltaje() {
      const tempInput = document.getElementById("vdTemp");
      if (!tempInput) return;
      const temp = parseFloat(tempInput.value) || 20;
      const tempFactor = 1 + (0.00393 * (temp - 20)); // Coeficiente térmico del cobre
      let detalleHtml = "";
      let tieneCriticos = false;
      const filasPDF = [];
      document.querySelectorAll(".vd-cam-row").forEach((row, i) => {
        const tipo = row.querySelector(".vd-tipo").value;
        const vFuente = parseFloat(row.querySelector(".vd-voltaje").value);
        const watts = parseFloat(row.querySelector(".vd-watts").value);
        const dist = parseFloat(row.querySelector(".vd-dist").value);
        const awg = row.querySelector(".vd-awg").value;
        const cond = row.querySelector(".vd-cond").value;
        const amps = watts / vFuente;
        const resistencia = resBase[cond][awg] * tempFactor * (dist * 2);
        const vDrop = amps * resistencia;
        const vFinal = vFuente - vDrop;
        const porcDrop = (vDrop / vFuente) * 100;
        let estado = "Óptimo";
        let clase = "vd-optimo";
        if (porcDrop > 10) { estado = "CRÍTICO"; clase = "vd-critico"; tieneCriticos = true; }
        else if (porcDrop > 5) { estado = "Precaución"; clase = ""; }
        detalleHtml += `<tr>
          <td>${i + 1}</td>
          <td>${tipo}</td>
          <td>${vFuente}V</td>
          <td>${amps.toFixed(2)}A</td>
          <td>${dist}m</td>
          <td>${awg}</td>
          <td>${cond.toUpperCase()}</td>
          <td class="${clase}">${vDrop.toFixed(2)}V</td>
          <td class="${clase}">${vFinal.toFixed(2)}V</td>
          <td class="${clase}">${estado} (${porcDrop.toFixed(1)}%)</td>
        </tr>`;
        filasPDF.push([i + 1, tipo, vFuente + "V", dist + "m", awg, cond.toUpperCase(), vDrop.toFixed(2) + "V", vFinal.toFixed(2) + "V", estado]);
      });
      const alertBox = document.getElementById("vdStatusAlert");
      if (tieneCriticos) {
        alertBox.className = "vd-alert-box vd-alert-warning";
        alertBox.innerHTML = "<strong>⚠️ ATENCIÓN:</strong> Se detectaron caídas de voltaje superiores al 10%. Esto provocará fallos intermitentes, reinicios o pérdida de visión nocturna. Se recomienda usar un calibre más grueso (AWG 16/14) o acercar la fuente de poder.";
      } else {
        alertBox.className = "vd-alert-box vd-alert-success";
        alertBox.innerHTML = "<strong>✅ DISEÑO SEGURO:</strong> Todos los dispositivos reciben voltaje dentro del rango tolerable. Los equipos operarán de forma estable.";
      }
      document.querySelector("#vdTablaDetalle tbody").innerHTML = detalleHtml;
      document.getElementById("vdResultadoBox").style.display = "block";

      // Toast genérico de MGM
      if (window.showToast) window.showToast("Cálculo completado exitosamente", "success");
    }

    function generarPDF() {
      if (!window.jspdf) {
        if (window.showToast) window.showToast("La librería PDF aún está cargando...", "warning");
        return;
      }
      const { jsPDF } = window.jspdf;
      const doc = new jsPDF();
      const client = document.getElementById("vdClientName").value || "Proyecto MGM";
      doc.setFillColor(26, 115, 232);
      doc.rect(0, 0, 210, 45, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.text("MGM SEGURIDAD", 15, 20);
      doc.setFontSize(10);
      doc.text("INFORME DE CAÍDA DE TENSIÓN DC", 15, 30);
      doc.text(`PROYECTO: ${client.toUpperCase()}`, 15, 38);

      // Imagen PDF
      doc.addImage("https://mgmpty.odoo.com/web/image/68369-dbd5e226/Logo%20MGM.png", 'PNG', 160, 8, 35, 30);
      doc.autoTable({
        html: '#vdTablaDetalle',
        startY: 55,
        headStyles: { fillColor: [26, 115, 232] },
        styles: { fontSize: 8 }
      });
      doc.save(`MGM_Voltaje_${client.replace(/\s/g, '_')}.pdf`);

      if (window.showToast) window.showToast("Reporte PDF generado y descargado.", "success");
    }

    if (document.getElementById("vdDeviceList")) {
      addDeviceRow();
    }
  });

  // ══════════════════════════════════════════════════════════════════════════════
  // MÓDULO: CALCULADORA DE ENLACES INALÁMBRICOS (TOOLBOX)
  // ══════════════════════════════════════════════════════════════════════════════
  let wlWirelessMode = 'P2P';
  let wlSimulationData = [];

  window.wlSetMode = function (m) {
    wlWirelessMode = m;
    document.getElementById('btnP2P').classList.toggle('active', m === 'P2P');
    document.getElementById('btnP2MP').classList.toggle('active', m === 'P2MP');
    document.getElementById('wlP2mpSection').style.display = m === 'P2MP' ? 'block' : 'none';
  };

  window.wlAddClient = function () {
    const container = document.getElementById('wlClientList');
    const id = container.children.length + 1;
    const div = document.createElement('div');
    div.className = 'client-row';
    div.innerHTML = `
      <div style="display:flex; gap:15px; align-items:flex-end;">
        <div class="field" style="flex:1"><label>Distancia C${id} (km)</label><input type="number" class="cDist" value="1.5"></div>
        <div class="field" style="flex:1"><label>Ganancia CPE (dBi)</label><input type="number" class="cGn" value="16"></div>
        <button onclick="this.parentElement.parentElement.remove()" style="color:red; border:none; background:none; cursor:pointer; margin-bottom:10px;">Eliminar</button>
      </div>
    `;
    container.appendChild(div);
  };

  function wlCalcularLink(dist, freq, txPwr, txGn, rxGn, hA, hB, hObs) {
    const fspl = 32.44 + (20 * Math.log10(dist)) + (20 * Math.log10(freq * 1000));
    const rssi = (txPwr + txGn + rxGn) - fspl - 2; // -2 por pérdidas cables
    const noise = -96 + (10 * Math.log10(parseInt(document.getElementById('wlChan').value) / 20));
    const snr = rssi - noise;
    // Fresnel
    const lambda = 0.3 / freq;
    const f1 = 17.32 * Math.sqrt((dist * 1000) / (4 * freq * 1000));
    const hMid = (hA + hB) / 2;
    const clearance = hMid - hObs;
    const fresnelRatio = (clearance / f1) * 100;
    // Throughput aprox
    let mbit = 0;
    if (snr > 30) mbit = parseInt(document.getElementById('wlChan').value) * 5;
    else if (snr > 20) mbit = parseInt(document.getElementById('wlChan').value) * 3;
    else if (snr > 12) mbit = parseInt(document.getElementById('wlChan').value) * 1.5;
    return { rssi, snr, fresnelRatio, mbit, fspl };
  }

  window.wlEjecutarSimulacion = function () {
    const freq = parseFloat(document.getElementById('wlFreq').value);
    const txP = parseFloat(document.getElementById('wlTxPwr').value);
    const txG = parseFloat(document.getElementById('wlTxGn').value);
    const hA = parseFloat(document.getElementById('wlHA').value);
    const hB = parseFloat(document.getElementById('wlHB').value);
    const hO = parseFloat(document.getElementById('wlHObs').value);
    wlSimulationData = [];
    let tableHtml = '';

    if (wlWirelessMode === 'P2P') {
      const d = parseFloat(document.getElementById('wlDistKm').value);
      const res = wlCalcularLink(d, freq, txP, txG, txG, hA, hB, hO);
      wlSimulationData.push({ id: 'Enlace P2P', ...res });
    } else {
      const clients = document.getElementById('wlClientList').getElementsByClassName('client-row');
      for (let i = 0; i < clients.length; i++) {
        const c = clients[i];
        const d = parseFloat(c.querySelector('.cDist').value);
        const rg = parseFloat(c.querySelector('.cGn').value);
        const res = wlCalcularLink(d, freq, txP, txG, rg, hA, hB, hO);
        wlSimulationData.push({ id: `Cliente ${wlSimulationData.length + 1}`, ...res });
      }
    }

    wlSimulationData.forEach(row => {
      const fColor = row.fresnelRatio > 60 ? '#10b981' : '#f59e0b';
      tableHtml += `
        <tr>
          <td><strong>${row.id}</strong></td>
          <td>${row.rssi.toFixed(1)} dBm</td>
          <td>${row.snr.toFixed(1)} dB</td>
          <td style="color:${fColor}">${row.fresnelRatio.toFixed(0)}% Clear</td>
          <td>${row.mbit.toFixed(0)} Mbps</td>
        </tr>
      `;
    });

    document.getElementById('wlResTable').innerHTML = tableHtml;
    document.getElementById('wlResContainer').style.display = 'block';

    // Alerta Global
    const mainLink = wlSimulationData[0];
    const st = document.getElementById('wlStatusMsg');
    st.style.display = 'block';
    if (!mainLink) return;

    if (mainLink.snr > 25 && mainLink.fresnelRatio > 60) {
      st.className = 'status-card st-ok';
      st.innerHTML = "SISTEMA ÓPTIMO: El enlace cumple con los estándares de disponibilidad de MGM (99.9%).";
      if (window.showToast) window.showToast("Cálculo óptimo completado", "success");
    } else {
      st.className = 'status-card st-warn';
      st.innerHTML = "ATENCIÓN TÉCNICA: El enlace presenta degradación por SNR bajo o zona Fresnel obstruida.";
      if (window.showToast) window.showToast("Cálculo completado con advertencias", "warning");
    }
  };

  window.wlExportarPDF = function () {
    if (!window.jspdf) {
      if (window.showToast) window.showToast("La librería PDF aún está cargando...", "warning");
      return;
    }
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    doc.setFillColor(26, 115, 232);
    doc.rect(0, 0, 210, 40, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.text("MGM SEGURIDAD - MEMORIA INALÁMBRICA", 15, 25);
    doc.setTextColor(40);
    doc.setFontSize(10);
    doc.text(`Modo: ${wlWirelessMode} | Frecuencia: ${document.getElementById('wlFreq').value} GHz`, 15, 50);
    doc.text(`Resultado: ${document.getElementById('wlStatusMsg').innerText}`, 15, 57);

    const body = wlSimulationData.map(d => [
      d.id,
      d.rssi.toFixed(1) + " dBm",
      d.snr.toFixed(1) + " dB",
      d.fresnelRatio.toFixed(0) + "%",
      d.mbit + " Mbps"
    ]);

    doc.autoTable({
      startY: 65,
      head: [['ID Enlace', 'RSSI', 'SNR', 'Zona Fresnel', 'Capacidad']],
      body: body,
      headStyles: { fillColor: [26, 115, 232] }
    });
    doc.save("MGM_Calculo_Wireless.pdf");
    if (window.showToast) window.showToast("Reporte PDF de enlace generado.", "success");
  };

})();

// ══════════════════════════════════════════════════════════════════════════════
// CALCULADORAS NUEVAS - Ganchos de navegación (Autenticación requerida)
// ══════════════════════════════════════════════════════════════════════════════
(function () {
  const _origSwitchNewCalc = window.switchMainTab;
  window.switchMainTab = function (tabName) {
    if (_origSwitchNewCalc) _origSwitchNewCalc(tabName);
    if (tabName === 'toolbox-calculadora-voltaje'
      || tabName === 'toolbox-calculadora-inalambrica'
      || tabName === 'toolbox-calculadora-netport'
      || tabName === 'toolbox-calculadora-dori'
      || tabName === 'toolbox-calculadora-poe') {
      const _authData = localStorage.getItem('mgm_auth_user');
      if (!_authData) {
        const viewEl = document.getElementById('view-toolbox');
        document.querySelectorAll('.view-container').forEach(v => v.classList.remove('active'));
        if (viewEl) viewEl.classList.add('active');
        if (typeof showToast === 'function') showToast('Debes iniciar sesión para usar las Calculadoras Técnicas.', 'fa-solid fa-lock');
        return;
      }
    }
    if (tabName === 'toolbox-calculadora-netport' && window.mgmNetPort) {
      window.mgmNetPort.initialize();
    }
  };
})();


// ============================================================
// MGM ENCUESTAS — Modulo frontend
// ============================================================
// Puntos de entrada:
//   1. Banner en home (solo si hay encuesta activa)
//   2. Notificacion con link ?encuesta=ENC-001
//   3. URL directa ?encuesta=ENC-001
// ============================================================

window.mgmEncuestas = (function () {

  // Estado interno del modulo
  var _encuesta     = null;   // { id, nombre, puntos, ... }
  var _encuestasDisponibles = [];
  var _preguntas    = [];     // Array de preguntas de la encuesta activa
  var _respuestas   = {};     // { P1: valor, P2: valor, ... }
  var _pasoActual   = 0;      // Indice de la pregunta actual (0-based)
  var _encId        = null;   // ID de la encuesta cargada en el modal

  // ── Inicializacion ──────────────────────────────────────────

  /**
   * Llamar al cargar la app (o tras login).
   * 1. Detecta ?encuesta=ID en la URL y abre directo si existe
   * 2. Si no, verifica si hay encuesta activa y muestra el banner
   */
  function init() {
    // Detectar enlace directo desde notificacion
    var params = new URLSearchParams(window.location.search);
    var encParam = params.get('encuesta');
    if (encParam) {
      _cargarYAbrirPorId(encParam);
      return;
    }
    // Verificar si hay encuesta activa para mostrar banner
    _verificarEncuestaActiva();
  }

  // ── Verificacion de encuesta activa (para el banner) ────────

  function _verificarEncuestaActiva() {
    var authData = _getAuthUser();
    var cedula   = authData ? authData.cedula : '';
    var cacheKey = 'mgm_encuesta_activa_' + cedula;

    // 1. Mostrar rapido desde cache
    var cached = localStorage.getItem(cacheKey);
    if (cached) {
      try {
        var cData = JSON.parse(cached);
        if (cData.encuesta) {
          _encuesta  = cData.encuesta;
          _preguntas = cData.preguntas || [];
          _mostrarBanner(cData.encuesta);
        }
      } catch(e) {}
    }

    // 2. Fetch en background
    var url = CFG.ENCUESTAS_GAS_URL
      + '?action=get_encuesta_activa'
      + (cedula ? '&cedula=' + encodeURIComponent(cedula) : '');

    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data.success && data.encuesta) {
          localStorage.setItem(cacheKey, JSON.stringify(data));
          _encuesta  = data.encuesta;
          _preguntas = data.preguntas || [];
          _mostrarBanner(data.encuesta);
        } else {
          localStorage.removeItem(cacheKey);
          ocultarBanner();
        }
      })
      .catch(function () { /* silencioso */ });
  }

  // ── Banner en pantalla de inicio ────────────────────────────

  function _mostrarBanner(enc) {
    var banner = document.getElementById('enc-banner');
    if (!banner) return;

    var authData = _getAuthUser();
    var cedula   = authData ? authData.cedula : '';
    var closedKey = 'mgm_enc_closed_' + enc.id + (cedula ? '_' + cedula : '');
    
    if (localStorage.getItem(closedKey)) {
      banner.style.display = 'none';
      return;
    }

    var puntosHtml = '';
    if (enc.puntos > 0) {
      puntosHtml = '<div class="enc-banner-pts">'
        + '<i class="fa-solid fa-coins"></i>'
        + '<span>Gana ' + enc.puntos + ' MGM Puntos</span>'
        + '</div>';
    }

    banner.style.position = 'relative';
    banner.innerHTML = '<div class="enc-banner-icon"><i class="fa-solid fa-clipboard-question"></i></div>'
      + '<div class="enc-banner-content" style="padding-right:10px;">'
      +   '<div class="enc-banner-label">Encuesta disponible</div>'
      +   '<div class="enc-banner-title">' + _esc(enc.nombre) + '</div>'
      +   (puntosHtml ? puntosHtml : '')
      + '</div>'
      + '<button onclick="event.stopPropagation(); window.mgmEncuestas.promptCerrarBanner(\'' + enc.id + '\')" style="background:transparent; border:none; color:rgba(255,255,255,0.5); font-size:18px; cursor:pointer; display:flex; align-items:center; justify-content:center; width:32px; height:32px; padding:0; flex-shrink:0;"><i class="fa-solid fa-circle-xmark"></i></button>';

    banner.setAttribute('data-home-block', 'encuestas');
    banner.style.display = 'flex';

    // Insertar el banner en la vista home, debajo del home-auth-banner
    var homeView = document.getElementById('view-home');
    var authBanner = document.getElementById('home-auth-banner');
    if (homeView && authBanner) {
      homeView.insertBefore(banner, authBanner.nextSibling);
    }
  }

  function ocultarBanner() {
    var banner = document.getElementById('enc-banner');
    if (banner) banner.style.display = 'none';
  }

  function _renderMisiones(encuestas, message) {
    var container = document.getElementById('missions-survey-content');
    if (!container) return;
    _encuestasDisponibles = encuestas || [];
    if (!encuestas || !encuestas.length) {
      container.innerHTML = '<div class="missions-survey-empty">' + _esc(message || 'No hay encuestas disponibles por ahora.') + '</div>';
      return;
    }

    container.innerHTML = encuestas.map(function (enc) {
      var points = Number(enc.puntos) || 0;
      return '<article class="missions-survey-card">'
        + '<div class="missions-survey-icon"><i class="fa-solid fa-clipboard-question"></i></div>'
        + '<div class="missions-survey-copy"><strong>' + _esc(enc.nombre) + '</strong>'
        + '<span>' + (points > 0 ? 'Gana ' + points + ' MGM Puntos, acreditados al responder' : 'Encuesta disponible') + '</span></div>'
        + '<button type="button" class="missions-survey-open" data-encuesta-id="' + _esc(enc.id) + '" onclick="window.mgmEncuestas.abrirEncuesta(this.dataset.encuestaId)">Responder <i class="fa-solid fa-arrow-right"></i></button>'
        + '</article>';
    }).join('');
  }

  function renderMisiones() {
    var authData = _getAuthUser();
    if (!authData || !authData.cedula) {
      _renderMisiones([], 'Inicia sesión para consultar encuestas.');
      return;
    }

    var cedula = authData.cedula;
    var cacheKey = 'mgm_misiones_encuestas_' + cedula;
    var hasCachedSurveys = false;
    try {
      var cachedSurveys = JSON.parse(localStorage.getItem(cacheKey) || 'null');
      if (cachedSurveys && Array.isArray(cachedSurveys.encuestas)) {
        _renderMisiones(cachedSurveys.encuestas, 'No hay encuestas disponibles por ahora.');
        hasCachedSurveys = true;
      }
    } catch (error) { }
    if (!hasCachedSurveys) _renderMisiones([], 'Buscando encuestas disponibles...');
    _verificarEncuestaActiva();

    var url = CFG.ENCUESTAS_GAS_URL + '?action=get_encuestas_disponibles&cedula=' + encodeURIComponent(cedula);
    fetch(url)
      .then(function (response) { return response.json(); })
      .then(function (data) {
        var currentUser = _getAuthUser();
        if (!currentUser || currentUser.cedula !== cedula) return;
        if (!data.success) throw new Error(data.message || 'No se pudieron cargar las encuestas.');
        var surveys = data.encuestas || [];
        localStorage.setItem(cacheKey, JSON.stringify({ encuestas: surveys, actualizado: Date.now() }));
        _renderMisiones(surveys, 'No hay encuestas disponibles por ahora.');
      })
      .catch(function () {
        if (!hasCachedSurveys) _renderMisiones([], 'No se pudieron cargar las encuestas. Verifica tu conexión.');
      });
  }

  function abrirEncuesta(encId) {
    if (!encId) return;
    if (_encuesta && String(_encuesta.id) === String(encId) && _preguntas.length) {
      _abrirModal(_encuesta, _preguntas);
      return;
    }
    var cachedSurvey = _encuestasDisponibles.find(function (enc) { return String(enc.id) === String(encId); });
    if (cachedSurvey && Array.isArray(cachedSurvey.preguntas) && cachedSurvey.preguntas.length) {
      _encuesta = cachedSurvey;
      _preguntas = cachedSurvey.preguntas;
      _abrirModal(cachedSurvey, cachedSurvey.preguntas);
      return;
    }
    _cargarYAbrirPorId(String(encId));
  }

  // ── Abrir modal desde banner ─────────────────────────────────

  function abrirDesdeBanner() {
    if (!_encuesta || !_preguntas.length) return;

    var authData = _getAuthUser();
    if (!authData) {
      // Usuario no registrado: invitar a login
      if (typeof openLoginModal === 'function') openLoginModal();
      if (typeof showToast === 'function') showToast('Inicia sesion para responder la encuesta.', 'fa-solid fa-lock');
      return;
    }

    _abrirModal(_encuesta, _preguntas);
  }

  // ── Cargar encuesta por ID (enlace directo) ───────────────────

  function _cargarYAbrirPorId(encId) {
    var authData = _getAuthUser();
    var cedula   = authData ? authData.cedula : '';

    var url = CFG.ENCUESTAS_GAS_URL
      + '?action=get_encuesta_by_id'
      + '&id=' + encodeURIComponent(encId)
      + (cedula ? '&cedula=' + encodeURIComponent(cedula) : '');

    fetch(url)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data.success || !data.encuesta) {
          if (typeof showToast === 'function') showToast('Encuesta no encontrada.', 'fa-solid fa-exclamation-triangle');
          return;
        }
        if (data.yaRespondio) {
          if (typeof showToast === 'function') showToast('Ya respondiste esta encuesta.', 'fa-solid fa-check-circle');
          return;
        }
        if (!authData) {
          if (typeof openLoginModal === 'function') openLoginModal();
          if (typeof showToast === 'function') showToast('Inicia sesion para responder la encuesta.', 'fa-solid fa-lock');
          return;
        }
        _encuesta  = data.encuesta;
        _preguntas = data.preguntas || [];
        _abrirModal(data.encuesta, data.preguntas);
      })
      .catch(function () {
        if (typeof showToast === 'function') showToast('No se pudo cargar la encuesta.', 'fa-solid fa-exclamation-triangle');
      });
  }

  // ── Abrir modal ──────────────────────────────────────────────

  function _abrirModal(enc, preguntas) {
    _encId      = enc.id;
    _preguntas  = preguntas || [];
    _respuestas = {};
    _pasoActual = 0;

    // Poblar header
    var titulo = document.getElementById('enc-modal-titulo');
    if (titulo) titulo.textContent = enc.nombre || '';

    // Badge de puntos
    var badge   = document.getElementById('enc-puntos-badge');
    var txtPts  = document.getElementById('enc-puntos-texto');
    if (badge && txtPts) {
      if (enc.puntos > 0) {
        txtPts.textContent = 'Gana ' + enc.puntos + ' MGM Puntos por responder';
        badge.style.display = 'inline-flex';
      } else {
        badge.style.display = 'none';
      }
    }

    // Mostrar modal con animacion
    var modal = document.getElementById('enc-modal');
    var card  = document.getElementById('enc-card');
    if (modal) {
      modal.style.display = 'flex';
      requestAnimationFrame(function () {
        if (card) card.style.transform = 'translateY(0)';
      });
    }

    // Renderizar primera pregunta
    _renderPregunta();
  }

  // ── Cerrar modal ─────────────────────────────────────────────

  function cerrarModal() {
    var modal = document.getElementById('enc-modal');
    var card  = document.getElementById('enc-card');
    if (card) card.style.transform = 'translateY(100%)';
    setTimeout(function () {
      if (modal) modal.style.display = 'none';
    }, 350);
  }

  // ── Renderizar pregunta actual ───────────────────────────────

  function _renderPregunta() {
    var p = _preguntas[_pasoActual];
    if (!p) return;

    var total = _preguntas.length;
    var paso  = _pasoActual + 1;

    // Texto de la pregunta
    var txtEl = document.getElementById('enc-pregunta-texto');
    if (txtEl) txtEl.textContent = p.texto || '';

    // Progreso
    var progrTxt = document.getElementById('enc-progreso-texto');
    var progrBar = document.getElementById('enc-progreso-bar');
    if (progrTxt) progrTxt.textContent = 'Pregunta ' + paso + ' de ' + total;
    if (progrBar) progrBar.style.width = Math.round((paso / total) * 100) + '%';

    // Contenedor de respuesta
    var cont = document.getElementById('enc-respuesta-container');
    if (!cont) return;
    cont.innerHTML = '';

    var pid = p.id;
    var valorActual = _respuestas[pid];

    if (p.tipo === 'escala') {
      var cfg  = p.config || {};
      var min  = cfg.min !== undefined ? cfg.min : 0;
      var max  = cfg.max !== undefined ? cfg.max : 10;
      var grid = document.createElement('div');
      grid.className = 'enc-escala-grid';

      for (var n = min; n <= max; n++) {
        (function (val) {
          var btn = document.createElement('button');
          btn.className = 'enc-escala-btn' + (valorActual === val ? ' selected' : '');
          btn.textContent = val;
          btn.addEventListener('click', function () {
            _respuestas[pid] = val;
            cont.querySelectorAll('.enc-escala-btn').forEach(function (b) { b.classList.remove('selected'); });
            btn.classList.add('selected');
          });
          grid.appendChild(btn);
        })(n);
      }

      // Etiquetas min/max
      var labels = document.createElement('div');
      labels.style.cssText = 'display:flex; justify-content:space-between; margin-top:8px;';
      var minTxt = cfg.minLabel || 'Nada satisfecho';
      var maxTxt = cfg.maxLabel || 'Muy satisfecho';
      labels.innerHTML = '<span style="font-size:11px; color:#94a3b8;">' + _esc(minTxt) + '</span>'
        + '<span style="font-size:11px; color:#94a3b8;">' + _esc(maxTxt) + '</span>';
      cont.appendChild(grid);
      cont.appendChild(labels);

    } else if (p.tipo === 'si_no') {
      var sinoGrid = document.createElement('div');
      sinoGrid.className = 'enc-sino-grid';

      ['Si', 'No'].forEach(function (op) {
        var btn = document.createElement('button');
        btn.className = 'enc-sino-btn' + (valorActual === op ? ' selected' : '');
        btn.innerHTML = (op === 'Si' ? '👍' : '👎') + '<span>' + op + '</span>';
        btn.addEventListener('click', function () {
          _respuestas[pid] = op;
          sinoGrid.querySelectorAll('.enc-sino-btn').forEach(function (b) { b.classList.remove('selected'); });
          btn.classList.add('selected');
        });
        sinoGrid.appendChild(btn);
      });
      cont.appendChild(sinoGrid);

    } else if (p.tipo === 'texto') {
      var ta = document.createElement('textarea');
      ta.className = 'enc-texto-area';
      ta.placeholder = 'Escribe tu respuesta aqui...';
      ta.value = valorActual || '';
      ta.addEventListener('input', function () { _respuestas[pid] = ta.value; });
      cont.appendChild(ta);
    }

    // Botones de navegacion
    var btnAnterior  = document.getElementById('enc-btn-anterior');
    var btnSiguiente = document.getElementById('enc-btn-siguiente');
    if (btnAnterior) btnAnterior.style.display = _pasoActual > 0 ? 'flex' : 'none';
    if (btnSiguiente) {
      var esUltima = _pasoActual === total - 1;
      btnSiguiente.innerHTML = esUltima
        ? 'Enviar respuestas <i class="fa-solid fa-paper-plane"></i>'
        : 'Siguiente <i class="fa-solid fa-arrow-right"></i>';
    }
  }

  // ── Navegacion entre preguntas ───────────────────────────────

  function siguiente() {
    var p = _preguntas[_pasoActual];
    if (!p) return;

    // Validar respuesta si la pregunta es requerida
    if (p.requerida && (_respuestas[p.id] === undefined || _respuestas[p.id] === '')) {
      if (typeof showToast === 'function') showToast('Por favor responde esta pregunta para continuar.', 'fa-solid fa-circle-info');
      return;
    }

    if (_pasoActual < _preguntas.length - 1) {
      _pasoActual++;
      _renderPregunta();
    } else {
      _enviarRespuestas();
    }
  }

  function anterior() {
    if (_pasoActual > 0) {
      _pasoActual--;
      _renderPregunta();
    }
  }

  // ── Envio de respuestas ──────────────────────────────────────

  function _enviarRespuestas() {
    var authData = _getAuthUser();
    if (!authData) {
      if (typeof showToast === 'function') showToast('Sesion expirada. Inicia sesion de nuevo.', 'fa-solid fa-lock');
      cerrarModal();
      if (typeof openLoginModal === 'function') openLoginModal();
      return;
    }

    // Deshabilitar boton y mostrar loader
    var btnSig = document.getElementById('enc-btn-siguiente');
    if (btnSig) { 
      btnSig.disabled = true; 
      btnSig.style.opacity = '0.6'; 
      btnSig.innerHTML = 'Enviando... <i class="fa-solid fa-circle-notch fa-spin"></i>';
    }
    if (typeof window.showMgmLoader === 'function') {
      window.showMgmLoader('Enviando respuestas...');
    }

    var payload = JSON.stringify({
      action:     'guardar_respuesta',
      cedula:     authData.cedula,
      nombre:     authData.nombre || '',
      encId:      _encId,
      respuestas: _respuestas
    });

    fetch(CFG.ENCUESTAS_GAS_URL, {
      method:  'POST',
      headers: { 'Content-Type': 'text/plain' },
      body:    payload
    })
    .then(function (r) { 
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json(); 
    })
    .then(function (data) {
      if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
      cerrarModal();
      ocultarBanner();
      if (data.success) {
        _mostrarExito(data.puntos || 0, data.encuesta || _encuesta.nombre || '');
        var authData = _getAuthUser();
        if (authData && authData.cedula) localStorage.removeItem('mgm_misiones_encuestas_' + authData.cedula);
        _encuestasDisponibles = [];
        _encuesta = null;
        _preguntas = [];
        renderMisiones();
      } else if (data.reason === 'ya_respondio') {
        if (typeof showToast === 'function') showToast('Ya habian registrado tu respuesta anteriormente.', 'fa-solid fa-check-circle');
      } else {
        if (typeof showToast === 'function') showToast('No se pudo guardar tu respuesta. Intenta de nuevo.', 'fa-solid fa-exclamation-triangle');
      }
    })
    .catch(function () {
      if (typeof window.hideMgmLoader === 'function') window.hideMgmLoader();
      if (btnSig) { 
        btnSig.disabled = false; 
        btnSig.style.opacity = '1'; 
        btnSig.innerHTML = 'Enviar respuestas <i class="fa-solid fa-paper-plane"></i>';
      }
      if (typeof showToast === 'function') showToast('Error de red. Verifica tu conexion e intenta de nuevo.', 'fa-solid fa-wifi');
    });
  }

  // ── Pantalla de exito ────────────────────────────────────────

  function _mostrarExito(puntos, nombreEnc) {
    var successEl = document.getElementById('enc-success');
    var msgEl     = document.getElementById('enc-success-msg');
    var ptsEl     = document.getElementById('enc-success-puntos');
    var ptsTxt    = document.getElementById('enc-success-puntos-txt');

    if (msgEl) msgEl.textContent = 'Tu opinion sobre "' + nombreEnc + '" ha sido registrada. Gracias por ayudarnos a mejorar.';

    if (ptsEl && ptsTxt) {
      if (puntos > 0) {
        ptsTxt.textContent = '+' + puntos + ' MGM Puntos acreditados';
        ptsEl.style.display = 'block';
      } else {
        ptsEl.style.display = 'none';
      }
    }

    if (successEl) successEl.style.display = 'flex';

    // Confeti de celebracion (usa mgmConfetti existente en app.js)
    if (puntos > 0 && typeof mgmConfetti !== 'undefined') {
      setTimeout(function () { mgmConfetti.gold(); }, 200);
    }
  }

  function cerrarExito() {
    var successEl = document.getElementById('enc-success');
    if (successEl) successEl.style.display = 'none';
  }

  // ── Utilidades ───────────────────────────────────────────────

  function _getAuthUser() {
    try {
      var raw = localStorage.getItem('mgm_auth_user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }

  function _esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cerrarBanner(id) {
    var authData = _getAuthUser();
    var cedula   = authData ? authData.cedula : '';
    var closedKey = 'mgm_enc_closed_' + id + (cedula ? '_' + cedula : '');
    
    if (id) localStorage.setItem(closedKey, 'true');
    ocultarBanner();
    if (typeof closeAppModal === 'function') closeAppModal('modal-confirm-banner');
  }

  function promptCerrarBanner(id) {
    var btnOk = document.getElementById('btn-confirm-banner-ok');
    if (btnOk) {
      btnOk.onclick = function() { cerrarBanner(id); };
    }
    if (typeof openAppModal === 'function') openAppModal('modal-confirm-banner');
  }

  // ── API publica ───────────────────────────────────────────────

  return {
    init:            init,
    abrirDesdeBanner: abrirDesdeBanner,
    abrirEncuesta:   abrirEncuesta,
    renderMisiones:  renderMisiones,
    cerrarModal:     cerrarModal,
    cerrarExito:     cerrarExito,
    siguiente:       siguiente,
    anterior:        anterior,
    ocultarBanner:   ocultarBanner,
    cerrarBanner:    cerrarBanner,
    promptCerrarBanner: promptCerrarBanner
  };

})();

// Inicializar el modulo cuando la app este lista
document.addEventListener('DOMContentLoaded', function () {
  mgmEncuestas.init();
  if (typeof window.actualizarHorarioAsesoria === 'function') {
    window.actualizarHorarioAsesoria();
  }
  // Cargar orden dinamico de bloques del home desde Google Sheets
  loadHomeCardsOrder('https://script.google.com/macros/s/AKfycbwMC3_lK9RHoCoRLtRrzOwjj8JqRTR61E1mB2NdP0cdDtf-00HykM0n9V0-KBymqe3ERQ/exec');
});




// =============================================================================
// BLOQUES DEL HOME - ORDEN DINAMICO DESDE GOOGLE SHEETS

// =============================================================================
// BLOQUES DEL HOME - ORDEN DINAMICO DESDE GOOGLE SHEETS
// Reordena los bloques moviendo nodos en el DOM (no usa CSS order/flex)
// =============================================================================

window.applyMgmClosureNotice = function (notice, updateCache) {
  var banner = document.getElementById('home-closure-notice');
  if (!banner) return;
  var shouldUpdateCache = updateCache !== false;
  var cacheKey = 'MGM_CACHE_CLOSURE_NOTICE';

  if (shouldUpdateCache) {
    try {
      localStorage.setItem(cacheKey, JSON.stringify(notice || null));
    } catch (error) {
      console.warn('[Home Config] No se pudo guardar el aviso de cierre localmente:', error);
    }
  }

  var title = document.getElementById('home-closure-title');
  var message = document.getElementById('home-closure-message');
  var dates = document.getElementById('home-closure-dates');
  var reopening = document.getElementById('home-closure-reopening');
  var datePattern = /^\d{4}-\d{2}-\d{2}$/;

  function parseDateKey(value) {
    if (typeof value !== 'string' || !datePattern.test(value)) return null;
    var parts = value.split('-').map(Number);
    var date = new Date(parts[0], parts[1] - 1, parts[2], 12);
    if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) return null;
    return date;
  }

  function formatDate(date, includeYear) {
    return new Intl.DateTimeFormat('es-PA', {
      day: 'numeric',
      month: 'long',
      ...(includeYear ? { year: 'numeric' } : {})
    }).format(date);
  }

  function hideBanner() {
    banner.style.display = 'none';
  }

  var start = parseDateKey(notice && notice.fecha_inicio);
  var end = parseDateKey(notice && notice.fecha_fin);
  var publishFrom = parseDateKey(notice && notice.publicar_desde) || start;
  if (!notice || !start || !end || end < start || !title || !message || !dates || !reopening) {
    hideBanner();
    return;
  }

  var today = new Date();
  today.setHours(12, 0, 0, 0);
  if (today < publishFrom || today > end) {
    hideBanner();
    return;
  }
  if (window.mgmClosureBlockEnabled === false) {
    hideBanner();
    return;
  }

  var titleText = String(notice.titulo || '').trim();
  title.textContent = titleText || 'Aviso de cierre';

  var messageText = String(notice.mensaje || '').trim();
  message.textContent = messageText;
  message.hidden = !messageText;

  var sameMonth = start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth();
  var sameYear = start.getFullYear() === end.getFullYear();
  var isSingleDay = start.getTime() === end.getTime();
  var dateText = isSingleDay
    ? 'Cerrado el ' + formatDate(start, true)
    : sameMonth
      ? 'Cerrado del ' + start.getDate() + ' al ' + formatDate(end, true)
      : 'Cerrado del ' + formatDate(start, !sameYear) + ' al ' + formatDate(end, true);
  dates.textContent = dateText;

  var reopeningDate = parseDateKey(notice.fecha_reapertura);
  reopening.textContent = reopeningDate ? 'Retomamos la atención el ' + formatDate(reopeningDate, true) + '.' : '';
  reopening.hidden = !reopeningDate;
  banner.style.display = 'flex';
};

function applyHomeBlocksOrder(blocks, modo) {
  var home = document.getElementById('view-home');
  if (!home) return;
  var ordered = blocks.slice();
  if (!ordered.some(function(block) { return block.id === 'cierres'; })) {
    var authBlock = ordered.find(function(block) { return block.id === 'auth-banner'; });
    ordered.push({ id: 'cierres', orden: (parseInt(authBlock && authBlock.orden, 10) || 1) + 0.5, activa: true });
  }
  if (modo === 'aleatorio' || modo === 'rotar') {
    var fixed = ['auth-banner', 'cierres'].map(function(id) {
      return ordered.find(function(block) { return block.id === id; });
    }).filter(Boolean);
    var others = ordered.filter(function(b) { return b.id !== 'auth-banner' && b.id !== 'cierres' && b.activa; });
    for (var i = others.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = others[i]; others[i] = others[j]; others[j] = tmp;
    }
    ordered = fixed.concat(others);
  } else {
    ordered.sort(function(a, b) { return (a.orden || 0) - (b.orden || 0); });
  }
  ordered.forEach(function(b) {
    var el = home.querySelector('[data-home-block="' + b.id + '"]');
    if (!el) return;
    if (b.id === 'cierres') window.mgmClosureBlockEnabled = !!b.activa;
    if (!b.activa) { el.style.display = 'none'; }
    else { if (el.id !== 'enc-banner' && b.id !== 'cierres') el.style.display = ''; }
  });
  ordered.forEach(function(b) {
    if (!b.activa) return;
    var el = home.querySelector('[data-home-block="' + b.id + '"]');
    if (el) home.appendChild(el);
  });
}

function loadHomeCardsOrder(scriptUrl) {
  if (!scriptUrl) return;
  try {
    var cachedAppLogo = localStorage.getItem('MGM_CACHE_APP_LOGO');
    if (cachedAppLogo && typeof window.applyMgmAppLogo === 'function') {
      window.applyMgmAppLogo(JSON.parse(cachedAppLogo));
    }
  } catch (error) {
    console.warn('[Home Config] No se pudo aplicar el logo guardado localmente:', error);
  }

  fetch(scriptUrl + '?action=get_home_config')
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (!data || !data.success) return;
      if (Array.isArray(data.nav) && data.nav.length > 0 && window.applyHomeNavConfig) {
        window.applyHomeNavConfig(data.nav);
        localStorage.setItem('MGM_CACHE_HOME_NAV', JSON.stringify(data.nav));
      }
      if (data.blocks && data.blocks.length > 0) {
        applyHomeBlocksOrder(data.blocks, data.modoBloques || 'fijo');
      }
      if (data.cards && data.cards.length > 0) {
        var grid = document.querySelector('.quick-grid');
        if (grid) {
          var sorted = data.cards.slice().sort(function(a, b) { return (a.orden||0)-(b.orden||0); });
          sorted.forEach(function(c) {
            var card = grid.querySelector('[data-card-id="' + c.id + '"]');
            if (!card) return;
            card.style.display = c.activa ? '' : 'none';
          });
          sorted.forEach(function(c) {
            if (!c.activa) return;
            var card = grid.querySelector('[data-card-id="' + c.id + '"]');
            if (card) grid.appendChild(card);
          });
        }
      }
      if (Object.prototype.hasOwnProperty.call(data, 'avisoCierre')) {
        window.applyMgmClosureNotice(data.avisoCierre);
        if (data.avisoCierreWarning) {
          console.warn('[Home Config] Aviso de cierre:', data.avisoCierreWarning);
        }
      }
      if (Object.prototype.hasOwnProperty.call(data, 'logo') && typeof window.applyMgmAppLogo === 'function') {
        window.applyMgmAppLogo(data.logo);
        if (data.logo) {
          localStorage.setItem('MGM_CACHE_APP_LOGO', JSON.stringify(data.logo));
        } else {
          localStorage.removeItem('MGM_CACHE_APP_LOGO');
        }
        if (data.logoWarning) console.warn('[Home Config] Configuración de logo:', data.logoWarning);
      }
    })
    .catch(function() {});
}