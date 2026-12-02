/* WORTHSY Multi-Platform Product & Affiliate Popup (ArtCraft Edition) */
(function () {
  'use strict';
  if (window.__wsyMultiAffiliatePopup) return;
  window.__wsyMultiAffiliatePopup = true;

  var lastTrigger = null;
  var AMAZON_TAG = 'worthsy0d-21';
  var AWIN_AFF_ID = '3110404';

  var normalise = function (value) {
    return String(value || '').toLowerCase()
      .replace(/\b(amazon|flipkart|awin|shopify|clickbank|coursera)\b/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  };

  var platformName = function (product) {
    return product.merchant || ({
      amazon: 'Amazon India',
      flipkart: 'Flipkart',
      awin: 'Awin Partner',
      shopify: 'Shopify',
      clickbank: 'ClickBank',
      coursera: 'Coursera'
    }[String(product.platform || '').toLowerCase()]) || product.platform || 'Partner Store';
  };

  var imageOf = function (product) {
    return (Array.isArray(product.images) ? product.images[0] : product.images) ||
      product.image || product.imageUrl || product.fallback_image || '';
  };

  function isVerifiedAmazon(url) {
    return /^https:\/\/(?:www\.)?amazon\.in\//i.test(String(url || '')) && /[?&]tag=worthsy0d-21(?:&|$)/i.test(String(url || ''));
  }

  function isVerifiedAwin(url) {
    return /^https:\/\/(?:www\.)?awin1\.com\/pclick\.php\?/i.test(String(url || '')) && /[?&]a=3110404(?:&|$)/i.test(String(url || ''));
  }

  function ensureAmazonAffiliateTag(url, query) {
    var raw = String(url || '').trim();
    if (/^https:\/\/(?:www\.)?amazon\.in\//i.test(raw)) {
      try {
        var u = new URL(raw);
        u.searchParams.set('tag', AMAZON_TAG);
        return u.toString();
      } catch (_) {}
    }
    return 'https://www.amazon.in/s?k=' + encodeURIComponent(query) + '&tag=' + AMAZON_TAG;
  }

  function buildGlobalPlatforms(product, verifiedHits) {
    var query = [product.brand, product.name].filter(Boolean).join(' ').trim() || product.name || 'Product';
    var q = encodeURIComponent(query);
    var list = [];

    // 1. Add all verified WORTHSY affiliate hits (Amazon India & Awin)
    verifiedHits.forEach(function (hit) {
      var u = String(hit.link || '');
      var isAmz = isVerifiedAmazon(u);
      var isAwin = isVerifiedAwin(u);
      list.push({
        name: platformName(hit) + (isAmz ? ' · WORTHSY Affiliate' : isAwin ? ' · WORTHSY Awin Affiliate' : ''),
        subtitle: hit.price ? (hit.price + ' · Verified Affiliate Link') : 'Verified WORTHSY Affiliate Link',
        url: u,
        badge: isAmz ? 'AMAZON.IN' : isAwin ? 'AWIN' : 'PARTNER',
        isAffiliate: true
      });
    });

    // 2. Always ensure Amazon India with WORTHSY tag is present
    var hasAmazon = list.some(function (x) { return /amazon\.in/i.test(x.url); });
    if (!hasAmazon) {
      list.push({
        name: 'Amazon India · WORTHSY Affiliate',
        subtitle: 'Search & compare on Amazon.in (tag: ' + AMAZON_TAG + ')',
        url: 'https://www.amazon.in/s?k=' + q + '&tag=' + AMAZON_TAG,
        badge: 'AMAZON.IN',
        isAffiliate: true
      });
    }

    // 3. Global & Regional Platforms
    var globals = [
      { name: 'Amazon Global (US)', subtitle: 'International availability on Amazon.com', url: 'https://www.amazon.com/s?k=' + q, badge: 'GLOBAL' },
      { name: 'Amazon UK', subtitle: 'European & UK availability on Amazon.co.uk', url: 'https://www.amazon.co.uk/s?k=' + q, badge: 'UK' },
      { name: 'Flipkart India', subtitle: 'Compare pricing & delivery on Flipkart', url: 'https://www.flipkart.com/search?q=' + q, badge: 'INDIA' },
      { name: 'eBay Global', subtitle: 'Worldwide marketplace listings on eBay', url: 'https://www.ebay.com/sch/i.html?_nkw=' + q, badge: 'GLOBAL' }
    ];

    globals.forEach(function (g) {
      list.push({
        name: g.name,
        subtitle: g.subtitle,
        url: g.url,
        badge: g.badge,
        isAffiliate: false
      });
    });

    return list;
  }

  function ensure() {
    var existing = document.getElementById('wsy-multi-aff-modal');
    if (existing) return existing;

    var st = document.createElement('style');
    st.id = 'wsy-multi-aff-style';
    st.textContent = [
      '#wsy-multi-aff-modal{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(11,11,12,0.78);backdrop-filter:blur(8px);z-index:2147483000}',
      '#wsy-multi-aff-modal[hidden]{display:none}',
      '#wsy-multi-aff-box{width:min(920px,96vw);max-height:calc(100dvh - 30px);overflow:auto;background:var(--bg,#ffffff);color:var(--ink-strong,#141414);border:1px solid var(--line-strong,#141414);border-radius:0;padding:clamp(20px,3vw,34px);position:relative}',
      '.wsy-ma-layout{display:grid;grid-template-columns:minmax(200px,.85fr) minmax(0,1.15fr);gap:24px}',
      '.wsy-ma-visual{background:var(--bg-sunken,#f8f7f5);border:1px solid var(--line,#deddd9);border-radius:0;min-height:260px;padding:18px;display:flex;align-items:center;justify-content:center;overflow:hidden}',
      '.wsy-ma-visual img{width:100%;height:100%;max-height:380px;object-fit:contain;mix-blend-mode:multiply}',
      '[data-theme="dark"] .wsy-ma-visual img{mix-blend-mode:normal}',
      '.wsy-ma-eyebrow{font-family:var(--font-mono,monospace);font-size:10px;letter-spacing:.14em;font-weight:700;color:#d71920;text-transform:uppercase}',
      '.wsy-ma-brand{font-family:var(--font-mono,monospace);font-size:11px;font-weight:700;color:var(--muted,#666);text-transform:uppercase;margin-top:6px}',
      '.wsy-ma-title{font-family:var(--font-display,sans-serif);font-size:clamp(20px,3.5vw,30px);font-weight:800;line-height:1.12;margin:8px 36px 8px 0;color:var(--ink-strong,#141414);letter-spacing:-0.03em}',
      '.wsy-ma-category{font-family:var(--font-mono,monospace);font-size:11px;color:var(--muted,#777);text-transform:uppercase}',
      '.wsy-ma-price{font-family:var(--font-display,sans-serif);font-size:18px;font-weight:800;margin-top:8px;color:var(--ink-strong,#141414)}',
      '.wsy-ma-heading{font-family:var(--font-mono,monospace);font-weight:700;font-size:11px;letter-spacing:.1em;text-transform:uppercase;margin:18px 0 10px;padding-top:14px;border-top:1px solid var(--line,#deddd9);color:var(--ink-strong,#141414)}',
      '.wsy-ma-heading span{display:block;font-weight:400;color:var(--muted,#777);margin-top:4px;font-size:11px;text-transform:none;letter-spacing:0}',
      '.wsy-ma-rows{display:grid;gap:8px}',
      '.wsy-ma-row{display:flex;justify-content:space-between;align-items:center;gap:12px;border:1px solid var(--line,#deddd9);background:var(--bg-sunken,#f8f7f5);padding:11px 14px}',
      '.wsy-ma-row.is-aff{border-color:var(--ink-strong,#141414);background:var(--bg,#ffffff)}',
      '.wsy-ma-row strong{font-size:13px;color:var(--ink-strong,#141414);display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.wsy-ma-badge{font-family:var(--font-mono,monospace);font-size:9px;padding:2px 6px;background:var(--ink-strong,#141414);color:var(--bg,#fff);letter-spacing:.06em}',
      '.wsy-ma-row small{display:block;margin-top:3px;font-size:11px;color:var(--muted,#777)}',
      '.wsy-ma-row a{background:var(--ink-strong,#141414);color:var(--bg,#fff);text-decoration:none;border-radius:0;padding:9px 14px;font-family:var(--font-mono,monospace);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}',
      '.wsy-ma-row a:hover{opacity:0.85}',
      '.wsy-ma-actions{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}',
      '.wsy-ma-disclose{font-family:var(--font-mono,monospace);font-size:10px;color:var(--muted,#888);line-height:1.5;margin-top:16px}',
      '#wsy-multi-aff-close{position:absolute;right:14px;top:14px;border:1px solid var(--line,#ddd);width:36px;height:36px;background:var(--bg,#fff);color:var(--ink-strong,#141414);font-size:20px;cursor:pointer;display:grid;place-items:center}',
      '@media(max-width:650px){.wsy-ma-layout{grid-template-columns:1fr}.wsy-ma-visual{min-height:170px;max-height:240px}.wsy-ma-row{flex-wrap:wrap}.wsy-ma-row a{width:100%;text-align:center}}'
    ].join('\n');
    document.head.appendChild(st);

    var m = document.createElement('div');
    m.id = 'wsy-multi-aff-modal';
    m.hidden = true;
    m.setAttribute('aria-hidden', 'true');
    m.innerHTML =
      '<section id="wsy-multi-aff-box" role="dialog" aria-modal="true">' +
      '<button id="wsy-multi-aff-close" aria-label="Close" type="button">✕</button>' +
      '<div class="wsy-ma-layout">' +
      '<div class="wsy-ma-visual" id="wsy-ma-visual"></div>' +
      '<div>' +
      '<div class="wsy-ma-eyebrow">WORTHSY · GLOBAL PLATFORM FINDER</div>' +
      '<div class="wsy-ma-brand" id="wsy-ma-brand"></div>' +
      '<h2 class="wsy-ma-title" id="wsy-ma-title"></h2>' +
      '<div class="wsy-ma-category" id="wsy-ma-category"></div>' +
      '<div class="wsy-ma-price" id="wsy-ma-price"></div>' +
      '<div class="wsy-ma-actions">' +
      '<button type="button" class="btn-card-wishlist" id="wsy-ma-wishlist-btn">♡ Add to Wishlist</button>' +
      '</div>' +
      '<div class="wsy-ma-heading">AVAILABLE PLATFORMS WORLDWIDE <span>Verified WORTHSY Amazon &amp; Awin affiliate links + global stores</span></div>' +
      '<div id="wsy-multi-aff-rows" class="wsy-ma-rows"></div>' +
      '</div></div>' +
      '<p class="wsy-ma-disclose">WORTHSY may earn a commission from qualifying purchases via Amazon (tag: worthsy0d-21) and Awin (id: 3110404) at no extra cost to you. Prices and availability may vary by region.</p>' +
      '</section>';

    document.body.appendChild(m);
    m.addEventListener('click', function (e) { if (e.target === m) close(); });
    m.querySelector('#wsy-multi-aff-close').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !m.hidden) close(); });
    return m;
  }

  function close() {
    var modal = document.getElementById('wsy-multi-aff-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  }

  function open(product, trigger) {
    var m = ensure();
    var all = Array.isArray(window.WORTHSY_PRODUCTS) ? window.WORTHSY_PRODUCTS : [];
    var target = normalise(product.name);

    var hits = all.filter(function (x) {
      if (!x || !x.link || normalise(x.name) !== target) return false;
      var u = String(x.link);
      return isVerifiedAmazon(u) || isVerifiedAwin(u);
    });

    if (product.link && hits.every(function (x) { return x.link !== product.link; })) {
      if (isVerifiedAmazon(product.link) || isVerifiedAwin(product.link) || /^https?:\/\//i.test(product.link)) {
        hits.unshift(product);
      }
    }

    hits = hits.filter(function (x, i, l) {
      return l.findIndex(function (y) { return y.link === x.link; }) === i;
    });

    document.getElementById('wsy-ma-brand').textContent = product.brand || product.merchant || 'Curated Pick';
    document.getElementById('wsy-ma-title').textContent = product.name || 'Product';
    document.getElementById('wsy-ma-category').textContent = product.category || 'Catalogue';
    document.getElementById('wsy-ma-price').textContent = product.price || '';

    var v = document.getElementById('wsy-ma-visual');
    var im = imageOf(product);
    v.replaceChildren();
    if (im) {
      var img = document.createElement('img');
      img.src = im;
      img.alt = product.name || '';
      img.onerror = function () {
        img.remove();
        v.innerHTML = '<span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">IMAGE UNAVAILABLE</span>';
      };
      v.appendChild(img);
    } else {
      v.innerHTML = '<span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">IMAGE UNAVAILABLE</span>';
    }

    var platforms = buildGlobalPlatforms(product, hits);
    var rows = document.getElementById('wsy-multi-aff-rows');
    rows.replaceChildren();

    platforms.forEach(function (p) {
      var r = document.createElement('div');
      r.className = 'wsy-ma-row' + (p.isAffiliate ? ' is-aff' : '');
      var info = document.createElement('div');
      var b = document.createElement('strong');
      b.textContent = p.name;
      if (p.badge) {
        var badge = document.createElement('span');
        badge.className = 'wsy-ma-badge';
        badge.textContent = p.badge;
        b.appendChild(badge);
      }
      var sm = document.createElement('small');
      sm.textContent = p.subtitle;
      info.append(b, sm);

      var a = document.createElement('a');
      a.href = p.url;
      a.target = '_blank';
      a.rel = p.isAffiliate ? 'sponsored noopener noreferrer' : 'noopener noreferrer';
      a.textContent = p.isAffiliate ? 'SHOP AFFILIATE ↗' : 'OPEN STORE ↗';
      r.append(info, a);
      rows.append(r);
    });

    // Wire up modal wishlist button
    var wBtn = document.getElementById('wsy-ma-wishlist-btn');
    var primaryLink = (hits[0] && hits[0].link) || ensureAmazonAffiliateTag(product.link, product.name);
    var itemId = 'prod_' + (product.link || product.name);
    if (wBtn && window.worthsyWishlist) {
      var saved = window.worthsyWishlist.get();
      var isIn = saved.some(function (x) { return x.id === itemId; });
      wBtn.classList.toggle('active', isIn);
      wBtn.textContent = isIn ? '✓ In Wishlist' : '♡ Add to Wishlist';
      wBtn.onclick = function () {
        var nowIn = window.worthsyWishlist.toggle({
          id: itemId,
          name: product.name,
          brand: product.brand || platformName(product),
          price: product.price || '',
          image: im,
          link: primaryLink,
          platform: platformName(product)
        });
        wBtn.classList.toggle('active', nowIn);
        wBtn.textContent = nowIn ? '✓ In Wishlist' : '♡ Add to Wishlist';
      };
    }

    lastTrigger = trigger || document.activeElement;
    m.hidden = false;
    m.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    m.querySelector('#wsy-multi-aff-close').focus();
  }

  window.worthsyOpenProductModal = open;

  function canonicalLink(value) {
    try {
      var url = new URL(String(value || ''), window.location.href);
      var asin = url.pathname.match(/\/dp\/([A-Z0-9]{10})(?:\/|$)/i);
      if (asin && /(^|\.)amazon\.in$/i.test(url.hostname)) return 'amazon:' + asin[1].toUpperCase();
      return url.origin.toLowerCase() + url.pathname.replace(/\/+$/, '') + url.search;
    } catch (_) { return ''; }
  }

  function findProduct(card, catalogue) {
    var all = Array.isArray(catalogue) ? catalogue : (Array.isArray(window.WORTHSY_PRODUCTS) ? window.WORTHSY_PRODUCTS : []);
    var idx = card.getAttribute('data-product-index');
    if (idx !== null && idx !== '' && all[Number(idx)]) {
      return all[Number(idx)];
    }
    var href = card.getAttribute('href') || card.getAttribute('data-href') || (card.querySelector('a[href]') && card.querySelector('a[href]').getAttribute('href')) || '';
    var wantedLink = canonicalLink(href);
    if (wantedLink) {
      var byLink = all.find(function (product) {
        return product && product.link && canonicalLink(product.link) === wantedLink;
      });
      if (byLink) return byLink;
    }
    var nameNode = card.querySelector('.product-name,.artcraft-card-title,.wx-gta-product-name,.w-platform-pick-name,.pc-title,.product-title,h2,h3');
    var name = nameNode && nameNode.textContent.trim();
    if (!name) return null;
    var byName = all.find(function (product) {
      return product && product.link && normalise(product.name) === normalise(name);
    });
    if (byName) return byName;

    var imgNode = card.querySelector('img:not(.pc-thumb):not(.product-brand-logo)');
    return {
      name: name,
      brand: card.dataset.brand || '',
      category: card.dataset.category || '',
      link: href && /^https?:\/\//i.test(href) ? href : ensureAmazonAffiliateTag('', name),
      images: imgNode && imgNode.src ? [imgNode.src] : [],
      platform: card.dataset.platform || 'amazon',
      merchant: card.dataset.platform === 'awin' ? 'Awin Partner' : 'Amazon India'
    };
  }

  var cataloguePromise = null;
  function loadCatalogue() {
    if (Array.isArray(window.WORTHSY_PRODUCTS)) return Promise.resolve(window.WORTHSY_PRODUCTS);
    if (!cataloguePromise) {
      cataloguePromise = fetch('/products.json', { cache: 'no-cache' }).then(function (response) {
        if (!response.ok) throw new Error('Product catalogue unavailable');
        return response.json();
      }).then(function (items) {
        if (!Array.isArray(items)) throw new Error('Invalid product catalogue');
        window.WORTHSY_PRODUCTS = items;
        return items;
      });
    }
    return cataloguePromise;
  }

  document.addEventListener('click', function (event) {
    var target = event.target && event.target.nodeType === 1 ? event.target : event.target && event.target.parentElement;
    if (!target || !target.closest) return;
    if (target.closest('[data-wishlist-add],button.btn-card-wishlist,[data-direct-buy],a.buy,a.btn-primary,a.btn-secondary')) return;
    var card = target.closest('.product-card,.artcraft-card[data-product-index],.wx-gta-product,#gta-ps5-campaign .wx-gta-cta,.w-platform-pick');
    if (!card) return;

    var product = findProduct(card);
    if (product) {
      event.preventDefault();
      event.stopImmediatePropagation();
      open(product, card);
      return;
    }

    event.preventDefault();
    event.stopImmediatePropagation();
    loadCatalogue().then(function (items) {
      var loadedProduct = findProduct(card, items);
      if (loadedProduct) open(loadedProduct, card);
    }).catch(function () {});
  }, true);

  document.addEventListener('keydown', function (event) {
    if ((event.key !== 'Enter' && event.key !== ' ') || event.target.closest('button,a,input,select,textarea')) return;
    var card = event.target.closest('.product-card,.artcraft-card[data-product-index]');
    if (!card) return;
    event.preventDefault();
    var product = findProduct(card);
    if (product) open(product, card);
  });
})();
