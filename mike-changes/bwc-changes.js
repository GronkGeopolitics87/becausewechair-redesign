/* Because We Chair changes. Upload as a theme asset with the bwc-*.jpg files, then add before </body> in theme.liquid:
   <script src="{{ 'bwc-changes.js' | asset_url }}" defer></script> */
(function ($) {
  var ZOOM = 2; // same zoom on every photo: 2x the size shown on the page
  var base = document.currentScript.src.replace(/bwc-changes\.js.*$/, '');
  var CHAIRS = {
    "affordable-8-color-desk-chair": "bwc-chair-07.jpg",
    "all-mesh-fully-adjustable-ergo-desk-chair": "bwc-chair-08.jpg",
    "collections-popular-ergonomic-items-products-merak®-modern-midback-desk-chair": "bwc-chair-09.jpg",
    "merak®-chrome-highback-desk-chair": "bwc-chair-10.jpg",
    "baseline-adjustable-desk-chair": "bwc-chair-11.jpg",
    "modern-contemporary-upscale-chair": "bwc-chair-12.jpg"
};
  var RATIOS = {"bwc-chair-07.jpg": 1.3193, "bwc-chair-08.jpg": 1.3205, "bwc-chair-09.jpg": 1.32, "bwc-chair-10.jpg": 1.3203, "bwc-chair-11.jpg": 1.3201, "bwc-chair-12.jpg": 1.3198, "bwc-desk-card.jpg": 1.0}; // height / width
  var DESK = 'easy-assembly-height-adjustable-desk';
  CHAIRS[DESK] = 'bwc-desk-card.jpg';

  function swap(img, url, ratio) {
    img.classList.remove('lazyload', 'lazyloading', 'lazyloaded', 'lazyautosizes');
    ['srcset', 'data-srcset', 'data-src', 'data-widths', 'sizes'].forEach(function (a) { img.removeAttribute(a); });
    img.src = url;
    var box = img.parentElement;
    if (box && box.style.paddingTop) box.style.paddingTop = (ratio * 100) + '%';
  }

  // Product cards (collection, home and search pages), matched by the product they link to
  $('a[href*="/products/"]').each(function () {
    var handle = decodeURIComponent(this.getAttribute('href').split('/products/')[1].split(/[?#]/)[0]);
    var file = CHAIRS[handle];
    if (!file) return;
    $(this).find('img').not('noscript img').first().each(function () {
      swap(this, base + file, RATIOS[file]);
    });
  });

  // One zoom depth for every product photo
  var zoom = $.fn.zoom;
  if (zoom) $.fn.zoom = function (options) {
    return this.each(function () {
      var el = $(this), probe = new Image();
      probe.onload = function () {
        var shown = el.outerWidth() || el.parent().width();
        zoom.call(el, $.extend({}, options, { magnify: ZOOM * shown / probe.width }));
      };
      probe.src = options.url;
    });
  };

  // The theme can set up zoom before this file runs, so set it up again
  if (zoom) $(window).on('load', function () {
    $('.product__image-wrapper.image-zoom').each(function () {
      var url = $(this).find('img').attr('data-zoom');
      if (url) $(this).trigger('zoom.destroy').zoom({ url: url });
    });
  });

  // Desk page: new main photo, lifestyle photo moved down with the other in-use photos
  if (location.pathname.indexOf(DESK) !== -1) $(function () {
    var thumbs = $('#productThumbs-product-template a.product-photo-thumb');
    var main = thumbs.filter(function () { return /\/H3280(_1024x1024@2x)?\.jpg/.test(this.href); });
    var person = thumbs.filter('[href*="Switchbackbambooscne"]');
    var logo = thumbs.filter('[href*="GreenguardLogo"]');
    if (!main.length || !person.length) return;
    var item = function (a) { return a.parent('li').length ? a.parent() : a; };
    if (logo.length) item(person).insertBefore(item(logo));
    else item(person).appendTo(item(main).parent());
    item(main).prependTo(item(main).parent());
    if (!/[?&]variant=/.test(location.search)) main.trigger('click');
  });
})(window.jQuery);
