/* WORTHSY marketplace catalogue and platform sorter */
(function(){
'use strict';
var grid=document.getElementById('featuredGrid'),count=document.getElementById('productCount'),search=document.getElementById('productSearch'),status=document.getElementById('searchStatus'),clear=document.getElementById('clearSearch'),more=document.getElementById('shopLoadMore'),category=document.getElementById('shopCategory'),sort=document.getElementById('shopSort'),heading=document.getElementById('featuredHeading'),pageSize=24,limit=24,all=[],filtered=[];
if(!grid||!search)return;
var params=new URLSearchParams(location.search),initialQuery=params.get('q')||'',activePlatform=(params.get('platform')||'all').toLowerCase();
var platformNames={all:'All platforms',amazon:'Amazon',flipkart:'Flipkart',clickbank:'ClickBank',awin:'Awin',shopify:'Shopify'};
search.value=initialQuery;
document.querySelectorAll('.shop-subnav a[data-platform]').forEach(function(a){if(a.dataset.platform===activePlatform){a.setAttribute('aria-current','page');a.classList.add('is-active');}});
var sorterStyle=document.createElement('style');sorterStyle.textContent='.shop-subnav a.platform-filter-link.is-active{background:#111!important;color:#fff!important;text-decoration:none!important}.shop-subnav a.platform-filter-link{cursor:pointer}';document.head.appendChild(sorterStyle);
var esc=function(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
function validAffiliate(p){
 var platform=String(p.platform||'').toLowerCase(),url=String(p.link||p.amazonUrl||'');
 try{var u=new URL(url);if(platform==='amazon')return (u.hostname==='amazon.in'||u.hostname==='www.amazon.in')&&u.searchParams.get('tag')==='worthsy0d-21';if(platform==='awin')return /^(www\.)?awin1\.com$/i.test(u.hostname);return false;}catch(e){return false;}
}
function image(p){return Array.isArray(p.images)?(p.images.find(Boolean)||''):p.image||p.imageUrl||p.fallback_image||'';}
function asin(p){if(p.asin)return p.asin;var m=String(p.link||'').match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);return m?m[1]:'';}
function ident(p){return asin(p)||p.id||p.name;}
function affiliate(p){return p.link||p.amazonUrl||'';}
function categoryName(p){return p.category||'Everyday finds';}
function normalise(p){var platform=String(p.platform||'amazon').toLowerCase();return Object.assign({},p,{platform:platform,platformLabel:platformNames[platform]||platform,link:affiliate(p),images:p.images||[p.image||p.imageUrl||p.fallback_image||''],category:categoryName(p),asin:asin(p),brand:p.brand||''});}
function card(p){
 var id='wsy_'+ident(p),img=image(p),saved=window.worthsyWishlist&&window.worthsyWishlist.get?window.worthsyWishlist.get():[],yes=saved.some(function(x){return x.id===id;}),href='product.html?asin='+encodeURIComponent(ident(p)),merchant=p.merchant||p.platformLabel;
 return '<article class="product product-card"><a class="product-img" href="'+href+'">'+(img?'<img src="'+esc(img)+'" alt="'+esc(p.name)+'" loading="lazy" onerror="this.remove()">':'<span class="shop-image-fallback">W</span>')+'</a><div class="product-body"><span class="product-category-tag">'+esc(categoryName(p))+'</span><a class="product-name" href="'+href+'">'+esc(p.name)+'</a><p>'+esc(p.description||'Explore product details and availability.')+'</p><div class="product-bottom"><span class="merchant">'+esc(merchant)+'</span><div class="product-actions"><button type="button" class="btn-card-wishlist wsy-heart-wishlist'+(yes?' active is-saved':'')+'" data-wishlist-add data-wishlist-id="'+esc(id)+'" data-wishlist-name="'+esc(p.name)+'" data-wishlist-brand="'+esc(p.brand)+'" data-wishlist-image="'+esc(img)+'" data-wishlist-link="'+esc(p.link)+'" data-wishlist-platform="'+esc(p.platformLabel)+'" aria-label="'+(yes?'Remove from wishlist':'Add to wishlist')+'" aria-pressed="'+(yes?'true':'false')+'" title="'+(yes?'Remove from wishlist':'Add to wishlist')+'">'+(yes?'♥':'♡')+'</button><a class="btn-primary" href="'+href+'">VIEW PICK ↗</a></div></div><small class="affiliate-note">'+esc(p.platformLabel)+' affiliate link · paid link</small></div></article>';
}
function render(){
 var q=search.value.trim().toLowerCase(),cat=category?category.value:'',mode=sort?sort.value:'recommended';
 filtered=all.filter(function(p){var t=[p.name,p.description,p.brand,p.category,p.merchant].join(' ').toLowerCase();return(!q||t.includes(q))&&(!cat||categoryName(p)===cat)&&(activePlatform==='all'||p.platform===activePlatform);});
 if(mode==='name-asc')filtered.sort(function(a,b){return a.name.localeCompare(b.name);});
 if(mode==='newest')filtered.reverse();
 var shown=filtered.slice(0,limit);
 grid.innerHTML=shown.length?shown.map(card).join(''):'<div class="empty">No '+esc(platformNames[activePlatform]||'')+' products are currently listed in this WORTHSY catalogue.</div>';
 count.textContent='Showing '+shown.length+' of '+filtered.length+' picks';
 if(more)more.hidden=shown.length>=filtered.length;
 if(status)status.textContent='Showing WORTHSY products filtered by '+(platformNames[activePlatform]||'all platforms')+'. Choose a product to view its details and affiliate destination.';
 if(heading)heading.textContent=q?'Search results':cat||((platformNames[activePlatform]||'All platforms')+' PICKS');
}
function load(){
 grid.setAttribute('aria-busy','true');
 Promise.all([
 fetch('products.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():[];}).catch(function(){return [];}),
 fetch('clothing-products.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():[];}).catch(function(){return [];}),
 fetch('sneakerhead-products.json',{cache:'no-store'}).then(function(r){return r.ok?r.json():[];}).catch(function(){return [];})
 ]).then(function(lists){
 var shoes=Array.isArray(lists[2])?lists[2]:(lists[2]&&Array.isArray(lists[2].products)?lists[2].products:[]);
 var shoePicks=shoes.map(function(p){return Object.assign({},p,{platform:'amazon',link:p.amazonUrl||p.link,images:p.images||[p.imageUrl||p.image||''],category:p.category||'Sneakers'});});
 var seen={};
 all=lists.slice(0,2).flat().concat(shoePicks).filter(function(p){return p&&p.name&&validAffiliate(p);}).map(normalise).filter(function(p){var id=String(p.platform)+'_'+ident(p);if(seen[id])return false;seen[id]=1;return true;});
 if(category){Array.from(new Set(all.map(categoryName))).sort().forEach(function(c){var o=document.createElement('option');o.value=c;o.textContent=c;category.appendChild(o);});}
 window.WORTHSY_PRODUCTS=all;
 window.dispatchEvent(new CustomEvent('worthsy:products-ready',{detail:{products:all}}));
 grid.setAttribute('aria-busy','false');render();
 }).catch(function(){grid.innerHTML='<div class="empty">WORTHSY products are temporarily unavailable. Please refresh.</div>';});
}
search.addEventListener('input',function(){limit=pageSize;render();});
if(category)category.addEventListener('change',function(){limit=pageSize;render();});
if(sort)sort.addEventListener('change',function(){limit=pageSize;render();});
if(clear)clear.addEventListener('click',function(){search.value='';if(category)category.value='';limit=pageSize;render();});
if(more)more.addEventListener('click',function(){limit+=pageSize;render();});
load();
})();