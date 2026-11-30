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

  function ensure(){if(document.getElementById('wsy-multi-aff-modal'))return document.getElementById('wsy-multi-aff-modal');var st=document.createElement('style');st.textContent='#wsy-multi-aff-modal{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;padding:18px;background:#0009;backdrop-filter:blur(8px);z-index:2147483000}@media(min-width:801px){#wsy-multi-aff-modal{inset:0 0 0 var(--wm-w,256px);z-index:2147482998}html.wm-collapsed #wsy-multi-aff-modal{inset-left:64px}}#wsy-multi-aff-modal[hidden]{display:none}#wsy-multi-aff-box{width:min(900px,96vw);max-height:calc(100dvh - 30px);overflow:auto;background:white;color:#111;border-radius:22px;padding:clamp(18px,3vw,30px);position:relative}.wsy-ma-layout{display:grid;grid-template-columns:minmax(180px,.8fr) minmax(0,1.2fr);gap:24px}.wsy-ma-visual{background:#f5f5f5;border-radius:16px;min-height:230px;display:flex;align-items:center;justify-content:center;overflow:hidden}.wsy-ma-visual img{width:100%;height:100%;max-height:420px;object-fit:contain}.wsy-ma-eyebrow{font-size:10px;letter-spacing:.15em;font-weight:900;color:#d71920}.wsy-ma-brand{font-size:11px;font-weight:800;color:#666}.wsy-ma-title{font-size:clamp(22px,4vw,32px);line-height:1.1;margin:8px 40px 8px 0}.wsy-ma-category,.wsy-ma-row small{font-size:12px;color:#777}.wsy-ma-intro{font-size:12px;color:#777}.wsy-ma-heading{font-weight:900;font-size:12px;letter-spacing:.1em;margin:20px 0 10px}.wsy-ma-heading span{display:block;font-weight:400;color:#777;margin-top:4px}.wsy-ma-rows{display:grid;gap:9px}.wsy-ma-row{display:flex;justify-content:space-between;align-items:center;gap:12px;border:1px solid #e6e6e8;border-radius:14px;padding:13px}.wsy-ma-row strong{font-size:13px}.wsy-ma-row small{display:block;margin-top:4px}.wsy-ma-row a{background:#111;color:white;text-decoration:none;border-radius:999px;padding:11px 16px;font-size:10px;font-weight:900;white-space:nowrap}.wsy-ma-empty{border:1px dashed #ccc;padding:18px;border-radius:14px;text-align:center;color:#777;font-size:13px}.wsy-ma-disclose{font-size:10px;color:#888;line-height:1.5;margin-top:18px}#wsy-multi-aff-close{position:absolute;right:15px;top:15px;border:1px solid #ddd;border-radius:50%;width:38px;height:38px;background:white;font-size:24px;cursor:pointer}@media(max-width:650px){.wsy-ma-layout{grid-template-columns:1fr}.wsy-ma-visual{min-height:160px;max-height:260px}.wsy-ma-row{flex-wrap:wrap}.wsy-ma-row a{width:100%;text-align:center}}';document.head.appendChild(st);var m=document.createElement('div');m.id='wsy-multi-aff-modal';m.hidden=true;m.setAttribute('aria-hidden','true');m.innerHTML='<section id="wsy-multi-aff-box" role="dialog" aria-modal="true"><button id="wsy-multi-aff-close" aria-label="Close" type="button">×</button><div class="wsy-ma-layout"><div class="wsy-ma-visual" id="wsy-ma-visual"></div><div><div class="wsy-ma-eyebrow">WORTHSY · PRODUCT DETAILS</div><div class="wsy-ma-brand" id="wsy-ma-brand"></div><h2 class="wsy-ma-title" id="wsy-ma-title"></h2><div class="wsy-ma-category" id="wsy-ma-category"></div><p class="wsy-ma-intro">Choose a verified affiliate store for this product.</p><div class="wsy-ma-heading">AVAILABLE PLATFORMS <span>Choose a retailer to continue</span></div><div id="wsy-multi-aff-rows" class="wsy-ma-rows"></div></div></div><p class="wsy-ma-disclose">WORTHSY may earn a commission from qualifying purchases at no extra cost to you. Retailer prices and availability may change.</p></section>';document.body.appendChild(m);m.addEventListener('click',function(e){if(e.target===m)close()});m.querySelector('#wsy-multi-aff-close').addEventListener('click',close);document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()});return m;}
  function close() {
    var modal = document.getElementById('wsy-multi-aff-modal');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    lastTrigger = null;
  }

  function open(product,trigger){var m=ensure(),all=Array.isArray(window.WORTHSY_PRODUCTS)?window.WORTHSY_PRODUCTS:[],target=normalise(product.name);
    function validLink(u){u=String(u||'');if(!/^https:\/\//i.test(u)||/(google\.com\/search|amazon\.in\/(?:s|search)|flipkart\.com\/search)/i.test(u))return false;if(/amazon\.in\//i.test(u))return /[?&]tag=worthsy0d-21(?:&|$)/.test(u);if(/awin1\.com\/pclick\.php/i.test(u))return /[?&]a=3110404(?:&|$)/.test(u);return true;}
    function affiliate(u){u=String(u||'');return (/^https:\/\/www\.amazon\.in\//i.test(u)&&/[?&]tag=worthsy0d-21(?:&|$)/.test(u))||(/^https:\/\/www\.awin1\.com\/pclick\.php\?/i.test(u)&&/[?&]a=3110404(?:&|$)/.test(u));}
    function toEntries(x){var entries=[];if(x.link)entries.push({name:x.name,brand:x.brand,category:x.category,platform:x.platform,merchant:x.merchant,price:x.price,link:x.link});['platformLinks','affiliateLinks','links'].forEach(function(k){if(Array.isArray(x[k]))x[k].forEach(function(e){if(typeof e==='string')entries.push({name:x.name,platform:k,link:e});else if(e&&e.url)entries.push({name:x.name,platform:e.platform||e.merchant||k,merchant:e.merchant,price:e.price,link:e.url});else if(e&&e.link)entries.push({name:x.name,platform:e.platform||e.merchant||k,merchant:e.merchant,price:e.price,link:e.link});});});return entries;}
    var candidates=[];all.forEach(function(x){if(x&&normalise(x.name)===target)candidates=candidates.concat(toEntries(x));});
    candidates=candidates.concat(toEntries(product));
    var hits=candidates.filter(function(x){return x.link&&validLink(x.link);});
    hits=hits.filter(function(x,i,l){return l.findIndex(function(y){return y.link===x.link;})===i;});
    document.getElementById('wsy-ma-brand').textContent=product.brand||product.category||'';document.getElementById('wsy-ma-title').textContent=product.name||'Product';document.getElementById('wsy-ma-category').textContent=product.category||'';var v=document.getElementById('wsy-ma-visual'),im=imageOf(product);v.replaceChildren();if(im){var img=document.createElement('img');img.src=im;img.alt=product.name||'';img.onerror=function(){img.remove()};v.appendChild(img);}var rows=document.getElementById('wsy-multi-aff-rows');rows.replaceChildren();hits.forEach(function(x){var r=document.createElement('div');r.className='wsy-ma-row';var info=document.createElement('div'),b=document.createElement('strong'),sm=document.createElement('small'),a=document.createElement('a');b.textContent=platformName(x);sm.textContent=x.price||'Check retailer for current price';info.append(b,sm);a.href=x.link;a.target='_blank';a.rel='sponsored noopener noreferrer';a.textContent='SHOP NOW ↗';r.append(info,a);rows.append(r);});if(!hits.length){var e=document.createElement('div');e.className='wsy-ma-empty';e.textContent='No verified affiliate link is available for this product yet.';rows.append(e);}lastTrigger=trigger||document.activeElement;if(window.matchMedia&&window.matchMedia('(max-width:800px)').matches&&document.body.classList.contains('wm-open')){var btn=document.getElementById('wm-menu');if(btn)btn.click();else document.body.classList.remove('wm-open');}m.hidden=false;m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';m.querySelector('#wsy-multi-aff-close').focus();}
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
    var byName = all.find(function (product) {
      return product && product.link && normalise(product.name) === normalise(name);
    });
    if (byName) return byName;
    // Homepage card fallback: construct a minimal product only when its own URL
    // is a verified WORTHSY affiliate URL, preventing legacy modal competition.
    var cardUrl = card.getAttribute('data-href') || (card.querySelector('a[href]') && card.querySelector('a[href]').getAttribute('href')) || '';
    var validAmazon = /^https:\/\/www\.amazon\.in\//i.test(cardUrl) && /[?&]tag=worthsy0d-21(?:&|$)/.test(cardUrl);
    var validAwin = /^https:\/\/www\.awin1\.com\/pclick\.php\?/i.test(cardUrl) && /[?&]a=3110404(?:&|$)/.test(cardUrl);
    if (!name || (!validAmazon && !validAwin)) return null;
    var imgNode = card.querySelector('img:not(.pc-thumb)');
    return {name:name, brand:card.dataset.brand || '', category:'', link:cardUrl,
      images:imgNode && imgNode.src ? [imgNode.src] : [], platform:validAmazon?'amazon':'awin',
      merchant:validAmazon?'Amazon India':'Awin'};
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
      else { /* Never fall back to a non-verified direct/search link. */ }
    }).catch(function () {
      /* Never fall back to a non-verified direct/search link. */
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
