# Website enhancement phase — January 2027

Branch: `website/redesign-2027`

## Implemented in this phase
- Added bilingual Our Story section explaining the shop's identity and the work of blind and visually impaired practitioners.
- Added accessible, native HTML FAQ disclosures with five questions and answers in English and Khmer.
- Added genuine guest-feedback links to Tripadvisor and Facebook. No testimonials or ratings have been invented.
- Added service-specific WhatsApp booking links for Japanese Style Massage and Foot Massage, each with the service prefilled and a prompt for the guest's preferred date and time.
- Added navigation links to Our Story, Photo Gallery, FAQ and Reviews.
- Preserved the existing PWA install guidance, service worker registration, reduced-motion support, service details, prices, business hours and contact details.

## Photo enhancement and optimized gallery assets

- The original source photographs remain unchanged in the repository's `main` branch under `images/`.
- Eight original photographs were downloaded from `main` in a read-only checkout and used to create separate, non-generative derivative previews.
- The derivatives use restrained global adjustments only: colour 1.025x, contrast 1.035x, brightness 1.015x and a subtle unsharp mask. No face, body, clothing, furniture, signage or scene content was synthesized, replaced or reshaped.
- Eight full-resolution WebP derivatives were generated and committed under `website-redesign/assets/gallery/processed/` on this development branch.
- The gallery HTML now references these same-origin WebP files. Existing descriptive alt text, bilingual captions, responsive layout and lazy loading remain in place.
- The service worker cache was bumped to `seeinghands9-pwa-v2` and the eight WebP files were added to the app-shell precache list.
- Conversion report: original JPEGs total 23,715,082 bytes (23.72 MB); WebP derivatives total 5,435,324 bytes (5.44 MB), a 77.1% reduction in encoded file size across the eight images.
- The WebP output was opened and visually checked at full display size for at least one image; the before/after contact sheet for all eight was reviewed. Full-size visual inspection of every derivative, live browser rendering, TalkBack and offline behavior remain pending.

### Preservation requirements retained
1. Never overwrite or delete the original photographs.
2. Keep derivatives in a separate directory with clear filenames.
3. Use restrained photographic adjustments only.
4. Do not synthesize or alter faces, bodies, clothing, furniture, room details, signage or other real-world content.
5. Compare originals and derivatives before final approval.
6. Keep truthful, descriptive English and Khmer alternative text.
7. Optimize image delivery for mobile performance and retain lazy loading below the fold.
8. Avoid inaccessible carousels or modal lightboxes.

## Not yet completed or verified
- Full-size visual inspection of all eight WebP derivatives.
- Actual browser rendering of the complete redesigned page.
- Hands-on TalkBack testing in English and Khmer.
- Real WhatsApp handoff testing on Android.
- PWA installation and offline testing on devices.
- Confirmation of GitHub Pages preview configuration for this development branch.
- Owner review and approval of all business details, wording, prices, address and external links.
- Customer reviews remain linked to their source platforms; no review content has been copied or fabricated.

## Automated source validation — 1 January 2027

- Added `.github/workflows/validate-website-redesign.yml` for the development branch.
- GitHub Actions run `53067022850` completed successfully.
- Passing checks: manifest JSON parsing; HTML IDs and internal anchor targets; image alt text; local file references; eight WebP gallery references; eight matching PWA precache assets; inline page JavaScript syntax; service-worker JavaScript syntax.
- These are automated source checks only. They do not prove actual rendering, visual quality across all screen sizes, TalkBack behavior, browser installation, or offline operation on a physical device.

## Deployment workflow review

- The existing `publish-approved-website.yml` workflow checks out `website/bilingual-improved` and uploads `website-bilingual-improved/`; it does not publish the current `website/redesign-2027` branch or `website-redesign/` folder.
- The existing `install-revised-website.yml` workflow is manual and writes to `website/bilingual-improved`, not this redesign branch.
- No deployment or publishing workflow was run during this review. A separate, explicit owner-approved deployment plan is required before publishing this redesign.

## Preservation and release status
- All changes are confined to `website/redesign-2027`.
- Do not merge to `main`, deploy or publish without the owner's explicit approval.


## Search visibility and business data improvements — January 2027

- Added `sitemap.xml` for the GitHub Pages homepage and `robots.txt` with an explicit sitemap reference.
- Expanded the existing Schema.org `MassageTherapist` JSON-LD with the service area, supported languages, accepted currency, known official social profiles and separate service offers with the confirmed USD hourly prices.
- Extended the source-validation workflow to parse JSON-LD and sitemap XML, verify the two service names/prices, and check the robots sitemap reference.
- These changes improve machine-readable business context and search discovery, but do not guarantee indexing, rankings or rich search results. Search Console submission and live URL validation remain separate tasks.
