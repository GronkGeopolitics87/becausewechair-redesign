# Changes for becausewechair.com (theme add-on)

Covers: chair sizes on Desk Chairs (7-12), one 2x zoom on product photos,
and the Easy-Assembly desk main photo / photo order.

Not covered by the add-on: new SitOnIt photos, new colors, grey desk base.
These are product data, so they are made in Shopify admin. `sitonit-images.csv`
lists the desk and Novo pictures by color (1600px, from SitOnIt's configurator).
- Desk: add Base Color "Grey" and tops "Grey Elm" and "Classic Linen".
- Novo: add fabrics Malibu Soot, Malibu Navy, Venice Sandstorm, Venice Mainstream.

Install on a theme copy, never the live theme:
1. Upload `bwc-changes.js` and every `bwc-*.jpg` as theme assets.
2. In `layout/theme.liquid`, just before `</body>`, add both lines:

```liquid
<script>window.BWC_ASSETS = {"bwc-chair-07.jpg": {{ "bwc-chair-07.jpg" | asset_url | json }}, "bwc-chair-08.jpg": {{ "bwc-chair-08.jpg" | asset_url | json }}, "bwc-chair-09.jpg": {{ "bwc-chair-09.jpg" | asset_url | json }}, "bwc-chair-10.jpg": {{ "bwc-chair-10.jpg" | asset_url | json }}, "bwc-chair-11.jpg": {{ "bwc-chair-11.jpg" | asset_url | json }}, "bwc-chair-12.jpg": {{ "bwc-chair-12.jpg" | asset_url | json }}, "bwc-desk-card.jpg": {{ "bwc-desk-card.jpg" | asset_url | json }}};</script>
<script src="{{ 'bwc-changes.js' | asset_url }}" defer></script>
```

3. Preview the Desk Chairs page and the desk product page.

Tested by injecting the script into the public site's pages in a local browser.
