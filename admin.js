(() => {
  'use strict';

  const STORAGE_KEYS = {
    settings: 'mh_tikka_settings_v2',
    categories: 'mh_tikka_categories_v2',
    menu: 'mh_tikka_menu_v2',
    orders: 'mh_tikka_orders_v2',
    reservations: 'mh_tikka_reservations_v2',
    customers: 'mh_tikka_customers_v2',
    firebaseConfig: 'mh_tikka_firebase_cfg_v2',
    soundOn: 'mh_tikka_sound_on',
  };

  const DEFAULT_CATEGORIES = ['BBQ & Tikka', 'Karahi & Handi', 'Kebabs', 'Platters & Deals', 'Tandoor & Sides'];

  const DEFAULT_SETTINGS = {
    name: 'MH Tikka Point & Restaurant',
    shortName: 'MH Tikka Point',
    city: 'Malakwal',
    eyebrow: 'Malakwal • Live Charcoal Grill & Iron-Wok Karahi',
    subtitle: 'Authentic smoky tikka, juicy seekh kebabs, fresh desi karahi cooked to order, and hot tandoori naan — straight from our coals to your table in Malakwal.',
    heroImage: 'assets/hero.jpg',
    address: 'Main Road, Near Railway Station, Malakwal, District Mandi Bahauddin',
    whatsapp: '923001234567',
    phone: '+92 300 1234567',
    hoursWeekday: '4:00 PM – 1:00 AM',
    hoursFriday: '2:30 PM – 1:30 AM',
    hoursWeekend: '3:00 PM – 2:00 AM',
    minOrderDelivery: 500,
    deliveryFee: 150,
    freeDeliveryThreshold: 2500,
    pin: '1234',
    managerPin: '2222',
    chefPin: '3333',
  };

  const DEFAULT_MENU = [
    { id: 'tikka-leg', name: 'Chicken Tikka (Leg Piece)', category: 'BBQ & Tikka', price: 420, spice: 'Spicy', tag: 'Popular', desc: 'Classic smoky charcoal-grilled leg piece marinated in traditional MH red spices.', image: 'assets/tikka.jpg', available: true, options: [{ label: '1 pc', price: 420 }, { label: '2 pcs', price: 820 }] },
    { id: 'tikka-chest', name: 'Chicken Tikka (Chest Piece)', category: 'BBQ & Tikka', price: 450, spice: 'Medium', tag: 'Popular', desc: 'Juicy quarter chest piece cooked slow over glowing coals.', image: 'assets/tikka_chest.jpg', available: true, options: [{ label: '1 pc', price: 450 }, { label: '2 pcs', price: 880 }] },
    { id: 'malai-boti', name: 'Chicken Malai Boti', category: 'BBQ & Tikka', price: 680, spice: 'Mild', tag: 'Chef Special', desc: 'Melt-in-mouth boneless chicken cubes marinated in fresh cream & white pepper.', image: 'assets/malai_boti.jpg', available: true, options: [{ label: 'Half Plate', price: 680 }, { label: 'Full Plate', price: 1280 }] },
    { id: 'chicken-karahi', name: 'Peshawari Chicken Karahi', category: 'Karahi & Handi', price: 1350, spice: 'Medium', tag: 'Popular', desc: 'Sizzling iron-wok karahi tossed in fresh tomatoes, ginger & green chilies.', image: 'assets/chicken_karahi.jpg', available: true, options: [{ label: 'Half Kg (500g)', price: 1350 }, { label: '1 Kg (Full)', price: 2550 }] },
    { id: 'mutton-karahi', name: 'Special Mutton Karahi', category: 'Karahi & Handi', price: 2450, spice: 'Medium', tag: 'Chef Special', desc: 'Tender bone-in mutton simmered in pure butter and vine tomatoes.', image: 'assets/mutton_karahi.jpg', available: true, options: [{ label: 'Half Kg (500g)', price: 2450 }, { label: '1 Kg (Full)', price: 4700 }] },
    { id: 'chicken-seekh', name: 'Chicken Seekh Kebab', category: 'Kebabs', price: 580, spice: 'Medium', tag: 'Popular', desc: 'Hand-minced chicken skewers grilled fresh over coals.', image: 'assets/kebab.jpg', available: true, options: [{ label: '2 pcs', price: 300 }, { label: '4 pcs', price: 580 }, { label: '6 pcs', price: 850 }] },
    { id: 'beef-seekh', name: 'Beef Seekh Kebab', category: 'Kebabs', price: 650, spice: 'Spicy', tag: '', desc: 'Rich smoky spiced beef kebabs char-grilled with roasted spices.', image: 'assets/beef_kebab.jpg', available: true, options: [{ label: '2 pcs', price: 340 }, { label: '4 pcs', price: 650 }, { label: '6 pcs', price: 960 }] },
    { id: 'deal-family-platter', name: 'MH Royal BBQ Family Platter', category: 'Platters & Deals', price: 3450, spice: 'Medium', tag: 'Deal', desc: '2 Tikka, Malai Boti, 6 Seekh Kebabs, 4 Butter Naan, Mint Raita & Salad.', image: 'assets/platter.jpg', available: true, options: [{ label: '1 Family Platter', price: 3450 }] },
    { id: 'deal-karahi-feast', name: 'Karahi & Kebab Night Deal', category: 'Platters & Deals', price: 2850, spice: 'Medium', tag: 'Deal', desc: 'Full Chicken Karahi, 4 Seekh Kebabs, 4 Naan, 1.5L Drink & Raita.', image: 'assets/chicken_karahi.jpg', available: true, options: [{ label: '1 Deal Box', price: 2850 }] },
    { id: 'deal-friends-box', name: 'Friends BBQ Grill Box', category: 'Platters & Deals', price: 1750, spice: 'Spicy', tag: 'Deal', desc: '2 Chicken Tikka, 4 Beef Seekh Kebabs, 2 Butter Naan & Chutney.', image: 'assets/kebab.jpg', available: true, options: [{ label: '1 Grill Box', price: 1750 }] },
    { id: 'butter-naan', name: 'Fresh Butter Naan', category: 'Tandoor & Sides', price: 70, spice: 'Mild', tag: '', desc: 'Blistered clay-oven naan brushed with warm butter.', image: 'assets/naan.jpg', available: true, options: [{ label: '1 pc', price: 70 }] },
    { id: 'garlic-naan', name: 'Garlic & Sesame Naan', category: 'Tandoor & Sides', price: 90, spice: 'Mild', tag: 'Popular', desc: 'Soft tandoori naan topped with minced roasted garlic & sesame.', image: 'assets/garlic_naan.jpg', available: true, options: [{ label: '1 pc', price: 90 }] },
    { id: 'mint-raita', name: 'Fresh Mint Zeera Raita', category: 'Tandoor & Sides', price: 140, spice: 'Mild', tag: '', desc: 'Chilled thick yogurt with fresh mint and roasted cumin.', image: 'assets/raita.jpg', available: true, options: [{ label: '1 Bowl', price: 140 }] },
  ];

  const deepClone = (v) => JSON.parse(JSON.stringify(v));
  const loadJSON = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : deepClone(fb); } catch { return deepClone(fb); } };
  const saveJSON = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { showToast('Storage full — try smaller photo.'); } };
  const formatPKR = (n) => `Rs. ${Number(n || 0).toLocaleString('en-PK')}`;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  const normalizePhone = (n) => String(n || '').replace(/\D/g, '').slice(-10);
  const cleanWa = (n) => { const d = String(n || '').replace(/\D/g, ''); return d.startsWith('0') && d.length === 11 ? '92' + d.slice(1) : d; };
  const cleanTel = (n) => String(n || '').replace(/[^\d+]/g, '');

  let settings = { ...DEFAULT_SETTINGS, ...loadJSON(STORAGE_KEYS.settings, DEFAULT_SETTINGS) };
  let categories = loadJSON(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
  let menu = loadJSON(STORAGE_KEYS.menu, DEFAULT_MENU);
  let orders = loadJSON(STORAGE_KEYS.orders, []);
  let reservations = loadJSON(STORAGE_KEYS.reservations, []);
  let registeredCustomers = loadJSON(STORAGE_KEYS.customers, []);

  let activeRole = null; // 'owner' | 'manager' | 'chef'
  let activePipe = 'New'; // 'New' | 'Preparing' | 'Dispatched' | 'Completed' | 'Cancelled' | 'ALL'
  let dateRange = 'all'; // 'today' | 'yesterday' | 'week' | 'month' | 'all' | 'custom'
  let customDate = '';
  let soundOn = loadJSON(STORAGE_KEYS.soundOn, true);
  let bellTimer = null;
  let bellSilenced = false;
  let uploadedDishPhoto = null;
  let editorOptions = [];
  let selectedCust = new Set();
  let qrInstance = null;
  let deferredInstall = null;

  // Firebase Live Sync
  let fbDb = null;
  let fbUnsubs = [];
  let applyingRemote = false;

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => (el.hidden = true), 2800);
  }

  function playRingChime() {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      const ctx = new AC();
      [784, 1046, 784, 1046].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.value = freq;
        const t = ctx.currentTime + idx * 0.16;
        gain.gain.setValueAtTime(0.001, t);
        gain.gain.exponentialRampToValueAtTime(0.22, t + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.16);
      });
    } catch {}
  }

  function updateBellLoop() {
    const newOrders = orders.filter((o) => o.status === 'New');
    const banner = document.getElementById('ring-banner');
    if (activeRole && newOrders.length > 0 && !bellSilenced) {
      banner.hidden = false;
      document.getElementById('ring-banner-title').textContent = `${newOrders.length} Pending ${newOrders.length === 1 ? 'Order' : 'Orders'} Ringing!`;
      if (!bellTimer) {
        playRingChime();
        bellTimer = setInterval(playRingChime, 4500);
      }
    } else {
      banner.hidden = true;
      if (bellTimer) { clearInterval(bellTimer); bellTimer = null; }
      if (newOrders.length === 0) bellSilenced = false;
    }
  }

  function compressImage(file, maxW, quality, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        const scale = img.width > maxW ? maxW / img.width : 1;
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        cb(c.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function getDishOptions(d) {
    if (Array.isArray(d.options) && d.options.length > 0) return d.options.filter((o) => o && o.label && Number(o.price) > 0);
    if (d.fullPrice) {
      return d.category === 'Karahi & Handi'
        ? [{ label: 'Half Kg (500g)', price: Number(d.price) }, { label: '1 Kg (Full)', price: Number(d.fullPrice) }]
        : [{ label: 'Half Plate', price: Number(d.price) }, { label: 'Full Plate', price: Number(d.fullPrice) }];
    }
    return [{ label: d.unitLabel || '1 pc', price: Number(d.price) }];
  }

  // Date helpers for Today / Yesterday / Week / Month / Pick Date
  function getOrderTimestamp(o) {
    if (o.timestamp && Number.isFinite(Number(o.timestamp))) return Number(o.timestamp);
    const parsed = Date.parse(o.createdAt || '');
    return Number.isFinite(parsed) ? parsed : Date.now();
  }

  function startOfDay(d) {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }

  function filterByDateRange(list) {
    if (activeRole === 'chef' || dateRange === 'all') return list;
    const now = new Date();
    const todayStart = startOfDay(now);
    const dayMs = 86400000;
    return list.filter((o) => {
      const ts = getOrderTimestamp(o);
      if (dateRange === 'today') return ts >= todayStart;
      if (dateRange === 'yesterday') return ts >= todayStart - dayMs && ts < todayStart;
      if (dateRange === 'week') return ts >= todayStart - 6 * dayMs;
      if (dateRange === 'month') return ts >= todayStart - 29 * dayMs;
      if (dateRange === 'custom' && customDate) {
        const [y, m, d] = customDate.split('-').map(Number);
        const cs = new Date(y, m - 1, d).getTime();
        return ts >= cs && ts < cs + dayMs;
      }
      return true;
    });
  }

  // Cloud helpers
  async function syncDoc(col, id, data) { if (fbDb && !applyingRemote) { try { await fbDb.collection(col).doc(id).set(data); } catch {} } }
  const saveSettings = () => { saveJSON(STORAGE_KEYS.settings, settings); syncDoc('app_config', 'settings', settings); };
  const saveCategories = () => { saveJSON(STORAGE_KEYS.categories, categories); syncDoc('app_config', 'categories', { list: categories }); };
  const saveMenu = () => { saveJSON(STORAGE_KEYS.menu, menu); syncDoc('app_config', 'menu', { items: menu }); };
  const saveOrder = (o) => { saveJSON(STORAGE_KEYS.orders, orders); syncDoc('orders', o.id, o); };
  const saveRes = (r) => { saveJSON(STORAGE_KEYS.reservations, reservations); syncDoc('reservations', r.id, r); };

  function loadScript(src) {
    return new Promise((res, rej) => {
      if (document.querySelector(`script[src="${src}"]`)) return res();
      const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }

  async function connectFirebase(cfg, silent = false) {
    const badge = document.getElementById('sync-status-badge');
    const msg = document.getElementById('firebase-sync-msg');
    try {
      if (!cfg?.apiKey || !cfg?.projectId) throw new Error('Config must include apiKey and projectId');
      if (!window.firebase) {
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      }
      disconnectFirebase(true);
      if (!window.firebase.apps.length) window.firebase.initializeApp(cfg);
      fbDb = window.firebase.firestore();
      saveJSON(STORAGE_KEYS.firebaseConfig, cfg);
      badge.textContent = 'Live Cloud Sync'; badge.classList.add('live');
      const lm = document.getElementById('local-mode-help'); if (lm) lm.hidden = true;
      if (msg) msg.textContent = `Connected to Firebase: ${cfg.projectId}`;

      fbUnsubs.push(fbDb.collection('app_config').doc('settings').onSnapshot((doc) => {
        if (doc.exists) { applyingRemote = true; settings = { ...DEFAULT_SETTINGS, ...doc.data() }; saveJSON(STORAGE_KEYS.settings, settings); applyBrand(); if (activeRole === 'owner') populateSettings(); applyingRemote = false; }
        else syncDoc('app_config', 'settings', settings);
      }));
      fbUnsubs.push(fbDb.collection('app_config').doc('categories').onSnapshot((doc) => {
        if (doc.exists && Array.isArray(doc.data().list)) { applyingRemote = true; categories = doc.data().list; saveJSON(STORAGE_KEYS.categories, categories); if (activeRole === 'owner') renderCategories(); applyingRemote = false; }
        else syncDoc('app_config', 'categories', { list: categories });
      }));
      fbUnsubs.push(fbDb.collection('app_config').doc('menu').onSnapshot((doc) => {
        if (doc.exists && Array.isArray(doc.data().items)) { applyingRemote = true; menu = doc.data().items; saveJSON(STORAGE_KEYS.menu, menu); if (activeRole === 'owner') renderMenu(); applyingRemote = false; }
        else syncDoc('app_config', 'menu', { items: menu });
      }));
      let seeded = false;
      fbUnsubs.push(fbDb.collection('orders').onSnapshot((snap) => {
        applyingRemote = true;
        const prev = new Set(orders.map((o) => o.id));
        const list = []; snap.forEach((d) => list.push(d.data()));
        list.sort((a, b) => getOrderTimestamp(b) - getOrderTimestamp(a));
        const gotNew = seeded && list.some((o) => !prev.has(o.id) && o.status === 'New');
        orders = list; saveJSON(STORAGE_KEYS.orders, orders);
        if (gotNew) bellSilenced = false;
        updateBadges(); renderOrders(); renderCustomers(); updateBellLoop();
        seeded = true; applyingRemote = false;
      }));
      fbUnsubs.push(fbDb.collection('reservations').onSnapshot((snap) => {
        applyingRemote = true;
        const list = []; snap.forEach((d) => list.push(d.data()));
        list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        reservations = list; saveJSON(STORAGE_KEYS.reservations, reservations);
        updateBadges(); renderReservations(); renderCustomers(); applyingRemote = false;
      }));
      fbUnsubs.push(fbDb.collection('customers').onSnapshot((snap) => {
        applyingRemote = true;
        const list = []; snap.forEach((d) => list.push(d.data()));
        registeredCustomers = list; saveJSON(STORAGE_KEYS.customers, registeredCustomers);
        renderCustomers(); applyingRemote = false;
      }));
      if (!silent) showToast('Live Cloud Sync connected!');
    } catch (e) {
      badge.textContent = 'Local Mode'; badge.classList.remove('live');
      if (msg) msg.textContent = `Error: ${e.message}`;
    }
  }

  function disconnectFirebase(silent = false) {
    fbUnsubs.forEach((u) => { try { u(); } catch {} });
    fbUnsubs = []; fbDb = null;
    document.getElementById('sync-status-badge').textContent = 'Local Mode';
    document.getElementById('sync-status-badge').classList.remove('live');
    const lm = document.getElementById('local-mode-help'); if (lm) lm.hidden = false;
    if (!silent) { localStorage.removeItem(STORAGE_KEYS.firebaseConfig); showToast('Switched to Local Mode'); }
  }

  function applyBrand() {
    document.getElementById('login-restaurant-name').textContent = `${settings.name} — Staff Login`;
    document.getElementById('top-brand-name').textContent = 'MH Orders';
    document.getElementById('top-brand-sub').textContent = `${settings.name} • ${settings.city}`;
    document.getElementById('qr-poster-title').textContent = settings.name;
  }

  function applyRolePermissions(role) {
    const badge = document.getElementById('active-role-badge');
    badge.className = 'role-badge';
    if (role === 'owner') { badge.textContent = 'Owner'; }
    if (role === 'manager') { badge.textContent = 'Manager'; badge.classList.add('role-badge-manager'); }
    if (role === 'chef') { badge.textContent = 'Chef'; badge.classList.add('role-badge-chef'); }

    document.querySelectorAll('[data-roles]').forEach((el) => {
      const allowed = el.dataset.roles.split(',').map((r) => r.trim());
      el.hidden = !allowed.includes(role);
    });

    // Chef sees Kitchen view only (no revenue, no Delivered/Rejected pipeline)
    const isChef = role === 'chef';
    document.getElementById('chef-mode-banner').hidden = !isChef;
    document.getElementById('date-filter-bar').hidden = isChef;
    document.getElementById('admin-kpis').hidden = isChef;
    document.getElementById('test-ring-btn').hidden = isChef;

    document.querySelectorAll('[data-pipe]').forEach((btn) => {
      const p = btn.dataset.pipe;
      if (isChef) btn.hidden = !(p === 'New' || p === 'Preparing');
      else btn.hidden = false;
    });

    // Always land on Orders tab
    document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
    document.querySelectorAll('.admin-pane').forEach((p) => p.classList.remove('active'));
    document.querySelector('[data-tab="orders"]').classList.add('active');
    document.getElementById('pane-orders').classList.add('active');
    activePipe = 'New';
  }

  function updateBadges() {
    document.getElementById('tab-orders-count').textContent = orders.filter((o) => o.status === 'New' || o.status === 'Preparing').length;
    document.getElementById('tab-res-count').textContent = reservations.filter((r) => r.status === 'Pending').length;
  }

  function buildStatusWaMsg(o, reason) {
    if (o.status === 'Preparing') return `Assalam-o-Alaikum ${o.customerName}! Your order ${o.id} at ${settings.name} has been ACCEPTED and is now being prepared. Total: ${formatPKR(o.total)}.`;
    if (o.status === 'Dispatched') return `Assalam-o-Alaikum ${o.customerName}! Your order ${o.id} from ${settings.name} is ON THE WAY! Total: ${formatPKR(o.total)}.`;
    if (o.status === 'Completed') return `Assalam-o-Alaikum ${o.customerName}! Thank you for ordering from ${settings.name}. Your order ${o.id} (${formatPKR(o.total)}) is delivered.`;
    if (o.status === 'Cancelled') return `Assalam-o-Alaikum ${o.customerName}, sorry we could not accept your order ${o.id} at ${settings.name}.${reason ? ` Reason: ${reason}.` : ''} Please call us at ${settings.phone}.`;
    return `Assalam-o-Alaikum ${o.customerName}, update on your order ${o.id}: ${o.status}.`;
  }

  function renderOrders() {
    const ranged = filterByDateRange(orders);
    const counts = {
      New: ranged.filter((o) => o.status === 'New').length,
      Preparing: ranged.filter((o) => o.status === 'Preparing').length,
      Dispatched: ranged.filter((o) => o.status === 'Dispatched').length,
      Completed: ranged.filter((o) => o.status === 'Completed').length,
      Cancelled: ranged.filter((o) => o.status === 'Cancelled').length,
      ALL: ranged.length,
    };
    document.getElementById('cnt-new').textContent = counts.New;
    document.getElementById('cnt-prep').textContent = counts.Preparing;
    document.getElementById('cnt-way').textContent = counts.Dispatched;
    document.getElementById('cnt-done').textContent = counts.Completed;
    document.getElementById('cnt-rej').textContent = counts.Cancelled;
    document.getElementById('cnt-all').textContent = counts.ALL;

    document.querySelectorAll('.pipe-btn').forEach((b) => b.classList.toggle('active', b.dataset.pipe === activePipe));

    const sectionTitles = {
      New: 'Pending Orders (Waiting for Accept / Reject)',
      Preparing: 'Preparing in Kitchen',
      Dispatched: 'On the Way (Out for Delivery)',
      Completed: 'Delivered / Completed Orders',
      Cancelled: 'Rejected / Cancelled Orders',
      ALL: 'All Orders in Selected Period',
    };
    document.getElementById('orders-section-heading').textContent = sectionTitles[activePipe] || 'Orders';

    const revenue = ranged.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + Number(o.total || 0), 0);
    document.getElementById('admin-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Pending</div><div class="kpi-val" style="color:${counts.New ? 'var(--danger)' : 'inherit'}">${counts.New}</div></div>
      <div class="kpi-card"><div class="kpi-label">On the Way</div><div class="kpi-val">${counts.Dispatched}</div></div>
      <div class="kpi-card"><div class="kpi-label">Delivered</div><div class="kpi-val" style="color:var(--wa-green-dark)">${counts.Completed}</div></div>
      <div class="kpi-card"><div class="kpi-label">Sales (PKR)</div><div class="kpi-val">${formatPKR(revenue)}</div></div>`;

    const shown = activePipe === 'ALL' ? ranged : ranged.filter((o) => o.status === activePipe);
    const list = document.getElementById('admin-orders-list');
    if (!shown.length) {
      list.innerHTML = `<div class="admin-record" style="text-align:center;color:var(--text-muted)">No orders in this section for the selected date range.</div>`;
      return;
    }

    const isChef = activeRole === 'chef';
    list.innerHTML = shown.map((o) => {
      const isNew = o.status === 'New';
      const waLink = `https://wa.me/${cleanWa(o.phone)}?text=${encodeURIComponent(buildStatusWaMsg(o, o.rejectReason))}`;
      const statusLabel = isNew ? '🔔 PENDING' : o.status === 'Dispatched' ? 'ON THE WAY' : o.status === 'Completed' ? 'DELIVERED' : o.status === 'Cancelled' ? 'REJECTED' : o.status;
      return `
      <div class="admin-record ${isNew ? 'order-card-new' : ''}">
        <div class="record-top">
          <div>
            <div class="record-id">${esc(o.id)} &mdash; ${isChef ? esc(o.type.toUpperCase()) : `${esc(o.customerName)} (${esc(o.type.toUpperCase())})`}</div>
            <div class="record-sub">
              <strong>Time:</strong> ${esc(o.createdAt)}
              ${!isChef ? `<br/><strong>Phone / WhatsApp:</strong> ${esc(o.phone)}` : ''}
              ${!isChef && o.address ? `<br/><strong>Location:</strong> ${esc(o.address)}` : ''}
              ${o.table ? `<br/><strong>Table:</strong> ${esc(o.table)}` : ''}
            </div>
            ${!isChef ? `
              <div class="order-contact-actions">
                <a href="tel:${esc(cleanTel(o.phone))}" class="btn btn-call btn-sm">Call Customer</a>
                <a href="${esc(waLink)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
                ${o.locationUrl ? `<a href="${esc(o.locationUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-map btn-sm">Open GPS Map</a>` : ''}
              </div>
            ` : ''}
          </div>
          <span class="status-badge status-${o.status.toLowerCase()}">${statusLabel}</span>
        </div>

        <div class="record-items">
          ${o.items.map((it) => `${it.qty}x ${esc(it.name)}${it.variant ? ` <strong>(${esc(it.variant)})</strong>` : ''}${!isChef ? ` — ${formatPKR(it.unitPrice * it.qty)}` : ''}${it.note ? ` <em>[${esc(it.note)}]</em>` : ''}`).join('<br/>')}
          ${!isChef ? `<div style="margin-top:0.5rem;padding-top:0.4rem;border-top:1px dashed var(--border-strong)">Subtotal: ${formatPKR(o.subtotal)} &bull; Delivery: ${o.deliveryFee > 0 ? formatPKR(o.deliveryFee) : 'FREE'} &bull; <strong>TOTAL: ${formatPKR(o.total)}</strong> (${esc(o.payment)})</div>` : ''}
          ${o.notes ? `<div style="margin-top:0.3rem;color:var(--ember-dark)"><strong>Kitchen Note:</strong> ${esc(o.notes)}</div>` : ''}
          ${o.rejectReason ? `<div style="margin-top:0.3rem;color:var(--danger)"><strong>Rejected Reason:</strong> ${esc(o.rejectReason)}</div>` : ''}
        </div>

        ${isNew ? `
          <div class="accept-reject-row">
            <button type="button" class="btn-accept" data-accept="${esc(o.id)}">✓ Accept Order</button>
            ${!isChef ? `<button type="button" class="btn-reject" data-reject="${esc(o.id)}">✕ Reject Order</button>` : `<button type="button" class="btn btn-outline-dark btn-sm" data-set-status="${esc(o.id)}" data-val="Dispatched">Ready / Send</button>`}
          </div>
        ` : `
          <div class="record-bottom">
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap">
              ${o.status === 'Preparing' ? `<button type="button" class="btn btn-primary btn-sm" data-set-status="${esc(o.id)}" data-val="Dispatched">Mark On the Way</button>` : ''}
              ${!isChef && o.status === 'Dispatched' ? `<button type="button" class="btn btn-accept btn-sm" style="padding:0.48rem 0.95rem;border-radius:999px;font-size:0.84rem" data-set-status="${esc(o.id)}" data-val="Completed">Mark Delivered</button>` : ''}
              ${!isChef ? `<button type="button" class="btn btn-outline-dark btn-sm" data-print-order="${esc(o.id)}">Print Bill</button>` : ''}
            </div>
            ${!isChef ? `
              <select class="record-status-select" data-select-status="${esc(o.id)}">
                <option value="New" ${o.status === 'New' ? 'selected' : ''}>Pending</option>
                <option value="Preparing" ${o.status === 'Preparing' ? 'selected' : ''}>Preparing</option>
                <option value="Dispatched" ${o.status === 'Dispatched' ? 'selected' : ''}>On the Way</option>
                <option value="Completed" ${o.status === 'Completed' ? 'selected' : ''}>Delivered</option>
                <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Rejected</option>
              </select>
            ` : ''}
          </div>
        `}
      </div>`;
    }).join('');

    list.querySelectorAll('[data-accept]').forEach((b) => b.addEventListener('click', () => {
      const o = orders.find((x) => x.id === b.dataset.accept);
      if (!o) return;
      o.status = 'Preparing'; saveOrder(o); updateBadges(); renderOrders(); updateBellLoop();
      showToast(`Accepted ${o.id} → moved to Preparing!`);
    }));

    list.querySelectorAll('[data-reject]').forEach((b) => b.addEventListener('click', () => {
      const o = orders.find((x) => x.id === b.dataset.reject);
      if (!o) return;
      const reason = prompt('Optional reason for rejecting (e.g. Out of stock / Too far / Busy):', '') || '';
      o.status = 'Cancelled'; o.rejectReason = reason.trim();
      saveOrder(o); updateBadges(); renderOrders(); updateBellLoop();
      showToast(`Rejected ${o.id} → moved to Rejected.`);
    }));

    list.querySelectorAll('[data-set-status]').forEach((b) => b.addEventListener('click', () => {
      const o = orders.find((x) => x.id === b.dataset.setStatus);
      if (!o) return;
      o.status = b.dataset.val; saveOrder(o); updateBadges(); renderOrders(); updateBellLoop();
      showToast(`${o.id} moved to ${o.status === 'Dispatched' ? 'On the Way' : o.status === 'Completed' ? 'Delivered' : o.status}!`);
    }));

    list.querySelectorAll('[data-select-status]').forEach((s) => s.addEventListener('change', () => {
      const o = orders.find((x) => x.id === s.dataset.selectStatus);
      if (!o) return;
      o.status = s.value; saveOrder(o); updateBadges(); renderOrders(); updateBellLoop();
    }));

    list.querySelectorAll('[data-print-order]').forEach((b) => b.addEventListener('click', () => {
      const o = orders.find((x) => x.id === b.dataset.printOrder);
      if (!o) return;
      const w = window.open('', '_blank', 'width=380,height=580');
      if (!w) return;
      w.document.write(`<pre style="font-family:monospace;font-size:13px;padding:16px">${esc(`${settings.name}\nOrder: ${o.id} (${o.type.toUpperCase()})\nTime: ${o.createdAt}\nCustomer: ${o.customerName}\nPhone: ${o.phone}\n${o.address ? `Location: ${o.address}\n` : ''}\n${o.items.map((i) => `${i.qty}x ${i.name} (${i.variant || 'std'}) = ${formatPKR(i.unitPrice * i.qty)}`).join('\n')}\n\nSubtotal: ${formatPKR(o.subtotal)}\nDelivery: ${formatPKR(o.deliveryFee)}\nTOTAL: ${formatPKR(o.total)}\nPayment: ${o.payment}`)}</pre><script>window.print();<\/script>`);
      w.document.close();
    }));
  }

  // Menu, Photos & Options (Owner ONLY)
  function renderCategories() {
    document.getElementById('admin-cat-chips').innerHTML = categories.map((c) => `
      <span class="cat-chip-item">${esc(c)} <button type="button" data-del-cat="${esc(c)}">&times;</button></span>`).join('');
    document.getElementById('admin-cat-chips').querySelectorAll('[data-del-cat]').forEach((b) => b.addEventListener('click', () => {
      if (categories.length <= 1) return showToast('Keep at least 1 category.');
      if (!confirm(`Delete category "${b.dataset.delCat}"?`)) return;
      categories = categories.filter((c) => c !== b.dataset.delCat);
      saveCategories(); renderCategories();
    }));
    const sel = document.getElementById('ed-category');
    const prev = sel.value;
    sel.innerHTML = categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
    if (categories.includes(prev)) sel.value = prev;
  }

  function renderOptionRows() {
    const wrap = document.getElementById('ed-options-rows');
    wrap.innerHTML = editorOptions.map((o, idx) => `
      <div class="opt-row">
        <input type="text" data-opt-label="${idx}" value="${esc(o.label)}" placeholder="e.g. Half Kg (500g) or 4 pcs" required />
        <input type="number" data-opt-price="${idx}" value="${esc(o.price)}" placeholder="Price PKR" min="1" required />
        <button type="button" class="opt-remove-btn" data-opt-rem="${idx}" title="Remove option">&times;</button>
      </div>`).join('');
    wrap.querySelectorAll('[data-opt-label]').forEach((inp) => inp.addEventListener('input', () => { editorOptions[inp.dataset.optLabel].label = inp.value; }));
    wrap.querySelectorAll('[data-opt-price]').forEach((inp) => inp.addEventListener('input', () => { editorOptions[inp.dataset.optPrice].price = Number(inp.value); }));
    wrap.querySelectorAll('[data-opt-rem]').forEach((btn) => btn.addEventListener('click', () => {
      if (editorOptions.length <= 1) return showToast('Keep at least 1 quantity/price option.');
      editorOptions.splice(Number(btn.dataset.optRem), 1);
      renderOptionRows();
    }));
  }

  function renderMenu() {
    const container = document.getElementById('admin-menu-tbody');
    container.innerHTML = menu.map((d) => {
      const opts = getDishOptions(d);
      return `
      <article class="admin-dish-card ${d.available ? '' : 'sold-out'}">
        <div class="adc-top">
          <img src="${esc(d.image)}" alt="${esc(d.name)}" />
          <div class="adc-info">
            <strong>${esc(d.name)}</strong>
            <div class="adc-cat">${esc(d.category)} &bull; ${esc(d.spice || 'Medium')}</div>
            <p class="adc-desc">${esc(d.desc)}</p>
          </div>
        </div>
        <div class="adc-opts">${opts.map((o) => `<span class="adc-opt-chip"><strong>${esc(o.label)}</strong>: ${formatPKR(o.price)}</span>`).join('')}</div>
        <div class="adc-actions">
          <button type="button" class="adc-btn-edit" data-edit="${esc(d.id)}">Edit Photo / Price / Qty</button>
          <button type="button" class="adc-btn-stock ${d.available ? '' : 'is-out'}" data-tog="${esc(d.id)}">${d.available ? 'In Stock' : 'Sold Out'}</button>
          <button type="button" class="adc-btn-del" data-del="${esc(d.id)}">Delete</button>
        </div>
      </article>`;
    }).join('');

    container.querySelectorAll('[data-tog]').forEach((b) => b.addEventListener('click', () => {
      const d = menu.find((x) => x.id === b.dataset.tog);
      if (d) { d.available = !d.available; saveMenu(); renderMenu(); showToast(`${d.name}: ${d.available ? 'In Stock' : 'Sold Out'}`); }
    }));
    container.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      if (!confirm('Delete this dish?')) return;
      menu = menu.filter((x) => x.id !== b.dataset.del); saveMenu(); renderMenu(); showToast('Dish deleted');
    }));
    container.querySelectorAll('[data-edit]').forEach((b) => b.addEventListener('click', () => {
      const d = menu.find((x) => x.id === b.dataset.edit);
      if (!d) return;
      uploadedDishPhoto = d.image.startsWith('data:') ? d.image : null;
      document.getElementById('dish-editor-title').textContent = `Edit Dish: ${d.name}`;
      document.getElementById('ed-id').value = d.id;
      document.getElementById('ed-name').value = d.name;
      renderCategories();
      document.getElementById('ed-category').value = d.category;
      document.getElementById('ed-spice').value = d.spice || 'Medium';
      document.getElementById('ed-tag').value = d.tag || '';
      document.getElementById('ed-desc').value = d.desc || '';
      document.getElementById('ed-photo-preview').src = d.image;
      if (!d.image.startsWith('data:')) document.getElementById('ed-photo-preset').value = d.image;
      editorOptions = deepClone(getDishOptions(d));
      renderOptionRows();
      document.getElementById('dish-editor').hidden = false;
      document.getElementById('dish-editor').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));
  }

  // Customers & Deals
  function buildCustomerList() {
    const map = new Map();
    registeredCustomers.forEach((c) => { const k = normalizePhone(c.phone); if (k) map.set(k, { name: c.name, phone: c.phone, count: 0, spent: 0 }); });
    orders.forEach((o) => {
      const k = normalizePhone(o.phone); if (!k) return;
      const cur = map.get(k) || { name: o.customerName, phone: o.phone, count: 0, spent: 0 };
      cur.count += 1; if (o.status !== 'Cancelled') cur.spent += Number(o.total || 0); cur.name = o.customerName || cur.name;
      map.set(k, cur);
    });
    reservations.forEach((r) => { const k = normalizePhone(r.phone); if (k && !map.has(k)) map.set(k, { name: r.name, phone: r.phone, count: 0, spent: 0 }); });
    return Array.from(map.values());
  }

  function renderCustomers() {
    const list = buildCustomerList();
    const tbody = document.getElementById('admin-customers-tbody');
    if (!list.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.5rem">Customers appear here automatically after signing in or ordering.</td></tr>`;
      return;
    }
    tbody.innerHTML = list.map((c) => {
      const wa = cleanWa(c.phone);
      return `<tr>
        <td><input type="checkbox" class="cchk" data-wa="${esc(wa)}" ${selectedCust.has(wa) ? 'checked' : ''} /></td>
        <td><strong>${esc(c.name)}</strong></td>
        <td>${esc(c.phone)}</td>
        <td>${c.count}</td>
        <td>${formatPKR(c.spent)}</td>
        <td><button type="button" class="btn-tiny" data-wa-one="${esc(wa)}">WhatsApp</button></td>
      </tr>`;
    }).join('');
    document.getElementById('selected-cust-count').textContent = `${selectedCust.size} selected`;
    tbody.querySelectorAll('.cchk').forEach((chk) => chk.addEventListener('change', () => {
      if (chk.checked) selectedCust.add(chk.dataset.wa); else selectedCust.delete(chk.dataset.wa);
      document.getElementById('selected-cust-count').textContent = `${selectedCust.size} selected`;
    }));
    tbody.querySelectorAll('[data-wa-one]').forEach((b) => b.addEventListener('click', () => {
      const msg = document.getElementById('deal-msg-input').value.trim() || `Assalam-o-Alaikum! Special deal at ${settings.name} (${settings.city}).`;
      window.open(`https://wa.me/${b.dataset.waOne}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    }));
  }

  function renderReservations() {
    const list = document.getElementById('admin-res-list');
    if (!reservations.length) { list.innerHTML = `<div class="admin-record" style="text-align:center;color:var(--text-muted)">No table reservations yet.</div>`; return; }
    list.innerHTML = reservations.map((r) => `
      <div class="admin-record">
        <div class="record-top">
          <div><div class="record-id">${esc(r.id)} — ${esc(r.name)} (${esc(r.guests)} Guests)</div><div class="record-sub">${esc(r.phone)} • ${esc(r.date)} at ${esc(r.time)} • ${esc(r.seating)}</div></div>
          <span class="status-badge status-${r.status.toLowerCase()}">${esc(r.status)}</span>
        </div>
        ${r.notes ? `<div class="record-items">${esc(r.notes)}</div>` : ''}
        <div class="record-bottom">
          <div style="display:flex;gap:0.45rem">
            <a href="tel:${esc(cleanTel(r.phone))}" class="btn btn-call btn-sm">Call</a>
            <a href="https://wa.me/${cleanWa(r.phone)}?text=${encodeURIComponent(`Assalam-o-Alaikum ${r.name}, your table booking (${r.id}) for ${r.guests} guests on ${r.date} at ${r.time} is ${r.status}. — ${settings.name}`)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
          </div>
          <select class="record-status-select" data-rs="${esc(r.id)}">${['Pending', 'Confirmed', 'Seated', 'Cancelled'].map((s) => `<option ${r.status === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
        </div>
      </div>`).join('');
    list.querySelectorAll('[data-rs]').forEach((s) => s.addEventListener('change', () => {
      const r = reservations.find((x) => x.id === s.dataset.rs);
      if (r) { r.status = s.value; saveRes(r); updateBadges(); renderReservations(); }
    }));
  }

  function initQr() {
    const base = window.location.href.split('admin.html')[0].split('#')[0];
    const custUrl = base.endsWith('/') ? base : base + '/';
    const input = document.getElementById('qr-url-input');
    if (!input.value) input.value = custUrl;
    document.getElementById('share-customer-url').textContent = custUrl;
    document.getElementById('share-admin-url').textContent = custUrl + 'admin.html';
    drawQr(input.value);
  }

  function drawQr(url) {
    const box = document.getElementById('qr-canvas-box');
    document.getElementById('qr-poster-url').textContent = url;
    if (typeof window.qrcode !== 'function') return;
    try {
      const qr = window.qrcode(0, 'M'); qr.addData(url); qr.make();
      box.innerHTML = qr.createSvgTag({ scalable: true, margin: 1 });
      qrInstance = qr;
    } catch {}
  }

  function populateSettings() {
    document.getElementById('set-name').value = settings.name;
    document.getElementById('set-city').value = settings.city;
    document.getElementById('set-eyebrow').value = settings.eyebrow || '';
    document.getElementById('set-subtitle').value = settings.subtitle || '';
    document.getElementById('set-address').value = settings.address;
    document.getElementById('set-whatsapp').value = settings.whatsapp;
    document.getElementById('set-phone').value = settings.phone;
    document.getElementById('set-hours-weekday').value = settings.hoursWeekday;
    document.getElementById('set-hours-friday').value = settings.hoursFriday;
    document.getElementById('set-hours-weekend').value = settings.hoursWeekend;
    document.getElementById('set-min-order').value = settings.minOrderDelivery;
    document.getElementById('set-delivery-fee').value = settings.deliveryFee;
    document.getElementById('set-free-threshold').value = settings.freeDeliveryThreshold;
    document.getElementById('set-pin').value = settings.pin || '1234';
    document.getElementById('set-manager-pin').value = settings.managerPin || '2222';
    document.getElementById('set-chef-pin').value = settings.chefPin || '3333';
    const saved = loadJSON(STORAGE_KEYS.firebaseConfig, null);
    if (saved) document.getElementById('firebase-config-input').value = JSON.stringify(saved, null, 2);
  }

  function unlockAs(role) {
    activeRole = role;
    document.getElementById('admin-login-screen').hidden = true;
    document.getElementById('admin-app-shell').hidden = false;
    applyBrand();
    applyRolePermissions(role);
    updateBadges();
    renderOrders();
    if (role !== 'chef') { renderCustomers(); renderReservations(); }
    if (role === 'owner') { renderCategories(); renderMenu(); populateSettings(); initQr(); }
    updateBellLoop();
  }

  function init() {
    applyBrand();
    document.getElementById('sound-toggle-btn').textContent = `Bell: ${soundOn ? 'On' : 'Off'}`;

    document.getElementById('app-pin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('app-pin-input').value.trim();
      const ownerPin = String(settings.pin || '1234');
      const mgrPin = String(settings.managerPin || '2222');
      const chefPin = String(settings.chefPin || '3333');

      let role = null;
      if (val === ownerPin) role = 'owner';
      else if (val === mgrPin) role = 'manager';
      else if (val === chefPin) role = 'chef';

      if (role) {
        document.getElementById('app-pin-input').value = '';
        document.getElementById('app-pin-error').hidden = true;
        unlockAs(role);
      } else {
        document.getElementById('app-pin-error').hidden = false;
      }
    });

    document.getElementById('lock-app-btn').addEventListener('click', () => {
      activeRole = null; updateBellLoop();
      document.getElementById('admin-app-shell').hidden = true;
      document.getElementById('admin-login-screen').hidden = false;
    });

    document.getElementById('sound-toggle-btn').addEventListener('click', () => {
      soundOn = !soundOn; saveJSON(STORAGE_KEYS.soundOn, soundOn);
      document.getElementById('sound-toggle-btn').textContent = `Bell: ${soundOn ? 'On' : 'Off'}`;
      if (soundOn) playRingChime();
    });

    document.getElementById('silence-ring-btn').addEventListener('click', () => { bellSilenced = true; updateBellLoop(); });

    document.querySelectorAll('.admin-tab').forEach((tab) => tab.addEventListener('click', () => {
      if (tab.hidden) return;
      document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.admin-pane').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`pane-${tab.dataset.tab}`).classList.add('active');
      if (tab.dataset.tab === 'qrcode') initQr();
    }));

    // Order pipeline tabs
    document.querySelectorAll('.pipe-btn').forEach((btn) => btn.addEventListener('click', () => {
      activePipe = btn.dataset.pipe;
      renderOrders();
    }));

    // Date range filter pills
    document.querySelectorAll('.df-btn').forEach((btn) => btn.addEventListener('click', () => {
      dateRange = btn.dataset.range;
      document.getElementById('custom-date-input').value = '';
      document.querySelectorAll('.df-btn').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      renderOrders();
    }));
    document.getElementById('custom-date-input').addEventListener('change', (e) => {
      if (e.target.value) {
        customDate = e.target.value;
        dateRange = 'custom';
        document.querySelectorAll('.df-btn').forEach((x) => x.classList.remove('active'));
      } else {
        dateRange = 'all';
        document.querySelector('[data-range="all"]').classList.add('active');
      }
      renderOrders();
    });

    // Demo test order button
    document.getElementById('test-ring-btn').addEventListener('click', () => {
      const now = Date.now();
      const testOrder = {
        id: `MH-${now.toString().slice(-5)}`,
        timestamp: now,
        createdAt: new Date(now).toLocaleString('en-PK'),
        type: 'delivery',
        customerName: 'Test Customer (Malakwal)',
        phone: '0300-1234567',
        address: 'Main Road, Near Railway Station, Malakwal',
        locationUrl: 'https://www.google.com/maps?q=32.5546,73.2128',
        payment: 'Cash on Delivery',
        notes: 'Extra green chutney',
        items: [
          { name: 'Peshawari Chicken Karahi', variant: 'Half Kg (500g)', qty: 1, unitPrice: 1350 },
          { name: 'Fresh Butter Naan', variant: '1 pc', qty: 4, unitPrice: 70 },
        ],
        subtotal: 1630, deliveryFee: 150, total: 1780, status: 'New',
      };
      orders.unshift(testOrder);
      activePipe = 'New'; bellSilenced = false;
      saveOrder(testOrder); updateBadges(); renderOrders(); updateBellLoop();
      showToast('Test incoming order ringing!');
    });

    // Category form
    document.getElementById('add-cat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-cat-name').value.trim();
      if (!name || categories.includes(name)) return showToast('Enter a unique category name.');
      categories.push(name); saveCategories(); renderCategories(); e.target.reset();
    });

    // Dish editor
    document.getElementById('add-dish-btn').addEventListener('click', () => {
      uploadedDishPhoto = null;
      document.getElementById('dish-editor-title').textContent = 'Add New Dish';
      document.getElementById('ed-id').value = '';
      document.getElementById('dish-editor').reset();
      document.getElementById('ed-photo-preview').src = document.getElementById('ed-photo-preset').value;
      editorOptions = [{ label: 'Half Kg (500g)', price: 1200 }, { label: '1 Kg', price: 2300 }];
      renderCategories(); renderOptionRows();
      document.getElementById('dish-editor').hidden = false;
    });
    document.getElementById('cancel-dish-edit').addEventListener('click', () => { document.getElementById('dish-editor').hidden = true; });
    document.getElementById('ed-photo-preset').addEventListener('change', (e) => { if (!uploadedDishPhoto) document.getElementById('ed-photo-preview').src = e.target.value; });
    document.getElementById('ed-photo-file').addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      compressImage(f, 700, 0.78, (url) => { uploadedDishPhoto = url; document.getElementById('ed-photo-preview').src = url; showToast('Photo uploaded! Tap Save Dish.'); });
    });
    document.getElementById('add-option-row-btn').addEventListener('click', () => { editorOptions.push({ label: '', price: '' }); renderOptionRows(); });
    document.getElementById('go-sync-settings-btn').addEventListener('click', () => {
      if (activeRole !== 'owner') return;
      document.querySelector('[data-tab="settings"]').click();
      setTimeout(() => document.getElementById('firebase-config-input').scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
    });
    document.querySelectorAll('[data-unit-preset]').forEach((b) => b.addEventListener('click', () => {
      const p = b.dataset.unitPreset;
      if (p === 'weight') editorOptions = [{ label: '250g (Paao)', price: 650 }, { label: 'Half Kg (500g)', price: 1250 }, { label: '1 Kg', price: 2400 }, { label: '2 Kg', price: 4700 }];
      if (p === 'count') editorOptions = [{ label: '1 pc', price: 180 }, { label: '2 pcs', price: 340 }, { label: '4 pcs', price: 650 }, { label: '6 pcs', price: 960 }, { label: '12 pcs', price: 1850 }];
      if (p === 'plate') editorOptions = [{ label: 'Half Plate', price: 650 }, { label: 'Full Plate', price: 1200 }];
      if (p === 'drink') editorOptions = [{ label: 'Regular', price: 80 }, { label: '500ml', price: 130 }, { label: '1.5L', price: 260 }];
      if (p === 'single') editorOptions = [{ label: '1 pc', price: 100 }];
      renderOptionRows();
    }));

    document.getElementById('dish-editor').addEventListener('submit', (e) => {
      e.preventDefault();
      if (activeRole !== 'owner') return showToast('Only Owner can edit menu.');
      const validOpts = editorOptions.filter((o) => o.label.trim() && Number(o.price) > 0).map((o) => ({ label: o.label.trim(), price: Number(o.price) }));
      if (!validOpts.length) return showToast('Add at least 1 valid quantity & price.');
      const id = document.getElementById('ed-id').value;
      const payload = {
        id: id || `dish-${Date.now()}`, name: document.getElementById('ed-name').value.trim(), category: document.getElementById('ed-category').value,
        price: validOpts[0].price, options: validOpts, spice: document.getElementById('ed-spice').value, tag: document.getElementById('ed-tag').value,
        desc: document.getElementById('ed-desc').value.trim() || 'Freshly prepared to order.', image: uploadedDishPhoto || document.getElementById('ed-photo-preset').value, available: true,
      };
      if (id) { const idx = menu.findIndex((x) => x.id === id); if (idx !== -1) { payload.available = menu[idx].available; menu[idx] = payload; } }
      else menu.unshift(payload);
      saveMenu(); renderMenu(); document.getElementById('dish-editor').hidden = true; uploadedDishPhoto = null; showToast('Dish & photo saved!');
    });

    // Customers actions
    document.getElementById('select-all-cust').addEventListener('click', () => { buildCustomerList().forEach((c) => selectedCust.add(cleanWa(c.phone))); renderCustomers(); });
    document.getElementById('clear-all-cust').addEventListener('click', () => { selectedCust.clear(); document.getElementById('wa-send-queue').hidden = true; renderCustomers(); });
    document.getElementById('prepare-wa-links').addEventListener('click', () => {
      const msg = document.getElementById('deal-msg-input').value.trim();
      if (!selectedCust.size || !msg) return showToast('Select customers & write a deal message.');
      const q = document.getElementById('wa-send-queue'); q.hidden = false;
      q.innerHTML = buildCustomerList().filter((c) => selectedCust.has(cleanWa(c.phone))).map((c) => `<a href="https://wa.me/${cleanWa(c.phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Send to ${esc(c.name)} &rarr;</a>`).join('');
    });
    document.getElementById('export-customers-csv').addEventListener('click', () => {
      const rows = [['Name', 'Phone', 'Orders', 'TotalSpentPKR'], ...buildCustomerList().map((c) => [c.name, c.phone, c.count, c.spent])];
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' })); a.download = 'mh-tikka-customers.csv'; a.click();
    });

    // QR actions
    document.getElementById('qr-generate-btn').addEventListener('click', () => drawQr(document.getElementById('qr-url-input').value));
    document.getElementById('qr-download-btn').addEventListener('click', () => {
      if (!qrInstance) return;
      const c = document.createElement('canvas'); c.width = 720; c.height = 900; const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 720, 900); ctx.strokeStyle = '#16110d'; ctx.lineWidth = 10; ctx.strokeRect(24, 24, 672, 852);
      ctx.fillStyle = '#16110d'; ctx.font = 'bold 38px Georgia, serif'; ctx.textAlign = 'center'; ctx.fillText(settings.name, 360, 120);
      ctx.fillStyle = '#c94e1b'; ctx.font = 'bold 24px sans-serif'; ctx.fillText('Scan to Order • Install App', 360, 170);
      const n = qrInstance.getModuleCount(), sz = 460, cell = sz / n, ox = (720 - sz) / 2, oy = 225;
      ctx.fillStyle = '#16110d';
      for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (qrInstance.isDark(r, col)) ctx.fillRect(ox + col * cell, oy + r * cell, Math.ceil(cell), Math.ceil(cell));
      ctx.fillStyle = '#675546'; ctx.font = '18px sans-serif'; ctx.fillText(document.getElementById('qr-url-input').value.slice(0, 56), 360, 745);
      const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = 'mh-tikka-customer-qr.png'; a.click();
    });
    document.getElementById('qr-print-btn').addEventListener('click', () => {
      const w = window.open('', '_blank', 'width=460,height=640'); if (!w) return;
      w.document.write(`<html><body style="font-family:sans-serif;display:flex;justify-content:center;padding:24px">${document.getElementById('qr-poster').outerHTML}<script>window.onload=()=>window.print();<\/script></body></html>`); w.document.close();
    });

    // Settings (Owner ONLY)
    document.getElementById('set-hero-upload').addEventListener('change', (e) => {
      if (activeRole !== 'owner') return;
      const f = e.target.files?.[0]; if (!f) return;
      compressImage(f, 1200, 0.78, (url) => { settings.heroImage = url; saveSettings(); showToast('Hero banner updated!'); });
    });
    document.getElementById('reset-hero-btn').addEventListener('click', () => { if (activeRole !== 'owner') return; settings.heroImage = 'assets/hero.jpg'; saveSettings(); showToast('Default hero restored.'); });
    document.getElementById('admin-settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      if (activeRole !== 'owner') return showToast('Only Owner can change settings.');
      const oPin = document.getElementById('set-pin').value.trim();
      const mPin = document.getElementById('set-manager-pin').value.trim();
      const cPin = document.getElementById('set-chef-pin').value.trim();
      if (oPin === mPin || oPin === cPin || mPin === cPin) {
        showToast('Owner, Manager & Chef PINs must all be different!');
        return;
      }
      settings = {
        ...settings,
        name: document.getElementById('set-name').value.trim(), city: document.getElementById('set-city').value.trim(),
        eyebrow: document.getElementById('set-eyebrow').value.trim(), subtitle: document.getElementById('set-subtitle').value.trim(),
        address: document.getElementById('set-address').value.trim(), whatsapp: document.getElementById('set-whatsapp').value.trim(), phone: document.getElementById('set-phone').value.trim(),
        hoursWeekday: document.getElementById('set-hours-weekday').value.trim(), hoursFriday: document.getElementById('set-hours-friday').value.trim(), hoursWeekend: document.getElementById('set-hours-weekend').value.trim(),
        minOrderDelivery: Number(document.getElementById('set-min-order').value), deliveryFee: Number(document.getElementById('set-delivery-fee').value), freeDeliveryThreshold: Number(document.getElementById('set-free-threshold').value),
        pin: oPin, managerPin: mPin, chefPin: cPin,
      };
      saveSettings(); applyBrand();
      document.getElementById('settings-saved').hidden = false;
      setTimeout(() => (document.getElementById('settings-saved').hidden = true), 2600);
      showToast('All settings & staff PINs saved!');
    });
    document.getElementById('export-data-btn').addEventListener('click', () => {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([JSON.stringify({ settings, categories, menu, orders, reservations, customers: registeredCustomers }, null, 2)], { type: 'application/json' }));
      a.download = `mh-tikka-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    });
    document.getElementById('import-data-input').addEventListener('change', (e) => {
      const f = e.target.files?.[0]; if (!f) return;
      const r = new FileReader(); r.onload = () => {
        try {
          const p = JSON.parse(r.result);
          if (p.settings) { settings = { ...DEFAULT_SETTINGS, ...p.settings }; saveSettings(); }
          if (Array.isArray(p.categories)) { categories = p.categories; saveCategories(); }
          if (Array.isArray(p.menu)) { menu = p.menu; saveMenu(); }
          if (Array.isArray(p.orders)) { orders = p.orders; saveJSON(STORAGE_KEYS.orders, orders); }
          if (Array.isArray(p.reservations)) { reservations = p.reservations; saveJSON(STORAGE_KEYS.reservations, reservations); }
          if (Array.isArray(p.customers)) { registeredCustomers = p.customers; saveJSON(STORAGE_KEYS.customers, registeredCustomers); }
          applyBrand(); renderCategories(); renderMenu(); renderOrders(); renderCustomers(); renderReservations(); populateSettings(); updateBadges(); updateBellLoop();
          showToast('Backup restored!');
        } catch { showToast('Invalid JSON file.'); }
      }; r.readAsText(f);
    });
    document.getElementById('connect-firebase-btn').addEventListener('click', () => {
      try { connectFirebase(JSON.parse(document.getElementById('firebase-config-input').value.trim()), false); }
      catch { document.getElementById('firebase-sync-msg').textContent = 'Invalid JSON format.'; }
    });
    document.getElementById('disconnect-firebase-btn').addEventListener('click', () => disconnectFirebase(false));

    // PWA install
    window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredInstall = e; });
    document.getElementById('install-admin-btn').addEventListener('click', async () => {
      if (deferredInstall) { deferredInstall.prompt(); await deferredInstall.userChoice; deferredInstall = null; }
      else document.getElementById('install-modal').hidden = false;
    });
    document.getElementById('close-install-modal').addEventListener('click', () => (document.getElementById('install-modal').hidden = true));
    document.getElementById('close-install-ok').addEventListener('click', () => (document.getElementById('install-modal').hidden = true));

    // Live cross-tab sync in same browser
    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEYS.orders) { orders = loadJSON(STORAGE_KEYS.orders, []); bellSilenced = false; updateBadges(); renderOrders(); renderCustomers(); updateBellLoop(); }
      if (e.key === STORAGE_KEYS.customers) { registeredCustomers = loadJSON(STORAGE_KEYS.customers, []); renderCustomers(); }
      if (e.key === STORAGE_KEYS.reservations) { reservations = loadJSON(STORAGE_KEYS.reservations, []); updateBadges(); renderReservations(); }
    });

    const savedCfg = loadJSON(STORAGE_KEYS.firebaseConfig, null);
    if (savedCfg?.apiKey && savedCfg?.projectId) connectFirebase(savedCfg, true);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
