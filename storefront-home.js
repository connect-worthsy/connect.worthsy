(function () {
  'use strict';
  var grid = document.getElementById('storeProductGrid');
  var search = document.getElementById('storeSearch');
  var count = document.getElementById('resultCount');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.product-tab'));
  var products = [];
  var activeFilter = 'all';
  var fallbacks = [
    'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=700&q=82',
    'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=700&q=82',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=82',
    'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=700&q=82'
  ];
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function imageOf(product) {
    return Array.isArray(product.images) ? product.images.find(Boolean) || '' : product.image || '';
  }
  function idOf(product) { return 'cloth_' + String(product.asin || product.link || product.name); }
  function matchesFilter(product) {
    var category = String(product.category || '').toLowerCase();
    if (activeFilter === 'hoodies') return /hood|sweat|jacket|sweater/.test(category);
    if (activeFilter === 'bottoms') return /trouser|cargo|jean|bottom|pant|short/.test(category);
    if (activeFilter === 'tops') return /top|shirt|t.?shirt|tee/.test(category);
    return true;
  }
  function render() {
    if (!grid) return;
    var term = (search && search.value || '').trim().toLowerCase();
    var visible = products.filter(function (p) {
      var searchable = [p.name, p.brand, p.category, p.description].join(' ').toLowerCase();
      return matchesFilter(p) && (!term || searchable.indexOf(term) !== -1);
    });
    if (count) count.textContent = visible.length + (visible.length === 1 ? ' GOOD FIND' : ' GOOD FINDS');
    if (!visible.length) {
      grid.innerHTML = '<div class="product-empty">No finds match that search. Try another category or keyword.</div>';
      return;
    }
    var saved = window.worthsyWishlist && window.worthsyWishlist.get ? window.worthsyWishlist.get() : [];
    grid.innerHTML = visible.slice(0, 12).map(function (p, i) {
      var img = imageOf(p);
      var fallback = fallbacks[i % fallbacks.length];
      var id = idOf(p);
      var inList = saved.some(function (item) { return item.id === id; });
      var link = p.link || '/clothing.html';
      return '<article class="store-product">' +
        '<a class="store-product-media" href="' + esc(link) + '" target="_blank" rel="sponsored nofollow noopener" aria-label="Shop ' + esc(p.name) + '">' +
          '<img src="' + esc(img || fallback) + '" alt="' + esc(p.name) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + esc(fallback) + '\';this.style.mixBlendMode=\'normal\'">' +
          '<span class="product-flag">THE WORTHSY EDIT</span></a>' +
        '<button type="button" class="product-save' + (inList ? ' active' : '') + '" aria-label="Save ' + esc(p.name) + ' to wishlist" data-wishlist-add data-wishlist-id="' + esc(id) + '" data-wishlist-name="' + esc(p.name) + '" data-wishlist-brand="' + esc(p.brand || 'WORTHSY') + '" data-wishlist-price="' + esc(p.price || '') + '" data-wishlist-image="' + esc(img || fallback) + '" data-wishlist-link="' + esc(link) + '" data-wishlist-platform="Amazon India"><svg viewBox="0 0 24 24"><path d="M20.8 8.8c0 5.2-8.8 10.4-8.8 10.4S3.2 14 3.2 8.8A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8.8 2.2Z"/></svg></button>' +
        '<div class="product-meta"><span class="product-brand">' + esc(p.brand || p.merchant || 'WORTHSY PICK') + '</span><a class="product-name" href="' + esc(link) + '" target="_blank" rel="sponsored nofollow noopener">' + esc(p.name) + '</a><div class="product-bottom"><span class="product-price">' + esc(p.price || 'View current price') + '</span><span class="product-partner">SHOP AT AMAZON ↗</span></div></div>' +
      '</article>';
    }).join('');
  }
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      activeFilter = tab.dataset.filter || 'all';
      tabs.forEach(function (item) { item.classList.toggle('active', item === tab); });
      render();
    });
  });
  if (search) search.addEventListener('input', render);
  window.addEventListener('storage', render);
  fetch('/clothing-products.json?v=20261205-storefront', { cache: 'no-store' })
    .then(function (response) { if (!response.ok) throw new Error('Catalogue request failed'); return response.json(); })
    .then(function (list) {
      products = Array.isArray(list) ? list.filter(function (p) { return p && p.name && p.link; }) : [];
      render();
    })
    .catch(function (error) {
      console.error('WORTHSY storefront could not load clothing picks:', error);
      grid.innerHTML = '<div class="product-empty">The edit is taking a moment to load. Please refresh in a little while.</div>';
    });
})();

