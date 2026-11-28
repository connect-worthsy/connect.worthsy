/* WORTHSY product affiliate selection popup */
(function () {
  'use strict';
  if (window.__wsyMultiAffiliatePopup) return;
  window.__wsyMultiAffiliatePopup = true;

  var lastTrigger = null;
  var normalise = function (value) {
    return String(value || '').toLowerCase()
      .replace(/\b(amazon|flipkart|awin|shopify|clickbank|coursera)\b/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
  };
  var platformName = function (product) {
    return product.merchant || ({
      amazon:'Amazon India', flipkart:'Flipkart', awin:'Awin',
      shopify:'Shopify', clickbank:'ClickBank', coursera:'Coursera'
    }[String(product.platform || '').toLowerCase()]) || product.platform || 'Partner store';
  };
  var imageOf = function (product) {
    return (Array.isArray(product.images) ? product.images[0] : product.images) ||
      product.image || product.imageUrl || product.fallback_image || '';
  };

  function ensure() {
    var existing = document.getElementById('wsy-multi-aff-modal');
    if (existing) return existing;

    var style = document.createElement('style');
    style.textContent = [
      '#wsy-multi-aff-modal{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:18px;background:rgba(8,8,10,.64);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}',
      '@media(min-width:801px){#wsy-multi-aff-modal{inset:0 0 0 var(--wm-w,256px);z-index:2147482998;padding:clamp(12px,2vw,22px);transition:inset-left .22s ease}html.wm-collapsed #wsy-multi-aff-modal{inset-left:64px}#wsy-multi-aff-box{width:min(760px,100%);max-height:calc(100dvh - 32px)}}',
      '@media(max-width:800px){#wsy-multi-aff-modal{inset:0;z-index:2147483001;padding:10px}#wsy-multi-aff-box{width:100%;max-height:calc(100dvh - 20px)}}',
      '#wsy-multi-aff-modal[hidden]{display:none}',
      '#wsy-multi-aff-box{width:min(720px,96vw);max-height:min(88vh,820px);overflow:auto;position:relative;padding:clamp(20px,4vw,32px);border:1px solid rgba(255,255,255,.25);border-radius:24px;background:#fff;color:#171717;box-shadow:0 30px 100px rgba(0,0,0,.3);animation:wsyAffiliateModalIn .24s cubic-bezier(.2,.8,.2,1) both}',
      '@keyframes wsyAffiliateModalIn{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:translateY(0) scale(1)}}',
      '#wsy-multi-aff-close{position:absolute;top:16px;right:16px;width:38px;height:38px;border:1px solid #e3e3e7;border-radius:50%;background:#fff;color:#222;font-size:23px;line-height:1;cursor:pointer}',
      '#wsy-multi-aff-close:hover{background:#f4f4f5}',
      '#wsy-multi-aff-box .wsy-ma-eyebrow{margin:0 46px 7px 0;color:#d71920;font-size:10px;font-weight:900;letter-spacing:.16em}',
      '#wsy-ma-title{margin:0 48px 9px 0;font-size:clamp(22px,4vw,30px);line-height:1.12;letter-spacing:-.045em}',
      '#wsy-ma-sub{font-size:12px;color:#73737b;line-height:1.5}',
      '#wsy-multi-aff-rows{display:grid;gap:10px;margin-top:22px}',
      '.wsy-ma-row{display:flex;gap:14px;align-items:center;min-width:0;padding:13px;border:1px solid #e8e8ec;border-radius:15px;background:#fff;transition:border-color .18s,transform .18s,box-shadow .18s}',
      '.wsy-ma-row:hover{border-color:#c9c9cf;transform:translateY(-1px);box-shadow:0 7px 20px rgba(0,0,0,.05)}',
      '.wsy-ma-row img{width:66px;height:66px;flex:0 0 66px;object-fit:contain;border-radius:10px;background:#f7f7f8}',
      '.wsy-ma-row .wsy-ma-info{flex:1;min-width:0}',
      '.wsy-ma-row strong{display:block;color:#171717;font-size:13px;font-weight:850}',
      '.wsy-ma-row small{display:block;color:#777;font-size:11px;line-height:1.4;margin-top:5px}',
      '.wsy-ma-row a{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 15px;border-radius:999px;background:#151515;color:#fff;text-decoration:none;font-size:10px;font-weight:900;letter-spacing:.04em;white-space:nowrap;transition:background .18s,transform .18s}',
      '.wsy-ma-row a:hover{background:#d71920;transform:translateY(-1px)}',
      '.wsy-ma-empty{padding:22px;border:1px dashed #d8d8dd;border-radius:14px;color:#6f6f77;font-size:13px;text-align:center}',
      '.wsy-ma-disclose{margin:16px 0 0;color:#85858b;font-size:10px;line-height:1.55}',
      '@media(max-width:560px){#wsy-multi-aff-modal{padding:10px}#wsy-multi-aff-box{width:100%;max-height:90vh;border-radius:18px}.wsy-ma-row{align-items:flex-start;flex-wrap:wrap}.wsy-ma-row img{width:54px;height:54px;flex-basis:54px}.wsy-ma-row .wsy-ma-info{flex-basis:calc(100% - 72px)}.wsy-ma-row a{width:100%}}',
      '@media(prefers-reduced-motion:reduce){#wsy-multi-aff-box,.wsy-ma-row,.wsy-ma-row a{animation:none!important;transition:none!important;transform:none!important}}'
    ].join('');
    document.head.appendChild(style);

    var modal = document.createElement('div');
    modal.id = 'wsy-multi-aff-modal';
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = '<section id="wsy-multi-aff-box" role="dialog" aria-modal="true" aria-labelledby="wsy-ma-title">' +
      '<button id="wsy-multi-aff-close" aria-label="Close retailer selection" type="button">×</button>' +
      '<p class="wsy-ma-eyebrow">WORTHSY · CHOOSE YOUR STORE</p>' +
      '<h2 id="wsy-ma-title"></h2><div id="wsy-ma-sub"></div>' +
      '<div id="wsy-multi-aff-rows"></div>' +
      '<p class="wsy-ma-disclose">Affiliate disclosure: WORTHSY may earn a commission from qualifying purchases made through these links, at no extra cost to you. Prices and availability are set by the retailer and may change.</p>' +
      '</section>';
    document.body.appendChild(modal);
    modal.addEventListener('click', function (event) {
      if (event.target === modal) close();
    });
    modal.querySelector('#wsy-multi-aff-close').addEventListener('click', close);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.hidden) close();
    });
    return modal;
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
    var modal = ensure();
    var all = Array.isArray(window.WORTHSY_PRODUCTS) ? window.WORTHSY_PRODUCTS : [];
    var target = normalise(product.name);
    var hits = all.filter(function (item) {
      return item && item.link && normalise(item.name) === target;
    });
    if (!hits.some(function (item) { return item.link === product.link; }) && product.link) hits.unshift(product);
    hits = hits.filter(function (item, index, list) {
      return list.findIndex(function (other) { return String(other.link || '') === String(item.link || ''); }) === index;
    });

    document.getElementById('wsy-ma-title').textContent = product.name || 'Product';
    document.getElementById('wsy-ma-sub').textContent = hits.length
      ? hits.length + ' affiliate link' + (hits.length === 1 ? '' : 's') + ' available'
      : 'No matching retailer link is available yet.';

    var rows = document.getElementById('wsy-multi-aff-rows');
    rows.replaceChildren();
    hits.forEach(function (item) {
      var row = document.createElement('div');
      row.className = 'wsy-ma-row';

      var image = imageOf(item);
      if (image) {
        var img = document.createElement('img');
        img.src = image;
        img.alt = '';
        img.loading = 'lazy';
        img.onerror = function () { img.remove(); };
        row.appendChild(img);
      }

      var info = document.createElement('div');
      info.className = 'wsy-ma-info';
      var name = document.createElement('strong');
      name.textContent = platformName(item);
      var meta = document.createElement('small');
      meta.textContent = [item.price || 'Check current price on retailer site', item.category].filter(Boolean).join(' · ');
      info.append(name, meta);

      var link = document.createElement('a');
      link.href = item.link;
      link.target = '_blank';
      link.rel = 'sponsored noopener noreferrer';
      link.textContent = 'SHOP NOW ↗';
      row.append(info, link);
      rows.appendChild(row);
    });

    if (!hits.length) {
      var empty = document.createElement('div');
      empty.className = 'wsy-ma-empty';
      empty.textContent = 'No affiliate links are available for this product yet.';
      rows.appendChild(empty);
    }

    lastTrigger = trigger || document.activeElement;
    if (window.matchMedia && window.matchMedia('(max-width:800px)').matches && document.body.classList.contains('wm-open')) {
      var menuButton = document.getElementById('wm-menu');
      if (menuButton) menuButton.click();
      else document.body.classList.remove('wm-open');
    }
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('#wsy-multi-aff-close').focus();
  }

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
    var href = card.getAttribute('href') || card.getAttribute('data-href') || (card.querySelector('a[href]') && card.querySelector('a[href]').getAttribute('href')) || '';
    var wantedLink = canonicalLink(href);
    if (wantedLink) {
      var byLink = all.find(function (product) {
        return product && product.link && canonicalLink(product.link) === wantedLink;
      });
      if (byLink) return byLink;
    }
    var nameNode = card.querySelector('.product-name,.wx-gta-product-name,.w-platform-pick-name,.pc-title,.product-title,h2,h3');
    if (!nameNode && card.matches('.w-platform-pick')) nameNode = card.querySelector('span');
    var name = nameNode && nameNode.textContent.trim();
    if (!name) return null;
    return all.find(function (product) {
      return product && product.link && normalise(product.name) === normalise(name);
    }) || null;
  }

  var cataloguePromise = null;
  function loadCatalogue() {
    if (Array.isArray(window.WORTHSY_PRODUCTS)) return Promise.resolve(window.WORTHSY_PRODUCTS);
    if (!cataloguePromise) {
      cataloguePromise = fetch('products.json', { cache: 'no-cache' }).then(function (response) {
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

  function isAffiliateProductCard(card) {
    return !!card && card.matches('.product-card,.wx-gta-product,#gta-ps5-campaign .wx-gta-cta,.w-platform-pick');
  }

  document.addEventListener('click', function (event) {
    var target = event.target && event.target.nodeType === 1 ? event.target : event.target && event.target.parentElement;
    if (!target || !target.closest) return;
    var card = target.closest('.product-card,.wx-gta-product,#gta-ps5-campaign .wx-gta-cta,.w-platform-pick');
    if (!card) return;
    if (target.closest('[data-direct-buy],a.buy')) return;
    if (target.closest('img.pc-thumb')) return;
    // Treat the homepage "View product" control as a product-card trigger too.
    // Only explicit direct-buy controls and thumbnail switches bypass the selector.
    if (!isAffiliateProductCard(card)) return;

    var product = findProduct(card);
    if (product) {
      event.preventDefault();
      event.stopImmediatePropagation();
      open(product, card);
      return;
    }

    // Wait for products.json if a visitor clicks before the feed finishes loading.
    event.preventDefault();
    event.stopImmediatePropagation();
    var fallbackUrl = card.getAttribute('href') || card.getAttribute('data-href') || '';
    loadCatalogue().then(function (items) {
      var loadedProduct = findProduct(card, items);
      if (loadedProduct) open(loadedProduct, card);
      else if (fallbackUrl) window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    }).catch(function () {
      if (fallbackUrl) window.open(fallbackUrl, '_blank', 'noopener,noreferrer');
    });
  }, true);

  document.addEventListener('keydown', function (event) {
    if ((event.key !== 'Enter' && event.key !== ' ') || event.target.closest('button,a,input,select,textarea')) return;
    var card = event.target.closest('.product-card');
    if (!card) return;
    var product = findProduct(card);
    if (!product) return;
    event.preventDefault();
    open(product, card);
  });
})();
