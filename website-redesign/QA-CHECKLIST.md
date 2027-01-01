# Website Redesign — QA and Release Checklist

This checklist applies to `website-redesign/index.html` on branch `website/redesign-2027`.

## Content

- [x] Business name is Seeing Hands 9 Massage By Blind.
- [x] Location is identified as Kampot, Cambodia.
- [x] Japanese Style Massage is listed at USD $7.50 per hour.
- [x] Foot Massage is listed at USD $10.00 per hour.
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
- [x] Browser-specific installation instructions are available for Android, iOS/iPadOS and desktop.
- [x] Service worker registration is restricted to secure contexts.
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
- [ ] Download and inspect the full-resolution originals; create restrained derivative copies only after side-by-side review.
- [ ] Move approved gallery assets to the development branch and update the gallery only after visual quality checks.
- [ ] Verify image loading and caching behavior in a browser and on a mobile device.
- [x] Existing official logo is reused without editing the original asset.
- [x] Compare the three historical ZIP archives internally.
- [ ] Inspect each selected repository JPG at full resolution before finalizing gallery order and alt text. (A contact sheet was reviewed; full-resolution visual review is still pending.)
- [ ] Confirm the logo and all gallery images render on the preview page. (Static source references were checked; browser rendering is not yet verified.)

## Technical and SEO

- [x] Page title and meta description.
- [x] Canonical URL points to the current GitHub Pages site.
- [x] Open Graph title and description.
- [x] Schema.org MassageTherapist structured data.
- [x] Internal navigation targets exist and IDs are unique in the current static check.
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
