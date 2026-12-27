window.handleImgFallback = function(imgEl, labelText) {
  if (!imgEl || imgEl.dataset.fallbackApplied) return;
  imgEl.dataset.fallbackApplied = 'true';
  const safeLabel = encodeURIComponent(labelText || 'ALBERTO CLOCKS');
  imgEl.src = `data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'%3E%3Crect width='800' height='600' fill='%230E1117'/%3E%3Ccircle cx='400' cy='270' r='110' fill='none' stroke='%23C9A96E' stroke-width='2' stroke-dasharray='6 4'/%3E%3Ccircle cx='400' cy='270' r='85' fill='none' stroke='%23C9A96E' stroke-width='1.5'/%3E%3Cline x1='400' y1='270' x2='400' y2='205' stroke='%23F4F1EA' stroke-width='3' stroke-linecap='round'/%3E%3Cline x1='400' y1='270' x2='445' y2='290' stroke='%23C9A96E' stroke-width='2' stroke-linecap='round'/%3E%3Ctext x='400' y='435' fill='%23C9A96E' font-family='Georgia, serif' font-size='22' letter-spacing='4' text-anchor='middle'%3EALBERTO CLOCKS%3C/text%3E%3Ctext x='400' y='468' fill='%239CA3AF' font-family='sans-serif' font-size='14' letter-spacing='2' text-anchor='middle'%3E${safeLabel}%3C/text%3E%3C/svg%3E`;
};

