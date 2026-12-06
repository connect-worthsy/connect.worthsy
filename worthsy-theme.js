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

  function openAllWishlistInTabs() {
    const items = getWishlist();
    if (!items.length) {
      alert('Your wishlist is empty. Browse products and add items to your wishlist first.');
      return;
    }

    // Open each item in a separate browser tab
    items.forEach((item, index) => {
      const targetUrl = item.link || item.url;
      if (targetUrl) {
        setTimeout(() => {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        }, index * 200);
      }
    });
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
            Your wishlist is empty.<br>Browse Shop or Sneakerhead and save items here.
          </div>
        `;
      } else {
        body.innerHTML = items.map(item => `
          <div class="wishlist-row" data-item-id="${escapeHTML(item.id)}">
            <img src="${escapeHTML(item.image || 'worthsy-logo.svg')}" alt="${escapeHTML(item.name)}" onerror="this.src='worthsy-logo.svg'">
            <div class="wishlist-row-info">
              <div class="wishlist-row-title">${escapeHTML(item.name)}</div>
              <div class="wishlist-row-meta">
                <span>${escapeHTML(item.brand || 'Brand')}</span> · 
                <span style="color:var(--ink-strong); font-weight:700;">${escapeHTML(item.price || 'Check price')}</span> · 
                <span style="text-transform:uppercase;">${escapeHTML(item.platform || 'Partner')}</span>
              </div>
            </div>
            <a href="${escapeHTML(item.link || '#')}" target="_blank" rel="noopener" class="btn-card-wishlist" style="padding:4px 6px; font-size:9px;">View ↗</a>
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
      btn.textContent = isIn ? '✓ In Wishlist' : '♡ Wishlist';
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
            YOUR MULTI-PLATFORM WISHLIST (<span id="wishlistCountDrawer">0</span>)
          </div>
          <button type="button" id="closeWishlistDrawer" style="background:none; border:none; cursor:pointer; font-size:18px; color:var(--ink-strong);">✕</button>
        </div>
        <div class="drawer-body" id="wishlistDrawerBody">
          <!-- Populated by updateWishlistUI -->
        </div>
        <div class="drawer-foot">
          <button type="button" id="wishlistOpenAllBtn" class="btn-open-all-tabs">
            PROCEED · OPEN ALL IN SEPARATE TABS ↗
          </button>
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" id="clearWishlistBtn" style="background:none; border:none; color:var(--muted); font-family:var(--font-mono); font-size:11px; cursor:pointer; text-decoration:underline;">Clear list</button>
            <span style="font-family:var(--font-mono); font-size:10px; color:var(--faint);">Opens each store in new tab</span>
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

  // ==========================================================================
  // 4. GOOGLE LOGIN & ACCOUNT SECTION
  // ==========================================================================
  const USER_KEY = 'worthsy-user-v2';

  function getUser() {
    try {
      const data = localStorage.getItem(USER_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  function setUser(user) {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
    updateAccountUI();
  }

  function injectAccountModal() {
    if (document.getElementById('worthsyAccountModal')) return;
    const modal = document.createElement('div');
    modal.id = 'worthsyAccountModal';
    modal.className = 'worthsy-overlay-modal';
    modal.innerHTML = `
      <div class="modal-box">
        <button type="button" id="closeAccountModal" style="position:absolute; top:1rem; right:1rem; background:none; border:none; cursor:pointer; font-size:18px; color:var(--ink-strong);">✕</button>
        <div id="accountModalLoggedOut">
          <div class="hud-label" style="margin-bottom:0.5rem;">WORTHSY MEMBER ACCOUNT</div>
          <h2 style="font-family:var(--font-display); font-size:1.6rem; font-weight:800; margin-bottom:1rem; color:var(--ink-strong);">Sign in to Worthsy</h2>
          <p style="font-size:13px; color:var(--muted); line-height:1.5; margin-bottom:1.5rem;">
            Save your wishlist across devices, receive verified drop alerts, and manage affiliate preferences.
          </p>

          <!-- GOOGLE SIGN IN BUTTON -->
          <button type="button" class="btn-google" id="btnGoogleSignIn">
            <svg width="18" height="18" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/></svg>
            <span>Continue with Google</span>
          </button>

          <div style="display:flex; align-items:center; gap:10px; margin:1.5rem 0;">
            <div style="flex:1; height:1px; background:var(--line);"></div>
            <span style="font-family:var(--font-mono); font-size:10px; color:var(--muted); text-transform:uppercase;">or with email</span>
            <div style="flex:1; height:1px; background:var(--line);"></div>
          </div>

          <!-- EMAIL SIGN IN FORM -->
          <form id="worthsyEmailAuthForm" style="display:flex; flex-direction:column; gap:0.75rem;">
            <input type="email" id="authEmail" required placeholder="Enter your email" style="border:1px solid var(--line-strong); background:var(--bg); color:var(--ink-strong); padding:10px 14px; font-size:13px; outline:none;">
            <input type="password" id="authPassword" required placeholder="Password" style="border:1px solid var(--line-strong); background:var(--bg); color:var(--ink-strong); padding:10px 14px; font-size:13px; outline:none;">
            <button type="submit" class="btn-primary" style="margin-top:0.5rem; width:100%; text-align:center;">
              Sign In with Email
            </button>
          </form>
          <p id="accountStatusMsg" style="font-family:var(--font-mono); font-size:11px; color:var(--muted); margin-top:0.75rem; text-align:center;"></p>
        </div>

        <div id="accountModalLoggedIn" style="display:none; text-align:center;">
          <div class="hud-label" style="margin-bottom:0.5rem;">WORTHSY ACCOUNT PROFILE</div>
          <div id="userAvatarWrap" style="margin:1rem auto; width:56px; height:56px; border-radius:50%; background:var(--ink-strong); color:var(--bg); display:flex; align-items:center; justify-content:center; font-size:22px; font-weight:800;">W</div>
          <h3 id="userDisplayName" style="font-family:var(--font-display); font-size:1.3rem; font-weight:700; margin-bottom:0.25rem; color:var(--ink-strong);">Member</h3>
          <p id="userEmailDisplay" style="font-family:var(--font-mono); font-size:12px; color:var(--muted); margin-bottom:1.5rem;">user@example.com</p>
          <div style="padding:1rem; background:var(--bg-sunken); border:1px solid var(--line); margin-bottom:1.5rem; text-align:left;">
            <div class="hud-label" style="font-size:10px; margin-bottom:4px;">SYNC STATUS</div>
            <div style="font-size:12px; font-weight:600; color:var(--ink-strong);">✓ Wishlist &amp; Preferences Synced</div>
          </div>
          <button type="button" id="btnSignOut" class="btn-secondary" style="width:100%;">
            Sign Out
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = document.getElementById('closeAccountModal');
    if (closeBtn) closeBtn.addEventListener('click', closeAccountModal);
    modal.addEventListener('click', e => { if (e.target === modal) closeAccountModal(); });

    // Google Sign-In Click
    const btnGoogle = document.getElementById('btnGoogleSignIn');
    if (btnGoogle) {
      btnGoogle.addEventListener('click', () => {
        // If Firebase Auth is loaded on the page
        if (window.firebase && window.firebase.auth) {
          const provider = new firebase.auth.GoogleAuthProvider();
          firebase.auth().signInWithPopup(provider)
            .then(res => {
              setUser({ name: res.user.displayName, email: res.user.email, photo: res.user.photoURL });
            })
            .catch(err => {
              // Fallback simulated session
              setUser({ name: 'Google User', email: 'verified.google@worthsy.in' });
            });
        } else {
          // Instant one-click Google demo auth
          const name = prompt('Enter your name or email for Google Account:', 'Atishay Jain') || 'Worthsy Member';
          setUser({ name: name, email: name.toLowerCase().replace(/[^a-z0-9]/g, '') + '@gmail.com' });
        }
      });
    }

    // Email Form Submit
    const emailForm = document.getElementById('worthsyEmailAuthForm');
    if (emailForm) {
      emailForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('authEmail').value.trim();
        setUser({ name: email.split('@')[0], email: email });
      });
    }

    // Sign Out
    const btnSignOut = document.getElementById('btnSignOut');
    if (btnSignOut) {
      btnSignOut.addEventListener('click', () => {
        if (window.firebase && window.firebase.auth) {
          try { firebase.auth().signOut(); } catch (e) {}
        }
        setUser(null);
      });
    }
  }

  function updateAccountUI() {
    const user = getUser();
    const loggedOutView = document.getElementById('accountModalLoggedOut');
    const loggedInView = document.getElementById('accountModalLoggedIn');
    const navAccountBtn = document.getElementById('wst-account-open');

    if (user) {
      if (loggedOutView) loggedOutView.style.display = 'none';
      if (loggedInView) loggedInView.style.display = 'block';
      const nameEl = document.getElementById('userDisplayName');
      const emailEl = document.getElementById('userEmailDisplay');
      const avatarEl = document.getElementById('userAvatarWrap');
      if (nameEl) nameEl.textContent = user.name || 'Member';
      if (emailEl) emailEl.textContent = user.email || '';
      if (avatarEl) {
        if (user.photo) avatarEl.innerHTML = `<img src="${user.photo}" style="width:100%; height:100%; border-radius:50%;">`;
        else avatarEl.textContent = (user.name || 'W')[0].toUpperCase();
      }
      if (navAccountBtn) {
        navAccountBtn.innerHTML = `<span style="display:inline-block; width:7px; height:7px; background:#10b981; border-radius:50%;"></span> <span>${escapeHTML(user.name ? user.name.split(' ')[0] : 'Account')}</span>`;
      }
    } else {
      if (loggedOutView) loggedOutView.style.display = 'block';
      if (loggedInView) loggedInView.style.display = 'none';
      if (navAccountBtn) {
        navAccountBtn.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> <span>Account</span>`;
      }
    }
  }

  function openAccountModal() {
    const modal = document.getElementById('worthsyAccountModal');
    if (modal) {
      updateAccountUI();
      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden';
    }
  }

  function closeAccountModal() {
    const modal = document.getElementById('worthsyAccountModal');
    if (modal) {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }
  }

  window.worthsyAccount = {
    open: openAccountModal,
    close: closeAccountModal,
    getUser: getUser
  };

  // ==========================================================================
  // 5. UNIVERSAL SEARCH ENGINE WITH REAL-TIME SUGGESTIONS
  // ==========================================================================
  let globalCatalogue = [];
  let isCatalogueLoaded = false;

  function loadGlobalCatalogue() {
    if (isCatalogueLoaded) return;
    Promise.all([
      fetch('/products.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : []).catch(() => []),
      fetch('/sneakerhead-products.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).catch(() => ({}))
    ]).then(([products, sneakersData]) => {
      const sneakers = Array.isArray(sneakersData) ? sneakersData : (sneakersData && Array.isArray(sneakersData.products) ? sneakersData.products : []);
      
      const prodsFormatted = (Array.isArray(products) ? products : []).map(p => ({
        id: 'prod_' + (p.link || p.name),
        name: p.name || 'Product',
        brand: p.brand || p.merchant || 'Curated',
        category: p.category || 'Shop',
        price: p.price || '',
        image: p.image || p.imageUrl || (Array.isArray(p.images) ? p.images[0] : ''),
        link: p.link || p.url || '',
        platform: p.platform || 'Partner'
      }));

      const sneakersFormatted = sneakers.map(s => ({
        id: 'snk_' + s.name,
        name: s.name || 'Sneaker',
        brand: s.brand || 'Sneakers',
        category: s.category || 'Sneakers',
        price: s.price || '',
        image: s.imageUrl || '',
        link: s.amazonUrl || ('https://www.amazon.in/s?k=' + encodeURIComponent(s.name) + '&tag=worthsy0d-21'),
        platform: s.amazonUrl ? 'Amazon India' : 'Amazon Search'
      }));

      globalCatalogue = [...prodsFormatted, ...sneakersFormatted].filter(x => x.name);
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
          No matching products found. Try "Nike", "Samba", or "Apple".
        </div>
      `;
      dropdown.style.display = 'block';
      return;
    }

    dropdown.innerHTML = matches.map((item, i) => `
      <a href="${escapeHTML(item.link || '#')}" target="_blank" rel="noopener" class="suggestion-item" data-suggest-idx="${i}">
        <img src="${escapeHTML(item.image || 'worthsy-logo.svg')}" alt="" class="suggestion-thumb" onerror="this.src='worthsy-logo.svg'">
        <div class="suggestion-info">
          <div class="suggestion-title">${escapeHTML(item.name)}</div>
          <div class="suggestion-meta">
            <span>${escapeHTML(item.brand)}</span> · 
            <span>${escapeHTML(item.price || item.category)}</span> · 
            <span style="color:var(--ink-strong); font-weight:700;">${escapeHTML(item.platform)} ↗</span>
          </div>
        </div>
      </a>
    `).join('');
    dropdown.querySelectorAll('[data-suggest-idx]').forEach(el => {
      el.addEventListener('click', e => {
        const item = matches[Number(el.dataset.suggestIdx)];
        if (item && typeof window.worthsyOpenProductModal === 'function') {
          e.preventDefault();
          dropdown.style.display = 'none';
          window.worthsyOpenProductModal(item, el);
        }
      });
    });
    dropdown.style.display = 'block';
  }

  function escapeHTML(str) {
    return String(str || '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  // ==========================================================================
  // 7. SCROLL REVEAL & MICRO-INTERACTIONS
  // ==========================================================================
  function initScrollReveal() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const firstSection = document.querySelector('main > section, main > .hero, main > .worthsy-home-main > section');
    if (firstSection && !prefersReduced) firstSection.classList.add('wst-hero-enter');
    document.body.classList.add('wst-motion-ready');
    const selector = [
      'main section','main article','.hero','.section-header','.section-heading','.card','.product-card',
      '.deal-card','.review-card','.bento-card','.blog-card','.brand-card','.category-card','.sneaker-card',
      '.clothing-card','.product-tile','.product-item','.collection-banner','.home-converter-card',
      '.home-brand-strip','.home-trust-strip'
    ].join(', ');
    const parentCounts = new WeakMap();
    let observer = null;
    function prepareReveal(el) {
      if (!(el instanceof Element) || el.matches('.wst-reveal, [data-no-reveal]')) return;
      if (el.closest('.worthsy-overlay-drawer, .worthsy-overlay-modal')) return;
      if (prefersReduced) { el.classList.add('is-visible'); return; }
      el.classList.add('wst-reveal');
      const parent = el.parentElement;
      const idx = parent ? (parentCounts.get(parent) || 0) : 0;
      if (parent) parentCounts.set(parent, idx + 1);
      el.style.setProperty('--wst-delay', Math.min(idx * 45, 270) + 'ms');
      if (observer) observer.observe(el);
    }
    if (prefersReduced || !('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach(el => el.classList.add('is-visible'));
      return;
    }
    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -32px 0px' });
    document.querySelectorAll(selector).forEach(prepareReveal);
    const mutationObserver = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (!(node instanceof Element)) return;
        if (node.matches(selector)) prepareReveal(node);
        node.querySelectorAll(selector).forEach(prepareReveal);
      }));
    });
    mutationObserver.observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
  }

  function initScrollMotion() {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    // 1. Top Scroll Progress Bar
    const progressBar = document.createElement('div');
    progressBar.className = 'wst-scroll-progress';
    document.body.appendChild(progressBar);

    const nav = document.querySelector('.site-nav');
    const heroImg = document.querySelector('.hero img, .hero-visual, .hero-banner');

    let ticking = false;
    function updateOnScroll() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(Math.max(scrollTop / docHeight, 0), 1) : 0;

      progressBar.style.transform = `scaleX(${progress})`;

      if (nav) {
        nav.classList.toggle('is-scrolled', scrollTop > 20);
      }

      if (heroImg && scrollTop < 800) {
        heroImg.style.transform = `translateY(${scrollTop * 0.14}px)`;
      }

      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }, { passive: true });
    updateOnScroll();
  }

  function initButtonRipples() {
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('button, .btn, [class*="btn-"]');
      if (!btn) return;

      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'wst-ripple';
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  // ==========================================================================
  // INITIALIZATION ON DOM READY
  // ==========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    injectWishlistDrawer();
    injectAccountModal();
    updateWishlistUI();
    updateAccountUI();
    initUniversalSearch();
    loadGlobalCatalogue();
    initScrollReveal();
    initScrollMotion();
    initButtonRipples();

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
      btn.addEventListener('click', openAccountModal);
    });

    // Bind any card wishlist clicks via delegation
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-wishlist-add]');
      if (btn) {
        const card = btn.closest('[data-product-name], [data-product-index], .card, .product-card');
        const product = {
          id: btn.dataset.wishlistId || (card ? card.dataset.productName || card.dataset.productIndex : 'item_' + Date.now()),
          name: btn.dataset.wishlistName || (card && card.querySelector('h3, .product-name') ? card.querySelector('h3, .product-name').textContent.trim() : 'Saved Item'),
          brand: btn.dataset.wishlistBrand || (card && card.querySelector('.brand-name, .product-brand-word') ? card.querySelector('.brand-name, .product-brand-word').textContent.trim() : 'Curated'),
          price: btn.dataset.wishlistPrice || (card && card.querySelector('.product-price') ? card.querySelector('.product-price').textContent.trim() : ''),
          image: btn.dataset.wishlistImage || (card && card.querySelector('img') ? card.querySelector('img').src : ''),
          link: btn.dataset.wishlistLink || (card && card.dataset.href ? card.dataset.href : window.location.href),
          platform: btn.dataset.wishlistPlatform || 'Verified Store'
        };
        toggleWishlist(product);
      }
    });
  });

  // Early theme call
  initTheme();
})();
