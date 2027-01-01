# Website Redesign — QA and Release Checklist

This checklist applies to `website-redesign/index.html` on branch `website/redesign-2027`.

## Content

- [x] Business name is Seeing Hands 9 Massage By Blind.
- [x] Location is identified as Kampot, Cambodia.
- [x] Japanese Style Massage is listed at USD $7.50 per hour.
- [x] Foot Massage is listed at USD $10.00 per hour.
- [x] Added a dedicated bilingual Japanese Style Massage page with Shiatsu / Anma explanation, confirmed price and booking link.
- [x] Added a dedicated bilingual Foot Massage page with confirmed price and booking link.
- [x] Both service pages include a skip-to-main-content link, translated page heading, and a polite live announcement when the language changes.
- [x] Homepage service cards and navigation link to both dedicated service pages.
- [ ] Owner reviews and confirms the wording and actual techniques described on both service pages.
- [x] Daily opening hours are shown as 6:00 AM–11:00 PM.
- [x] Phone, WhatsApp, Telegram and Google Maps links are present.
- [x] Unconfirmed head, oil, Khmer and Thai massage services are not advertised.
- [x] Added bilingual Japanese massage explanation covering Shiatsu and Anma traditions.
- [x] Added cautious, evidence-informed wellbeing information with research limitations stated.
- [x] Added client safety screening guidance and links to primary research / health information.
- [ ] Owner confirms the English and Khmer wording, including the Japanese massage description and benefit claims.
- [ ] Owner confirms the address, opening hours, prices and every external business/social link.

## Accessibility

- [x] Semantic header, navigation, main and footer landmarks.
- [x] Skip-to-content link.
- [x] Keyboard-visible focus indicator.
- [x] Language toggle is a native button with an accessible name and pressed state.
- [x] Language changes update the document language.
- [x] Language change is announced through a polite live region for screen-reader users.
- [x] Reduced-motion preference is respected.
- [x] PWA install button has a text label and announces outcomes through the screen-reader status region.
- [x] Added a bilingual booking request form with programmatically associated labels and native required-field validation.
- [x] Booking form creates a WhatsApp message using the selected service, date, time, duration and optional note.
- [x] Booking form shows a bilingual live price summary for the selected service and duration and includes the calculated total in the WhatsApp request.
- [x] Added automated source checks for internal links across the homepage and both service pages, and the four one-hour / two-hour booking totals.
- [x] GitHub Actions checks inline JavaScript syntax on the homepage and both service detail pages, plus the service worker.
- [x] Fixed gallery caption language initialization so the language is read before it is used.
- [x] Added an automated regression check to prevent the gallery caption language from being used before initialization.
- [x] Booking form announces the WhatsApp handoff and states that booking details are not stored on the website.
- [x] Booking date cannot be earlier than the visitor's local current date; start-time limits respect the shop's closing time and selected duration.
- [x] Added native buttons to enable larger text and high-contrast display.
- [x] Accessibility control names update in English and Khmer and state changes are announced through the live status region.
- [ ] Test larger text and high-contrast controls with TalkBack, browser zoom and Android display settings; verify all content remains readable.
- [ ] Test booking form with TalkBack in Khmer and English and verify WhatsApp message content on Android.
- [x] Browser-specific installation instructions are available for Android, iOS/iPadOS and desktop.
- [x] Service worker registration is restricted to secure contexts.
- [x] Fixed navigation caching so each successful page response is cached under its own request URL and cannot overwrite the offline homepage.
- [x] Added a GitHub Actions regression check for the service-worker navigation cache behavior and v4 cache version.
- [ ] Test Android Chrome install prompt and home-screen launch.
- [ ] Test iOS Safari Add to Home Screen and icon appearance.
- [ ] Test Chrome / Edge desktop installation and standalone launch.
- [ ] Test offline homepage after one successful online visit and verify cached resources.
- [ ] Test every navigation and contact link with keyboard only.
- [ ] Test English and Khmer language changes with TalkBack on Android.
- [ ] Listen to the new Japanese massage section in both languages using TalkBack.
- [ ] Check Khmer speech pronunciation with the device's selected Khmer TTS voice.
- [ ] Check text zoom / large font and landscape orientation.

## Content research

- [x] Australian Government 2024 Shiatsu evidence review consulted.
- [x] Peer-reviewed Anma pilot study (PubMed) consulted.
- [x] Cancer Research UK Shiatsu overview and safety guidance consulted.
- [ ] Owner confirms that the Shiatsu / Anma descriptions accurately reflect the shop's actual session techniques.

## Media

