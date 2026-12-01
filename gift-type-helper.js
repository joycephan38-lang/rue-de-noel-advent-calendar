/* Rue de Noël · gift type helper
   - picks the gift type for you from what you type in the Title
   - the gift type field is hidden: nobody has to choose it any more
   - when nothing matches, it uses "Big gift" */
(function(){
  var RULES=[
    [/sock/i,'socks'],
    [/shoe|hoka|clog|dansko|boot|sneaker|slipper|ugg/i,'boots'],
    [/oura|ring|necklace|jewel|charm|bracelet|earring|badge/i,'charms'],
    [/tumbler|bottle|owala|stanley|brumate|brümate|cup|water/i,'bottle'],
    [/scrub|hoodie|sweater|sweatshirt|pullover|jacket|cardigan/i,'sweater'],
    [/robe|pajama|pyjama|pj/i,'pajamas'],
    [/bag|tote|backpack|purse|wallet/i,'beltbag'],
    [/airpod|earbud|headphone|earplug|loop/i,'earbuds'],
    [/massage|theragun|spa|pedicure|manicure|facial|nail/i,'spa'],
    [/mask|sleep|pillow|blanket|throw/i,'blanket'],
    [/cream|lotion|skincare|serum|balm|mist|perfume|fragrance/i,'mist'],
    [/lip|blush|makeup|mascara|lipstick/i,'lipstick'],
    [/hair|dyson|airwrap|straightener|curler/i,'airwrap'],
    [/coffee|keurig|nespresso|starbucks|latte|espresso/i,'oolong'],
    [/matcha/i,'matcha'],[/boba|milk tea/i,'boba'],
    [/pen\b|pens|notebook|planner|journal|letter|card/i,'letter'],
    [/watch|apple|ipad|phone|charger|power bank|anker|tech/i,'earbuds'],
    [/camera|instax|polaroid/i,'camera'],
    [/trip|flight|getaway|travel|hotel|vacation/i,'plane'],
    [/dinner|date|restaurant|wine/i,'wine'],
    [/flower|bouquet|rose/i,'flowers'],
    [/lego/i,'orchid'],
    [/plush|teddy|stuffed/i,'bunny'],
    [/game|switch|playstation|xbox|controller/i,'controller'],
    [/music|vinyl|record|playlist|concert/i,'vinyl'],
    [/doordash|uber eats|gift card|voucher|coupon/i,'coupon'],
    [/hug|comfort/i,'teddy'],
    [/ice ?cream/i,'icecream']
  ];
  function guess(t){for(var i=0;i<RULES.length;i++)if(RULES[i][0].test(t))return RULES[i][1];return null}
  function has(sel,v){for(var i=0;i<sel.options.length;i++)if(sel.options[i].value===v)return true;return false}
  function set(sel,v){if(!has(sel,v))v='gift';if(!has(sel,v))return;sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}))}
  function hook(){
    document.querySelectorAll('#mkRows li').forEach(function(li){
      var t=li.querySelector('[data-k=t]'),s=li.querySelector('[data-k=i]');
      if(!t||!s||s.dataset.gt)return;s.dataset.gt='1';
      var lab=s.closest('label')||s.parentNode;lab.style.display='none';   /* the gift type picks itself */
      var auto=function(){var k=guess(t.value)||'gift';set(s,k)};
      t.addEventListener('input',auto);t.addEventListener('paste',function(){setTimeout(auto,0)});
    });
  }
  /* painted pages: the present tiles */
  var TILE=[
    [/sock|slipper/i,'blanket'],[/shoe|hoka|clog|dansko|sneaker|boot|ugg/i,'sneakers'],
    [/oura|ring|necklace|jewel|charm|bracelet|earring|badge/i,'necklace'],
    [/tumbler|bottle|owala|stanley|brumate|brümate|water/i,'bottle'],
    [/scrub|hoodie|sweater|sweatshirt|pullover|jacket|cardigan|robe|pajama/i,'hoodie'],
    [/bag|tote|backpack|purse/i,'beltbag'],[/wallet/i,'wallet'],
    [/headphone/i,'headphones'],[/airpod|earbud|earplug|loop/i,'earbuds'],
    [/theragun|massage gun|massager/i,'massager'],[/spa|pedicure|manicure|facial|massage|nail/i,'spa'],
    [/mask|sleep|pillow|blanket|throw/i,'blanket'],[/cologne/i,'cologne'],
    [/cream|lotion|skincare|serum|balm|mist|perfume|fragrance/i,'mist'],
    [/lip|lipstick|mascara/i,'lipstick'],[/blush|makeup/i,'blush'],[/hair|dyson|airwrap|straightener|curler/i,'hairtool'],
    [/coffee|keurig|nespresso|starbucks|latte|espresso/i,'coffee'],[/matcha|boba|tea/i,'matcha'],
    [/watch/i,'watch'],[/camera|instax|polaroid/i,'camera'],[/trip|flight|getaway|travel|hotel|vacation|date/i,'plane'],
    [/flower|bouquet|rose/i,'flowers'],[/lego|puzzle|hobby/i,'lego'],[/plush|teddy|stuffed/i,'plush'],
    [/game|switch|playstation|xbox|controller/i,'controller'],[/movie|projector|netflix/i,'projector'],
    [/gym|yoga|pilates|sport/i,'gymbag'],[/drink|wine|cocktail|shaker/i,'shaker'],[/alarm|sunrise|hatch/i,'sunrise'],
    [/pen\b|pens|notebook|planner|journal|letter|card/i,'letter'],[/gift card|doordash|uber eats|voucher/i,'heart']];
  function tiles(){
    var t=document.getElementById('shT'),grid=document.getElementById('tiles');
    if(!t||!grid||t.dataset.gt)return;t.dataset.gt='1';
    grid.style.display='none';var lbl=grid.previousElementSibling;if(lbl&&lbl.classList.contains('lbl'))lbl.style.display='none';
    var pk=document.getElementById('picked');if(pk)pk.style.display='none';
    var pick=function(k){var b=grid.querySelector('.tile[data-i="'+k+'"]');if(b&&b.getAttribute('aria-checked')!=='true')b.click()};
    var auto=function(){var k='gift';for(var i=0;i<TILE.length;i++)if(TILE[i][0].test(t.value)){k=TILE[i][1];break}pick(k)};
    t.addEventListener('input',auto);t.addEventListener('paste',function(){setTimeout(auto,0)});
  }
  hook();tiles();
  new MutationObserver(function(){hook();tiles()}).observe(document.body,{childList:true,subtree:true});
})();
