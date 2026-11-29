# ohmshreecor.co.in

Website for Ohm Shree Corporation, Nadiad: spare parts for double roller Bajaj, Jadhao and National cotton ginning machines, since 1967.

Plain static site for GitHub Pages (custom domain in `CNAME`). No build step, no jQuery or Bootstrap.

## Publishing on GitHub Pages

1. Copy these files into the repository, replacing the old ones, and push to the `main` branch.
2. In the repository go to **Settings → Pages**: Source = *Deploy from a branch*, Branch = `main`, folder `/ (root)`.
3. Under **Custom domain** keep `ohmshreecor.co.in` and tick **Enforce HTTPS**.
4. At your domain registrar, point the domain to GitHub Pages: four `A` records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and a `CNAME` record for `www` to `ohm-shree-corporation.github.io`.

## Files

- `index.html`: the whole site (animated gin with clickable parts, parts shelf with filters, how to order, about, FAQ, contact)
- `assets/js/site.js`: machine animation, part picker and catalogue filter (no libraries)
- `assets/css/site.css`: all styles
- `assets/fonts/bricolage-var.woff2`: Bricolage Grotesque variable font, self-hosted (SIL Open Font License, see `OFL.txt`)
- `assets/img/parts/*.webp`: product photos, named by part for image search
- `assets/img/og-image.jpg`: preview image for WhatsApp, Facebook and LinkedIn link shares
- `sitemap.xml`, `robots.txt`, `site.webmanifest`, `404.html`

## Adding a new part

1. Save a square photo (at least 250 x 250 px, transparent or white background) as WebP in `assets/img/parts/`, named with the part, e.g. `roller-shaft.webp`.
2. In `index.html`, copy one `<li class="tag">` block on the parts shelf, then change `data-group`, the image path, `alt`, name, one-line description and the part name inside the WhatsApp link.
3. Add the image URL to `sitemap.xml` and update `<lastmod>`.

## SEO tasks to do outside the code

1. **Google Search Console**: add `https://ohmshreecor.co.in`, verify with a DNS TXT record, then submit `https://ohmshreecor.co.in/sitemap.xml` and request indexing of the home page.
2. **Bing Webmaster Tools**: import the site from Search Console and submit the same sitemap.
3. **Google Business Profile**: create or claim "Ohm Shree Corporation" in Nadiad, category "Machinery parts manufacturer" or "Industrial equipment supplier", website `https://ohmshreecor.co.in`, add opening hours and part photos. Keep the name, address and phone exactly the same as on the website.
4. **Listings**: put the same name, address, phone and website link on IndiaMART, TradeIndia, Justdial and Textile Infomedia.
5. **Reviews**: ask regular ginnery customers for Google reviews.
6. **Opening hours**: once known, add them to the site and the `LocalBusiness` structured data in `index.html`.