(function() {
  const { CATEGORIES, PRODUCTS, TECH_PILLARS, BOUTIQUES, GALLERY_ITEMS, SUPPORT_FAQS } = window.ALBERTO_DATA;
  const IS_SUBPAGE = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
  const ROOT_PREFIX = IS_SUBPAGE ? '../' : '';
  const PAGES_PREFIX = IS_SUBPAGE ? '' : 'pages/';

  function getPageUrl(pageKey) {
    return pageKey === 'home' ? `${ROOT_PREFIX}index.html` : `${PAGES_PREFIX}${pageKey}.html`;
  }

  function getActivePageKey() {
    const filename = window.location.pathname.replace(/\\/g, '/').split('/').pop() || 'index.html';
    return (filename === '' || filename === 'index.html') ? 'home' : filename.replace('.html', '');
  }

  function injectSharedChrome() {
    const activeKey = getActivePageKey();
    const navItems = [
      { key: 'home', label: 'Home' }, { key: 'products', label: 'Products' },
      { key: 'technology', label: 'Technology' }, { key: 'stores', label: 'Store Locator' },
      { key: 'gallery', label: 'Gallery' }, { key: 'about', label: 'About Us' },
      { key: 'contact', label: 'Contact Us' }
    ];

    const headerMount = document.getElementById('global-header');
    if (headerMount) {
      headerMount.innerHTML = `
        <header class="sticky top-0 z-40 w-full bg-obsidian/85 backdrop-blur-xl border-b border-gold/20">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-20">
              <a href="${getPageUrl('home')}" class="flex items-center gap-3 text-left group shrink-0">
                <div class="w-11 h-11 rounded-full border border-gold/50 bg-velvet flex items-center justify-center group-hover:border-gold transition-colors">
                  <svg class="w-7 h-7 text-gold transition-transform duration-700 group-hover:rotate-45" viewBox="0 0 48 48" fill="none">
                    <circle cx="24" cy="24" r="20" stroke="currentColor" stroke-width="1.3" stroke-dasharray="3 2" />
                    <circle cx="24" cy="24" r="14" stroke="currentColor" stroke-width="1.5" />
                    <path d="M16 14L20 18L24 12L28 18L32 14L30 21H18L16 14Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
                    <path d="M24 24V17M24 24L29 27" stroke="#F4F1EA" stroke-width="1.6" stroke-linecap="round" />
                    <circle cx="24" cy="24" r="2" fill="currentColor" />
                  </svg>
                </div>
                <div>
                  <span class="block font-serif text-xl sm:text-2xl font-semibold tracking-[0.18em] text-ivory group-hover:text-gold transition-colors">ALBERTO CLOCKS</span>
                  <span class="block text-[10px] tracking-[0.28em] uppercase text-gold/80 font-medium">Genève &bull; Est. 1894</span>
                </div>
              </a>
              <nav class="hidden xl:flex items-center gap-x-4 2xl:gap-x-6 text-[11px] 2xl:text-xs font-medium tracking-[0.08em] 2xl:tracking-[0.12em] uppercase text-ivory/85 whitespace-nowrap">
                ${navItems.map(item => `<a href="${getPageUrl(item.key)}" class="nav-link ${activeKey === item.key ? 'active' : ''} py-1">${item.label}</a>`).join('')}
              </nav>
              <div class="flex items-center gap-2.5 sm:gap-3 shrink-0">
                <div class="hidden sm:flex xl:hidden 2xl:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-velvet/90 border border-gold/30">
                  <span class="relative flex h-2 w-2"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold opacity-75"></span><span class="relative inline-flex rounded-full h-2 w-2 bg-gold"></span></span>
                  <div class="leading-tight"><span class="block text-[9px] uppercase tracking-wider text-silver">Local Visits</span><span id="visitor-count-display" class="font-mono text-xs font-semibold text-gold">0001</span></div>
                </div>
                <button onclick="toggleCartDrawer(true)" class="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-velvet/95 border border-gold/40 hover:border-gold text-ivory hover:text-gold transition-all group">
                  <svg class="w-4 h-4 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  <span class="text-xs uppercase tracking-[0.14em] font-medium">Bag</span>
                  <span id="header-cart-badge" class="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-gold text-obsidian font-mono text-[11px] font-bold">0</span>
                </button>
                <button onclick="toggleMobileMenu()" class="xl:hidden p-2.5 rounded-lg border border-gold/30 text-ivory hover:text-gold">
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" d="M4 6h16M4 12h16M4 18h16" /></svg>
                </button>
              </div>
            </div>
          </div>
        </header>
        <div id="mobile-drawer-backdrop" onclick="toggleMobileMenu(false)" class="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm hidden opacity-0 transition-opacity duration-300"></div>
        <aside id="mobile-drawer" class="fixed top-0 right-0 z-50 w-72 sm:w-80 h-full bg-velvet border-l border-gold/25 transform translate-x-full transition-transform duration-300 flex flex-col justify-between p-6 overflow-y-auto">
          <div>
            <div class="flex items-center justify-between pb-6 border-b border-gold/20">
              <div><span class="font-serif text-lg tracking-[0.18em] text-ivory font-semibold">ALBERTO CLOCKS</span><p class="text-[10px] tracking-[0.22em] text-gold uppercase">Directory</p></div>
              <button onclick="toggleMobileMenu(false)" class="p-2 rounded-lg text-silver hover:text-gold border border-white/10">&times;</button>
            </div>
            <nav class="mt-6 flex flex-col space-y-1.5 text-sm uppercase tracking-[0.14em]">
              ${navItems.map((item, idx) => `<a href="${getPageUrl(item.key)}" class="px-3 py-3 rounded-lg ${activeKey === item.key ? 'bg-gold/15 text-gold font-semibold' : 'hover:bg-gold/10 hover:text-gold'}">0${idx + 1}. ${item.label}</a>`).join('')}
            </nav>
          </div>
          <div class="pt-6 border-t border-gold/20 text-xs text-silver"><p class="text-gold font-serif italic text-base mb-1">“Precision Woven Into Eternity”</p><p>Rue du Rhône 42, Geneva</p></div>
        </aside>
      `;
    }

    const footerMount = document.getElementById('global-footer');
    if (footerMount) {
      footerMount.innerHTML = `
        <footer class="bg-obsidian border-t border-gold/20 pt-16 pb-12 text-silver">
          <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-gold/15">
              <div><span class="font-serif text-2xl tracking-[0.18em] text-ivory font-semibold">ALBERTO CLOCKS</span><p class="text-[11px] tracking-[0.24em] text-gold uppercase mt-1">Haute Horlogerie &bull; Genève</p><p class="text-xs leading-relaxed mt-4">Crafting independent Swiss mechanical watches and architectural observatory clocks since 1894.</p></div>
              <div><h4 class="text-xs uppercase tracking-[0.2em] text-ivory font-semibold mb-4">Collections</h4><ul class="space-y-2 text-xs"><li><a href="${getPageUrl('products')}?category=Luxury%20Watches" class="hover:text-gold">Luxury Watches</a></li><li><a href="${getPageUrl('products')}?category=Vintage%20Watches" class="hover:text-gold">Vintage Watches</a></li><li><a href="${getPageUrl('products')}?category=Smart%20Watches" class="hover:text-gold">Smart Watches</a></li><li><a href="${getPageUrl('products')}?category=Wall%20Clocks" class="hover:text-gold">Wall Clocks</a></li><li><a href="${getPageUrl('products')}?category=Table%20Clocks" class="hover:text-gold">Table Clocks</a></li></ul></div>
              <div><h4 class="text-xs uppercase tracking-[0.2em] text-ivory font-semibold mb-4">The Maison</h4><ul class="space-y-2 text-xs"><li><a href="${getPageUrl('about')}" class="hover:text-gold">About Us</a></li><li><a href="${getPageUrl('technology')}" class="hover:text-gold">Technology</a></li><li><a href="${getPageUrl('stores')}" class="hover:text-gold">Store Locator</a></li><li><a href="${getPageUrl('gallery')}" class="hover:text-gold">Gallery</a></li><li><a href="${getPageUrl('sitemap')}" class="hover:text-gold">Sitemap</a></li></ul></div>
              <div><h4 class="text-xs uppercase tracking-[0.2em] text-ivory font-semibold mb-4">Client Services</h4><ul class="space-y-2 text-xs"><li><a href="${getPageUrl('support')}" class="hover:text-gold">Support</a></li><li><a href="${getPageUrl('support')}" class="hover:text-gold">5-Year Warranty</a></li><li><a href="${getPageUrl('contact')}" class="hover:text-gold">Private Concierge</a></li><li><a href="${getPageUrl('products')}#official-price-list" class="hover:text-gold">Official Price List</a></li></ul></div>
            </div>
            <div class="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs gap-4"><p>&copy; 2026 ALBERTO CLOCKS SA. All Rights Reserved.</p><p class="text-gold/80 font-serif italic text-sm">“Every Second Sculpted in Gold &amp; Steel”</p></div>
          </div>
        </footer>
        <div id="product-modal" onclick="handleModalOutsideClick(event, 'product-modal')" class="modal-backdrop fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"><div class="modal-panel relative w-full max-w-4xl bg-velvet border border-gold/40 rounded-2xl shadow-2xl overflow-hidden my-auto"><button onclick="closeProductModal()" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-obsidian/80 border border-gold/30 text-ivory hover:text-gold flex items-center justify-center">&times;</button><div id="product-modal-content" class="grid grid-cols-1 md:grid-cols-12"></div></div></div>
        <div id="gallery-lightbox" onclick="handleModalOutsideClick(event, 'gallery-lightbox')" class="modal-backdrop fixed inset-0 z-50 bg-black/95 backdrop-blur-lg flex items-center justify-center p-4"><div class="modal-panel relative max-w-5xl w-full flex flex-col items-center"><div class="w-full flex items-center justify-between mb-4 px-2"><span id="lightbox-counter" class="font-mono text-xs text-gold tracking-widest">01 / 08</span><button onclick="closeLightbox()" class="px-4 py-1.5 rounded-full border border-gold/40 text-xs uppercase tracking-widest text-ivory hover:text-gold">Close [ESC]</button></div><div class="relative w-full flex items-center justify-center bg-velvet/60 border border-gold/25 rounded-2xl overflow-hidden p-4"><button onclick="stepLightbox(-1)" class="absolute left-4 z-10 w-11 h-11 rounded-full bg-obsidian/85 border border-gold/40 text-ivory hover:text-gold flex items-center justify-center">&#10094;</button><img id="lightbox-img" src="" alt="Gallery" class="max-h-[70vh] w-auto object-contain rounded-xl" onerror="handleImgFallback(this, 'Alberto Clocks')" /><button onclick="stepLightbox(1)" class="absolute right-4 z-10 w-11 h-11 rounded-full bg-obsidian/85 border border-gold/40 text-ivory hover:text-gold flex items-center justify-center">&#10095;</button></div><div class="text-center mt-4 px-4"><span id="lightbox-category" class="text-[11px] uppercase tracking-[0.22em] text-gold"></span><h3 id="lightbox-title" class="font-serif text-2xl text-ivory mt-1"></h3><p id="lightbox-desc" class="text-xs text-silver mt-1 max-w-xl mx-auto"></p></div></div></div>
        <div id="cart-drawer-backdrop" onclick="toggleCartDrawer(false)" class="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm hidden opacity-0 transition-opacity duration-300"></div>
        <aside id="cart-drawer" class="fixed top-0 right-0 z-50 w-full max-w-md h-full bg-velvet border-l border-gold/35 transform translate-x-full transition-transform duration-300 flex flex-col shadow-2xl"><div class="flex items-center justify-between px-6 py-5 border-b border-gold/25 bg-obsidian/80"><div><span class="text-[10px] uppercase tracking-[0.24em] text-gold font-medium">Maison Acquisition</span><h2 class="font-serif text-2xl text-ivory font-semibold">Your Boutique Bag</h2></div><button onclick="toggleCartDrawer(false)" class="w-9 h-9 rounded-full border border-gold/30 text-silver hover:text-gold flex items-center justify-center">&times;</button></div><div id="cart-items-container" class="flex-1 overflow-y-auto p-6 space-y-4"></div><div id="cart-footer-summary" class="p-6 border-t border-gold/25 bg-obsidian/90 space-y-4"><div class="space-y-2 text-xs"><div class="flex justify-between text-silver"><span>Subtotal</span><span id="cart-subtotal" class="font-mono text-ivory">$0</span></div><div class="flex justify-between text-silver"><span>Insured Armored Courier</span><span class="text-gold font-medium uppercase">Complimentary ($0)</span></div><div class="pt-3 border-t border-gold/20 flex justify-between items-baseline"><span class="text-sm uppercase tracking-[0.16em] text-ivory font-semibold">Estimated Total</span><span id="cart-total" class="font-mono text-xl text-gold font-bold">$0</span></div></div><button onclick="openCheckoutModal()" class="btn-gold w-full py-4 rounded-xl text-xs">Proceed to Boutique Checkout</button></div></aside>
        <div id="checkout-modal" hidden aria-hidden="true" onclick="handleModalOutsideClick(event, 'checkout-modal')" class="modal-backdrop fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"><div class="modal-panel relative w-full max-w-4xl bg-velvet border border-gold/40 rounded-2xl shadow-2xl overflow-hidden my-auto"><button onclick="closeCheckoutModal()" class="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-obsidian/85 border border-gold/30 text-ivory hover:text-gold flex items-center justify-center">&times;</button><div id="checkout-form-container" class="p-6 sm:p-9 max-h-[88vh] overflow-y-auto"><div class="border-b border-gold/20 pb-5 mb-6"><span class="text-[11px] uppercase tracking-[0.24em] text-gold font-medium">Private Client Acquisition</span><h2 class="font-serif text-3xl text-ivory font-semibold mt-1">Boutique Checkout</h2></div><div class="grid grid-cols-1 lg:grid-cols-12 gap-8"><form id="boutique-checkout-form" onsubmit="handleCheckoutSubmit(event)" novalidate class="lg:col-span-7 space-y-4"><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-[11px] uppercase text-silver mb-1">Full Name *</label><input type="text" id="chk-name" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /><p id="chk-err-name" class="hidden text-[11px] text-rose-400 mt-1">Required</p></div><div><label class="block text-[11px] uppercase text-silver mb-1">Email *</label><input type="email" id="chk-email" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /><p id="chk-err-email" class="hidden text-[11px] text-rose-400 mt-1">Valid email required</p></div></div><div class="grid grid-cols-1 sm:grid-cols-2 gap-4"><div><label class="block text-[11px] uppercase text-silver mb-1">Telephone *</label><input type="tel" id="chk-phone" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /><p id="chk-err-phone" class="hidden text-[11px] text-rose-400 mt-1">Required</p></div><div><label class="block text-[11px] uppercase text-silver mb-1">City &amp; Country *</label><input type="text" id="chk-city" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /><p id="chk-err-city" class="hidden text-[11px] text-rose-400 mt-1">Required</p></div></div><div><label class="block text-[11px] uppercase text-silver mb-1">Delivery Address *</label><input type="text" id="chk-address" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /><p id="chk-err-address" class="hidden text-[11px] text-rose-400 mt-1">Required</p></div><div><label class="block text-[11px] uppercase text-silver mb-1">Payment Method</label><select id="chk-payment" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm"><option>Swiss Wire Transfer (IBAN / SWIFT)</option><option>Concierge Private Card Authorization</option></select></div><div><label class="block text-[11px] uppercase text-silver mb-1">Engraving (Optional)</label><input type="text" id="chk-engraving" maxlength="45" class="w-full px-3.5 py-2.5 rounded-xl bg-obsidian border border-gold/25 text-ivory text-sm" /></div><button type="submit" class="btn-gold w-full py-3.5 rounded-xl text-xs">Confirm Acquisition</button></form><div class="lg:col-span-5 bg-obsidian/85 border border-gold/20 rounded-2xl p-5 flex flex-col justify-between"><div><h3 class="font-serif text-xl text-gold border-b border-gold/15 pb-3 mb-3">Summary</h3><div id="checkout-summary-items" class="space-y-3 text-xs"></div></div><div class="border-t border-gold/20 pt-4 flex justify-between items-baseline"><span class="uppercase text-xs text-ivory font-semibold">Total</span><span id="checkout-summary-total" class="font-mono text-xl text-gold font-bold">$0</span></div></div></div></div><div id="checkout-certificate-container" class="hidden p-8 text-center space-y-5"><div class="w-14 h-14 mx-auto rounded-full bg-gold/15 border border-gold text-gold flex items-center justify-center text-2xl">&#10003;</div><h2 class="font-serif text-3xl text-ivory">Certificate of Acquisition</h2><p id="cert-order-id" class="font-mono text-sm text-gold"></p><p id="cert-client-greeting" class="text-sm text-ivory/85 max-w-xl mx-auto"></p><div id="cert-receipt-details" class="max-w-xl mx-auto text-left bg-obsidian/90 border border-gold/25 rounded-xl p-5 space-y-2 text-xs"></div><button onclick="closeCheckoutModal()" class="btn-gold px-8 py-3.5 rounded-xl text-xs">Continue</button></div></div></div>
        <div id="luxury-toast" hidden aria-hidden="true" class="luxury-toast fixed bottom-14 right-4 sm:right-6 z-50 max-w-sm w-[calc(100%-2rem)] bg-velvet/95 backdrop-blur-xl border border-gold/50 rounded-2xl p-4 shadow-2xl flex items-center justify-between gap-3"><div class="flex items-center gap-3 min-w-0"><div class="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 text-gold flex items-center justify-center shrink-0">&#10003;</div><div class="min-w-0"><p class="text-[10px] uppercase tracking-[0.2em] text-gold font-semibold">Added to Bag</p><p id="toast-watch-name" class="text-xs text-ivory font-medium truncate mt-0.5"></p></div></div><button onclick="hideToast(); toggleCartDrawer(true);" class="px-3 py-1.5 rounded-lg bg-gold text-obsidian text-[11px] font-bold uppercase shrink-0">View Bag</button></div>
        <div class="fixed bottom-0 left-0 right-0 z-40 ticker-wrap h-11 flex items-center"><div id="live-ticker-track" class="ticker-track text-xs tracking-wider"></div></div>
      `;
    }
  }

  window.toggleMobileMenu = function(force = null) {
    const d = document.getElementById('mobile-drawer'), b = document.getElementById('mobile-drawer-backdrop');
    if (!d || !b) return;
    const open = force !== null ? force : d.classList.contains('translate-x-full');
    if (open) { b.classList.remove('hidden'); requestAnimationFrame(() => { b.classList.remove('opacity-0'); d.classList.remove('translate-x-full'); }); }
    else { b.classList.add('opacity-0'); d.classList.add('translate-x-full'); setTimeout(() => b.classList.add('hidden'), 300); }
  };

  function initVisitorCounter() {
    try {
      const k = 'alberto_clocks_local_visits_v1';
      const c = (parseInt(localStorage.getItem(k) || '0', 10) || 0) + 1;
      localStorage.setItem(k, String(c));
      const el = document.getElementById('visitor-count-display');
      if (el) el.textContent = String(c).padStart(4, '0');
    } catch (e) {}
  }

  const CART_KEY = 'alberto_clocks_boutique_bag_v1';
  let cartItems = [], toastTimer = null;

  function loadCart() {
    try { cartItems = JSON.parse(localStorage.getItem(CART_KEY) || '[]') || []; } catch (e) { cartItems = []; }
    renderCart();
  }
  function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cartItems)); } catch (e) {}
    renderCart();
  }
  window.addToCart = function(id, finish = null) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    const f = finish || (p.colors[0] ? p.colors[0].name : 'Signature');
    const ex = cartItems.find(i => i.productId === id && i.finish === f);
    if (ex) ex.qty += 1; else cartItems.push({ productId: id, finish: f, qty: 1 });
    saveCart();
    const t = document.getElementById('luxury-toast'), n = document.getElementById('toast-watch-name');
    if (t && n) { n.textContent = `${p.name} (${f})`; t.hidden = false; t.setAttribute('aria-hidden', 'false'); t.classList.add('show'); clearTimeout(toastTimer); toastTimer = setTimeout(hideToast, 4000); }
  };
  window.hideToast = function() {
    const toast = document.getElementById('luxury-toast');
    if (!toast) return;
    toast.classList.remove('show');
    toast.hidden = true;
    toast.setAttribute('aria-hidden', 'true');
  };
  window.updateCartQty = function(idx, d) { if (!cartItems[idx]) return; cartItems[idx].qty += d; if (cartItems[idx].qty <= 0) cartItems.splice(idx, 1); saveCart(); };
  window.removeCartItem = function(idx) { cartItems.splice(idx, 1); saveCart(); };

  function getCartTotals() {
    let totalQty = 0, subtotal = 0, detailed = [];
    cartItems.forEach((e, i) => {
      const p = PRODUCTS.find(x => x.id === e.productId);
      if (p) { totalQty += e.qty; subtotal += p.price * e.qty; detailed.push({ ...e, index: i, product: p }); }
    });
    return { totalQty, subtotal, detailed };
  }

  function renderCart() {
    const { totalQty, subtotal, detailed } = getCartTotals();
    const badge = document.getElementById('header-cart-badge');
    if (badge) badge.textContent = String(totalQty);
    const c = document.getElementById('cart-items-container'), f = document.getElementById('cart-footer-summary');
    if (!c || !f) return;
    if (!detailed.length) {
      f.classList.add('hidden');
      c.innerHTML = `<div class="text-center py-16"><h3 class="font-serif text-2xl text-ivory">Your Boutique Bag is Empty</h3><p class="text-silver text-xs mt-2">Explore our timepieces to begin your acquisition.</p><a href="${getPageUrl('products')}" class="btn-gold px-6 py-3 rounded-xl text-xs mt-6">Explore Timepieces</a></div>`;
      return;
    }
    f.classList.remove('hidden');
    document.getElementById('cart-subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('cart-total').textContent = `$${subtotal.toLocaleString()}`;
    c.innerHTML = detailed.map(item => `
      <div class="flex gap-4 p-3.5 rounded-2xl bg-obsidian/90 border border-gold/20">
        <img src="${item.product.image}" alt="${item.product.name}" class="w-20 h-24 object-cover rounded-xl shrink-0" onerror="handleImgFallback(this, '${item.product.name}')" />
        <div class="flex-1 min-w-0">
          <div class="flex justify-between"><h4 class="font-serif text-lg text-ivory truncate">${item.product.name}</h4><button onclick="removeCartItem(${item.index})" class="text-silver hover:text-rose-400">&times;</button></div>
          <p class="font-mono text-[10px] text-gold">${item.product.model} &bull; ${item.finish}</p>
          <div class="flex items-center justify-between mt-3 pt-2 border-t border-white/10">
            <div class="inline-flex items-center rounded-lg border border-gold/30 bg-velvet"><button onclick="updateCartQty(${item.index}, -1)" class="w-7 h-7 text-ivory">&minus;</button><span class="px-2.5 font-mono text-xs">${item.qty}</span><button onclick="updateCartQty(${item.index}, 1)" class="w-7 h-7 text-ivory">+</button></div>
            <span class="font-mono text-sm text-gold font-semibold">$${(item.product.price * item.qty).toLocaleString()}</span>
          </div>
        </div>
      </div>
    `).join('');
  }

  window.toggleCartDrawer = function(force = null) {
    const d = document.getElementById('cart-drawer'), b = document.getElementById('cart-drawer-backdrop');
    if (!d || !b) return;
    const open = force !== null ? force : d.classList.contains('translate-x-full');
    if (open) { b.classList.remove('hidden'); requestAnimationFrame(() => { b.classList.remove('opacity-0'); d.classList.remove('translate-x-full'); }); }
    else { b.classList.add('opacity-0'); d.classList.add('translate-x-full'); setTimeout(() => b.classList.add('hidden'), 300); }
  };

  window.openCheckoutModal = function() {
    const { subtotal, detailed } = getCartTotals();
    if (!detailed.length) return;
    toggleCartDrawer(false);
    document.getElementById('checkout-form-container').classList.remove('hidden');
    document.getElementById('checkout-certificate-container').classList.add('hidden');
    document.getElementById('checkout-summary-items').innerHTML = detailed.map(i => `<div class="flex justify-between border-b border-white/10 pb-2"><span>${i.product.name} &times;${i.qty}</span><span class="font-mono text-gold">$${(i.product.price * i.qty).toLocaleString()}</span></div>`).join('');
    document.getElementById('checkout-summary-total').textContent = `$${subtotal.toLocaleString()}`;
    const modal = document.getElementById('checkout-modal');
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    modal.classList.add('open');
  };
  window.closeCheckoutModal = function() {
    const modal = document.getElementById('checkout-modal');
    if (!modal) return;
    modal.classList.remove('open');
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
  };
  window.handleCheckoutSubmit = function(e) {
    e.preventDefault();
    const name = document.getElementById('chk-name').value.trim(), email = document.getElementById('chk-email').value.trim(), phone = document.getElementById('chk-phone').value.trim(), city = document.getElementById('chk-city').value.trim(), addr = document.getElementById('chk-address').value.trim();
    const checks = [['chk-err-name', name.length >= 2], ['chk-err-email', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)], ['chk-err-phone', phone.length >= 6], ['chk-err-city', city.length >= 2], ['chk-err-address', addr.length >= 5]];
    let ok = true;
    checks.forEach(([id, pass]) => { document.getElementById(id).classList.toggle('hidden', pass); if (!pass) ok = false; });
    if (!ok) return;
    const { subtotal, detailed } = getCartTotals();
    document.getElementById('cert-order-id').textContent = `Ref: AC-ORD-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    document.getElementById('cert-client-greeting').textContent = `Registered for ${name} — Insured delivery to ${addr}, ${city}.`;
    document.getElementById('cert-receipt-details').innerHTML = detailed.map(i => `<div class="flex justify-between"><span>${i.product.name} (${i.finish}) &times;${i.qty}</span><span class="font-mono text-gold">$${(i.product.price * i.qty).toLocaleString()}</span></div>`).join('') + `<div class="pt-2 border-t border-gold/20 flex justify-between font-bold"><span>Total Settled</span><span class="text-gold">$${subtotal.toLocaleString()}</span></div>`;
    cartItems = []; saveCart();
    document.getElementById('checkout-form-container').classList.add('hidden');
    document.getElementById('checkout-certificate-container').classList.remove('hidden');
  };

  window.createProductCardHTML = function(prod) {
    return `
      <article class="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between group">
        <div>
          <div class="relative h-64 overflow-hidden bg-obsidian">
            <img src="${prod.image}" alt="${prod.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" onerror="handleImgFallback(this, '${prod.name}')" />
            <div class="absolute top-3 left-3 px-3 py-1 rounded-full bg-obsidian/85 border border-gold/30 text-[10px] uppercase tracking-widest text-gold">${prod.category}</div>
            <div class="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-obsidian/85 font-mono text-[11px] text-ivory/90">${prod.model}</div>
          </div>
          <div class="p-6">
            <h3 class="font-serif text-2xl text-ivory font-semibold group-hover:text-gold transition-colors">${prod.name}</h3>
            <p class="font-mono text-gold text-base font-medium mt-1.5">$${prod.price.toLocaleString()}</p>
            <p class="text-silver text-xs sm:text-sm mt-3 leading-relaxed">${prod.shortDesc}</p>
          </div>
        </div>
        <div class="px-6 pb-6 pt-2 flex items-center gap-2.5">
          <button onclick="addToCart('${prod.id}')" class="btn-gold flex-1 py-3 px-3 rounded-xl text-[11px]">+ Add to Bag</button>
          <button onclick="openProductModal('${prod.id}')" class="btn-outline-gold py-3 px-3.5 rounded-xl text-[11px]">Details</button>
        </div>
      </article>
    `;
  };

  window.selectedModalFinish = '';
  window.selectModalFinish = function(btn, f) {
    window.selectedModalFinish = f;
    document.querySelectorAll('.modal-finish-btn').forEach(el => { el.classList.remove('border-gold', 'bg-gold/15', 'text-gold'); el.classList.add('border-gold/25', 'bg-obsidian', 'text-ivory/90'); });
    btn.classList.remove('border-gold/25', 'bg-obsidian', 'text-ivory/90'); btn.classList.add('border-gold', 'bg-gold/15', 'text-gold');
  };

  window.openProductModal = function(id) {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return;
    window.selectedModalFinish = p.colors[0] ? p.colors[0].name : 'Signature';
    document.getElementById('product-modal-content').innerHTML = `
      <div class="md:col-span-5 bg-obsidian relative min-h-[280px]"><img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover" onerror="handleImgFallback(this, '${p.name}')" /></div>
      <div class="md:col-span-7 p-6 sm:p-8 space-y-4 max-h-[85vh] overflow-y-auto">
        <div><span class="font-mono text-xs text-gold">Ref. ${p.model}</span><h2 class="font-serif text-3xl text-ivory font-semibold">${p.name}</h2><p class="font-mono text-2xl text-gold mt-1">$${p.price.toLocaleString()}</p></div>
        <p class="text-ivory/85 text-sm">${p.fullDesc}</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-obsidian border border-gold/15"><span class="text-gold block text-[10px] uppercase">Movement</span>${p.movement}</div>
          <div class="p-3 rounded-xl bg-obsidian border border-gold/15"><span class="text-gold block text-[10px] uppercase">Water Resistance</span>${p.waterResistance}</div>
          <div class="p-3 rounded-xl bg-obsidian border border-gold/15 sm:col-span-2"><span class="text-gold block text-[10px] uppercase">Materials</span>${p.materials}</div>
        </div>
        <div><span class="text-[10px] uppercase text-silver block mb-2">Finish</span><div class="flex flex-wrap gap-2">${p.colors.map((c, idx) => `<button type="button" onclick="selectModalFinish(this, '${c.name}')" class="modal-finish-btn inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs ${idx === 0 ? 'border-gold bg-gold/15 text-gold' : 'border-gold/25 bg-obsidian text-ivory/90'}"><span class="w-3 h-3 rounded-full" style="background:${c.hex}"></span>${c.name}</button>`).join('')}</div></div>
        <div class="pt-3 flex gap-3"><button onclick="addToCart('${p.id}', selectedModalFinish); closeProductModal();" class="btn-gold flex-1 py-3.5 px-6 rounded-xl text-xs">Add to Bag — $${p.price.toLocaleString()}</button><a href="${getPageUrl('contact')}?ref=${encodeURIComponent(p.model)}&name=${encodeURIComponent(p.name)}" class="btn-outline-gold py-3.5 px-4 rounded-xl text-xs">Concierge</a></div>
      </div>
    `;
    document.getElementById('product-modal').classList.add('open');
  };
  window.closeProductModal = function() { document.getElementById('product-modal').classList.remove('open'); };

  let lbIdx = 0;
  window.openLightbox = function(i) { lbIdx = (i + GALLERY_ITEMS.length) % GALLERY_ITEMS.length; updateLb(); document.getElementById('gallery-lightbox').classList.add('open'); };
  window.closeLightbox = function() { document.getElementById('gallery-lightbox').classList.remove('open'); };
  window.stepLightbox = function(d) { lbIdx = (lbIdx + d + GALLERY_ITEMS.length) % GALLERY_ITEMS.length; updateLb(); };
  function updateLb() {
    const it = GALLERY_ITEMS[lbIdx]; if (!it) return;
    const img = document.getElementById('lightbox-img'); delete img.dataset.fallbackApplied; img.src = it.image;
    document.getElementById('lightbox-counter').textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${String(GALLERY_ITEMS.length).padStart(2, '0')}`;
    document.getElementById('lightbox-category').textContent = it.category;
    document.getElementById('lightbox-title').textContent = it.title;
    document.getElementById('lightbox-desc').textContent = it.desc;
  }
  window.handleModalOutsideClick = function(e, id) { if (e.target.id === id) { closeProductModal(); closeLightbox(); closeCheckoutModal(); } };

  let geoText = 'Location: Requesting permission...';
  function initGeo() {
    if (!('geolocation' in navigator)) { geoText = 'Location: Unavailable'; return; }
    navigator.geolocation.getCurrentPosition(async pos => {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`);
        const d = await r.json(); const a = d.address || {};
        geoText = `Location: ${(a.city || a.town || a.state || '')}, ${(a.country || '')}`;
      } catch (e) { geoText = `Location: ${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`; }
    }, () => { geoText = 'Location: Permission declined'; });
  }

  function tickClock() {
    const now = new Date();
    const h = document.getElementById('svg-hour-hand'), m = document.getElementById('svg-minute-hand'), s = document.getElementById('svg-second-hand'), t = document.getElementById('tourbillon-wheel');
    if (h && m && s) {
      h.setAttribute('transform', `rotate(${(now.getHours() % 12) * 30 + now.getMinutes() * 0.5} 150 150)`);
      m.setAttribute('transform', `rotate(${now.getMinutes() * 6} 150 150)`);
      s.setAttribute('transform', `rotate(${now.getSeconds() * 6} 150 150)`);
      if (t) t.setAttribute('transform', `rotate(${now.getSeconds() * 12})`);
    }
    const track = document.getElementById('live-ticker-track');
    if (track) {
      const seg = `<span class="inline-flex items-center gap-6 px-6 text-ivory/90"><span class="text-gold font-semibold tracking-[0.2em]">ALBERTO CLOCKS GENÈVE</span><span>&#9670;</span><span class="font-mono">${now.toDateString()}</span><span>&#9670;</span><span class="font-mono text-gold font-semibold">TIME: ${now.toTimeString().split(' ')[0]}</span><span>&#9670;</span><span>${geoText}</span></span>`;
      track.innerHTML = seg + seg + seg + seg;
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    injectSharedChrome();
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
      checkoutModal.hidden = true;
      checkoutModal.classList.remove('open');
      checkoutModal.setAttribute('aria-hidden', 'true');
    }
    const toast = document.getElementById('luxury-toast');
    if (toast) {
      toast.hidden = true;
      toast.classList.remove('show');
      toast.setAttribute('aria-hidden', 'true');
    }
    initVisitorCounter(); loadCart();
    const k = getActivePageKey();
    if (k === 'home') {
      const cg = document.getElementById('home-categories-grid');
      if (cg) cg.innerHTML = CATEGORIES.map(c => `<article class="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between"><div><div class="relative h-56 overflow-hidden"><img src="${c.image}" alt="${c.name}" class="w-full h-full object-cover" onerror="handleImgFallback(this, '${c.name}')" /><div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent"></div><span class="absolute bottom-3 left-4 text-[10px] uppercase tracking-[0.22em] text-gold">${c.tagline}</span></div><div class="p-6"><h3 class="font-serif text-2xl text-ivory font-semibold">${c.name}</h3><p class="text-silver text-xs mt-2.5">${c.description}</p></div></div><div class="px-6 pb-6"><a href="${getPageUrl('products')}?category=${encodeURIComponent(c.name)}" class="btn-outline-gold w-full py-3 rounded-xl text-[11px]">Explore Collection &rarr;</a></div></article>`).join('');
      const pg = document.getElementById('home-popular-grid');
      if (pg) pg.innerHTML = PRODUCTS.filter(p => p.featured).slice(0, 4).map(createProductCardHTML).join('');
    }
    if (k === 'products') {
      const sel = document.getElementById('product-category-select'), pb = document.getElementById('category-pills-bar'), tb = document.getElementById('price-list-tbody');
      const allCats = ['All', ...CATEGORIES.map(c => c.name)];
      if (pb) pb.innerHTML = allCats.map(c => `<button onclick="document.getElementById('product-category-select').value='${c}';applyProductFilters();" class="px-3 py-1.5 rounded-full text-[11px] border border-gold/25 text-silver hover:text-gold">${c}</button>`).join('');
      if (tb) tb.innerHTML = PRODUCTS.map(p => `<tr><td class="py-4 px-5 font-mono text-xs text-gold">${p.model}</td><td class="py-4 px-5 font-serif text-lg text-ivory">${p.name}</td><td class="py-4 px-5 text-xs text-silver">${p.category}</td><td class="py-4 px-5 text-xs text-silver hidden md:table-cell">${p.movement}</td><td class="py-4 px-5 text-right font-mono text-sm text-ivory">$${p.price.toLocaleString()}</td><td class="py-4 px-5 text-center"><button onclick="addToCart('${p.id}')" class="px-3 py-1.5 rounded-lg bg-gold text-obsidian text-[11px] font-bold uppercase mr-1">+ Add</button><button onclick="openProductModal('${p.id}')" class="px-3 py-1.5 rounded-lg border border-gold/40 text-[11px] text-gold">Details</button></td></tr>`).join('');
      const qCat = new URLSearchParams(window.location.search).get('category');
      if (qCat && sel && allCats.includes(qCat)) sel.value = qCat;
      window.applyProductFilters = function() {
        const q = (document.getElementById('product-search')?.value || '').toLowerCase(), cat = sel?.value || 'All', sort = document.getElementById('product-sort-select')?.value || 'featured';
        let list = PRODUCTS.filter(p => (cat === 'All' || p.category === cat) && (!q || p.name.toLowerCase().includes(q) || p.model.toLowerCase().includes(q)));
        if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
        if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
        if (sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
        document.getElementById('product-results-count').textContent = `Showing ${list.length} of ${PRODUCTS.length} timepieces`;
        document.getElementById('products-empty-state').classList.toggle('hidden', list.length > 0);
        document.getElementById('products-catalogue-grid').innerHTML = list.map(createProductCardHTML).join('');
      };
      window.resetProductFilters = function() { document.getElementById('product-search').value = ''; sel.value = 'All'; applyProductFilters(); };
      applyProductFilters();
    }
    if (k === 'technology') {
      document.getElementById('technology-pillars-grid').innerHTML = TECH_PILLARS.map((t, i) => `<div class="luxury-card rounded-2xl p-7 flex gap-5 items-start"><div class="w-12 h-12 rounded-xl bg-gold/15 border border-gold/40 text-gold flex items-center justify-center text-2xl shrink-0">${t.icon}</div><div><span class="font-mono text-[11px] text-gold">Pillar 0${i + 1}</span><h3 class="font-serif text-2xl text-ivory font-semibold">${t.title}</h3><p class="text-xs text-gold/90 uppercase mt-1">${t.subtitle}</p><p class="text-silver text-sm mt-3">${t.description}</p></div></div>`).join('');
    }
    if (k === 'stores') {
      let sIdx = parseInt(new URLSearchParams(window.location.search).get('salon') || '0', 10) || 0;
      window.selectBoutique = function(idx) {
        sIdx = idx;
        document.getElementById('active-store-badge').textContent = `Selected: ${BOUTIQUES[idx].name}`;
        document.getElementById('boutiques-grid').innerHTML = BOUTIQUES.map((b, i) => `<div onclick="selectBoutique(${i})" class="cursor-pointer rounded-2xl p-7 ${i === sIdx ? 'bg-velvet border-2 border-gold' : 'luxury-card'}"><span class="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">${b.city}</span><h3 class="font-serif text-2xl text-ivory mt-2">${b.name}</h3><p class="text-xs text-silver mt-3">${b.address}<br/>Tel: ${b.phone}<br/>${b.hours}</p></div>`).join('');
      };
      selectBoutique(sIdx);
    }
    if (k === 'gallery') {
      let f = 'All';
      window.setGalleryFilter = function(c) {
        f = c;
        const cats = ['All', ...new Set(GALLERY_ITEMS.map(x => x.category))];
        document.getElementById('gallery-filter-bar').innerHTML = cats.map(x => `<button onclick="setGalleryFilter('${x}')" class="px-4 py-2 rounded-full text-xs uppercase border ${x === f ? 'bg-gold text-obsidian border-gold font-semibold' : 'bg-velvet text-silver border-gold/25'}">${x}</button>`).join('');
        const list = f === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter(x => x.category === f);
        document.getElementById('gallery-grid').innerHTML = list.map(it => `<div onclick="openLightbox(${GALLERY_ITEMS.indexOf(it)})" class="luxury-card rounded-2xl overflow-hidden cursor-pointer aspect-[4/5] relative"><img src="${it.image}" alt="${it.title}" class="w-full h-full object-cover" onerror="handleImgFallback(this, '${it.title}')" /><div class="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent flex flex-col justify-end p-5"><span class="text-[10px] uppercase text-gold">${it.category}</span><h3 class="font-serif text-xl text-ivory">${it.title}</h3></div></div>`).join('');
      };
      setGalleryFilter('All');
    }
    if (k === 'contact') {
      const p = new URLSearchParams(window.location.search);
      if (p.get('ref')) document.getElementById('contact-subject').value = `Inquiry: ${p.get('name')} (${p.get('ref')})`;
      window.handleContactSubmit = function(e) {
        e.preventDefault();
        const ok = document.getElementById('contact-name').value.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(document.getElementById('contact-email').value.trim()) && document.getElementById('contact-subject').value.trim().length >= 3 && document.getElementById('contact-message').value.trim().length >= 10;
        if (ok) { document.getElementById('contact-success-banner').classList.remove('hidden'); e.target.reset(); }
      };
    }
    if (k === 'support') {
      document.getElementById('support-faq-list').innerHTML = SUPPORT_FAQS.map((fq, i) => `<div class="accordion-item rounded-2xl bg-velvet border border-gold/25 overflow-hidden ${i === 0 ? 'active' : ''}"><button onclick="this.closest('.accordion-item').classList.toggle('active')" class="w-full px-6 py-5 text-left flex justify-between"><span class="font-serif text-xl text-ivory">${fq.q}</span><span class="accordion-icon text-gold text-2xl">+</span></button><div class="accordion-content px-6"><p class="pb-5 text-silver text-sm pt-3 border-t border-gold/10">${fq.a}</p></div></div>`).join('');
    }
    tickClock(); setInterval(tickClock, 1000); initGeo();
  });
})();
/* ==========================================================================
   Alberto Clocks — Store Locator Script
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    const boutiquesGrid = document.getElementById("boutiques-grid");
    const boutiqueCards = boutiquesGrid ? boutiquesGrid.querySelectorAll(".boutique-card") : [];

    // Subtle interactive highlight when a user clicks or focuses a boutique card
    boutiqueCards.forEach((card) => {
        card.addEventListener("click", (event) => {
            // Do not interfere if user clicks the Get Directions link directly
            if (event.target.closest("a")) return;

            boutiqueCards.forEach((c) => c.classList.remove("active-salon"));
            card.classList.add("active-salon");
        });
    });
});