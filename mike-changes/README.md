# Changes for becausewechair.com (theme add-on)

Covers: matching chair card pictures (all 13) with names and prices in line,
one 2x zoom on product photos, the Easy-Assembly desk main photo / photo order,
and color chips with A-Z color lists on the desk and Novo chair pages.

Not covered by the add-on: new SitOnIt photos, new colors, grey desk base.
These are product data, so they are made in Shopify admin. `sitonit-images.csv`
lists the desk and Novo pictures by color (1600px, from SitOnIt's configurator).
- Desk: add Base Color "Grey" and tops "Grey Elm" and "Classic Linen".
- Novo: add fabrics Malibu Soot, Malibu Navy, Venice Sandstorm, Venice Mainstream.

Install on a theme copy, never the live theme:
1. Upload `bwc-changes.js` and every `bwc-*.jpg` as theme assets.
2. In `layout/theme.liquid`, just before `</body>`, add both lines:

```liquid
<script>window.BWC_ASSETS = {"bwc-card-01.jpg": {{ "bwc-card-01.jpg" | asset_url | json }}, "bwc-card-02.jpg": {{ "bwc-card-02.jpg" | asset_url | json }}, "bwc-card-03.jpg": {{ "bwc-card-03.jpg" | asset_url | json }}, "bwc-card-04.jpg": {{ "bwc-card-04.jpg" | asset_url | json }}, "bwc-card-05.jpg": {{ "bwc-card-05.jpg" | asset_url | json }}, "bwc-card-06.jpg": {{ "bwc-card-06.jpg" | asset_url | json }}, "bwc-card-07.jpg": {{ "bwc-card-07.jpg" | asset_url | json }}, "bwc-card-08.jpg": {{ "bwc-card-08.jpg" | asset_url | json }}, "bwc-card-09.jpg": {{ "bwc-card-09.jpg" | asset_url | json }}, "bwc-card-10.jpg": {{ "bwc-card-10.jpg" | asset_url | json }}, "bwc-card-11.jpg": {{ "bwc-card-11.jpg" | asset_url | json }}, "bwc-card-12.jpg": {{ "bwc-card-12.jpg" | asset_url | json }}, "bwc-card-13.jpg": {{ "bwc-card-13.jpg" | asset_url | json }}, "bwc-desk-card.jpg": {{ "bwc-desk-card.jpg" | asset_url | json }}};</script>
<script src="{{ 'bwc-changes.js' | asset_url }}" defer></script>
```

3. Preview the Desk Chairs page and the desk product page.

Tested by injecting the script into the public site's pages in a local browser.
