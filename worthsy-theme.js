/* ==========================================================================
   WORTHSY - UNIFIED CLIENT ENGINE
   Theme Toggle, Mobile Drawer, Universal Search, Multi-Platform Wishlist, & Account
   ========================================================================== */

(function() {
  'use strict';

  // ==========================================================================
  // 1. THEME MANAGER
  // ==========================================================================
  function initTheme() {
    const saved = localStorage.getItem('worthsy-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initial = saved || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initial);
    updateThemeIcon(initial);

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (!localStorage.getItem('worthsy-theme')) {
        const theme = e.matches ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', theme);
        updateThemeIcon(theme);
      }
    });
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('worthsy-theme', next);
    updateThemeIcon(next);
  }

  function updateThemeIcon(theme) {
    document.querySelectorAll('.site-logo-img').forEach(img => {
      img.src = theme === 'dark' ? img.dataset.darkSrc : img.dataset.lightSrc;
    });
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      if (theme === 'dark') {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`;
        btn.setAttribute('aria-label', 'Switch to light theme');
      } else {
        btn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/></svg>`;
        btn.setAttribute('aria-label', 'Switch to dark theme');
      }
    });
  }

  // ==========================================================================
  // 2. MOBILE DRAWER
  // ==========================================================================
  function initMobileNav() {
    const toggle = document.querySelector('.mobile-menu-btn');
    const drawer = document.querySelector('.mobile-nav-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!toggle.contains(e.target) && !drawer.contains(e.target) && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ==========================================================================
  // 3. MULTI-PLATFORM WISHLIST ENGINE (Save & Open All In Tabs)
  // ==========================================================================
  const WISHLIST_KEY = 'worthsy-wishlist-v2';

  function getWishlist() {
    try {
      const data = localStorage.getItem(WISHLIST_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveWishlist(items) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
      updateWishlistUI();
    } catch (e) {}
  }

  function addToWishlist(product) {
    if (!product || !product.id) return;
    const items = getWishlist();
    const existingIndex = items.findIndex(x => x.id === product.id);
    if (existingIndex === -1) {
      items.push(product);
      saveWishlist(items);
    }
  }

  function removeFromWishlist(productId) {
    let items = getWishlist();
    items = items.filter(x => x.id !== productId);
    saveWishlist(items);
  }

  function toggleWishlist(product) {
    if (!product || !product.id) return;
    const items = getWishlist();
    const existingIndex = items.findIndex(x => x.id === product.id);
    if (existingIndex >= 0) {
      items.splice(existingIndex, 1);
      saveWishlist(items);
      return false;
    } else {
      items.push(product);
      saveWishlist(items);
      return true;
    }
  }

  function clearWishlist() {
    saveWishlist([]);
  }

  function wishlistAmazonUrl(item) {
    const raw = item.link || item.affiliateLink || item.url || item.href || item.amazonUrl || '';
    try {
      const url = new URL(raw, window.location.href);
      if ((url.hostname === 'amazon.in' || url.hostname === 'www.amazon.in') && url.searchParams.get('tag') === 'worthsy0d-21') return url.href;
    } catch (e) {}
    const name = String(item.name || item.title || '').trim();
    return name ? 'https://www.amazon.in/s?' + new URLSearchParams({k:name,tag:'worthsy0d-21'}).toString() : '';
  }

  function openAllWishlistInTabs() {
    const items = getWishlist();
    if (!items.length) {
      alert('Your wishlist is empty. Browse products and add items to your wishlist first.');
      return;
    }
    let opened = 0, blocked = 0;
    items.forEach(item => {
      const url = wishlistAmazonUrl(item);
      if (!url) { blocked++; return; }
      if (window.open(url, '_blank')) opened++; else blocked++;
    });
    if (blocked) alert(opened + ' of ' + items.length + ' Amazon wishlist pages opened. ' + blocked + ' were blocked or had no product name. Allow pop-ups, then try again.');
  }

  function updateWishlistUI() {
    const items = getWishlist();
    // Update badge counts
    document.querySelectorAll('.wishlist-badge, #wishlistCount').forEach(badge => {
      badge.textContent = items.length;
    });

    // Update wishlist drawer body
    const body = document.getElementById('wishlistDrawerBody');
    if (body) {
      if (!items.length) {
        body.innerHTML = `
          <div style="text-align:center; padding:3rem 1rem; color:var(--muted); font-family:var(--font-mono); font-size:12px;">
            Your wishlist is empty.<br>Browse the WORTHSY edit and save Amazon finds here.
          </div>
        `;
      } else {
        body.innerHTML = items.map(item => `
          <div class="wishlist-row" data-item-id="${escapeHTML(item.id)}">
            <img src="${escapeHTML(item.image || 'worthsy-bars-bag-dark.svg')}" alt="${escapeHTML(item.name)}" onerror="this.src='worthsy-bars-bag-dark.svg'">
            <div class="wishlist-row-info">
              <div class="wishlist-row-title">${escapeHTML(item.name)}</div>
              <div class="wishlist-row-meta">
                <span>${escapeHTML(item.brand || 'Brand')}</span> ·
                <span style="color:var(--ink-strong); font-weight:700;">See current price on Amazon</span> ·
                <span style="text-transform:uppercase;">Amazon India</span>
              </div>
            </div>
            <a href="${escapeHTML(wishlistAmazonUrl(item))}" target="_blank" rel="sponsored nofollow noopener" class="btn-card-wishlist" style="padding:4px 6px; font-size:9px;">View ↗</a>
            <button type="button" class="wishlist-remove-btn" data-remove-id="${escapeHTML(item.id)}" title="Remove from wishlist">✕</button>
          </div>
        `).join('');

        body.querySelectorAll('[data-remove-id]').forEach(btn => {
          btn.addEventListener('click', () => {
            removeFromWishlist(btn.dataset.removeId);
          });
        });
      }
    }

    // Highlight any active wishlist buttons on page
    document.querySelectorAll('[data-wishlist-id]').forEach(btn => {
      const id = btn.dataset.wishlistId;
      const isIn = items.some(x => x.id === id);
      btn.classList.toggle('active', isIn);
      btn.classList.toggle('is-saved', isIn);
      if (btn.classList.contains('sneaker-save') || btn.classList.contains('clothing-wishlist') || btn.classList.contains('wsy-heart-wishlist') || btn.classList.contains('product-save') || btn.classList.contains('similar-wishlist') || btn.classList.contains('product-save-detail') || btn.classList.contains('clothing-modal-wishlist')) {
        btn.textContent = isIn ? '♥' : '♡';
        btn.setAttribute('aria-label', isIn ? 'Remove from wishlist' : 'Add to wishlist');
        btn.setAttribute('title', isIn ? 'Remove from wishlist' : 'Add to wishlist');
        btn.setAttribute('aria-pressed', isIn ? 'true' : 'false');
      } else {
        btn.textContent = isIn ? '✓ In Wishlist' : '♡ Wishlist';
      }
      btn.setAttribute('aria-pressed', isIn ? 'true' : 'false');
    });
  }

  function injectWishlistDrawer() {
    if (document.getElementById('worthsyWishlistDrawer')) return;
    const drawer = document.createElement('div');
    drawer.id = 'worthsyWishlistDrawer';
    drawer.className = 'worthsy-overlay-drawer';
    drawer.innerHTML = `
      <div class="drawer-content">
        <div class="drawer-head">
          <div class="hud-label" style="font-weight:800; font-size:12px;">
            YOUR WORTHSY WISHLIST (<span id="wishlistCountDrawer">0</span>)
          </div>
          <button type="button" id="closeWishlistDrawer" style="background:none; border:none; cursor:pointer; font-size:18px; color:var(--ink-strong);">✕</button>
        </div>
        <div class="drawer-body" id="wishlistDrawerBody">
          <!-- Populated by updateWishlistUI -->
        </div>
        <div class="drawer-foot">
          <button type="button" id="wishlistOpenAllBtn" class="btn-open-all-tabs">
            OPEN ALL SAVED FINDS ↗
          </button>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" id="clearWishlistBtn" style="background:none; border:none; color:var(--muted); font-family:var(--font-mono); font-size:11px; cursor:pointer; text-decoration:underline;">Clear list</button>
            <span style="font-family:var(--font-mono); font-size:10px; color:var(--faint);">Opens saved Amazon finds in new tabs</span>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);

    const closeBtn = document.getElementById('closeWishlistDrawer');
    if (closeBtn) closeBtn.addEventListener('click', closeWishlistDrawer);
    drawer.addEventListener('click', e => { if (e.target === drawer) closeWishlistDrawer(); });

    const openAllBtn = document.getElementById('wishlistOpenAllBtn');
    if (openAllBtn) openAllBtn.addEventListener('click', openAllWishlistInTabs);

    const clearBtn = document.getElementById('clearWishlistBtn');
    if (clearBtn) clearBtn.addEventListener('click', () => {
      if (confirm('Clear all items from your wishlist?')) clearWishlist();
    });
  }

  function openWishlistDrawer() {
    const drawer = document.getElementById('worthsyWishlistDrawer');
    if (drawer) {
      updateWishlistUI();
      drawer.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeWishlistDrawer() {
    const drawer = document.getElementById('worthsyWishlistDrawer');
    if (drawer) {
      drawer.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  window.worthsyWishlist = {
    add: addToWishlist,
    remove: removeFromWishlist,
    toggle: toggleWishlist,
    clear: clearWishlist,
    openAll: openAllWishlistInTabs,
    openDrawer: openWishlistDrawer,
    closeDrawer: closeWishlistDrawer,
    get: getWishlist
  };

  // Install the product-save handler immediately, not inside DOMContentLoaded.
  // Product grids are rendered asynchronously, so delegation on document is required.
  if (!window.__worthsyWishlistClickBound) {
    window.__worthsyWishlistClickBound = true;
    document.addEventListener('click', function(e) {
      const target = e.target instanceof Element ? e.target : e.target && e.target.parentElement;
      const btn = target && target.closest('[data-wishlist-add]');
      if (!btn || btn.disabled) return;

      e.preventDefault();
      e.stopPropagation();

      const card = btn.closest('[data-product-name], [data-product-index], .card, .product-card, .store-product, .sneaker-card');
      const product = {
        id: String(btn.dataset.wishlistId || (card && (card.dataset.productName || card.dataset.productIndex)) || ('item_' + Date.now())),
        name: btn.dataset.wishlistName || (card && card.querySelector('h3, .product-name') ? card.querySelector('h3, .product-name').textContent.trim() : 'Saved Item'),
        brand: btn.dataset.wishlistBrand || (card && card.querySelector('.brand-name, .product-brand-word') ? card.querySelector('.brand-name, .product-brand-word').textContent.trim() : 'Curated'),
        price: btn.dataset.wishlistPrice || (card && card.querySelector('.product-price') ? card.querySelector('.product-price').textContent.trim() : ''),
        image: btn.dataset.wishlistImage || (card && card.querySelector('img') ? card.querySelector('img').src : ''),
        link: btn.dataset.wishlistLink || (card && card.dataset.href ? card.dataset.href : window.location.href),
        platform: btn.dataset.wishlistPlatform || 'Verified Store'
      };

      const added = toggleWishlist(product);
      document.querySelectorAll('[data-wishlist-id]').forEach(function(control) {
        if (control.dataset.wishlistId !== product.id) return;
        control.setAttribute('aria-pressed', added ? 'true' : 'false');
        control.classList.toggle('active', added);
        control.classList.toggle('is-saved', added);
        if (control.classList.contains('sneaker-save') || control.classList.contains('wsy-result-save') || control.classList.contains('similar-wishlist') || control.classList.contains('wsy-heart-wishlist') || control.classList.contains('clothing-modal-wishlist')) {
          control.textContent = added ? '♥' : '♡';
          control.setAttribute('aria-label', added ? 'Remove from wishlist' : 'Add to wishlist');
          control.setAttribute('title', added ? 'Remove from wishlist' : 'Add to wishlist');
        } else if (control.classList.contains('clothing-wishlist')) {
          control.textContent = added ? '♥' : '♡';
          control.setAttribute('aria-label', added ? 'Remove from wishlist' : 'Add to wishlist');
          control.setAttribute('title', added ? 'Remove from wishlist' : 'Add to wishlist');
        } else if (control.classList.contains('clothing-modal-wishlist')) {
          control.textContent = added ? '♥' : '♡';
          control.setAttribute('aria-label', added ? 'Remove from wishlist' : 'Add to wishlist');
          control.setAttribute('title', added ? 'Remove from wishlist' : 'Add to wishlist');
        } else if (control.classList.contains('product-save-detail')) {
          control.textContent = added ? '♥' : '♡';
        } else {
          control.textContent = added ? '✓ Saved' : '♡ Save';
        }
      });
      document.dispatchEvent(new CustomEvent('worthsy:wishlist-changed', { detail: { id: product.id, saved: added } }));
    }, true);
  }

  // ==========================================================================
  // 4. GOOGLE LOGIN & ACCOUNT SECTION
  // ==========================================================================
  const USER_KEY = 'worthsy-user-v2';

  function openAccountModal() { window.location.href = '/account.html'; }
  function closeAccountModal() {}
  window.worthsyAccount = { open: openAccountModal, close: closeAccountModal, getUser: function() { return null; } };

  // 5. UNIVERSAL SEARCH ENGINE WITH REAL-TIME SUGGESTIONS
  // ==========================================================================
  let globalCatalogue = [];
  let isCatalogueLoaded = false;

  function loadGlobalCatalogue() {
    if (isCatalogueLoaded) return;
    Promise.all([
      fetch('/products.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : []).catch(() => []),
      fetch('/sneakerhead-products.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({})),
      fetch('/clothing-products.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : []).catch(() => [])
    ]).then(([products, sneakersData, clothing]) => {
      const sneakers = Array.isArray(sneakersData) ? sneakersData : (sneakersData && Array.isArray(sneakersData.products) ? sneakersData.products : []);

      const amazonOnly = p => { try { const u = new URL(p.link || p.amazonUrl || p.url || '', location.href); return (u.hostname === 'amazon.in' || u.hostname === 'www.amazon.in') && u.searchParams.get('tag') === 'worthsy0d-21'; } catch (e) { return false; } };
      const prodsFormatted = (Array.isArray(products) ? products : []).filter(amazonOnly).map(p => ({
        id: 'prod_' + (p.link || p.name),
        name: p.name || 'Product',
        brand: p.brand || p.merchant || 'Curated',
        category: p.category || 'Shop',
        price: '',
        image: p.image || p.imageUrl || (Array.isArray(p.images) ? p.images[0] : ''),
        link: p.link || p.url || '',
        platform: 'Amazon India'
      }));

      const sneakersFormatted = sneakers.filter(amazonOnly).map(s => ({
        id: 'snk_' + s.name,
        name: s.name || 'Sneaker',
        brand: s.brand || 'Sneakers',
        category: s.category || 'Sneakers',
        price: '',
        image: s.imageUrl || '',
        link: s.amazonUrl || ('https://www.amazon.in/s?k=' + encodeURIComponent(s.name) + '&tag=worthsy0d-21'),
        platform: s.amazonUrl ? 'Amazon India' : 'Amazon Search'
      }));

      const clothingFormatted = (Array.isArray(clothing) ? clothing : []).filter(amazonOnly).map(p => ({id:'cloth_'+(p.asin||p.link||p.name),name:p.name,brand:p.brand||'',category:p.category||'Clothing',image:Array.isArray(p.images)?p.images[0]:'',link:p.link,platform:'Amazon India'}));
      globalCatalogue = [...prodsFormatted, ...sneakersFormatted, ...clothingFormatted].filter(x => x.name);
      isCatalogueLoaded = true;
    });
  }

  function initUniversalSearch() {
    const containers = document.querySelectorAll('.nav-search-container');
    containers.forEach(wrap => {
      const input = wrap.querySelector('.nav-search-input');
      const dropdown = wrap.querySelector('.nav-search-suggestions') || document.createElement('div');
      if (!dropdown.parentElement) {
        dropdown.className = 'nav-search-suggestions';
        wrap.appendChild(dropdown);
      }

      input.addEventListener('focus', () => {
        loadGlobalCatalogue();
        if (input.value.trim().length >= 2) runSuggest(input.value.trim(), dropdown);
      });

      input.addEventListener('input', () => {
        const q = input.value.trim();
        if (q.length < 2) {
          dropdown.style.display = 'none';
          dropdown.innerHTML = '';
          return;
        }
        runSuggest(q, dropdown);
      });

      document.addEventListener('click', (e) => {
        if (!wrap.contains(e.target)) dropdown.style.display = 'none';
      });
    });
  }

  function runSuggest(query, dropdown) {
    const q = query.toLowerCase();
    const matches = globalCatalogue.filter(item => {
      const hay = (item.name + ' ' + item.brand + ' ' + item.category + ' ' + item.platform).toLowerCase();
      return hay.includes(q);
    }).slice(0, 8);

    if (!matches.length) {
      dropdown.innerHTML = `
        <div style="padding:1rem; font-family:var(--font-mono); font-size:11px; color:var(--muted); text-align:center;">
          No matching finds. Try another product or category.
        </div>
      `;
      dropdown.style.display = 'block';
      return;
    }

    dropdown.innerHTML = matches.map((item, i) => `
      <a href="product.html?asin=${encodeURIComponent(item.name)}" class="suggestion-item" data-suggest-idx="${i}">
        <img src="${escapeHTML(item.image || 'worthsy-logo.svg')}" alt="" class="suggestion-thumb" onerror="this.src='worthsy-logo.svg'">
        <div class="suggestion-info">
          <div class="suggestion-title">${escapeHTML(item.name)}</div>
          <div class="suggestion-meta">
            <span>${escapeHTML(item.brand)}</span> ·
            <span>${escapeHTML(item.category)}</span> ·
            <span style="color:var(--ink-strong); font-weight:700;">Amazon affiliate link · paid link</span>
          </div>
        </div>
      </a>
    `).join('');
    dropdown.style.display = 'block';
  }

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ==========================================================================
  // INITIALIZATION ON DOM READY
  // ==========================================================================
  const initializeWorthsy = () => {
    removeCareerContactNavigation();
    initTheme();
    initMobileNav();
    injectWishlistDrawer();
    // Account is a dedicated page, not a simulated sign-in modal.
    updateWishlistUI();
    initUniversalSearch();
    loadGlobalCatalogue();

    // Bind theme toggles
    document.querySelectorAll('.theme-toggle-btn').forEach(btn => {
      btn.addEventListener('click', toggleTheme);
    });

    // Bind Wishlist buttons
    document.querySelectorAll('#worthsyWishlistBtn, .nav-wishlist-trigger').forEach(btn => {
      btn.addEventListener('click', openWishlistDrawer);
    });

    // Bind Account buttons
    document.querySelectorAll('#wst-account-open, .nav-account-trigger').forEach(btn => {
      btn.addEventListener('click', e => { e.preventDefault(); openAccountModal(); });
    });

    document.querySelectorAll('.nav-search-input, #storeSearch').forEach(input => {
      input.addEventListener('keydown', e => {
        if (e.key === 'Enter' && input.value.trim()) {
          e.preventDefault();
          const target = new URL('search.html', document.baseURI); target.searchParams.set('q', input.value.trim()); window.location.href = target.href;
        }
      });
    });

    // Wishlist click handling is installed immediately above the initializer.
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWorthsy, { once: true });
  } else {
    initializeWorthsy();
  }

  // Early theme call
  initTheme();
})();
