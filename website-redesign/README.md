# Seeing Hands 9 Website Redesign

This branch is a safe development workspace for a bilingual, mobile-first website redesign.

See [the initial audit](../REDESIGN-AUDIT.md) for repository findings, preservation safeguards, and content rules.

## Proposed redesign scope

1. English and Khmer language toggle.
2. Accurate service list and prices.
3. Clear daily opening hours.
4. Accessible WhatsApp and Telegram contact/booking actions.
5. Google Maps directions and verified business location.
6. Photo gallery using existing repository assets.
7. Evidence-informed Japanese massage information (Shiatsu and Anma), benefits, safety notes and research links.
8. Search metadata and LocalBusiness structured data.
9. Installable Progressive Web App (PWA), home-screen / desktop installation guidance, and offline homepage support.
10. Responsive layout, keyboard support, and TalkBack testing.
11. XML sitemap and robots.txt for search-engine discovery.
12. Expanded Schema.org business data with service-specific USD offers, service area, languages and verified social profiles.
13. Automated validation of structured data, sitemap XML and robots.txt.
14. Accessible bilingual booking request form that prepares a WhatsApp message from the selected service, date, time, duration and optional note. The website does not store booking details.
15. Accessibility display controls for larger text and a high-contrast presentation, with screen-reader labels and live status announcements in English and Khmer.
16. Gallery photos can be opened in an enlarged native dialog using touch, Enter or Space; closing the dialog returns keyboard focus to the selected photo.
17. The enlarged gallery viewer includes previous/next photo controls, wraps at the ends, announces the current caption and position, and localizes navigation labels.
18. The gallery viewer also supports Left/Right Arrow keys for photo navigation; Escape closes the native dialog.
19. The enlarged viewer is constrained to the dynamic viewport, scrolls internally when needed, and keeps previous/next controls side by side.
20. Dedicated bilingual service detail pages explain Japanese Style Massage (Shiatsu / Anma) and Foot Massage, show confirmed prices, include booking links and service-specific structured data.
21. The two service detail pages are linked from the homepage service cards and navigation, included in the XML sitemap, and precached by the updated PWA service worker (v4), which caches each navigation under its own URL.
22. The homepage booking request form displays a bilingual live price summary based on the selected service and session duration, and includes the total price in the WhatsApp request. This is an estimate based on published hourly rates; availability is confirmed by the shop through WhatsApp.
23. GitHub Actions includes a static check for relative internal links across the homepage and both service pages, plus the four published one-hour / two-hour booking totals.
24. GitHub Actions checks that the gallery caption language is initialized before it is read, preventing a runtime error when opening an enlarged photo.
25. Both dedicated service pages include skip navigation, Khmer/English page-heading translation, and a screen-reader live announcement for language changes; automated checks cover these features.
26. GitHub Actions runs JavaScript syntax checks for the homepage, both service pages, and the service worker (excluding JSON-LD data blocks).
27. The PWA service worker caches each successful navigation under its own request URL, so visiting a service page cannot overwrite the offline homepage cache; the cache version is v4 and the workflow checks this behavior.

The live site is not changed by work on this branch.
## Installable website (PWA)

The redesign includes a web app manifest, a scalable app icon, an install button with browser-specific instructions, and a service worker.

- Android Chrome and supported desktop browsers can offer an install prompt.
- iPhone and iPad users can use Safari's Share menu and choose Add to Home Screen.
- The service worker precaches the homepage shell, both service pages, logo, app icon, manifest and eight optimized gallery WebP images for a basic offline opening experience after a successful service-worker installation. Successful page navigations are cached under their own URLs.
- WhatsApp, Telegram, maps and other external links still need an internet connection.
- Installation and offline behavior require HTTPS (GitHub Pages provides HTTPS).
- Browser support and the final install experience must be tested on real devices before release.
