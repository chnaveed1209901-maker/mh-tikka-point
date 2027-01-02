(() => {
  'use strict';

  const STORAGE_KEYS = {
    settings: 'mh_tikka_settings_v2',
    categories: 'mh_tikka_categories_v2',
    menu: 'mh_tikka_menu_v2',
    cart: 'mh_tikka_cart_v2',
    orders: 'mh_tikka_orders_v2',
    reservations: 'mh_tikka_reservations_v2',
    reviews: 'mh_tikka_reviews_v2',
    lastOrderId: 'mh_tikka_last_order_id',
    currentCustomer: 'mh_tikka_current_customer_v2',
    customers: 'mh_tikka_customers_v2',
    firebaseConfig: 'mh_tikka_firebase_cfg_v2',
    soundOn: 'mh_tikka_sound_on',
  };

  const DEFAULT_CATEGORIES = [
    'BBQ & Tikka',
    'Karahi & Handi',
    'Kebabs',
    'Platters & Deals',
    'Tandoor & Sides',
  ];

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
  };

  const DEFAULT_MENU = [
    {
      id: 'tikka-leg',
      name: 'Chicken Tikka (Leg Piece)',
      category: 'BBQ & Tikka',
      price: 420,
      fullPrice: null,
      spice: 'Spicy',
      tag: 'Popular',
      desc: 'Classic smoky charcoal-grilled leg piece marinated in traditional MH red spices, lemon, and ginger.',
      image: 'assets/tikka.jpg',
      available: true,
    },
    {
      id: 'tikka-chest',
      name: 'Chicken Tikka (Chest Piece)',
      category: 'BBQ & Tikka',
      price: 450,
      fullPrice: null,
      spice: 'Medium',
      tag: 'Popular',
      desc: 'Juicy quarter chest piece cooked slow over glowing coals and brushed with desi ghee.',
      image: 'assets/tikka_chest.jpg',
      available: true,
    },
    {
      id: 'malai-boti',
      name: 'Chicken Malai Boti',
      category: 'BBQ & Tikka',
      price: 680,
      fullPrice: 1280,
      spice: 'Mild',
      tag: 'Chef Special',
      desc: 'Melt-in-mouth boneless chicken cubes marinated in fresh cream, green chili, and white pepper.',
      image: 'assets/malai_boti.jpg',
      available: true,
    },
    {
      id: 'chicken-karahi',
      name: 'Peshawari Chicken Karahi',
      category: 'Karahi & Handi',
      price: 1350,
      fullPrice: 2550,
      spice: 'Medium',
      tag: 'Popular',
      desc: 'Sizzling iron-wok karahi tossed in fresh tomatoes, crushed black pepper, julienned ginger & green chilies.',
      image: 'assets/chicken_karahi.jpg',
      available: true,
    },
    {
      id: 'mutton-karahi',
      name: 'Special Mutton Karahi',
      category: 'Karahi & Handi',
      price: 2450,
      fullPrice: 4700,
      spice: 'Medium',
      tag: 'Chef Special',
      desc: 'Tender bone-in mutton simmered to perfection in pure butter, vine tomatoes, and hand-ground garam masala.',
      image: 'assets/mutton_karahi.jpg',
      available: true,
    },
    {
      id: 'chicken-seekh',
      name: 'Chicken Seekh Kebab (4 pcs)',
      category: 'Kebabs',
      price: 580,
      fullPrice: null,
      spice: 'Medium',
      tag: 'Popular',
      desc: 'Hand-minced chicken skewers grilled fresh over coals, served with mint chutney and onion rings.',
      image: 'assets/kebab.jpg',
      available: true,
    },
    {
      id: 'beef-seekh',
      name: 'Beef Seekh Kebab (4 pcs)',
      category: 'Kebabs',
      price: 650,
      fullPrice: null,
      spice: 'Spicy',
      tag: '',
      desc: 'Rich, smoky spiced beef kebabs char-grilled with roasted coriander seeds and green herbs.',
      image: 'assets/beef_kebab.jpg',
      available: true,
    },
    {
      id: 'deal-family-platter',
      name: 'MH Royal BBQ Family Platter',
      category: 'Platters & Deals',
      price: 3450,
      fullPrice: null,
      spice: 'Medium',
      tag: 'Deal',
      desc: '2 Chicken Tikka, 1 Plate Malai Boti, 6 Seekh Kebabs (Mix), 4 Butter Naan, Fresh Mint Raita & Salad.',
      image: 'assets/platter.jpg',
      available: true,
    },
    {
      id: 'deal-karahi-feast',
      name: 'Karahi & Kebab Night Deal',
      category: 'Platters & Deals',
      price: 2850,
      fullPrice: null,
      spice: 'Medium',
      tag: 'Deal',
      desc: 'Full Peshawari Chicken Karahi, 4 Seekh Kebabs, 4 Tandoori Naan, 1.5L Cold Drink & Raita.',
      image: 'assets/chicken_karahi.jpg',
      available: true,
    },
    {
      id: 'deal-friends-box',
      name: 'Friends BBQ Grill Box',
      category: 'Platters & Deals',
      price: 1750,
      fullPrice: null,
      spice: 'Spicy',
      tag: 'Deal',
      desc: '2 Chicken Tikka Pieces, 4 Beef Seekh Kebabs, 2 Butter Naan, Tamarind & Mint Chutney.',
      image: 'assets/kebab.jpg',
      available: true,
    },
    {
      id: 'butter-naan',
      name: 'Fresh Butter Naan',
      category: 'Tandoor & Sides',
      price: 70,
      fullPrice: null,
      spice: 'Mild',
      tag: '',
      desc: 'Blistered clay-oven naan brushed with warm butter and fresh coriander.',
      image: 'assets/naan.jpg',
      available: true,
    },
    {
      id: 'garlic-naan',
      name: 'Garlic & Sesame Naan',
      category: 'Tandoor & Sides',
      price: 90,
      fullPrice: null,
      spice: 'Mild',
      tag: 'Popular',
      desc: 'Soft tandoori naan topped with minced roasted garlic, white sesame, and butter.',
      image: 'assets/garlic_naan.jpg',
      available: true,
    },
    {
      id: 'mint-raita',
      name: 'Fresh Mint Zeera Raita',
      category: 'Tandoor & Sides',
      price: 140,
      fullPrice: null,
      spice: 'Mild',
      tag: '',
      desc: 'Chilled thick yogurt blended with fresh garden mint, coriander, and roasted cumin.',
      image: 'assets/raita.jpg',
      available: true,
    },
  ];

  const DEFAULT_REVIEWS = [
    {
      id: 'rev-1',
      name: 'Hamza Raza',
      rating: 5,
      dish: 'Chicken Tikka & Malai Boti',
      text: 'Easily the best charcoal tikka in Malakwal. Always smoky, juicy inside, and the green chutney hits the spot every single time.',
      date: '2 days ago',
    },
    {
      id: 'rev-2',
      name: 'Aisha Mahmood',
      rating: 5,
      dish: 'MH Royal BBQ Family Platter',
      text: 'Ordered the family platter for our weekend dinner. Everything arrived piping hot within 35 minutes and the family hall dine-in vibe is great too.',
      date: '1 week ago',
    },
    {
      id: 'rev-3',
      name: 'Usman Tariq',
      rating: 5,
      dish: 'Special Mutton Karahi',
      text: 'Proper iron-wok taste with generous fresh ginger and garlic naan. Mutton was super tender. Highly recommended for friends and families!',
      date: '2 weeks ago',
    },
  ];

  const ORDER_STATUSES = ['New', 'Preparing', 'Dispatched', 'Completed', 'Cancelled'];

  const deepClone = (v) => JSON.parse(JSON.stringify(v));

  // Migrate smoothly from v1 keys if present
  function migrateLoad(v2Key, v1Key, fallback) {
    try {
      const v2 = localStorage.getItem(v2Key);
      if (v2) return JSON.parse(v2);
      if (v1Key) {
        const v1 = localStorage.getItem(v1Key);
        if (v1) return { ...(Array.isArray(fallback) ? [] : fallback), ...JSON.parse(v1) };
      }
      return deepClone(fallback);
    } catch {
      return deepClone(fallback);
    }
  }

  let settings = migrateLoad(STORAGE_KEYS.settings, 'mh_tikka_settings_v1', DEFAULT_SETTINGS);
  let categories = loadJSON(STORAGE_KEYS.categories, DEFAULT_CATEGORIES);
  let menu = loadJSON(STORAGE_KEYS.menu, loadJSON('mh_tikka_menu_v1', DEFAULT_MENU));
  let cart = loadJSON(STORAGE_KEYS.cart, loadJSON('mh_tikka_cart_v1', []));
  let orders = loadJSON(STORAGE_KEYS.orders, loadJSON('mh_tikka_orders_v1', []));
  let reservations = loadJSON(STORAGE_KEYS.reservations, loadJSON('mh_tikka_reservations_v1', []));
  let reviews = loadJSON(STORAGE_KEYS.reviews, loadJSON('mh_tikka_reviews_v1', DEFAULT_REVIEWS));
  let currentCustomer = loadJSON(STORAGE_KEYS.currentCustomer, null);
  let registeredCustomers = loadJSON(STORAGE_KEYS.customers, []);

  let activeCategory = 'All';
  let searchQuery = '';
  let orderType = 'delivery';
  let capturedLocation = null;
  let adminOrderFilter = 'ALL';
  let adminUnlocked = false;
  let selectedDish = null;
  let selectedVariant = 'base';
  let selectedDishQty = 1;
  let selectedReviewRating = 5;
  let uploadedImageDataUrl = null;
  let selectedCustomerPhones = new Set();
  let deferredInstallPrompt = null;
  let soundEnabled = loadJSON(STORAGE_KEYS.soundOn, true);
  let qrInstance = null;

  // Firebase Live Sync handles
  let fbApp = null;
  let fbDb = null;
  let fbUnsubs = [];
  let isApplyingRemote = false;

  // Helpers
  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return deepClone(fallback);
      return JSON.parse(raw);
    } catch {
      return deepClone(fallback);
    }
  }

  function saveJSON(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {
      showToast('Storage full — try uploading a smaller photo.');
    }
  }

  function formatPKR(n) {
    return `Rs. ${Number(n || 0).toLocaleString('en-PK')}`;
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function cleanWaNumber(num) {
    const digits = String(num || '').replace(/\D/g, '');
    if (digits.startsWith('0') && digits.length === 11) {
      return '92' + digits.slice(1);
    }
    return digits;
  }

  function normalizePhone(num) {
    return String(num || '').replace(/\D/g, '').slice(-10);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => {
      el.hidden = true;
    }, 2800);
  }

  function playOrderBell() {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      [660, 880, 1100].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.14);
        gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + i * 0.14 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.14 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.14);
        osc.stop(ctx.currentTime + i * 0.14 + 0.38);
      });
    } catch {
      // Ignore autoplay blocks
    }
  }

  function compressImageFile(file, maxW, quality, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = img.width > maxW ? maxW / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        cb(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  // Persistence + optional Cloud push
  async function syncDoc(collection, docId, data) {
    if (!fbDb || isApplyingRemote) return;
    try {
      await fbDb.collection(collection).doc(docId).set(data);
    } catch (err) {
      console.warn('Cloud sync write failed:', err);
    }
  }

  async function deleteCloudDoc(collection, docId) {
    if (!fbDb || isApplyingRemote) return;
    try {
      await fbDb.collection(collection).doc(docId).delete();
    } catch (err) {
      console.warn('Cloud sync delete failed:', err);
    }
  }

  function saveSettings() {
    saveJSON(STORAGE_KEYS.settings, settings);
    syncDoc('app_config', 'settings', settings);
  }

  function saveCategories() {
    saveJSON(STORAGE_KEYS.categories, categories);
    syncDoc('app_config', 'categories', { list: categories });
  }

  function saveMenu() {
    saveJSON(STORAGE_KEYS.menu, menu);
    syncDoc('app_config', 'menu', { items: menu });
  }

  function saveOrder(order) {
    saveJSON(STORAGE_KEYS.orders, orders);
    syncDoc('orders', order.id, order);
  }

  function saveReservation(res) {
    saveJSON(STORAGE_KEYS.reservations, reservations);
    syncDoc('reservations', res.id, res);
  }

  function saveReview(rev) {
    saveJSON(STORAGE_KEYS.reviews, reviews);
    syncDoc('reviews', rev.id, rev);
  }

  function saveCustomerRecord(profile) {
    const key = normalizePhone(profile && profile.phone);
    if (!key) return;
    const now = Date.now();
    const record = {
      id: key,
      name: profile.name || 'Customer',
      phone: profile.phone,
      address: profile.address || '',
      lastSeen: new Date(now).toLocaleString('en-PK'),
      timestamp: now,
    };
    const idx = registeredCustomers.findIndex((c) => normalizePhone(c.phone) === key);
    if (idx !== -1) registeredCustomers[idx] = { ...registeredCustomers[idx], ...record };
    else registeredCustomers.unshift(record);
    saveJSON(STORAGE_KEYS.customers, registeredCustomers);
    syncDoc('customers', key, record);
  }

  // Dynamic Firebase SDK loader (optional — only loads when user pastes Firebase config)
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function connectFirebase(configObj, silent = false) {
    const badge = document.getElementById('sync-status-badge');
    const msg = document.getElementById('firebase-sync-msg');
    try {
      if (!configObj || !configObj.apiKey || !configObj.projectId) {
        throw new Error('Config must include apiKey and projectId');
      }
      if (!window.firebase) {
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
        await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      }
      disconnectFirebase(true);
      fbApp = window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(configObj);
      fbDb = window.firebase.firestore();
      saveJSON(STORAGE_KEYS.firebaseConfig, configObj);

      badge.textContent = 'Live Cloud Sync';
      badge.classList.add('live');
      if (msg) msg.textContent = `Connected to Firebase project: ${configObj.projectId}. Orders & menu now sync in real time across phones.`;

      let initialOrdersLoaded = false;

      // Subscribe settings/menu/categories
      fbUnsubs.push(
        fbDb.collection('app_config').doc('settings').onSnapshot((doc) => {
          if (doc.exists) {
            isApplyingRemote = true;
            settings = { ...DEFAULT_SETTINGS, ...doc.data() };
            saveJSON(STORAGE_KEYS.settings, settings);
            applySettingsToUI();
            if (adminUnlocked) populateSettingsForm();
            isApplyingRemote = false;
          } else {
            syncDoc('app_config', 'settings', settings);
          }
        })
      );

      fbUnsubs.push(
        fbDb.collection('app_config').doc('categories').onSnapshot((doc) => {
          if (doc.exists && Array.isArray(doc.data().list)) {
            isApplyingRemote = true;
            categories = doc.data().list;
            saveJSON(STORAGE_KEYS.categories, categories);
            renderCategories();
            if (adminUnlocked) renderCategoryManager();
            isApplyingRemote = false;
          } else {
            syncDoc('app_config', 'categories', { list: categories });
          }
        })
      );

      fbUnsubs.push(
        fbDb.collection('app_config').doc('menu').onSnapshot((doc) => {
          if (doc.exists && Array.isArray(doc.data().items)) {
            isApplyingRemote = true;
            menu = doc.data().items;
            saveJSON(STORAGE_KEYS.menu, menu);
            renderDeals();
            renderMenu();
            if (adminUnlocked) renderAdminMenu();
            isApplyingRemote = false;
          } else {
            syncDoc('app_config', 'menu', { items: menu });
          }
        })
      );

      fbUnsubs.push(
        fbDb.collection('orders').onSnapshot((snap) => {
          isApplyingRemote = true;
          const prevIds = new Set(orders.map((o) => o.id));
          const list = [];
          snap.forEach((d) => list.push(d.data()));
          list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          const hasNew = initialOrdersLoaded && list.some((o) => !prevIds.has(o.id) && o.status === 'New');
          orders = list;
          saveJSON(STORAGE_KEYS.orders, orders);
          updateAdminBadges();
          if (adminUnlocked) {
            renderAdminOrders();
            renderAdminCustomers();
          }
          if (hasNew) {
            playOrderBell();
            showToast('🔔 New order received!');
          }
          initialOrdersLoaded = true;
          isApplyingRemote = false;
        })
      );

      fbUnsubs.push(
        fbDb.collection('reservations').onSnapshot((snap) => {
          isApplyingRemote = true;
          const list = [];
          snap.forEach((d) => list.push(d.data()));
          list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          reservations = list;
          saveJSON(STORAGE_KEYS.reservations, reservations);
          updateAdminBadges();
          if (adminUnlocked) {
            renderAdminReservations();
            renderAdminCustomers();
          }
          isApplyingRemote = false;
        })
      );

      fbUnsubs.push(
        fbDb.collection('reviews').onSnapshot((snap) => {
          isApplyingRemote = true;
          const list = [];
          snap.forEach((d) => list.push(d.data()));
          if (list.length) {
            reviews = list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
            saveJSON(STORAGE_KEYS.reviews, reviews);
            renderReviews();
          }
          isApplyingRemote = false;
        })
      );

      fbUnsubs.push(
        fbDb.collection('customers').onSnapshot((snap) => {
          isApplyingRemote = true;
          const list = [];
          snap.forEach((d) => list.push(d.data()));
          registeredCustomers = list.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          saveJSON(STORAGE_KEYS.customers, registeredCustomers);
          if (adminUnlocked) renderAdminCustomers();
          isApplyingRemote = false;
        })
      );

      if (!silent) showToast('Firebase Live Sync connected!');
    } catch (err) {
      badge.textContent = 'Local Mode';
      badge.classList.remove('live');
      if (msg) msg.textContent = `Could not connect: ${err.message}`;
      if (!silent) showToast('Invalid Firebase config or offline');
    }
  }

  function disconnectFirebase(silent = false) {
    fbUnsubs.forEach((u) => {
      try { u(); } catch {}
    });
    fbUnsubs = [];
    fbDb = null;
    const badge = document.getElementById('sync-status-badge');
    if (badge) {
      badge.textContent = 'Local Mode';
      badge.classList.remove('live');
    }
    if (!silent) {
      localStorage.removeItem(STORAGE_KEYS.firebaseConfig);
      const msg = document.getElementById('firebase-sync-msg');
      if (msg) msg.textContent = 'Disconnected. Using local device storage.';
      showToast('Switched to Local Mode');
    }
  }

  // Domain helpers
  function getDishOptions(dish) {
    if (Array.isArray(dish.options) && dish.options.length > 0) {
      return dish.options
        .filter((o) => o && o.label && Number(o.price) > 0)
        .map((o) => ({ label: String(o.label), price: Number(o.price) }));
    }
    if (dish.fullPrice) {
      if (dish.category === 'Karahi & Handi') {
        return [
          { label: 'Half Kg (500g)', price: Number(dish.price) },
          { label: '1 Kg (Full)', price: Number(dish.fullPrice) },
        ];
      }
      return [
        { label: 'Half Plate', price: Number(dish.price) },
        { label: 'Full Plate', price: Number(dish.fullPrice) },
      ];
    }
    if (dish.unitLabel) {
      return [{ label: String(dish.unitLabel), price: Number(dish.price) }];
    }
    return [];
  }

  function getVariantLabels(dish) {
    const opts = getDishOptions(dish);
    return opts.length > 1 ? opts : null;
  }

  function getCartQtyForDish(dishId) {
    return cart.filter((it) => it.dishId === dishId).reduce((s, it) => s + it.qty, 0);
  }

  function getTotals() {
    const subtotal = cart.reduce((s, it) => s + it.unitPrice * it.qty, 0);
    const minDel = Number(settings.minOrderDelivery || 0);
    const freeAt = Number(settings.freeDeliveryThreshold || 0);
    const belowMinimum = orderType === 'delivery' && subtotal > 0 && subtotal < minDel;
    const qualifiesFree = freeAt > 0 && subtotal >= freeAt;
    const deliveryFee =
      orderType === 'delivery' && subtotal > 0 && !qualifiesFree
        ? Number(settings.deliveryFee || 0)
        : 0;
    return {
      subtotal,
      deliveryFee,
      total: subtotal + deliveryFee,
      itemCount: cart.reduce((s, it) => s + it.qty, 0),
      belowMinimum,
      minDel,
    };
  }

  function buildWhatsAppOrderText(order) {
    const lines = [
      `*New Order — ${settings.name} (${settings.city})*`,
      `Order ID: ${order.id}`,
      `Time: ${order.createdAt}`,
      `Type: ${order.type.toUpperCase()}`,
      `Customer: ${order.customerName}`,
      `Phone: ${order.phone}`,
    ];
    if (order.type === 'delivery' && order.address) lines.push(`Address: ${order.address}`);
    if (order.locationUrl) lines.push(`Location Pin: ${order.locationUrl}`);
    if (order.type === 'dinein' && order.table) lines.push(`Table: ${order.table}`);
    lines.push('', '*Items:*');
    order.items.forEach((it) => {
      const vLabel = it.variant ? ` (${it.variant})` : '';
      lines.push(`- ${it.qty}x ${it.name}${vLabel} — ${formatPKR(it.unitPrice * it.qty)}`);
      if (it.note) lines.push(`  Note: ${it.note}`);
    });
    lines.push('', `Subtotal: ${formatPKR(order.subtotal)}`);
    if (order.deliveryFee > 0) lines.push(`Delivery: ${formatPKR(order.deliveryFee)}`);
    else if (order.type === 'delivery') lines.push(`Delivery: FREE`);
    lines.push(`*Total Payable: ${formatPKR(order.total)}*`);
    lines.push(`Payment: ${order.payment}`);
    if (order.notes) lines.push(`Kitchen Note: ${order.notes}`);
    return lines.join('\n');
  }

  function buildCustomerStatusMessage(order) {
    if (order.status === 'Dispatched') {
      return `Assalam-o-Alaikum ${order.customerName}! Great news — your order ${order.id} from ${settings.name} has been DISPATCHED and is on its way. Total Bill: ${formatPKR(order.total)}. Thank you!`;
    }
    if (order.status === 'Preparing') {
      return `Assalam-o-Alaikum ${order.customerName}! Your order ${order.id} at ${settings.name} is now being freshly PREPARED. Total Bill: ${formatPKR(order.total)}.`;
    }
    if (order.status === 'Completed') {
      return `Assalam-o-Alaikum ${order.customerName}! Your order ${order.id} (${formatPKR(order.total)}) is completed. Thank you for ordering from ${settings.name}! We hope you enjoyed the meal.`;
    }
    return `Assalam-o-Alaikum ${order.customerName}, your order ${order.id} at ${settings.name} status is: ${order.status}. Total Bill: ${formatPKR(order.total)}.`;
  }

  // UI Renderers
  function applySettingsToUI() {
    document.title = `${settings.name} — ${settings.city} | Live Charcoal BBQ & Karahi`;
    const shortName = settings.name.split('&')[0].trim() || settings.shortName;
    document.getElementById('header-brand-name').textContent = shortName;
    document.getElementById('header-brand-sub').textContent = settings.name.includes('&')
      ? `& ${settings.name.split('&')[1].trim()} • ${settings.city}`
      : settings.city;
    document.getElementById('hero-eyebrow').textContent = settings.eyebrow || `${settings.city} • Live Charcoal Grill`;
    document.getElementById('hero-title').textContent = settings.name;
    document.getElementById('hero-subtitle').textContent = settings.subtitle;
    document.getElementById('hero-img').src = settings.heroImage || 'assets/hero.jpg';
    document.getElementById('hero-hours').textContent = settings.hoursWeekday;
    document.getElementById('hero-min-order').textContent = formatPKR(settings.minOrderDelivery);
    document.getElementById('hero-free-delivery').textContent = `Above ${formatPKR(settings.freeDeliveryThreshold)}`;
    document.getElementById('menu-min-order-pill').textContent = `Min. delivery: ${formatPKR(settings.minOrderDelivery)} • Delivery fee: ${formatPKR(settings.deliveryFee)} (Free above ${formatPKR(settings.freeDeliveryThreshold)})`;
    document.getElementById('reserve-heading').textContent = `Reserve Your Table at ${shortName}`;
    document.getElementById('reviews-kicker').textContent = `Loved in ${settings.city}`;
    document.getElementById('map-city-label').textContent = `${settings.city.toUpperCase()} • PUNJAB`;
    document.getElementById('map-pin-label').textContent = settings.name;

    const avgRating = reviews.length
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : '4.8';
    document.getElementById('hero-rating').textContent = `${avgRating} ★ (${reviews.length} Reviews)`;

    const waClean = cleanWaNumber(settings.whatsapp);
    document.getElementById('hero-wa-btn').href = `https://wa.me/${waClean}?text=${encodeURIComponent(`Assalam-o-Alaikum ${settings.name}, I would like to place an order.`)}`;
    document.getElementById('location-address-display').textContent = settings.address;
    document.getElementById('location-delivery-note').textContent = `Min. delivery order ${formatPKR(settings.minOrderDelivery)} • Free delivery above ${formatPKR(settings.freeDeliveryThreshold)}.`;
    document.getElementById('directions-link').href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${settings.name} ${settings.city} Punjab Pakistan`)}`;
    document.getElementById('hours-weekday').textContent = settings.hoursWeekday;
    document.getElementById('hours-friday').textContent = settings.hoursFriday;
    document.getElementById('hours-weekend').textContent = settings.hoursWeekend;

    const phoneLink = document.getElementById('contact-phone-link');
    phoneLink.textContent = settings.phone;
    phoneLink.href = `tel:${settings.phone.replace(/\s+/g, '')}`;
    document.getElementById('contact-wa-link').href = `https://wa.me/${waClean}`;
    document.getElementById('footer-brand-name').textContent = settings.name;
    document.getElementById('footer-copy-name').textContent = settings.name;
    document.getElementById('admin-brand-sub').textContent = `${settings.name} — ${settings.city}`;
    document.getElementById('qr-poster-title').textContent = settings.name;
  }

  function renderCategories() {
    const bar = document.getElementById('category-bar');
    const allCats = ['All', ...categories];
    if (!allCats.includes(activeCategory)) activeCategory = 'All';
    bar.innerHTML = allCats
      .map(
        (cat) => `
      <button type="button" class="cat-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${esc(cat)}" role="tab" aria-selected="${cat === activeCategory}">
        ${esc(cat)}
      </button>`
      )
      .join('');
    bar.querySelectorAll('.cat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.cat;
        renderCategories();
        renderMenu();
      });
    });

    // Also keep dish editor category select synced
    const edCat = document.getElementById('ed-category');
    if (edCat) {
      const prev = edCat.value;
      edCat.innerHTML = categories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
      if (categories.includes(prev)) edCat.value = prev;
    }
  }

  function renderDeals() {
    const dealsGrid = document.getElementById('deals-grid');
    const deals = menu.filter((m) => m.category === 'Platters & Deals' || m.tag === 'Deal').slice(0, 3);
    if (!deals.length) {
      dealsGrid.innerHTML = '<p style="color:var(--text-muted)">Special combo deals coming soon.</p>';
      return;
    }
    dealsGrid.innerHTML = deals
      .map(
        (d) => `
      <article class="deal-card">
        <div class="deal-media" data-open-dish="${esc(d.id)}" style="cursor:pointer">
          <img src="${esc(d.image)}" alt="${esc(d.name)}" />
          <span class="deal-badge">${esc(d.tag || 'Combo Deal')}</span>
        </div>
        <div class="deal-body">
          <h3 class="deal-title">${esc(d.name)}</h3>
          <p class="deal-desc">${esc(d.desc)}</p>
          <div class="deal-footer">
            <span class="price-tag">${formatPKR(d.price)}</span>
            <button type="button" class="btn btn-primary btn-sm" data-quick-add="${esc(d.id)}" ${!d.available ? 'disabled' : ''}>
              ${d.available ? '+ Add Deal' : 'Sold Out'}
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');
    bindMenuActions(dealsGrid);
  }

  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    const q = searchQuery.trim().toLowerCase();
    const filtered = menu.filter((dish) => {
      const catMatch = activeCategory === 'All' || dish.category === activeCategory;
      const searchMatch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.desc.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    document.getElementById('menu-count-label').textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}${activeCategory !== 'All' ? ` in ${activeCategory}` : ''}`;

    if (!filtered.length) {
      grid.innerHTML = `
        <div class="empty-menu">
          <strong>No dishes matched "${esc(searchQuery)}"</strong>
          <p>Try clearing the search or picking another category.</p>
        </div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((dish) => {
        const spiceClass =
          dish.spice === 'Spicy' ? 'spice-spicy' : dish.spice === 'Mild' ? 'spice-mild' : 'spice-medium';
        const qty = getCartQtyForDish(dish.id);
        const opts = getDishOptions(dish);
        const hasMultiple = opts.length > 1;
        const basePrice = opts.length ? opts[0].price : Number(dish.price);
        const hintText = hasMultiple
          ? opts.map((o) => o.label).join(' / ')
          : opts.length === 1
            ? opts[0].label
            : '';
        return `
        <article class="dish-card ${dish.available ? '' : 'sold-out'}">
          <div class="dish-media" data-open-dish="${esc(dish.id)}">
            <img src="${esc(dish.image)}" alt="${esc(dish.name)}" />
            ${dish.tag ? `<span class="dish-tag">${esc(dish.tag)}</span>` : ''}
            ${!dish.available ? `<div class="soldout-overlay">Sold Out</div>` : ''}
          </div>
          <div class="dish-body">
            <div class="dish-top">
              <h3 class="dish-title" data-open-dish="${esc(dish.id)}">${esc(dish.name)}</h3>
              <span class="spice-chip ${spiceClass}">${esc(dish.spice || 'Medium')}</span>
            </div>
            <p class="dish-desc">${esc(dish.desc)}</p>
            <div class="dish-footer">
              <div class="dish-price-wrap">
                <span class="dish-price">${hasMultiple ? 'From ' : ''}${formatPKR(basePrice)}</span>
                ${hintText ? `<span class="dish-variant-hint">${esc(hintText)}</span>` : ''}
              </div>
              ${
                !dish.available
                  ? `<span style="font-size:0.8rem;font-weight:700;color:var(--danger)">Unavailable</span>`
                  : qty > 0 && !hasMultiple
                    ? `<div class="qty-control">
                        <button type="button" data-dec-dish="${esc(dish.id)}" aria-label="Decrease">&minus;</button>
                        <span>${qty}</span>
                        <button type="button" data-quick-add="${esc(dish.id)}" aria-label="Increase">+</button>
                       </div>`
                    : `<button type="button" class="btn btn-primary btn-sm" ${hasMultiple ? `data-open-dish="${esc(dish.id)}"` : `data-quick-add="${esc(dish.id)}"`}>
                        ${hasMultiple ? 'Choose Option' : '+ Add'}
                       </button>`
              }
            </div>
          </div>
        </article>`;
      })
      .join('');
    bindMenuActions(grid);
  }

  function bindMenuActions(container) {
    container.querySelectorAll('[data-open-dish]').forEach((el) =>
      el.addEventListener('click', () => openDishModal(el.dataset.openDish))
    );
    container.querySelectorAll('[data-quick-add]').forEach((el) =>
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        addToCart(el.dataset.quickAdd, null, 1, '');
      })
    );
    container.querySelectorAll('[data-dec-dish]').forEach((el) =>
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        decrementDishInCart(el.dataset.decDish);
      })
    );
  }

  function renderReviews() {
    document.getElementById('reviews-grid').innerHTML = reviews
      .map(
        (r) => `
      <article class="review-card">
        <div class="review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
        <p class="review-text">"${esc(r.text)}"</p>
        <div class="review-meta">
          <div>
            <strong>${esc(r.name)}</strong>
            ${r.date ? `<div style="font-size:0.74rem;color:var(--text-muted)">${esc(r.date)}</div>` : ''}
          </div>
          ${r.dish ? `<span class="review-dish">${esc(r.dish)}</span>` : ''}
        </div>
      </article>`
      )
      .join('');
    applySettingsToUI();
  }

  // Track Order (Customer side)
  function renderTrackResults(query) {
    const q = String(query || '').trim();
    const wrap = document.getElementById('track-result');
    if (!q) {
      wrap.hidden = true;
      return;
    }
    const qNorm = q.toLowerCase();
    const qDigits = normalizePhone(q);
    const matches = orders.filter((o) => {
      if (o.id.toLowerCase() === qNorm || o.id.toLowerCase().includes(qNorm)) return true;
      if (qDigits.length >= 7 && normalizePhone(o.phone).includes(qDigits)) return true;
      return false;
    });

    wrap.hidden = false;
    if (!matches.length) {
      wrap.innerHTML = `<p style="margin:0;color:var(--text-muted)">No order found for "<strong>${esc(q)}</strong>". Check your Order ID (e.g. MH-12345) or phone number.</p>`;
      return;
    }

    const stages = ['New', 'Preparing', 'Dispatched', 'Completed'];
    const labels = ['Order Received', 'Preparing', 'Dispatched', 'Delivered / Done'];

    wrap.innerHTML = matches
      .slice(0, 5)
      .map((o) => {
        const isCancelled = o.status === 'Cancelled';
        const curIdx = stages.indexOf(o.status);
        return `
        <div class="track-order-card">
          <div class="track-top">
            <div>
              <strong style="font-size:1.05rem">${esc(o.id)} &bull; ${esc(o.type.toUpperCase())}</strong>
              <div class="record-sub">Placed: ${esc(o.createdAt)} &bull; Total Bill: <strong>${formatPKR(o.total)}</strong></div>
            </div>
            <span class="status-badge status-${o.status.toLowerCase()}">${esc(o.status)}</span>
          </div>
          ${
            isCancelled
              ? `<div class="track-cancelled-banner">This order was cancelled. Please contact the restaurant for details.</div>`
              : `<div class="track-steps">
                  ${stages
                    .map((st, idx) => {
                      const cls = idx < curIdx ? 'done' : idx === curIdx ? (idx === 3 ? 'done' : 'active') : '';
                      return `<div class="track-step ${cls}">${idx < curIdx ? '✓ ' : ''}${labels[idx]}</div>`;
                    })
                    .join('')}
                 </div>`
          }
          <div class="record-items" style="margin-bottom:0">
            ${o.items.map((it) => `${it.qty}x ${esc(it.name)}${it.variant ? ` (${esc(it.variant)})` : ''}`).join(' &bull; ')}
          </div>
        </div>`;
      })
      .join('');
  }

  // Cart & Checkout
  function addToCart(dishId, variantChoice, qty, note) {
    const dish = menu.find((d) => d.id === dishId);
    if (!dish || !dish.available) return;
    const opts = getDishOptions(dish);
    let variantLabel = '';
    let unitPrice = Number(dish.price);
    if (opts.length > 0) {
      let chosen = opts[0];
      if (typeof variantChoice === 'number' && opts[variantChoice]) {
        chosen = opts[variantChoice];
      } else if (variantChoice === 'full' && opts[1]) {
        chosen = opts[1];
      }
      variantLabel = chosen.label;
      unitPrice = Number(chosen.price);
    }
    const key = `${dish.id}__${variantLabel}__${(note || '').trim()}`;
    const existing = cart.find((it) => it.key === key);
    if (existing) existing.qty += qty;
    else {
      cart.push({
        key,
        dishId: dish.id,
        name: dish.name,
        variant: variantLabel,
        unitPrice,
        qty,
        image: dish.image,
        note: (note || '').trim(),
      });
    }
    saveJSON(STORAGE_KEYS.cart, cart);
    updateCartUI();
    renderMenu();
    showToast(`${dish.name} added to cart`);
  }

  function decrementDishInCart(dishId) {
    const idx = cart.findIndex((it) => it.dishId === dishId);
    if (idx === -1) return;
    cart[idx].qty -= 1;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveJSON(STORAGE_KEYS.cart, cart);
    updateCartUI();
    renderMenu();
  }

  function updateCartItemQty(key, delta) {
    const idx = cart.findIndex((it) => it.key === key);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    saveJSON(STORAGE_KEYS.cart, cart);
    updateCartUI();
    renderMenu();
  }

  function removeCartItem(key) {
    cart = cart.filter((it) => it.key !== key);
    saveJSON(STORAGE_KEYS.cart, cart);
    updateCartUI();
    renderMenu();
  }

  function updateCartUI() {
    const totals = getTotals();
    document.getElementById('header-cart-count').textContent = totals.itemCount;
    document.getElementById('drawer-subtitle').textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'} selected`;

    const mobileBar = document.getElementById('mobile-cart-bar');
    if (window.innerWidth <= 760 && totals.itemCount > 0) {
      mobileBar.hidden = false;
      document.getElementById('mobile-cart-count').textContent = `${totals.itemCount} ${totals.itemCount === 1 ? 'item' : 'items'}`;
      document.getElementById('mobile-cart-total').textContent = formatPKR(totals.total);
    } else {
      mobileBar.hidden = true;
    }

    const emptyState = document.getElementById('cart-empty-state');
    const itemsList = document.getElementById('cart-items-list');
    const checkoutSec = document.getElementById('checkout-section');
    const footer = document.getElementById('cart-drawer-footer');
    const minAlert = document.getElementById('min-order-alert');

    if (cart.length === 0) {
      emptyState.hidden = false;
      itemsList.innerHTML = '';
      checkoutSec.hidden = true;
      footer.hidden = true;
      minAlert.hidden = true;
      return;
    }

    emptyState.hidden = true;
    checkoutSec.hidden = false;
    footer.hidden = false;

    if (totals.belowMinimum) {
      minAlert.hidden = false;
      minAlert.textContent = `Minimum order for delivery is ${formatPKR(totals.minDel)}. Please add ${formatPKR(totals.minDel - totals.subtotal)} more, or switch to Takeaway.`;
    } else {
      minAlert.hidden = true;
      const errBox = document.getElementById('checkout-error-box');
      if (errBox && !errBox.hidden && errBox.textContent.includes('Minimum delivery')) {
        errBox.hidden = true;
        errBox.textContent = '';
      }
    }

    itemsList.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${esc(item.image)}" alt="${esc(item.name)}" />
        <div class="ci-info">
          <strong>${esc(item.name)}</strong>
          ${item.variant ? `<div class="ci-meta">${esc(item.variant)}</div>` : ''}
          ${item.note ? `<div class="ci-meta">Note: ${esc(item.note)}</div>` : ''}
          <div class="ci-price">${formatPKR(item.unitPrice * item.qty)}</div>
        </div>
        <div class="ci-right">
          <div class="qty-control">
            <button type="button" data-ci-dec="${esc(item.key)}" aria-label="Decrease">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" data-ci-inc="${esc(item.key)}" aria-label="Increase">+</button>
          </div>
          <button type="button" class="ci-remove" data-ci-rem="${esc(item.key)}">Remove</button>
        </div>
      </div>`
      )
      .join('');

    itemsList.querySelectorAll('[data-ci-dec]').forEach((b) =>
      b.addEventListener('click', () => updateCartItemQty(b.dataset.ciDec, -1))
    );
    itemsList.querySelectorAll('[data-ci-inc]').forEach((b) =>
      b.addEventListener('click', () => updateCartItemQty(b.dataset.ciInc, 1))
    );
    itemsList.querySelectorAll('[data-ci-rem]').forEach((b) =>
      b.addEventListener('click', () => removeCartItem(b.dataset.ciRem))
    );

    document.getElementById('cart-subtotal').textContent = formatPKR(totals.subtotal);
    document.getElementById('cart-delivery-row').hidden = orderType !== 'delivery';
    document.getElementById('cart-delivery-fee').textContent =
      totals.deliveryFee === 0 ? 'FREE' : formatPKR(totals.deliveryFee);
    document.getElementById('cart-grand-total').textContent = formatPKR(totals.total);
  }

  function openCartDrawer() {
    document.getElementById('cart-backdrop').hidden = false;
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    updateCartUI();
  }

  function closeCartDrawer() {
    document.getElementById('cart-backdrop').hidden = true;
    const drawer = document.getElementById('cart-drawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }

  // Dish Modal
  function openDishModal(dishId) {
    const dish = menu.find((d) => d.id === dishId);
    if (!dish) return;
    selectedDish = dish;
    selectedVariant = 0;
    selectedDishQty = 1;

    document.getElementById('dish-modal-img').src = dish.image;
    document.getElementById('dish-modal-img').alt = dish.name;
    document.getElementById('dish-modal-cat').textContent = dish.category;
    document.getElementById('dish-modal-title').textContent = dish.name;
    document.getElementById('dish-modal-desc').textContent = dish.desc;
    document.getElementById('dish-modal-note').value = '';
    document.getElementById('dish-qty-val').textContent = '1';

    const variantsWrap = document.getElementById('dish-variants');
    const opts = getDishOptions(dish);
    if (opts.length > 0) {
      variantsWrap.innerHTML = opts
        .map(
          (o, idx) =>
            `<button type="button" class="variant-btn ${idx === 0 ? 'active' : ''}" data-v="${idx}">${esc(o.label)} — ${formatPKR(o.price)}</button>`
        )
        .join('');
      variantsWrap.querySelectorAll('.variant-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedVariant = Number(btn.dataset.v);
          variantsWrap.querySelectorAll('.variant-btn').forEach((x) => x.classList.remove('active'));
          btn.classList.add('active');
          updateDishModalPrice();
        });
      });
    } else {
      variantsWrap.innerHTML = '';
    }

    document.getElementById('dish-add-confirm').disabled = !dish.available;
    updateDishModalPrice();
    document.getElementById('dish-modal').hidden = false;
  }

  function updateDishModalPrice() {
    if (!selectedDish) return;
    const opts = getDishOptions(selectedDish);
    const chosen = opts[selectedVariant] || opts[0];
    const unit = chosen ? Number(chosen.price) : Number(selectedDish.price);
    document.getElementById('dish-modal-price').textContent = formatPKR(unit * selectedDishQty);
  }

  function showCheckoutError(msg, focusEl) {
    const box = document.getElementById('checkout-error-box');
    document.querySelectorAll('.input-error').forEach((el) => el.classList.remove('input-error'));
    if (!msg) {
      if (box) { box.hidden = true; box.textContent = ''; }
      return;
    }
    if (box) {
      box.textContent = msg;
      box.hidden = false;
    }
    if (focusEl) {
      focusEl.classList.add('input-error');
      try {
        focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        focusEl.focus();
      } catch {}
    }
    showToast(msg);
  }

  // Checkout
  function handleCheckout(sendWhatsApp) {
    try {
      showCheckoutError('');
      if (cart.length === 0) {
        showCheckoutError('Your cart is empty. Please add dishes first.');
        return;
      }
      const totals = getTotals();
      if (totals.belowMinimum) {
        showCheckoutError(`Minimum delivery order is ${formatPKR(totals.minDel)}. Please add ${formatPKR(totals.minDel - totals.subtotal)} more, or switch to Takeaway.`);
        return;
      }

      const nameEl = document.getElementById('co-name');
      const phoneEl = document.getElementById('co-phone');
      const addrEl = document.getElementById('co-address');
      const customerName = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      const address = addrEl.value.trim();
      const table = document.getElementById('co-table').value.trim();
      const payment = document.getElementById('co-payment').value;
      const notes = document.getElementById('co-notes').value.trim();

      if (!customerName) {
        showCheckoutError('Please enter your Name above to place your order.', nameEl);
        return;
      }
      if (!phone || phone.replace(/\D/g, '').length < 10) {
        showCheckoutError('Please enter a valid Mobile / WhatsApp number (e.g. 0300-1234567).', phoneEl);
        return;
      }
      const finalAddress = address || (orderType === 'delivery' && !capturedLocation ? 'Not provided — please call to confirm location' : '');

      // Save/update signed-in customer phone automatically
      currentCustomer = { name: customerName, phone, address: address || (currentCustomer && currentCustomer.address) || '' };
      saveJSON(STORAGE_KEYS.currentCustomer, currentCustomer);
      saveCustomerRecord(currentCustomer);
      updateCustomerAuthUI();

      const now = Date.now();
      const order = {
        id: `MH-${now.toString().slice(-5)}`,
        timestamp: now,
        createdAt: new Date(now).toLocaleString('en-PK'),
        type: orderType,
        customerName,
        phone,
        address: finalAddress,
        locationUrl: capturedLocation ? capturedLocation.url : '',
        table,
        payment,
        notes,
        items: deepClone(cart),
        subtotal: totals.subtotal,
        deliveryFee: totals.deliveryFee,
        total: totals.total,
        status: 'New',
      };

      orders.unshift(order);
      saveOrder(order);
      localStorage.setItem(STORAGE_KEYS.lastOrderId, order.id);

      const waText = buildWhatsAppOrderText(order);
      const waUrl = `https://wa.me/${cleanWaNumber(settings.whatsapp)}?text=${encodeURIComponent(waText)}`;

      cart = [];
      capturedLocation = null;
      const gpsSt = document.getElementById('co-gps-status'); if (gpsSt) gpsSt.textContent = '';
      saveJSON(STORAGE_KEYS.cart, cart);
      updateCartUI();
      renderMenu();
      closeCartDrawer();
      updateAdminBadges();

      document.getElementById('track-query-input').value = order.id;
      renderTrackResults(order.id);

      document.getElementById('oc-order-id').textContent = `Order ID: ${order.id} • ${order.type.toUpperCase()}`;
      document.getElementById('oc-summary').textContent = waText.replace(/\*/g, '');
      document.getElementById('oc-wa-link').href = waUrl;
      document.getElementById('order-confirm-modal').hidden = false;

      if (sendWhatsApp) {
        const opened = window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (!opened) {
          showToast('Order saved! Tap the green WhatsApp button to send your receipt.');
        }
      }
    } catch (err) {
      showCheckoutError(`Could not place order: ${err.message || 'Unknown error'}. Please try again.`);
    }
  }

  // Reservations
  function initReservationForm() {
    const dateInput = document.getElementById('res-date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    document.getElementById('reservation-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const now = Date.now();
      const booking = {
        id: `TBL-${now.toString().slice(-4)}`,
        timestamp: now,
        name: document.getElementById('res-name').value.trim(),
        phone: document.getElementById('res-phone').value.trim(),
        date: document.getElementById('res-date').value,
        time: document.getElementById('res-time').value,
        guests: document.getElementById('res-guests').value,
        seating: document.getElementById('res-seating').value,
        notes: document.getElementById('res-notes').value.trim(),
        status: 'Pending',
        createdAt: new Date(now).toLocaleString('en-PK'),
      };
      reservations.unshift(booking);
      saveReservation(booking);
      updateAdminBadges();

      const waMsg = `*Table Reservation — ${settings.name}*\nRef: ${booking.id}\nName: ${booking.name}\nPhone: ${booking.phone}\nDate: ${booking.date} at ${booking.time}\nGuests: ${booking.guests}\nArea: ${booking.seating}${booking.notes ? `\nNotes: ${booking.notes}` : ''}`;
      const waUrl = `https://wa.me/${cleanWaNumber(settings.whatsapp)}?text=${encodeURIComponent(waMsg)}`;
      const fb = document.getElementById('res-feedback');
      fb.hidden = false;
      fb.innerHTML = `<strong>Table reserved! Ref: ${esc(booking.id)}</strong><br/>Booking saved for ${esc(booking.guests)} guests on ${esc(booking.date)} at ${esc(booking.time)}.<br/><a href="${esc(waUrl)}" target="_blank" rel="noopener noreferrer">Send confirmation on WhatsApp &rarr;</a>`;
      e.target.reset();
      dateInput.value = today;
      showToast(`Table reserved (${booking.id})`);
    });
  }

  // Reviews Modal
  function initReviewModal() {
    const picker = document.getElementById('star-picker');
    picker.querySelectorAll('.star-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedReviewRating = Number(btn.dataset.val);
        picker.querySelectorAll('.star-btn').forEach((s) =>
          s.classList.toggle('active', Number(s.dataset.val) <= selectedReviewRating)
        );
      });
    });
    document.getElementById('open-review-btn').addEventListener('click', () => {
      document.getElementById('review-modal').hidden = false;
    });
    document.getElementById('close-review-modal').addEventListener('click', () => {
      document.getElementById('review-modal').hidden = true;
    });
    document.getElementById('review-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const review = {
        id: `rev-${Date.now()}`,
        timestamp: Date.now(),
        name: document.getElementById('rev-name').value.trim(),
        rating: selectedReviewRating,
        dish: document.getElementById('rev-dish').value.trim() || 'BBQ & Karahi',
        text: document.getElementById('rev-text').value.trim(),
        date: 'Just now',
      };
      reviews.unshift(review);
      saveReview(review);
      renderReviews();
      document.getElementById('review-modal').hidden = true;
      e.target.reset();
      showToast('Thank you for your review!');
    });
  }

  // === ADMIN PANEL ===
  function updateAdminBadges() {
    const pendingOrders = orders.filter((o) => o.status === 'New' || o.status === 'Preparing').length;
    const pendingRes = reservations.filter((r) => r.status === 'Pending').length;
    document.getElementById('tab-orders-count').textContent = pendingOrders;
    document.getElementById('tab-res-count').textContent = pendingRes;
  }

  function openAdminModal() {
    document.getElementById('admin-modal').hidden = false;
    document.getElementById('admin-pin-error').hidden = true;
    const soundBtn = document.getElementById('sound-toggle-btn');
    soundBtn.textContent = `Sound: ${soundEnabled ? 'On' : 'Off'}`;

    if (adminUnlocked) {
      document.getElementById('admin-login').hidden = true;
      document.getElementById('admin-workspace').hidden = false;
      document.getElementById('admin-logout-btn').hidden = false;
      soundBtn.hidden = false;
      renderAdminAll();
    } else {
      document.getElementById('admin-login').hidden = false;
      document.getElementById('admin-workspace').hidden = true;
      document.getElementById('admin-logout-btn').hidden = true;
      soundBtn.hidden = true;
      setTimeout(() => document.getElementById('admin-pin-input').focus(), 80);
    }
  }

  function renderAdminAll() {
    updateAdminBadges();
    renderAdminOrders();
    renderAdminCustomers();
    renderCategoryManager();
    renderAdminMenu();
    renderAdminReservations();
    populateSettingsForm();
    initQrTab();
  }

  function renderAdminOrders() {
    const valid = orders.filter((o) => o.status !== 'Cancelled');
    const revenue = valid.reduce((s, o) => s + Number(o.total || 0), 0);
    const pendingCount = orders.filter((o) => o.status === 'New' || o.status === 'Preparing').length;
    const dispatchedCount = orders.filter((o) => o.status === 'Dispatched').length;

    document.getElementById('admin-kpis').innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Total Orders</div><div class="kpi-val">${orders.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending / Prep</div><div class="kpi-val">${pendingCount}</div></div>
      <div class="kpi-card"><div class="kpi-label">Dispatched</div><div class="kpi-val">${dispatchedCount}</div></div>
      <div class="kpi-card"><div class="kpi-label">Total Revenue</div><div class="kpi-val">${formatPKR(revenue)}</div></div>`;

    const shown =
      adminOrderFilter === 'ALL'
        ? orders
        : orders.filter((o) => o.status === adminOrderFilter);

    const list = document.getElementById('admin-orders-list');
    if (!shown.length) {
      list.innerHTML = `<div class="admin-record" style="text-align:center;color:var(--text-muted)">No orders found for this filter.</div>`;
      return;
    }

    list.innerHTML = shown
      .map((o) => {
        const stClass = `status-${o.status.toLowerCase()}`;
        const waCustomer = `https://wa.me/${cleanWaNumber(o.phone)}?text=${encodeURIComponent(buildCustomerStatusMessage(o))}`;
        return `
        <div class="admin-record">
          <div class="record-top">
            <div>
              <div class="record-id">${esc(o.id)} &mdash; ${esc(o.customerName)} (${esc(o.type.toUpperCase())})</div>
              <div class="record-sub">
                <strong>Phone:</strong> ${esc(o.phone)} &bull; <strong>Time:</strong> ${esc(o.createdAt)}
                ${o.address ? `<br/><strong>Deliver To:</strong> ${esc(o.address)}` : ''}
                ${o.table ? `<br/><strong>Table:</strong> ${esc(o.table)}` : ''}
              </div>
            </div>
            <span class="status-badge ${stClass}">${esc(o.status)}</span>
          </div>
          <div class="record-items">
            ${o.items.map((it) => `${it.qty}x ${esc(it.name)}${it.variant ? ` (${esc(it.variant)})` : ''} — ${formatPKR(it.unitPrice * it.qty)}${it.note ? ` <em>[${esc(it.note)}]</em>` : ''}`).join('<br/>')}
            <div style="margin-top:0.45rem;padding-top:0.35rem;border-top:1px dashed var(--border-strong);font-size:0.84rem">
              Subtotal: ${formatPKR(o.subtotal)} &bull; Delivery: ${o.deliveryFee > 0 ? formatPKR(o.deliveryFee) : 'FREE'} &bull; <strong>Grand Total: ${formatPKR(o.total)}</strong> (${esc(o.payment)})
            </div>
            ${o.notes ? `<div style="margin-top:0.35rem;color:var(--ember-dark)"><strong>Kitchen Note:</strong> ${esc(o.notes)}</div>` : ''}
          </div>
          <div class="record-bottom">
            <div style="display:flex;gap:0.45rem;flex-wrap:wrap">
              <a href="${esc(waCustomer)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp Update</a>
              <button type="button" class="btn btn-outline-dark btn-sm" data-print-order="${esc(o.id)}">Print Bill</button>
            </div>
            <select class="record-status-select" data-order-status="${esc(o.id)}" aria-label="Order Status">
              ${ORDER_STATUSES.map((st) => `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`).join('')}
            </select>
          </div>
        </div>`;
      })
      .join('');

    list.querySelectorAll('[data-order-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const order = orders.find((o) => o.id === sel.dataset.orderStatus);
        if (order) {
          order.status = sel.value;
          saveOrder(order);
          renderAdminOrders();
          updateAdminBadges();
          const lastQ = document.getElementById('track-query-input').value.trim();
          if (lastQ) renderTrackResults(lastQ);
          showToast(`${order.id} marked as ${order.status}`);
        }
      });
    });

    list.querySelectorAll('[data-print-order]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const o = orders.find((x) => x.id === btn.dataset.printOrder);
        if (!o) return;
        const win = window.open('', '_blank', 'width=400,height=600');
        if (!win) return;
        win.document.write(`<pre style="font-family:monospace;font-size:13px;padding:16px">${esc(buildWhatsAppOrderText(o).replace(/\*/g, ''))}</pre><script>window.print();<\/script>`);
        win.document.close();
      });
    });
  }

  // Customers & Deals WhatsApp directory
  function buildCustomerList() {
    const map = new Map();
    registeredCustomers.forEach((c) => {
      const key = normalizePhone(c.phone) || c.phone;
      if (!key) return;
      map.set(key, { name: c.name, phone: c.phone, count: 0, spent: 0 });
    });
    orders.forEach((o) => {
      const key = normalizePhone(o.phone) || o.phone;
      if (!key) return;
      const cur = map.get(key) || { name: o.customerName, phone: o.phone, count: 0, spent: 0 };
      cur.count += 1;
      if (o.status !== 'Cancelled') cur.spent += Number(o.total || 0);
      cur.name = o.customerName || cur.name;
      map.set(key, cur);
    });
    reservations.forEach((r) => {
      const key = normalizePhone(r.phone) || r.phone;
      if (!key) return;
      if (!map.has(key)) map.set(key, { name: r.name, phone: r.phone, count: 0, spent: 0 });
    });
    return Array.from(map.values());
  }

  function renderAdminCustomers() {
    const customers = buildCustomerList();
    const tbody = document.getElementById('admin-customers-tbody');
    if (!customers.length) {
      tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:1.5rem">Customer numbers appear here automatically when orders or table bookings come in.</td></tr>`;
      document.getElementById('selected-cust-count').textContent = '0 selected';
      return;
    }

    tbody.innerHTML = customers
      .map((c) => {
        const waNum = cleanWaNumber(c.phone);
        const checked = selectedCustomerPhones.has(waNum);
        return `
        <tr>
          <td><input type="checkbox" class="cust-chk" data-wa="${esc(waNum)}" ${checked ? 'checked' : ''} /></td>
          <td><strong>${esc(c.name)}</strong></td>
          <td>${esc(c.phone)}</td>
          <td>${c.count}</td>
          <td>${formatPKR(c.spent)}</td>
          <td><button type="button" class="btn-tiny" data-send-one="${esc(waNum)}" data-cname="${esc(c.name)}">WhatsApp</button></td>
        </tr>`;
      })
      .join('');

    document.getElementById('selected-cust-count').textContent = `${selectedCustomerPhones.size} selected`;

    tbody.querySelectorAll('.cust-chk').forEach((chk) => {
      chk.addEventListener('change', () => {
        if (chk.checked) selectedCustomerPhones.add(chk.dataset.wa);
        else selectedCustomerPhones.delete(chk.dataset.wa);
        document.getElementById('selected-cust-count').textContent = `${selectedCustomerPhones.size} selected`;
      });
    });

    tbody.querySelectorAll('[data-send-one]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const msg =
          document.getElementById('deal-msg-input').value.trim() ||
          `Assalam-o-Alaikum ${btn.dataset.cname}! Special deal tonight at ${settings.name} (${settings.city}). Order fresh BBQ & Karahi now!`;
        window.open(`https://wa.me/${btn.dataset.sendOne}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    });
  }

  // Category Manager
  function renderCategoryManager() {
    const wrap = document.getElementById('admin-cat-chips');
    wrap.innerHTML = categories
      .map(
        (cat) => `
      <span class="cat-chip-item">
        ${esc(cat)}
        <button type="button" data-del-cat="${esc(cat)}" title="Delete category">&times;</button>
      </span>`
      )
      .join('');
    wrap.querySelectorAll('[data-del-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (categories.length <= 1) {
          showToast('Keep at least one category.');
          return;
        }
        const cat = btn.dataset.delCat;
        if (!confirm(`Remove category "${cat}"?`)) return;
        categories = categories.filter((c) => c !== cat);
        saveCategories();
        renderCategories();
        renderCategoryManager();
      });
    });
  }

  function renderAdminMenu() {
    const tbody = document.getElementById('admin-menu-tbody');
    tbody.innerHTML = menu
      .map(
        (d) => `
      <tr>
        <td>
          <div class="tbl-dish">
            <img src="${esc(d.image)}" alt="${esc(d.name)}" />
            <div>
              <strong>${esc(d.name)}</strong>
              ${d.fullPrice ? `<div style="font-size:0.74rem;color:var(--text-muted)">Full: ${formatPKR(d.fullPrice)}</div>` : ''}
            </div>
          </div>
        </td>
        <td>${esc(d.category)}</td>
        <td><strong>${formatPKR(d.price)}</strong></td>
        <td>
          <button type="button" class="btn-tiny" data-toggle-avail="${esc(d.id)}">
            ${d.available ? 'In Stock' : 'Sold Out'}
          </button>
        </td>
        <td>
          <div class="tbl-actions">
            <button type="button" class="btn-tiny" data-edit-dish="${esc(d.id)}">Edit</button>
            <button type="button" class="btn-tiny btn-tiny-danger" data-del-dish="${esc(d.id)}">Delete</button>
          </div>
        </td>
      </tr>`
      )
      .join('');

    tbody.querySelectorAll('[data-toggle-avail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = menu.find((x) => x.id === btn.dataset.toggleAvail);
        if (d) {
          d.available = !d.available;
          saveMenu();
          renderAdminMenu();
          renderMenu();
          renderDeals();
        }
      });
    });

    tbody.querySelectorAll('[data-edit-dish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const d = menu.find((x) => x.id === btn.dataset.editDish);
        if (!d) return;
        uploadedImageDataUrl = d.image.startsWith('data:') ? d.image : null;
        document.getElementById('dish-editor-title').textContent = `Edit Dish: ${d.name}`;
        document.getElementById('ed-id').value = d.id;
        document.getElementById('ed-name').value = d.name;
        document.getElementById('ed-category').value = d.category;
        document.getElementById('ed-price').value = d.price;
        document.getElementById('ed-full-price').value = d.fullPrice || '';
        document.getElementById('ed-spice').value = d.spice || 'Medium';
        document.getElementById('ed-tag').value = d.tag || '';
        document.getElementById('ed-desc').value = d.desc || '';
        if (!d.image.startsWith('data:')) {
          document.getElementById('ed-photo-preset').value = d.image;
        }
        document.getElementById('dish-editor').hidden = false;
        document.getElementById('ed-name').focus();
      });
    });

    tbody.querySelectorAll('[data-del-dish]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('Delete this dish from your menu?')) return;
        menu = menu.filter((x) => x.id !== btn.dataset.delDish);
        saveMenu();
        renderAdminMenu();
        renderMenu();
        renderDeals();
        showToast('Dish removed from menu');
      });
    });
  }

  function renderAdminReservations() {
    const list = document.getElementById('admin-res-list');
    if (!reservations.length) {
      list.innerHTML = `<div class="admin-record" style="text-align:center;color:var(--text-muted)">No table reservations yet.</div>`;
      return;
    }
    list.innerHTML = reservations
      .map((r) => {
        const stClass = `status-${r.status.toLowerCase()}`;
        const waCust = `https://wa.me/${cleanWaNumber(r.phone)}?text=${encodeURIComponent(`Assalam-o-Alaikum ${r.name}, your table reservation (${r.id}) for ${r.guests} guests on ${r.date} at ${r.time} is ${r.status}. — ${settings.name}`)}`;
        return `
        <div class="admin-record">
          <div class="record-top">
            <div>
              <div class="record-id">${esc(r.id)} &mdash; ${esc(r.name)} (${esc(r.guests)} Guests)</div>
              <div class="record-sub">${esc(r.phone)} &bull; ${esc(r.date)} at ${esc(r.time)} &bull; ${esc(r.seating)}</div>
            </div>
            <span class="status-badge ${stClass}">${esc(r.status)}</span>
          </div>
          ${r.notes ? `<div class="record-items"><strong>Request:</strong> ${esc(r.notes)}</div>` : ''}
          <div class="record-bottom">
            <span class="record-sub">Booked: ${esc(r.createdAt)}</span>
            <div style="display:flex;gap:0.5rem;align-items:center">
              <a href="${esc(waCust)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">WhatsApp</a>
              <select class="record-status-select" data-res-status="${esc(r.id)}">
                ${['Pending', 'Confirmed', 'Seated', 'Cancelled'].map((st) => `<option value="${st}" ${r.status === st ? 'selected' : ''}>${st}</option>`).join('')}
              </select>
            </div>
          </div>
        </div>`;
      })
      .join('');

    list.querySelectorAll('[data-res-status]').forEach((sel) => {
      sel.addEventListener('change', () => {
        const r = reservations.find((x) => x.id === sel.dataset.resStatus);
        if (r) {
          r.status = sel.value;
          saveReservation(r);
          renderAdminReservations();
          updateAdminBadges();
        }
      });
    });
  }

  // QR Code Tab (uses bundled vendor/qrcode.min.js)
  function initQrTab() {
    const input = document.getElementById('qr-url-input');
    if (!input.value) {
      input.value = window.location.href.split('#')[0];
    }
    renderQrCode(input.value);
  }

  function renderQrCode(urlStr) {
    const box = document.getElementById('qr-canvas-box');
    const urlLabel = document.getElementById('qr-poster-url');
    const clean = (urlStr || '').trim() || window.location.href.split('#')[0];
    urlLabel.textContent = clean;
    if (typeof window.qrcode !== 'function') {
      box.innerHTML = '<p style="font-size:0.8rem;color:var(--danger)">QR library unavailable</p>';
      return;
    }
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(clean);
      qr.make();
      box.innerHTML = qr.createSvgTag({ scalable: true, margin: 1 });
      qrInstance = qr;
    } catch {
      box.innerHTML = '<p style="font-size:0.8rem;color:var(--danger)">Enter a valid URL</p>';
    }
  }

  function downloadQrPosterPng() {
    if (!qrInstance) return;
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 720, 920);
    ctx.strokeStyle = '#16110d';
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 672, 872);

    ctx.fillStyle = '#16110d';
    ctx.font = 'bold 38px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(settings.name, 360, 125);

    ctx.fillStyle = '#c94e1b';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('Scan to Order • Install App • Track Order', 360, 175);

    // Draw QR modules directly on canvas
    const count = qrInstance.getModuleCount();
    const size = 460;
    const cell = size / count;
    const ox = (720 - size) / 2;
    const oy = 230;
    ctx.fillStyle = '#16110d';
    for (let r = 0; r < count; r++) {
      for (let c = 0; c < count; c++) {
        if (qrInstance.isDark(r, c)) {
          ctx.fillRect(ox + c * cell, oy + r * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    }

    const urlStr = document.getElementById('qr-url-input').value.trim();
    ctx.fillStyle = '#675546';
    ctx.font = '20px sans-serif';
    ctx.fillText(urlStr.slice(0, 52), 360, 755);
    ctx.fillStyle = '#16110d';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`${settings.city}  •  ${settings.phone}`, 360, 820);

    const a = document.createElement('a');
    a.href = canvas.toDataURL('image/png');
    a.download = `mh-tikka-point-qr.png`;
    a.click();
    showToast('QR poster PNG downloaded!');
  }

  function populateSettingsForm() {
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
    document.getElementById('set-pin').value = settings.pin;
    const savedCfg = loadJSON(STORAGE_KEYS.firebaseConfig, null);
    if (savedCfg) {
      document.getElementById('firebase-config-input').value = JSON.stringify(savedCfg, null, 2);
    }
  }

  function initAdminEvents() {
    document.getElementById('open-admin-btn').addEventListener('click', () => { window.location.href = 'admin.html'; });
    document.getElementById('mobile-admin-btn').addEventListener('click', () => {
      document.getElementById('mobile-nav').hidden = true;
      window.location.href = 'admin.html';
    });
    document.getElementById('footer-admin-btn').addEventListener('click', () => { window.location.href = 'admin.html'; });
    document.getElementById('close-admin-btn').addEventListener('click', () => {
      document.getElementById('admin-modal').hidden = true;
    });
    document.getElementById('admin-logout-btn').addEventListener('click', () => {
      adminUnlocked = false;
      openAdminModal();
    });
    document.getElementById('sound-toggle-btn').addEventListener('click', () => {
      soundEnabled = !soundEnabled;
      saveJSON(STORAGE_KEYS.soundOn, soundEnabled);
      document.getElementById('sound-toggle-btn').textContent = `Sound: ${soundEnabled ? 'On' : 'Off'}`;
      if (soundEnabled) playOrderBell();
    });
    document.getElementById('test-bell-btn').addEventListener('click', playOrderBell);
    document.getElementById('admin-order-filter').addEventListener('change', (e) => {
      adminOrderFilter = e.target.value;
      renderAdminOrders();
    });

    document.getElementById('admin-pin-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = document.getElementById('admin-pin-input').value.trim();
      if (val === String(settings.pin)) {
        adminUnlocked = true;
        document.getElementById('admin-pin-input').value = '';
        document.getElementById('admin-pin-error').hidden = true;
        openAdminModal();
      } else {
        document.getElementById('admin-pin-error').hidden = false;
      }
    });

    document.querySelectorAll('.admin-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.admin-tab').forEach((t) => t.classList.remove('active'));
        document.querySelectorAll('.admin-pane').forEach((p) => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(`pane-${tab.dataset.tab}`).classList.add('active');
        if (tab.dataset.tab === 'qrcode') initQrTab();
        if (tab.dataset.tab === 'customers') renderAdminCustomers();
      });
    });

    // Customers & Deals actions
    document.getElementById('select-all-cust').addEventListener('click', () => {
      buildCustomerList().forEach((c) => selectedCustomerPhones.add(cleanWaNumber(c.phone)));
      renderAdminCustomers();
    });
    document.getElementById('clear-all-cust').addEventListener('click', () => {
      selectedCustomerPhones.clear();
      document.getElementById('wa-send-queue').hidden = true;
      renderAdminCustomers();
    });
    document.getElementById('prepare-wa-links').addEventListener('click', () => {
      const queue = document.getElementById('wa-send-queue');
      if (!selectedCustomerPhones.size) {
        showToast('Select at least 1 customer first.');
        return;
      }
      const msg = document.getElementById('deal-msg-input').value.trim();
      if (!msg) {
        showToast('Write your deal message first.');
        return;
      }
      const customers = buildCustomerList().filter((c) => selectedCustomerPhones.has(cleanWaNumber(c.phone)));
      queue.hidden = false;
      queue.innerHTML = customers
        .map(
          (c) =>
            `<a href="https://wa.me/${cleanWaNumber(c.phone)}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm">Send to ${esc(c.name)} &rarr;</a>`
        )
        .join('');
    });
    document.getElementById('export-customers-csv').addEventListener('click', () => {
      const rows = [['Name', 'Phone', 'Orders', 'TotalSpentPKR']];
      buildCustomerList().forEach((c) => rows.push([c.name, c.phone, c.count, c.spent]));
      const csv = rows.map((r) => r.map((x) => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mh-tikka-customers.csv`;
      a.click();
      URL.revokeObjectURL(url);
    });

    // Category Manager
    document.getElementById('add-cat-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('new-cat-name').value.trim();
      if (!name) return;
      if (categories.includes(name)) {
        showToast('Category already exists.');
        return;
      }
      categories.push(name);
      saveCategories();
      renderCategories();
      renderCategoryManager();
      e.target.reset();
      showToast(`Added category "${name}"`);
    });

    // Dish Editor
    document.getElementById('add-dish-btn').addEventListener('click', () => {
      uploadedImageDataUrl = null;
      document.getElementById('dish-editor-title').textContent = 'Add New Dish';
      document.getElementById('ed-id').value = '';
      document.getElementById('dish-editor').reset();
      renderCategories();
      document.getElementById('dish-editor').hidden = false;
      document.getElementById('ed-name').focus();
    });
    document.getElementById('cancel-dish-edit').addEventListener('click', () => {
      document.getElementById('dish-editor').hidden = true;
      uploadedImageDataUrl = null;
    });
    document.getElementById('ed-photo-file').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      compressImageFile(file, 700, 0.78, (dataUrl) => {
        uploadedImageDataUrl = dataUrl;
        showToast('Custom dish photo ready to save!');
      });
    });
    document.getElementById('dish-editor').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('ed-id').value;
      const fullRaw = document.getElementById('ed-full-price').value.trim();
      const payload = {
        id: id || `dish-${Date.now()}`,
        name: document.getElementById('ed-name').value.trim(),
        category: document.getElementById('ed-category').value,
        price: Number(document.getElementById('ed-price').value),
        fullPrice: fullRaw ? Number(fullRaw) : null,
        spice: document.getElementById('ed-spice').value,
        tag: document.getElementById('ed-tag').value,
        desc: document.getElementById('ed-desc').value.trim() || 'Freshly prepared to order.',
        image: uploadedImageDataUrl || document.getElementById('ed-photo-preset').value,
        available: true,
      };
      if (id) {
        const idx = menu.findIndex((x) => x.id === id);
        if (idx !== -1) {
          payload.available = menu[idx].available;
          menu[idx] = payload;
        }
      } else {
        menu.unshift(payload);
      }
      saveMenu();
      document.getElementById('dish-editor').hidden = true;
      uploadedImageDataUrl = null;
      renderAdminMenu();
      renderMenu();
      renderDeals();
      showToast(id ? 'Dish updated!' : 'New dish added!');
    });

    document.getElementById('reset-menu-btn').addEventListener('click', () => {
      if (!confirm('Reset the menu back to the default sample dishes?')) return;
      menu = deepClone(DEFAULT_MENU);
      categories = deepClone(DEFAULT_CATEGORIES);
      saveCategories();
      saveMenu();
      renderCategories();
      renderCategoryManager();
      renderAdminMenu();
      renderMenu();
      renderDeals();
      showToast('Sample menu restored.');
    });

    // QR Actions
    document.getElementById('qr-generate-btn').addEventListener('click', () => {
      renderQrCode(document.getElementById('qr-url-input').value);
      showToast('QR Code updated!');
    });
    document.getElementById('qr-download-btn').addEventListener('click', downloadQrPosterPng);
    document.getElementById('qr-print-btn').addEventListener('click', () => {
      const posterHtml = document.getElementById('qr-poster').outerHTML;
      const win = window.open('', '_blank', 'width=460,height=640');
      if (!win) return;
      win.document.write(`<html><head><title>QR Code Poster</title><style>body{font-family:sans-serif;display:flex;justify-content:center;padding:30px;margin:0}.qr-poster{border:3px solid #16110d;border-radius:18px;padding:28px;text-align:center;width:320px}.qr-logo{width:56px;height:56px;border-radius:12px}.qr-box svg{width:220px;height:220px}</style></head><body>${posterHtml}<script>window.onload=()=>window.print();<\/script></body></html>`);
      win.document.close();
    });

    // Hero Banner upload & reset
    document.getElementById('set-hero-upload').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      compressImageFile(file, 1200, 0.78, (dataUrl) => {
        settings.heroImage = dataUrl;
        saveSettings();
        applySettingsToUI();
        showToast('Hero banner updated!');
      });
    });
    document.getElementById('reset-hero-btn').addEventListener('click', () => {
      settings.heroImage = 'assets/hero.jpg';
      saveSettings();
      applySettingsToUI();
      showToast('Default hero banner restored.');
    });

    // Settings Save
    document.getElementById('admin-settings-form').addEventListener('submit', (e) => {
      e.preventDefault();
      settings = {
        ...settings,
        name: document.getElementById('set-name').value.trim(),
        city: document.getElementById('set-city').value.trim(),
        eyebrow: document.getElementById('set-eyebrow').value.trim(),
        subtitle: document.getElementById('set-subtitle').value.trim(),
        address: document.getElementById('set-address').value.trim(),
        whatsapp: document.getElementById('set-whatsapp').value.trim(),
        phone: document.getElementById('set-phone').value.trim(),
        hoursWeekday: document.getElementById('set-hours-weekday').value.trim(),
        hoursFriday: document.getElementById('set-hours-friday').value.trim(),
        hoursWeekend: document.getElementById('set-hours-weekend').value.trim(),
        minOrderDelivery: Number(document.getElementById('set-min-order').value),
        deliveryFee: Number(document.getElementById('set-delivery-fee').value),
        freeDeliveryThreshold: Number(document.getElementById('set-free-threshold').value),
        pin: document.getElementById('set-pin').value.trim() || '1234',
      };
      saveSettings();
      applySettingsToUI();
      updateCartUI();
      const savedMsg = document.getElementById('settings-saved');
      savedMsg.hidden = false;
      setTimeout(() => (savedMsg.hidden = true), 2800);
      showToast('All settings saved!');
    });

    // Backup Export & Import
    document.getElementById('export-data-btn').addEventListener('click', () => {
      const data = { settings, categories, menu, orders, reservations, reviews };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `mh-tikka-point-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
    document.getElementById('import-data-input').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (parsed.settings) { settings = { ...DEFAULT_SETTINGS, ...parsed.settings }; saveSettings(); }
          if (Array.isArray(parsed.categories)) { categories = parsed.categories; saveCategories(); }
          if (Array.isArray(parsed.menu)) { menu = parsed.menu; saveMenu(); }
          if (Array.isArray(parsed.orders)) { orders = parsed.orders; saveJSON(STORAGE_KEYS.orders, orders); }
          if (Array.isArray(parsed.reservations)) { reservations = parsed.reservations; saveJSON(STORAGE_KEYS.reservations, reservations); }
          if (Array.isArray(parsed.reviews)) { reviews = parsed.reviews; saveJSON(STORAGE_KEYS.reviews, reviews); }
          applySettingsToUI();
          renderCategories();
          renderDeals();
          renderMenu();
          renderReviews();
          renderAdminAll();
          showToast('Backup restored successfully!');
        } catch {
          showToast('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    });

    // Firebase Connect / Disconnect
    document.getElementById('connect-firebase-btn').addEventListener('click', () => {
      try {
        const raw = document.getElementById('firebase-config-input').value.trim();
        const cfg = JSON.parse(raw);
        connectFirebase(cfg, false);
      } catch {
        document.getElementById('firebase-sync-msg').textContent = 'Please paste valid JSON (keys and values in double quotes).';
      }
    });
    document.getElementById('disconnect-firebase-btn').addEventListener('click', () => disconnectFirebase(false));
  }

  // PWA install prompt
  function initPwa() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
    });
    const triggerInstall = async () => {
      if (deferredInstallPrompt) {
        deferredInstallPrompt.prompt();
        await deferredInstallPrompt.userChoice;
        deferredInstallPrompt = null;
      } else {
        document.getElementById('install-modal').hidden = false;
      }
    };
    document.getElementById('install-app-btn').addEventListener('click', triggerInstall);
    document.getElementById('mobile-install-btn').addEventListener('click', () => {
      document.getElementById('mobile-nav').hidden = true;
      triggerInstall();
    });
    document.getElementById('close-install-modal').addEventListener('click', () => {
      document.getElementById('install-modal').hidden = true;
    });
    document.getElementById('close-install-ok').addEventListener('click', () => {
      document.getElementById('install-modal').hidden = true;
    });
  }

  // Customer Phone Number Sign-In
  function updateCustomerAuthUI() {
    const label = document.getElementById('customer-auth-label');
    const mobileBtn = document.getElementById('mobile-customer-btn');
    if (currentCustomer && currentCustomer.phone) {
      const first = (currentCustomer.name || '').split(' ')[0] || 'Account';
      label.textContent = `${first}`;
      mobileBtn.textContent = `${first} (${currentCustomer.phone})`;
      // Auto-fill checkout, reservation & track fields when empty
      const coName = document.getElementById('co-name');
      const coPhone = document.getElementById('co-phone');
      const coAddr = document.getElementById('co-address');
      if (coName && !coName.value) coName.value = currentCustomer.name || '';
      if (coPhone && !coPhone.value) coPhone.value = currentCustomer.phone || '';
      if (coAddr && !coAddr.value && currentCustomer.address) coAddr.value = currentCustomer.address;
      const resName = document.getElementById('res-name');
      const resPhone = document.getElementById('res-phone');
      if (resName && !resName.value) resName.value = currentCustomer.name || '';
      if (resPhone && !resPhone.value) resPhone.value = currentCustomer.phone || '';
    } else {
      label.textContent = 'Sign In';
      mobileBtn.textContent = 'Sign In with Phone Number';
    }
  }

  function openCustomerLoginModal() {
    const modal = document.getElementById('customer-login-modal');
    const logoutBtn = document.getElementById('cust-logout-btn');
    if (currentCustomer && currentCustomer.phone) {
      document.getElementById('cust-modal-title').textContent = 'Your Account';
      document.getElementById('cust-login-name').value = currentCustomer.name || '';
      document.getElementById('cust-login-phone').value = currentCustomer.phone || '';
      document.getElementById('cust-login-address').value = currentCustomer.address || '';
      logoutBtn.hidden = false;
    } else {
      document.getElementById('cust-modal-title').textContent = 'Sign In with Phone Number';
      document.getElementById('customer-login-form').reset();
      logoutBtn.hidden = true;
    }
    modal.hidden = false;
    setTimeout(() => document.getElementById('cust-login-name').focus(), 80);
  }

  function initCustomerAuth() {
    document.getElementById('customer-auth-btn').addEventListener('click', openCustomerLoginModal);
    document.getElementById('mobile-customer-btn').addEventListener('click', () => {
      document.getElementById('mobile-nav').hidden = true;
      openCustomerLoginModal();
    });
    document.getElementById('close-cust-modal').addEventListener('click', () => {
      document.getElementById('customer-login-modal').hidden = true;
    });
    document.getElementById('customer-login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cust-login-name').value.trim();
      const phone = document.getElementById('cust-login-phone').value.trim();
      const address = document.getElementById('cust-login-address').value.trim();
      const digits = phone.replace(/\D/g, '');
      if (digits.length < 10) {
        showToast('Please enter a valid mobile/WhatsApp number (e.g. 0300-1234567).');
        return;
      }
      currentCustomer = { name, phone, address };
      saveJSON(STORAGE_KEYS.currentCustomer, currentCustomer);
      saveCustomerRecord(currentCustomer);
      // Pre-fill checkout fields right away
      document.getElementById('co-name').value = name;
      document.getElementById('co-phone').value = phone;
      if (address) document.getElementById('co-address').value = address;
      updateCustomerAuthUI();
      if (adminUnlocked) renderAdminCustomers();
      document.getElementById('customer-login-modal').hidden = true;
      showToast(`Welcome, ${name}! Number saved.`);
    });
    document.getElementById('cust-logout-btn').addEventListener('click', () => {
      currentCustomer = null;
      localStorage.removeItem(STORAGE_KEYS.currentCustomer);
      updateCustomerAuthUI();
      document.getElementById('customer-login-modal').hidden = true;
      showToast('Signed out.');
    });
  }

  // Init
  function init() {
    document.getElementById('footer-year').textContent = new Date().getFullYear();

    // Mobile Nav
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      mobileBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileNav.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mobileNav.hidden = true;
        mobileBtn.setAttribute('aria-expanded', 'false');
      })
    );

    // Search
    document.getElementById('menu-search').addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenu();
    });

    // Track Order Form
    const lastId = localStorage.getItem(STORAGE_KEYS.lastOrderId);
    if (lastId) {
      document.getElementById('track-query-input').value = lastId;
      renderTrackResults(lastId);
    }
    document.getElementById('track-order-form').addEventListener('submit', (e) => {
      e.preventDefault();
      renderTrackResults(document.getElementById('track-query-input').value);
    });

    // Cart Drawer
    document.getElementById('open-cart-btn').addEventListener('click', openCartDrawer);
    document.getElementById('mobile-open-cart-btn').addEventListener('click', openCartDrawer);
    document.getElementById('close-cart-btn').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-backdrop').addEventListener('click', closeCartDrawer);
    document.getElementById('cart-browse-btn').addEventListener('click', () => {
      closeCartDrawer();
      document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
    });

    // Order Type Tabs
    document.querySelectorAll('.delivery-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        orderType = btn.dataset.type;
        document.querySelectorAll('.delivery-tab').forEach((x) => x.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('co-address-wrap').hidden = orderType !== 'delivery';
        document.getElementById('co-table-wrap').hidden = orderType !== 'dinein';
        updateCartUI();
      });
    });

    document.getElementById('place-wa-order-btn').addEventListener('click', () => handleCheckout(true));
    document.getElementById('place-direct-order-btn').addEventListener('click', () => handleCheckout(false));

    const gpsBtn = document.getElementById('co-gps-btn');
    if (gpsBtn) {
      gpsBtn.addEventListener('click', () => {
        const st = document.getElementById('co-gps-status');
        if (!navigator.geolocation) {
          st.textContent = 'GPS not supported on this browser';
          return;
        }
        st.textContent = 'Getting location...';
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            const lat = pos.coords.latitude.toFixed(6);
            const lng = pos.coords.longitude.toFixed(6);
            capturedLocation = { lat, lng, url: `https://www.google.com/maps?q=${lat},${lng}` };
            st.textContent = '✓ GPS location attached';
            showToast('GPS location added to your order!');
          },
          () => {
            st.textContent = 'Permission denied — we can call you';
          },
          { enableHighAccuracy: true, timeout: 10000 }
        );
      });
    }

    // Dish Detail Modal
    document.getElementById('close-dish-modal').addEventListener('click', () => {
      document.getElementById('dish-modal').hidden = true;
    });
    document.getElementById('dish-qty-dec').addEventListener('click', () => {
      if (selectedDishQty > 1) {
        selectedDishQty -= 1;
        document.getElementById('dish-qty-val').textContent = selectedDishQty;
        updateDishModalPrice();
      }
    });
    document.getElementById('dish-qty-inc').addEventListener('click', () => {
      selectedDishQty += 1;
      document.getElementById('dish-qty-val').textContent = selectedDishQty;
      updateDishModalPrice();
    });
    document.getElementById('dish-add-confirm').addEventListener('click', () => {
      if (!selectedDish) return;
      addToCart(selectedDish.id, selectedVariant, selectedDishQty, document.getElementById('dish-modal-note').value);
      document.getElementById('dish-modal').hidden = true;
    });

    // Order Confirmation
    document.getElementById('close-oc-modal').addEventListener('click', () => {
      document.getElementById('order-confirm-modal').hidden = true;
    });
    document.getElementById('oc-track-btn').addEventListener('click', () => {
      document.getElementById('order-confirm-modal').hidden = true;
      document.getElementById('track').scrollIntoView({ behavior: 'smooth' });
    });

    // Backdrop & Escape closing
    ['dish-modal', 'review-modal', 'order-confirm-modal', 'admin-modal', 'install-modal', 'customer-login-modal'].forEach((id) => {
      document.getElementById(id).addEventListener('click', (e) => {
        if (e.target.id === id) e.target.hidden = true;
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeCartDrawer();
        ['dish-modal', 'review-modal', 'order-confirm-modal', 'admin-modal', 'install-modal', 'customer-login-modal'].forEach(
          (id) => (document.getElementById(id).hidden = true)
        );
      }
    });

    window.addEventListener('resize', updateCartUI);

    applySettingsToUI();
    renderCategories();
    renderDeals();
    renderMenu();
    renderReviews();
    updateCartUI();
    updateAdminBadges();
    initReservationForm();
    initReviewModal();
    initAdminEvents();
    initCustomerAuth();
    updateCustomerAuthUI();
    initPwa();

    // Auto-reconnect Firebase if saved earlier
    const savedCfg = loadJSON(STORAGE_KEYS.firebaseConfig, null);
    if (savedCfg && savedCfg.apiKey && savedCfg.projectId) {
      connectFirebase(savedCfg, true);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
