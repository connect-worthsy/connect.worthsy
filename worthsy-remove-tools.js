/* WORTHSY: remove compare and cart UI while preserving wishlist controls site-wide. */
(function(){
 if(window.__wsyRemoveCompareAndCart)return;
 window.__wsyRemoveCompareAndCart=true;
 var selectors=[
  'a[href*="compare.html"]','[data-cmp]','[data-open-affiliate-compare]',
  '.product-compare','.compare-button','.compare-btn',
  'button[aria-label*="compare" i]','button[title*="compare" i]',
  '.wst-cartbtn','#wst-cart','.wst-cart','.cart-button','.cart-btn','[data-cart]',
  'button[aria-label*="cart" i]','button[title*="cart" i]'
 ];
 function clean(){selectors.forEach(function(selector){document.querySelectorAll(selector).forEach(function(el){el.remove();});});}
 clean();
 document.addEventListener('DOMContentLoaded',clean);
 new MutationObserver(clean).observe(document.documentElement,{childList:true,subtree:true});
})();
