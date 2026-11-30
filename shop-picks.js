/* WORTHSY Shop Picks page controller. Catalogue-first, stable and paginated. */
(function () {
  'use strict';

  var grid = document.getElementById('featuredGrid');
  var track = document.getElementById('roamTrack');
  var count = document.getElementById('productCount');
  var featuredHeading = document.getElementById('featuredHeading');
  var search = document.getElementById('productSearch');
  var status = document.getElementById('searchStatus');
  var clear = document.getElementById('clearSearch');
  var more = document.getElementById('shopLoadMore');
  var categorySelect = document.getElementById('shopCategory');
  var brandSelect = document.getElementById('shopBrand');
  var partnerSelect = document.getElementById('shopPartner');
  var sortSelect = document.getElementById('shopSort');
  var pageSize = 24;
  var visibleLimit = pageSize;
  var all = [];
  var filtered = [];
  var reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  if (!grid || !count || !search || !status || !clear) {
    console.error('WORTHSY Shop Picks: required page elements are missing.');
    return;
  }

  var esc = function (value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char];
    });
  };

  var BRAND_NAMES = [
    'Western Digital','Amazon Basics','DailyObjects','TheGiftKart','G.Skill','TP-Link','SanDisk',
    'Kingston','Crucial','Corsair','Logitech','Ambrane','Portronics','Zebronics','Netgear',
    'Samsung','OnePlus','Xiaomi','Realme','Fastrack','Philips','Havells','Wakefit','Fujifilm',
    'Spigen','TORRAS','SUPFINE','FNTCASE','NutriPro','URBN','boAt','Noise','Apple','ASUS',
    'GIGABYTE','Dell','Lenovo','Acer','HP','D-Link','Tenda','Seagate','JBL','Sony','Anker',
    'UGREEN','Qubo','Wipro','Syska','Milton','Tygot','Fire-Boltt','Beetel','MSI','Redragon',
    'Nothing','CMF','Sennheiser','Tribit','Google','MI','EZVIZ','Jio','WD'
  ].sort(function (a, b) { return b.length - a.length; });

  var BRAND_LOGOS = {
    'Apple':'apple','Xiaomi':'xiaomi','OnePlus':'oneplus','Samsung':'samsung','Logitech':'logitech',
    'TP-Link':'tplink','Philips':'philips','HP':'hp','Dell':'dell','Lenovo':'lenovo','Acer':'acer',
    'ASUS':'asus','Sony':'sony','JBL':'jbl','Anker':'anker','Corsair':'corsair',
    'Kingston':'kingstontechnology','SanDisk':'sandisk','G.Skill':'gskill','Realme':'realme',
    'boAt':'boat','Noise':'noise','Amazon':'amazon','Amazon Basics':'amazon','Fastrack':'fastrack',
    'MSI':'msi','Nothing':'nothing','Google':'google','Seagate':'seagate','UGREEN':'ugreen',
    'Wipro':'wipro','Tenda':'tenda','D-Link':'dlink','Netgear':'netgear','Zebronics':'zebronics',
    'Portronics':'portronics','Ambrane':'ambrane','Qubo':'qubo','Syska':'syska','Havells':'havells',
    'Fujifilm':'fujifilm','Spigen':'spigen','Milton':'milton','Western Digital':'westerndigital',
    'DailyObjects':'dailyobjects','NutriPro':'nutripro','GIGABYTE':'gigabyte','WD':'westerndigital'
  };

  var normalise = function (value) {
    return String(value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  };

  function productBrand(product) {
    if (product && product.brand && String(product.brand).trim()) return String(product.brand).trim();
    var name = normalise(product && product.name);
    var guess = BRAND_NAMES.find(function (brand) { return name.indexOf(normalise(brand)) === 0; });
    return guess || (product && (product.merchant || product.platform)) || 'Brand pick';
  }

  function platformName(product) {
    var platform = String(product && product.platform || '').toLowerCase();
    if (platform === 'amazon') return 'Amazon India';
    if (platform === 'awin') return 'Awin partner';
    return String(product && (product.merchant || product.platform) || 'Partner store');
  }

  function imageOf(product) {
    if (Array.isArray(product.images)) return product.images.find(Boolean) || product.fallback_image || '';
    return product.images || product.image || product.imageUrl || product.fallback_image || '';
  }

  function numericPrice(product) {
    var raw = String(product && product.price || '').replace(/,/g, '');
    var number = Number(raw.replace(/[^0-9.]/g, ''));
    return Number.isFinite(number) && number > 0 ? number : null;
  }

  function brandLogo(product) {
    var brand = productBrand(product);
    var slug = BRAND_LOGOS[brand];
    if (!slug) return '<span class="product-brand-word">' + esc(brand) + '</span>';
    return '<img class="product-brand-logo" src="https://cdn.simpleicons.org/' + encodeURIComponent(slug) +
      '/111111" alt="' + esc(brand) + '" loading="lazy" decoding="async" onerror="this.replaceWith(document.createTextNode(\'' +
      esc(brand).replace(/\\/g, '\\\\').replace(/'/g, "\\'") + '\'))">';
  }

  function productCard(product, index) {
    var image = imageOf(product);
    var name = String(product.name || 'Featured product');
    var brand = productBrand(product);
    var price = String(product.price || '').trim();
    var description = String(product.description || 'Check the retailer listing for full product details.');
    var category = String(product.category || 'Other');
    var platform = String(product.platform || '').toLowerCase();
    var priceMarkup = price
      ? '<strong class="product-price">' + esc(price) + '</strong>'
      : '<strong class="product-price is-unlisted">Price on retailer</strong>';

    return '<article class="product product-card" tabindex="0" role="group" aria-label="View available stores for ' +
      esc(name) + '" data-product-index="' + index + '" data-href="' + esc(product.link || '') +
      '" data-product-name="' + esc(name) + '" data-brand="' + esc(brand) +
      '" data-category="' + esc(category) + '" data-platform="' + esc(platform) + '">' +
      '<div class="product-img">' +
      (image
        ? '<img loading="lazy" decoding="async" src="' + esc(image) + '" alt="' + esc(name) +
          '" onerror="var box=this.closest(\'.product-img\');box.classList.add(\'is-placeholder\');this.remove();var fallback=box.querySelector(\'.shop-image-fallback\');if(fallback)fallback.hidden=false">' +
          '<span class="shop-image-fallback" hidden><i class="fa-solid fa-cube" aria-hidden="true"></i></span>'
        : '<span class="shop-image-fallback"><i class="fa-solid fa-cube" aria-hidden="true"></i></span>') +
      '</div>' +
      '<div class="product-body">' +
      '<span class="product-tag brand-product-tag">' + brandLogo(product) + '</span>' +
      '<h3 class="product-name">' + esc(name) + '</h3>' +
      '<p>' + esc(description) + '</p>' +
      '<div class="product-bottom"><div class="product-meta">' + priceMarkup +
      '<span class="merchant">' + esc(platformName(product)) + '</span></div>' +
      '<div style="display:flex; gap:6px; align-items:center;">' +
      '<button type="button" class="btn-card-wishlist" data-wishlist-add data-wishlist-id="prod_' + esc(product.link || name) + '" data-wishlist-name="' + esc(name) + '" data-wishlist-brand="' + esc(brand) + '" data-wishlist-price="' + esc(price) + '" data-wishlist-image="' + esc(image) + '" data-wishlist-link="' + esc(product.link || '') + '" data-wishlist-platform="' + esc(platformName(product)) + '">♡ Wishlist</button>' +
      '<a href="' + esc(product.link || '#') + '" target="_blank" rel="noopener sponsored" class="btn-primary" style="padding:4px 8px; font-size:10px;">SHOP ↗</a>' +
      '</div>' +
      '</div></div></article>';
  }

  function shuffle(source, limit) {
    var items = source.slice();
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temporary = items[i];
      items[i] = items[j];
      items[j] = temporary;
    }
    return items.slice(0, Math.min(limit, items.length));
  }

  function renderRoamingPicks() {
    if (!track) return;
    var picks = shuffle(all, Math.min(18, all.length));
    if (!picks.length) {
      track.innerHTML = '<div class="empty">New products are being added.</div>';
      return;
    }
    var tile = function (product) {
      var image = imageOf(product);
      return '<a class="roam-card product-card" href="' + esc(product.link) +
        '" data-href="' + esc(product.link) + '" data-brand="' + esc(productBrand(product)) +
        '" data-product-name="' + esc(product.name) + '">' +
        '<div class="roam-img">' +
        (image
          ? '<img loading="lazy" decoding="async" src="' + esc(image) + '" alt="' + esc(product.name) +
            '" onerror="this.style.display=\'none\'">'
          : '<i class="fa-solid fa-cube" aria-hidden="true"></i>') +
        '</div><div class="roam-info"><strong class="product-name">' + esc(product.name) +
        '</strong><small>' + esc(productBrand(product)) + '</small></div></a>';
    };
    var half = picks.map(tile).join('');
    track.innerHTML = reducedMotion ? half : half + half;
    track.style.animation = 'none';
    void track.offsetWidth;
    track.style.animation = reducedMotion ? 'none' : '';
  }

  function fillSelect(select, values, firstLabel) {
    if (!select) return;
    var current = select.value;
    select.innerHTML = '<option value="">' + esc(firstLabel) + '</option>' +
      values.map(function (value) { return '<option value="' + esc(value) + '">' + esc(value) + '</option>'; }).join('');
    if (values.indexOf(current) >= 0) select.value = current;
  }

  function updatePartnerCounts() {
    var totals = {amazon:0, awin:0};
    all.forEach(function (product) {
      var platform = String(product.platform || '').toLowerCase();
      if (Object.prototype.hasOwnProperty.call(totals, platform)) totals[platform]++;
    });
    document.querySelectorAll('[data-partner-count]').forEach(function (node) {
      var key = node.getAttribute('data-partner-count');
      node.textContent = (totals[key] || 0).toLocaleString() + ' product picks available';
    });
  }

  function populateFilters() {
    var categories = Array.from(new Set(all.map(function (p) { return p.category; }).filter(Boolean))).sort();
    var brands = Array.from(new Set(all.map(productBrand).filter(Boolean))).sort();
    fillSelect(categorySelect, categories, 'All categories');
    fillSelect(brandSelect, brands, 'All brands');
    updatePartnerCounts();
  }

  function currentFilters() {
    return {
      query: search.value.trim().toLowerCase(),
      category: categorySelect ? categorySelect.value : '',
      brand: brandSelect ? brandSelect.value : '',
      partner: partnerSelect ? partnerSelect.value : '',
      sort: sortSelect ? sortSelect.value : 'recommended'
    };
  }

  function runSearch(resetLimit) {
    if (resetLimit !== false) visibleLimit = pageSize;
    var filters = currentFilters();
    filtered = all.filter(function (product) {
      var text = [
        product.name, product.description, product.merchant, product.category,
        product.platform, product.brand, productBrand(product)
      ].join(' ').toLowerCase();
      return (!filters.query || text.indexOf(filters.query) !== -1) &&
        (!filters.category || product.category === filters.category) &&
        (!filters.brand || productBrand(product) === filters.brand) &&
        (!filters.partner || String(product.platform || '').toLowerCase() === filters.partner);
    });

    if (filters.sort === 'name-asc') {
      filtered.sort(function (a, b) { return String(a.name).localeCompare(String(b.name)); });
    } else if (filters.sort === 'price-asc') {
      filtered.sort(function (a, b) {
        var pa = numericPrice(a), pb = numericPrice(b);
        if (pa == null) return pb == null ? 0 : 1;
        if (pb == null) return -1;
        return pa - pb;
      });
    } else if (filters.sort === 'price-desc') {
      filtered.sort(function (a, b) {
        var pa = numericPrice(a), pb = numericPrice(b);
        if (pa == null) return pb == null ? 0 : 1;
        if (pb == null) return -1;
        return pb - pa;
      });
    }

    renderProducts();
    var active = !!(filters.query || filters.category || filters.brand || filters.partner);
    if (featuredHeading) featuredHeading.textContent = filters.query ? 'Search results' : (active ? 'Filtered picks' : 'Popular picks.');
    status.textContent = active
      ? filtered.length.toLocaleString() + ' matching product' + (filtered.length === 1 ? '' : 's') + ' found.'
      : 'Search across ' + all.length.toLocaleString() + ' available picks from Amazon and Awin.';
  }

  function renderProducts() {
    var shown = filtered.slice(0, visibleLimit);
    grid.innerHTML = shown.length
      ? shown.map(function (product) { return productCard(product, all.indexOf(product)); }).join('')
      : '<div class="empty">No picks match those filters. Try another search or clear a filter.</div>';

    count.textContent = 'Showing ' + shown.length.toLocaleString() + ' of ' + filtered.length.toLocaleString() + ' results';

    if (more) more.hidden = filtered.length <= shown.length;

    if (window.worthsyWishlist && window.worthsyWishlist.get) {
      var saved = window.worthsyWishlist.get();
      grid.querySelectorAll('[data-wishlist-id]').forEach(function (btn) {
        var isIn = saved.some(function (x) { return x.id === btn.dataset.wishlistId; });
        btn.classList.toggle('active', isIn);
        btn.textContent = isIn ? '✓ In Wishlist' : '♡ Wishlist';
      });
    }
  }

  function clearFilters() {
    search.value = '';
    if (categorySelect) categorySelect.value = '';
    if (brandSelect) brandSelect.value = '';
    if (partnerSelect) partnerSelect.value = '';
    if (sortSelect) sortSelect.value = 'recommended';
    runSearch(true);
    search.focus();
  }

  function loadCatalogue() {
    grid.setAttribute('aria-busy', 'true');
    fetch('products.json', {cache:'no-cache'})
      .then(function (response) {
        if (!response.ok) throw new Error('Catalogue returned ' + response.status);
        return response.json();
      })
      .then(function (list) {
        if (!Array.isArray(list)) throw new Error('Catalogue format is not a product list');
        all = list.filter(function (product) { return product && product.name && product.link; });
        if (!all.length) throw new Error('No valid product picks were found');

        window.WORTHSY_PRODUCTS = all;
        window.dispatchEvent(new CustomEvent('worthsy:products-ready', {detail:{products:all}}));
        populateFilters();
        renderRoamingPicks();
        runSearch(true);
        grid.setAttribute('aria-busy', 'false');
      })
      .catch(function (error) {
        console.error('WORTHSY Shop Picks catalogue failed:', error);
        grid.setAttribute('aria-busy', 'false');
        grid.innerHTML = '<div class="empty"><strong>Product picks could not load.</strong><br>Check your connection and try again.<br><button type="button" id="shopRetryCatalogue">TRY AGAIN</button></div>';
        if (track) track.innerHTML = '<div class="empty">The product showcase is temporarily unavailable.</div>';
        count.textContent = 'Catalogue temporarily unavailable';
        if (more) more.hidden = true;
      });
  }

  search.addEventListener('input', function () { runSearch(true); });
  clear.addEventListener('click', clearFilters);
  [categorySelect, brandSelect, partnerSelect, sortSelect].forEach(function (select) {
    if (select) select.addEventListener('change', function () { runSearch(true); });
  });
  if (more) more.addEventListener('click', function () {
    visibleLimit += pageSize;
    renderProducts();
  });
  grid.addEventListener('click', function (event) {
    if (event.target.closest('#shopRetryCatalogue')) loadCatalogue();
  });

  loadCatalogue();

  if (location.hash) {
    window.setTimeout(function () {
      var target;
      try { target = document.querySelector(location.hash); } catch (error) { target = null; }
      if (target) target.scrollIntoView({behavior: reducedMotion ? 'auto' : 'smooth', block:'start'});
    }, 250);
  }
})();

