/* ==========================================================================
   WORTHSY - SNEAKERHEAD VAULT ENGINE
   150-Silhouette Catalogue, Brand Filtering, Live Verification, & Modal
   ========================================================================== */
(function() {
  'use strict';

  const DATA_URL = '/sneakerhead-products.json?v=' + Date.now();
  const fallback = [{"brand":"Nike","name":"Nike Air Force 1 '07","model":"Air Force 1 '07","category":"Streetwear","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Dunk Low Retro","model":"Dunk Low Retro","category":"Retro runner","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Dunk Low Next Nature","model":"Dunk Low Next Nature","category":"Court","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Jordan 1 Low","model":"Air Jordan 1 Low","category":"Performance","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Jordan 1 Mid","model":"Air Jordan 1 Mid","category":"Streetwear","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Jordan 1 High OG","model":"Air Jordan 1 High OG","category":"Retro runner","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Jordan 4 Retro","model":"Air Jordan 4 Retro","category":"Court","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Jordan 3 Retro","model":"Air Jordan 3 Retro","category":"Performance","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Max 90","model":"Air Max 90","category":"Streetwear","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Max 95","model":"Air Max 95","category":"Retro runner","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Max 97","model":"Air Max 97","category":"Court","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Max DN","model":"Air Max DN","category":"Performance","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike P-6000","model":"P-6000","category":"Streetwear","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike V2K Run","model":"V2K Run","category":"Retro runner","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Cortez","model":"Cortez","category":"Court","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Killshot 2","model":"Killshot 2","category":"Performance","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Blazer Low '77","model":"Blazer Low '77","category":"Streetwear","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Blazer Mid '77","model":"Blazer Mid '77","category":"Retro runner","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Zoom Vomero 5","model":"Zoom Vomero 5","category":"Court","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Vomero 18","model":"Vomero 18","category":"Performance","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Pegasus 41","model":"Pegasus 41","category":"Streetwear","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike ReactX Infinity Run 4","model":"ReactX Infinity Run 4","category":"Retro runner","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Court Vision Low","model":"Court Vision Low","category":"Court","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Field General '82","model":"Field General '82","category":"Performance","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Nike","name":"Nike Air Max Plus","model":"Air Max Plus","category":"Streetwear","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Samba OG","model":"Samba OG","category":"Streetwear","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Samba ADV","model":"Samba ADV","category":"Retro runner","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Gazelle Indoor","model":"Gazelle Indoor","category":"Court","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Gazelle Bold","model":"Gazelle Bold","category":"Performance","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Gazelle 85","model":"Gazelle 85","category":"Streetwear","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Handball Spezial","model":"Handball Spezial","category":"Retro runner","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Campus 00s","model":"Campus 00s","category":"Court","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Campus 80s","model":"Campus 80s","category":"Performance","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas SL 72 RS","model":"SL 72 RS","category":"Streetwear","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Tokyo","model":"Tokyo","category":"Retro runner","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Taekwondo","model":"Taekwondo","category":"Court","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Superstar II","model":"Superstar II","category":"Performance","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Forum Low","model":"Forum Low","category":"Streetwear","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Rivalry Low","model":"Rivalry Low","category":"Retro runner","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Stan Smith","model":"Stan Smith","category":"Court","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Stan Smith Lux","model":"Stan Smith Lux","category":"Performance","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Spezial","model":"Spezial","category":"Streetwear","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Country OG","model":"Country OG","category":"Retro runner","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Adistar Cushion","model":"Adistar Cushion","category":"Court","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Ozweego","model":"Ozweego","category":"Performance","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Response CL","model":"Response CL","category":"Streetwear","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Niteball","model":"Niteball","category":"Retro runner","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas ZX 8000","model":"ZX 8000","category":"Court","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Ultraboost 5","model":"Ultraboost 5","category":"Performance","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"adidas","name":"adidas Supernova Rise","model":"Supernova Rise","category":"Streetwear","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 550","model":"550","category":"Streetwear","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 574 Core","model":"574 Core","category":"Retro runner","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 574 Legacy","model":"574 Legacy","category":"Court","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 530","model":"530","category":"Performance","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 2002R","model":"2002R","category":"Streetwear","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 1906R","model":"1906R","category":"Retro runner","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 9060","model":"9060","category":"Court","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 327","model":"327","category":"Performance","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 990v6","model":"990v6","category":"Streetwear","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 991v2","model":"991v2","category":"Retro runner","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 993","model":"993","category":"Court","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 998","model":"998","category":"Performance","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 1000","model":"1000","category":"Streetwear","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 1906U","model":"1906U","category":"Retro runner","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 740","model":"740","category":"Court","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 725","model":"725","category":"Performance","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 860v2","model":"860v2","category":"Streetwear","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 610","model":"610","category":"Retro runner","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 480","model":"480","category":"Court","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance RC42","model":"RC42","category":"Performance","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 471","model":"471","category":"Streetwear","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 1000 Made in USA","model":"1000 Made in USA","category":"Retro runner","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance Fresh Foam X 1080v14","model":"Fresh Foam X 1080v14","category":"Court","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance FuelCell Rebel v4","model":"FuelCell Rebel v4","category":"Performance","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"New Balance","name":"New Balance 2000","model":"2000","category":"Streetwear","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Speedcat OG","model":"Speedcat OG","category":"Streetwear","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Speedcat Ballet","model":"Speedcat Ballet","category":"Retro runner","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Palermo","model":"Palermo","category":"Court","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Suede Classic","model":"Suede Classic","category":"Performance","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Suede XL","model":"Suede XL","category":"Streetwear","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Easy Rider","model":"Easy Rider","category":"Retro runner","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Mostro","model":"Mostro","category":"Court","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma T7 Racer","model":"T7 Racer","category":"Performance","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Clyde","model":"Clyde","category":"Streetwear","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma RS-X","model":"RS-X","category":"Retro runner","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma RS-X Efekt","model":"RS-X Efekt","category":"Court","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Rider FV","model":"Rider FV","category":"Performance","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Blktop Rider","model":"Blktop Rider","category":"Streetwear","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Arizona","model":"Arizona","category":"Retro runner","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Slipstream","model":"Slipstream","category":"Court","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma CA Pro","model":"CA Pro","category":"Performance","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Caven 2.0","model":"Caven 2.0","category":"Streetwear","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Smashic","model":"Smashic","category":"Retro runner","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Court Classic","model":"Court Classic","category":"Court","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma R78","model":"R78","category":"Performance","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Future Rider","model":"Future Rider","category":"Streetwear","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Mirage Sport","model":"Mirage Sport","category":"Retro runner","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Deviate Nitro 3","model":"Deviate Nitro 3","category":"Court","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma Velocity Nitro 3","model":"Velocity Nitro 3","category":"Performance","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Puma","name":"Puma All-Pro Nitro","model":"All-Pro Nitro","category":"Streetwear","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66","model":"Mexico 66","category":"Lifestyle","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66 SD","model":"Mexico 66 SD","category":"Lifestyle","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66 Slip-On","model":"Mexico 66 Slip-On","category":"Lifestyle","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66 Paraty","model":"Mexico 66 Paraty","category":"Lifestyle","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66 Sabot","model":"Mexico 66 Sabot","category":"Lifestyle","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Mexico 66 Deluxe","model":"Mexico 66 Deluxe","category":"Lifestyle","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Serrano","model":"Serrano","category":"Lifestyle","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Serrano CL","model":"Serrano CL","category":"Lifestyle","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Delegation EX","model":"Delegation EX","category":"Lifestyle","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Delegation Chukai","model":"Delegation Chukai","category":"Lifestyle","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Tokuten","model":"Tokuten","category":"Lifestyle","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger GSM","model":"GSM","category":"Lifestyle","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger GSM SD","model":"GSM SD","category":"Lifestyle","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Ultimate 81","model":"Ultimate 81","category":"Lifestyle","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger California 78 EX","model":"California 78 EX","category":"Lifestyle","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Tiger Corsair","model":"Tiger Corsair","category":"Lifestyle","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Tai-Chi","model":"Tai-Chi","category":"Lifestyle","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Tai-Chi-Reb","model":"Tai-Chi-Reb","category":"Lifestyle","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger EDR 78","model":"EDR 78","category":"Lifestyle","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger New York","model":"New York","category":"Lifestyle","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Advanti","model":"Advanti","category":"Lifestyle","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Rebilac Runner","model":"Rebilac Runner","category":"Lifestyle","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger Rinkan Boot","model":"Rinkan Boot","category":"Lifestyle","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger MEXICO 66 TGRS","model":"MEXICO 66 TGRS","category":"Lifestyle","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Onitsuka Tiger","name":"Onitsuka Tiger MEXICO 66 SD VIN","model":"MEXICO 66 SD VIN","category":"Lifestyle","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star High Top","model":"Chuck Taylor All Star High Top","category":"Lifestyle","trendScore":100,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Low Top","model":"Chuck Taylor All Star Low Top","category":"Lifestyle","trendScore":99,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck 70 High Top","model":"Chuck 70 High Top","category":"Lifestyle","trendScore":98,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck 70 Low Top","model":"Chuck 70 Low Top","category":"Lifestyle","trendScore":97,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck 70 Plus","model":"Chuck 70 Plus","category":"Lifestyle","trendScore":96,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Run Star Hike","model":"Run Star Hike","category":"Lifestyle","trendScore":95,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Run Star Legacy CX","model":"Run Star Legacy CX","category":"Lifestyle","trendScore":94,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Run Star Motion","model":"Run Star Motion","category":"Lifestyle","trendScore":93,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Weapon Ox","model":"Weapon Ox","category":"Lifestyle","trendScore":92,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Weapon Mid","model":"Weapon Mid","category":"Lifestyle","trendScore":91,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse One Star Pro","model":"One Star Pro","category":"Lifestyle","trendScore":90,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse One Star Academy Pro","model":"One Star Academy Pro","category":"Lifestyle","trendScore":89,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse CONS Louie Lopez Pro 2","model":"CONS Louie Lopez Pro 2","category":"Lifestyle","trendScore":88,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse CONS AS-1 Pro","model":"CONS AS-1 Pro","category":"Lifestyle","trendScore":87,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Star Player 76","model":"Star Player 76","category":"Lifestyle","trendScore":86,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Pro Blaze Classic","model":"Pro Blaze Classic","category":"Lifestyle","trendScore":85,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Lift","model":"Chuck Taylor All Star Lift","category":"Lifestyle","trendScore":84,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Move","model":"Chuck Taylor All Star Move","category":"Lifestyle","trendScore":83,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Cruise","model":"Chuck Taylor All Star Cruise","category":"Lifestyle","trendScore":82,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck 70 De Luxe Heel","model":"Chuck 70 De Luxe Heel","category":"Lifestyle","trendScore":81,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck 70 AT-CX","model":"Chuck 70 AT-CX","category":"Lifestyle","trendScore":80,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Construct","model":"Chuck Taylor All Star Construct","category":"Lifestyle","trendScore":79,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Berkshire","model":"Chuck Taylor All Star Berkshire","category":"Lifestyle","trendScore":78,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Malden","model":"Chuck Taylor All Star Malden","category":"Lifestyle","trendScore":77,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"},{"brand":"Converse","name":"Converse Chuck Taylor All Star Street","model":"Chuck Taylor All Star Street","category":"Lifestyle","trendScore":76,"amazonUrl":"","imageUrl":"","price":"","verification":"pending"}]
;

  function hasApprovedAffiliateLink(p) {
    const a = String(p.amazonUrl || '');
    const w = String(p.awinUrl || p.affiliateUrl || '');
    return /^https:\/\/www\.amazon\.in\/(?:[A-Za-z0-9-]+\/)?dp\/[A-Z0-9]{10}\?tag=worthsy0d-21$/.test(a) ||
           (/^https:\/\/www\.awin1\.com\/pclick\.php\?/.test(w) && /[?&]a=3110404(?:&|$)/.test(w));
  }

  let products = fallback.slice();
  let visibleCount = 24;
  let lastFilterSignature = '';
  const brands = ['Nike', 'adidas', 'New Balance', 'Puma', 'Onitsuka Tiger', 'Converse'];
  const $ = id => document.getElementById(id);
  const IMG_DIR = '/sneaker-images/';
  const fileSlug = n => n.toLowerCase().replace(/&/g, ' and ').replace(/['’.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const imgSrc = p => p.imageUrl || (IMG_DIR + fileSlug(p.name) + '.jpg');

  function imgFail(img) {
    const p = img.parentElement;
    if (!img.dataset.proxyTried) {
      img.dataset.proxyTried = '1';
      const original = img.dataset.originalSrc || img.src;
      img.dataset.originalSrc = original;
      img.src = 'https://images.weserv.nl/?url=' + encodeURIComponent(original) + '&output=webp';
      return;
    }
    if (!img.dataset.extTried && /\.jpg(?:\?|$)/i.test(img.src)) {
      img.dataset.extTried = '1';
      img.src = img.src.replace(/\.jpg(?=\?|$)/i, '.png');
      return;
    }
    img.hidden = true;
    p.classList.add('image-unavailable');
    if (!p.querySelector('.image-error')) {
      const errSpan = document.createElement('span');
      errSpan.className = 'image-error';
      errSpan.style.cssText = 'font-family:var(--font-mono);font-size:10px;color:var(--muted);text-align:center;display:block;padding:1rem;';
      errSpan.textContent = 'PHOTO COMING SOON';
      p.appendChild(errSpan);
    }
  }
  window.imgFail = imgFail;

  const officialSearch = {
    'Nike': 'https://www.nike.com/in/w?q=',
    'adidas': 'https://www.adidas.co.in/search?q=',
    'New Balance': 'https://www.newbalance.in/search?q=',
    'Puma': 'https://in.puma.com/in/en/search?q=',
    'Onitsuka Tiger': 'https://www.onitsukatiger.com/in/en-in/search?q=',
    'Converse': 'https://www.converse.in/search?q='
  };

  const marketplaceSearch = [
    { name: 'Flipkart', base: 'https://www.flipkart.com/search?q=' },
    { name: 'Myntra', base: 'https://www.myntra.com/search?q=' },
    { name: 'AJIO', base: 'https://www.ajio.com/search/?text=' },
    { name: 'Tata CLiQ', base: 'https://www.tatacliq.com/search/?searchCategory=all&text=' },
    { name: 'Superkicks', base: 'https://www.superkicks.in/search?q=' }
  ];

  function searchLink(base, query) { return base + encodeURIComponent(query); }

  function storeList(p) {
    const a = String(p.amazonUrl || '');
    const w = String(p.awinUrl || p.affiliateUrl || '');
    const query = [p.brand, p.model || p.name].filter(Boolean).join(' ').trim();
    const list = [];
    const official = String(p.productUrl || p.normalUrl || p.officialUrl || '');

    if (/^https:\/\/(?:www\.)?(?:nike\.com|adidas\.co\.in|newbalance\.in|in\.puma\.com|onitsukatiger\.com|converse\.in)\//i.test(official)) {
      list.push({ name: 'Official brand store · Direct product', url: official, price: 'Standard product link', kind: 'normal' });
    } else if (officialSearch[p.brand]) {
      list.push({ name: 'Official brand store', url: searchLink(officialSearch[p.brand], query), price: 'Search this exact model', kind: 'normal', search: true });
    }

    marketplaceSearch.forEach(s => list.push({ name: s.name, url: searchLink(s.base, query), price: 'Search this exact model', kind: 'marketplace', search: true }));

    if (/^https:\/\/www\.amazon\.in\/(?:[A-Za-z0-9-]+\/)?dp\/[A-Z0-9]{10}\?tag=worthsy0d-21$/.test(a)) {
      list.unshift({ name: 'Amazon India · WORTHSY Official Affiliate', url: a, price: p.price || 'Verified Amazon Affiliate Link (worthsy0d-21)', kind: 'affiliate' });
    } else {
      list.unshift({ name: 'Amazon India · WORTHSY Affiliate Search', url: 'https://www.amazon.in/s?k=' + encodeURIComponent(query) + '&tag=worthsy0d-21', price: 'Search Amazon.in with WORTHSY tag', kind: 'affiliate', search: true });
    }

    if (/^https:\/\/www\.awin1\.com\/pclick\.php\?/.test(w) && /[?&]a=3110404(?:&|$)/.test(w)) {
      list.unshift({ name: 'Awin · WORTHSY Official Affiliate', url: w, price: p.price || 'Verified Awin Affiliate Link (3110404)', kind: 'affiliate' });
    }

    list.push({ name: 'Amazon Global (US)', url: 'https://www.amazon.com/s?k=' + encodeURIComponent(query), price: 'International availability', kind: 'marketplace', search: true });
    list.push({ name: 'Amazon UK', url: 'https://www.amazon.co.uk/s?k=' + encodeURIComponent(query), price: 'UK & Europe availability', kind: 'marketplace', search: true });
    list.push({ name: 'eBay Global', url: 'https://www.ebay.com/sch/i.html?_nkw=' + encodeURIComponent(query), price: 'Worldwide sneaker listings', kind: 'marketplace', search: true });
    return list;
  }

  function brandLogo(b) {
    const icons = {
      'Nike': { slug: 'nike', color: '111111', fallback: 'NIKE' },
      'adidas': { slug: 'adidas', color: '111111', fallback: 'adidas' },
      'New Balance': { slug: 'newbalance', color: 'CF0A2C', fallback: 'NB' },
      'Puma': { slug: 'puma', color: '181818', fallback: 'PUMA' }
    };
    if (b === 'Onitsuka Tiger') return '<span class="brand-wordmark" style="font-weight:800;font-size:11px;">ONITSUKA TIGER</span>';
    if (b === 'Converse') return '<span class="brand-wordmark" style="font-weight:800;font-size:11px;">★ CONVERSE</span>';
    const icon = icons[b];
    if (!icon) return '<span>' + b.toUpperCase() + '</span>';
    return '<img class="brand-logo-img" src="https://cdn.simpleicons.org/' + icon.slug + '/' + icon.color + '" alt="' + b + ' logo" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span hidden>' + icon.fallback + '</span>';
  }

  function initFilters() {
    const strip = $('brandStrip');
    if (strip) {
      strip.innerHTML = '<button type="button" class="brand-btn active" data-brand=""><span style="font-weight:900;font-size:14px;">ALL</span><span>ALL LABELS</span></button>' +
        brands.map(b => '<button type="button" class="brand-btn" data-brand="' + b + '"><span class="brand-logo">' + brandLogo(b) + '</span><span>' + b.toUpperCase() + '</span></button>').join('');
      strip.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const brand = btn.dataset.brand;
          if ($('brandFilter')) $('brandFilter').value = brand;
          strip.querySelectorAll('button').forEach(x => x.classList.toggle('active', x === btn));
          render();
        });
      });
    }

    if ($('brandFilter')) {
      $('brandFilter').innerHTML = '<option value="">All Brands</option>' + brands.map(b => '<option value="' + b + '">' + b + '</option>').join('');
    }
  }

  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  function render() {
    let list = products.slice();
    const q = ($('search') ? $('search').value : '').trim().toLowerCase();
    const brand = $('brandFilter') ? $('brandFilter').value : '';
    const type = $('typeFilter') ? $('typeFilter').value : '';
    const sort = $('sort') ? $('sort').value : 'trending';

    const filterKey = [q, brand, type, sort].join('\u001f');
    if (filterKey !== lastFilterSignature) { lastFilterSignature = filterKey; visibleCount = 24; }

    list = list.filter(p => (!brand || p.brand.toLowerCase() === brand.toLowerCase()) && (!type || p.category === type) && (!q || (p.name + ' ' + p.brand + ' ' + p.category).toLowerCase().includes(q)));

    if (sort === 'az') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (sort === 'brand') list.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
    else list.sort((a, b) => (b.trendScore || 0) - (a.trendScore || 0));

    const liveCount = list.filter(hasApprovedAffiliateLink).length;
    const shown = Math.min(visibleCount, list.length);

    if ($('resultCount')) $('resultCount').textContent = list.length ? (shown === list.length ? 'Showing all ' + list.length + ' models' : 'Showing ' + shown + ' of ' + list.length + ' models') : '0 models';
    if ($('countLabel')) $('countLabel').textContent = list.length + ' MODELS · ' + liveCount + ' LIVE LINKS';

    const visible = list.slice(0, visibleCount);
    const grid = $('productGrid');
    if (grid) {
      grid.innerHTML = visible.length ? visible.map(p => {
        const live = hasApprovedAffiliateLink(p);
        const name = esc(p.name);
        const brandName = esc(p.brand);
        const img = esc(imgSrc(p));
        const index = products.indexOf(p);
        const affLink = p.amazonUrl || ('https://www.amazon.in/s?k=' + encodeURIComponent(p.name) + '&tag=worthsy0d-21');

        return '<article class="card" tabindex="0" role="button" data-product-index="' + index + '" aria-label="Compare offers for ' + name + '">' +
          '<div class="card-media">' +
          '<span class="card-tag ' + (live ? 'card-tag-live' : 'card-tag-discovery') + '">' + (live ? 'AFFILIATE LIVE' : 'DISCOVERY PICK') + '</span>' +
          '<img src="' + img + '" alt="' + name + '" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="window.imgFail(this)">' +
          '</div>' +
          '<div class="card-info">' +
          '<div class="brand-name">' + brandName + '</div>' +
          '<h3>' + name + '</h3>' +
          '<div class="card-type">' + esc(p.category || 'Sneakers') + '</div>' +
          '<div class="card-foot" style="display:flex; justify-content:space-between; align-items:center;">' +
          '<button type="button" class="btn-card-wishlist" data-wishlist-add data-wishlist-id="snk_' + esc(p.name) + '" data-wishlist-name="' + name + '" data-wishlist-brand="' + brandName + '" data-wishlist-image="' + img + '" data-wishlist-link="' + esc(affLink) + '" data-wishlist-platform="' + (live ? 'Amazon India' : 'Amazon Search') + '">' +
          '♡ Wishlist' +
          '</button>' +
          '<span class="pending" style="cursor:pointer;">Compare Stores ↗</span>' +
          '</div>' +
          '</div>' +
          '</article>';
      }).join('') : '<div class="empty" style="grid-column:1/-1; padding:3rem; text-align:center; font-family:var(--font-mono); font-size:12px; color:var(--muted);">No sneakers match these filters. Try another search.</div>';

      // Update wishlist active states
      if (window.worthsyWishlist && window.worthsyWishlist.get) {
        const saved = window.worthsyWishlist.get();
        grid.querySelectorAll('[data-wishlist-id]').forEach(btn => {
          const isIn = saved.some(x => x.id === btn.dataset.wishlistId);
          btn.classList.toggle('active', isIn);
          btn.textContent = isIn ? '✓ In Wishlist' : '♡ Wishlist';
        });
      }
    }

    const more = $('loadMoreSneakers');
    if (more) {
      more.hidden = shown >= list.length;
      more.textContent = 'LOAD ' + Math.min(24, list.length - shown) + ' MORE PAIRS · ' + (list.length - shown) + ' LEFT';
    }
  }

  function openProduct(p) {
    if (!p) return;
    const modal = $('sneakerModal');
    if ($('modalBrand')) $('modalBrand').textContent = p.brand;
    if ($('modalName')) $('modalName').textContent = p.name;
    if ($('modalCategory')) $('modalCategory').textContent = p.category || 'Sneakers';
    const visual = $('modalVisual');
    if (visual) {
      visual.innerHTML = '';
      const img = document.createElement('img');
      img.src = imgSrc(p);
      img.alt = p.name;
      img.referrerPolicy = 'no-referrer';
      img.onerror = () => {
        visual.innerHTML = '<span style="font-family:var(--font-mono);font-size:12px;color:var(--muted);">PHOTO COMING SOON</span>';
      };
      visual.appendChild(img);
    }
    const stores = storeList(p);
    const retailerList = $('retailerList');
    if (retailerList) {
      retailerList.innerHTML = stores.map(s => {
        return '<div class="retailer-row">' +
          '<div>' +
          '<strong>' + esc(s.name) + '</strong>' +
          '<small>' + esc(s.price || (s.search ? 'Search this model' : 'Price not verified')) + '</small>' +
          '</div>' +
          (s.url ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer' + (s.kind === 'affiliate' ? ' sponsored' : '') + '">' + (s.kind === 'normal' ? (s.search ? 'SEARCH OFFICIAL ↗' : 'OPEN PRODUCT ↗') : s.kind === 'affiliate' ? 'SHOP VIA WORTHSY ↗' : 'COMPARE ↗') + '</a>' : '<span style="font-family:var(--font-mono);font-size:11px;color:var(--muted);">Not available yet</span>') +
          '</div>';
      }).join('');
    }
    if (modal) {
      modal.hidden = false;
      modal.style.display = 'flex';
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if ($('modalClose')) $('modalClose').focus();
    }
  }

  function closeProduct() {
    const m = $('sneakerModal');
    if (m) {
      m.hidden = true;
      m.style.display = 'none';
      m.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  }

  // Bind clicks
  if ($('productGrid')) {
    $('productGrid').addEventListener('click', e => {
      if (e.target.closest('[data-wishlist-add]')) return;
      const card = e.target.closest('[data-product-index]');
      if (card) openProduct(products[Number(card.dataset.productIndex)]);
    });
    $('productGrid').addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-product-index]')) {
        e.preventDefault();
        openProduct(products[Number(e.target.dataset.productIndex)]);
      }
    });
  }

  if ($('loadMoreSneakers')) $('loadMoreSneakers').addEventListener('click', () => { visibleCount += 24; render(); });
  if ($('modalClose')) $('modalClose').addEventListener('click', closeProduct);
  if ($('sneakerModal')) $('sneakerModal').addEventListener('click', e => { if (e.target === $('sneakerModal')) closeProduct(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('sneakerModal') && !$('sneakerModal').hidden) closeProduct(); });

  if ($('search')) $('search').addEventListener('input', render);
  if ($('brandFilter')) $('brandFilter').addEventListener('change', () => {
    const b = $('brandFilter').value;
    const strip = $('brandStrip');
    if (strip) strip.querySelectorAll('button').forEach(x => x.classList.toggle('active', x.dataset.brand === b));
    render();
  });
  if ($('typeFilter')) $('typeFilter').addEventListener('change', render);
  if ($('sort')) $('sort').addEventListener('change', render);

  // Initialize
  initFilters();
  render();

  // Async load latest JSON
  fetch(DATA_URL, { cache: 'no-store' })
    .then(r => { if (!r.ok) throw new Error('Status: ' + r.status); return r.json(); })
    .then(d => {
      if (d && Array.isArray(d.products)) {
        products = d.products.filter(p => p && p.brand && p.name);
        render();
      }
    })
    .catch(err => {
      console.warn('Using embedded fallback sneaker catalogue:', err);
    });

  // Amazon Link Converter — resolve links through the WORTHSY Supabase backend.
  const aUrl = $('worthsy-amazon-url');
  const aBtn = $('worthsy-amazon-convert');
  const aAff = $('worthsy-amazon-affiliate');
  const aStatus = $('worthsy-amazon-status');
  const aResult = $('worthsy-amazon-result');
  const aCopy = $('worthsy-amazon-copy');
  const SUPABASE_FUNCTIONS = 'https://aipooedxncqslcrxfyyv.supabase.co/functions/v1';

  if (aBtn && aUrl) {
    aBtn.addEventListener('click', async () => {
      const inputUrl = aUrl.value.trim();
      if (aStatus) aStatus.textContent = '';
      if (aResult) aResult.style.display = 'none';
      if (!inputUrl) {
        if (aStatus) aStatus.textContent = 'Please paste an Amazon India product link.';
        aUrl.focus();
        return;
      }
      aBtn.disabled = true;
      aBtn.textContent = 'PROCESSING…';
      if (aStatus) aStatus.textContent = 'Resolving your Amazon product link securely…';
      try {
        const response = await fetch(SUPABASE_FUNCTIONS + '/amazon-link-converter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: inputUrl })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok || !data.ok || !data.asin) throw new Error(data.error || 'Could not resolve this Amazon product link.');
        const affiliateUrl = data.affiliateUrl || ('https://www.amazon.in/dp/' + data.asin + '?tag=worthsy0d-21');
        if (aAff) aAff.value = affiliateUrl;
        if (aResult) aResult.style.display = 'flex';

        let indexed = false;
        if (data.productName) {
          try {
            const pub = await fetch(SUPABASE_FUNCTIONS + '/submit-amazon-product', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ url: inputUrl, asin: data.asin, title: data.productName })
            });
            const pubData = await pub.json().catch(() => ({}));
            indexed = pub.ok && pubData.ok;
          } catch (_) {}
        }
        if (aStatus) aStatus.textContent = indexed
          ? 'Success! Affiliate link generated and product submitted to the WORTHSY catalogue.'
          : 'Affiliate link generated. Catalogue indexing could not be confirmed; you can copy the link.';
      } catch (error) {
        if (aStatus) aStatus.textContent = error.message || 'Converter temporarily unavailable. Please try again.';
      } finally {
        aBtn.disabled = false;
        aBtn.textContent = 'Convert & Submit';
      }
    });
    aUrl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); aBtn.click(); } });
    aUrl.addEventListener('input', () => { if (aStatus) aStatus.textContent = ''; if (aResult) aResult.style.display = 'none'; });
  }
  if (aCopy && aAff) {
    aCopy.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(aAff.value);
        else { aAff.focus(); aAff.select(); if (!document.execCommand('copy')) throw new Error('Copy failed'); }
        aCopy.textContent = 'Copied!';
        setTimeout(() => { aCopy.textContent = 'Copy Link'; }, 2000);
      } catch (_) { if (aStatus) aStatus.textContent = 'Select the generated link and copy it manually.'; }
    });
  }

  // Handle URL deep-link to product or brand
  const params = new URLSearchParams(window.location.search);
  const reqBrand = params.get('brand');
  if (reqBrand && brands.some(b => b.toLowerCase() === reqBrand.toLowerCase())) {
    const match = brands.find(b => b.toLowerCase() === reqBrand.toLowerCase());
    if ($('brandFilter')) $('brandFilter').value = match;
    const strip = $('brandStrip');
    if (strip) strip.querySelectorAll('button').forEach(x => x.classList.toggle('active', x.dataset.brand === match));
    render();
  }
  const reqProd = params.get('product');
  if (reqProd) {
    const p = products.find(x => x.name.toLowerCase() === reqProd.toLowerCase());
    if (p) setTimeout(() => openProduct(p), 150);
  }
})();