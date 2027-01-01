# Mubexo Digital

Portfolio website for Mubexo Digital: websites, web apps, custom software, CRM automations, business tools, digital products and interactive gifts.

- `index.html`: the whole site (one file, no build step)
- Service pages (`website-design.html`, `online-store.html` and others): one page per service for Google search
- Business pages (`clinic-website.html`, `restaurant-website.html`, `salon-website.html`, `school-website.html`, `property-dealer-website.html`): one page per type of business, with the same prices as the home page
- `assets/`: logo, WhatsApp profile photo and cover photo

## Editing

Prices, services, work samples and the WhatsApp number are in the `EDIT THESE` block near the bottom of `index.html`.

When a price changes, change it on the matching service page too (visible price, description and the `application/ld+json` line), and add any new page to `sitemap.xml`.

## Hosting

Served with GitHub Pages from the `main` branch, root folder.
