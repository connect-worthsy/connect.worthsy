/* WORTHSY Clothing catalogue — Amazon India affiliate picks. */
(function(){
 'use strict';
 var grid=document.getElementById('clothingGrid');
 var search=document.getElementById('clothingSearch');
 var sort=document.getElementById('clothingSort');
 var cats=document.getElementById('clothingCategories');
 var status=document.getElementById('clothingStatus');
 var count=document.getElementById('clothingCount');
 var modal=document.getElementById('clothingModal');
 var activeCategory='All';
 var all=[];
 var visible=[];
 var esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
 function affiliate(url){
  try{var u=new URL(url);if(u.hostname==='amazon.in'||u.hostname==='www.amazon.in'){u.searchParams.set('tag','worthsy0d-21');return u.toString();}}catch(e){}
  return url;
 }
 function renderCategories(){
  var names=['All'].concat(Array.from(new Set(all.map(function(p){return p.category;}))).sort());
  cats.innerHTML=names.map(function(name){return '<button type="button" class="clothing-cat'+(name===activeCategory?' active':'')+'" data-category="'+esc(name)+'">'+esc(name)+'</button>';}).join('');
 }
 function render(){
  var q=(search.value||'').trim().toLowerCase();
  visible=all.filter(function(p){
   var categoryMatch=activeCategory==='All'||p.category===activeCategory;
   var hay=[p.name,p.brand,p.category,p.description].join(' ').toLowerCase();
   return categoryMatch&&(!q||hay.indexOf(q)>-1);
  });
  var mode=sort.value;
  if(mode==='name')visible.sort(function(a,b){return a.name.localeCompare(b.name);});

  count.textContent=visible.length+' PICKS';
  status.textContent=q?'Results for “'+q+'”':activeCategory==='All'?'Curated Amazon India clothing':'Showing '+activeCategory;
  if(!visible.length){grid.innerHTML='<div class="clothing-empty">No clothing picks match that search. Try another category or keyword.</div>';return;}
  grid.innerHTML=visible.map(function(p,i){
   var img=(p.images&&p.images[0])||'';
   var id='wsy_'+String(p.asin||p.id||p.link||p.name);
   var saved=window.worthsyWishlist&&window.worthsyWishlist.get?window.worthsyWishlist.get():[];
   var inWishlist=saved.some(function(x){return x.id===id;});
   var link=affiliate(p.link);
   return '<article class="clothing-card" tabindex="0" role="group" data-index="'+i+'" aria-label="View '+esc(p.name)+'">'+
    '<div class="clothing-image">'+(img?'<img src="'+esc(img)+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.remove()">':'<span class="fallback">W</span>')+'</div>'+
    '<button type="button" class="btn-card-wishlist clothing-wishlist'+(inWishlist?' active is-saved':'')+'" data-wishlist-add data-wishlist-id="'+esc(id)+'" data-wishlist-name="'+esc(p.name)+'" data-wishlist-brand="'+esc(p.brand)+'" data-wishlist-price="" data-wishlist-image="'+esc(img)+'" data-wishlist-link="'+esc(link)+'" data-wishlist-platform="Amazon India" aria-label="'+(inWishlist?'Remove from wishlist':'Add to wishlist')+'" aria-pressed="'+(inWishlist?'true':'false')+'" title="'+(inWishlist?'Remove from wishlist':'Add to wishlist')+'">'+(inWishlist?'♥':'♡')+'</button>'+
    '<div class="clothing-info"><span class="clothing-brand">'+esc(p.brand)+'</span><span class="clothing-name">'+esc(p.name)+'</span><span class="clothing-category">'+esc(p.category)+'</span><span class="clothing-open">VIEW DETAILS ↗</span></div></article>';
  }).join('');
 }
 function openProduct(p){
  if(!p)return;
  var productKey=p.asin||p.id||p.name;
  window.location.href='product.html?asin='+encodeURIComponent(productKey);
  return;
  var img=(p.images&&p.images[0])||'';
  document.getElementById('clothingModalImage').src=img;
  document.getElementById('clothingModalImage').alt=p.name;
  document.getElementById('clothingModalBrand').textContent=p.brand+' · '+p.category;
  document.getElementById('clothingModalTitle').textContent=p.name;
  document.getElementById('clothingModalDescription').textContent=p.description||'Explore sizes, colours, product details and availability on Amazon India.';
  document.getElementById('clothingModalDetail').href='product.html?asin='+encodeURIComponent(p.asin||p.id||p.name);
  document.getElementById('clothingModalPrice').textContent='See current price on Amazon';
  document.getElementById('clothingModalBuy').href=affiliate(p.link);
  var wish=document.getElementById('clothingModalWishlist');
  if(wish){
   var wid='wsy_'+String(p.asin||p.id||p.link||p.name);
   var saved=window.worthsyWishlist&&window.worthsyWishlist.get?window.worthsyWishlist.get():[];
   wish.dataset.wishlistId=wid;
   wish.dataset.wishlistName=p.name||'Clothing pick';
   wish.dataset.wishlistBrand=p.brand||'WORTHSY';
   wish.dataset.wishlistPrice='';
   wish.dataset.wishlistImage=img;
   wish.dataset.wishlistLink=affiliate(p.link);
   wish.dataset.wishlistPlatform='Amazon India';
   wish.textContent=saved.some(function(x){return x.id===wid;})?'✓ In Wishlist':'♡ Add to Wishlist';
  }
  modal.classList.add('open');
  document.body.style.overflow='hidden';
 }
 function closeModal(){modal.classList.remove('open');document.body.style.overflow='';}
 cats.addEventListener('click',function(e){var b=e.target.closest('[data-category]');if(!b)return;activeCategory=b.getAttribute('data-category');renderCategories();render();});
 grid.addEventListener('click',function(e){if(e.target.closest('[data-wishlist-add]'))return;var card=e.target.closest('[data-index]');if(!card)return;openProduct(visible[Number(card.getAttribute('data-index'))]);});
 grid.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.matches('[data-index]')){e.preventDefault();openProduct(visible[Number(e.target.getAttribute('data-index'))]);}});
 search.addEventListener('input',render);
 sort.addEventListener('change',render);
 document.getElementById('clothingModalClose').addEventListener('click',closeModal);
 modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
 fetch('/clothing-products.json?v=20261203-fix1',{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(function(list){
  all=Array.isArray(list)?list.filter(function(p){return p&&p.name&&p.link&&p.link.indexOf('amazon.in')>-1&&p.link.indexOf('tag=worthsy0d-21')>-1;}):[];
  renderCategories();render();
 }).catch(function(err){console.error('WORTHSY clothing catalogue failed',err);status.textContent='Catalogue unavailable';grid.innerHTML='<div class="clothing-empty">We could not load the clothing catalogue. Please refresh in a moment.</div>';});
})();