- [x] Reviewed the generated repository photo contact sheet and selected eight original photos for the current gallery.
- [x] Download all eight full-resolution originals from `main` without modifying them.
- [x] Generate separate full-resolution JPEG derivative previews using restrained global adjustments only.
- [x] Review the before/after contact sheet for all eight images; the changes are subtle and preserve scene content.
- [ ] Inspect each derivative at full display size before approving it for the live gallery.
- [x] Generate eight full-resolution WebP derivatives in the development branch; originals remain unchanged in `main`.
- [x] Update the gallery to use same-origin WebP derivatives.
- [x] Add the eight WebP files to the PWA app-shell precache and bump the cache version to v2.
- [x] Added an enlarged native dialog for gallery photos with a caption and descriptive alternative text.
- [x] Gallery photo controls support touch, Enter and Space, and return keyboard focus to the selected photo when closed.
- [x] Gallery photo accessible names switch between Khmer and English.
- [x] Added previous and next photo buttons to the enlarged gallery dialog; navigation wraps between the first and last photo.
- [x] Current gallery caption and photo position are announced through a polite live region.
- [x] Gallery dialog supports Left/Right Arrow keyboard navigation in addition to the previous/next buttons; Escape closes the native dialog.
- [x] Gallery dialog has a bounded dynamic-viewport height, internal vertical scrolling and compact side-by-side navigation buttons for narrow screens.
- [x] Previous/next button names and their group label are localized in Khmer and English.
- [ ] Test previous/next navigation, caption announcements and focus handling with TalkBack on Android.
- [ ] Test enlarged photo dialog, close behavior and focus return with TalkBack and keyboard on Android/desktop.
- [ ] Inspect all WebP files at full display size and verify browser rendering, TalkBack, and offline behavior.
- [x] Use optimized same-origin WebP derivatives for faster loading and service-worker caching, while retaining originals and high-quality JPEG preview artifacts.
- [ ] Verify image loading and caching behavior in a browser and on a mobile device.
- [x] Existing official logo is reused without editing the original asset.
- [x] Compare the three historical ZIP archives internally.
- [x] Review the original-photo contact sheet and verify the selected eight gallery subjects and existing alt-text descriptions.
- [ ] Inspect every original and derivative at full display size before final image approval.
- [ ] Confirm the logo and all gallery images render on the preview page. (Static source references were checked; browser rendering is not yet verified.)
- [x] Corrected the gallery introduction so it accurately describes the eight subtly enhanced WebP copies and confirms that originals remain unchanged.
- [x] Labelled the gallery group using its translated heading so assistive technology can identify the image collection.

## Technical and SEO

- [x] Page title and meta description.
- [x] Canonical URL points to the current GitHub Pages site.
- [x] Open Graph title and description.
- [x] Schema.org MassageTherapist structured data.
- [x] Added separate structured service offers for Japanese Style Massage (USD 7.50) and Foot Massage (USD 10.00).
- [x] Added service area, Khmer/English languages, USD currency and known official social profile links to structured data.
- [x] Added sitemap.xml and robots.txt with a sitemap reference.
- [x] Added both dedicated service pages to sitemap.xml.
- [x] Added service-specific Schema.org Service data and canonical / social preview metadata to both service pages.
- [x] Added both service pages to the PWA app-shell cache and advanced the cache version to v4.
- [ ] Verify both service pages render correctly on desktop and mobile browsers.
- [x] Extended GitHub Actions validation to parse JSON-LD, verify both service prices, parse the XML sitemap and check robots.txt.
- [x] Internal navigation targets exist and IDs are unique in the current static check.
- [x] Post-WebP static source check: eight gallery images point to existing repository files and all eight are included in the service-worker precache.
- [x] Post-WebP static source check: no duplicate IDs, no missing internal anchor targets, no images missing alt text, and manifest JSON parses successfully.
- [x] Added a GitHub Actions source-validation workflow and confirmed successful runs `53066991191` and `53067022850`.
- [ ] Validate HTML with an HTML validator.
- [ ] Validate structured data with Google's Rich Results Test / Schema Markup Validator.
- [ ] Check external links and mobile rendering.
- [x] Web app manifest, app icon and service worker files are present.
- [ ] Confirm GitHub Pages preview configuration and PWA scope under `/seeinghands9massage/`.

## Release approval

- [ ] Owner approves the completed preview.
- [ ] Confirm a fresh backup exists before release.
- [ ] Review any publishing workflow's exact file operations.
- [ ] Deploy only after explicit approval.
- [ ] Verify the live website after deployment.

**Release rule:** Do not merge to `main`, replace the active homepage, or run a publishing workflow until the owner has approved the preview.
