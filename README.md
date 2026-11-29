# ohmshreecor.co.in

Website for Ohm Shree Corporation, Nadiad: spare parts for Bajaj and Jadhao double roller cotton ginning machines, since 1967.

Plain static site hosted on GitHub Pages (custom domain in `CNAME`). No build step, no jQuery or Bootstrap.

## Files

- `index.html`: the whole site (hero with WhatsApp enquiry form, parts catalogue, how to order, about, FAQ, contact)
- `assets/css/site.css`: all styles
- `assets/fonts/archivo-var.woff2`: Archivo variable font, self-hosted (SIL Open Font License, see `OFL.txt`)
- `assets/img/parts/*.webp`: product photos, named by part for image search
- `assets/img/hero/*`: parts wall photo in three sizes
- `assets/img/og-image.jpg`: preview image for WhatsApp, Facebook and LinkedIn link shares
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `404.html`

## Adding a new part

1. Save a square photo (at least 250 x 250 px, transparent or white background) as WebP in `assets/img/parts/`, named with the part, e.g. `roller-shaft.webp`.
2. In `index.html`, copy one `<li class="part">` block inside the right group, then change the image path, `alt`, name, one-line description and the part name inside the WhatsApp link.
3. Add the image URL to `sitemap.xml` and update `<lastmod>`.

## SEO tasks to do outside the code

1. **Google Search Console**: add `https://ohmshreecor.co.in`, verify with a DNS TXT record, then submit `https://ohmshreecor.co.in/sitemap.xml` and request indexing of the home page.
2. **Bing Webmaster Tools**: import the site from Search Console and submit the same sitemap.
3. **Google Business Profile**: create or claim "Ohm Shree Corporation" in Nadiad, category "Machinery parts manufacturer" or "Industrial equipment supplier", website `https://ohmshreecor.co.in`, add opening hours and part photos. Keep the name, address and phone exactly the same as on the website.
4. **Listings**: put the same name, address, phone and website link on IndiaMART, TradeIndia, Justdial and Textile Infomedia.
5. **Reviews**: ask regular ginnery customers for Google reviews.
6. **Opening hours**: once known, add them to the site and the `LocalBusiness` structured data in `index.html`.
