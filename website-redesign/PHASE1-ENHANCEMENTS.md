# Website enhancement phase — January 2027

Branch: `website/redesign-2027`

## Implemented in this phase
- Added bilingual Our Story section explaining the shop's identity and the work of blind and visually impaired practitioners.
- Added accessible, native HTML FAQ disclosures with five questions and answers in English and Khmer.
- Added genuine guest-feedback links to Tripadvisor and Facebook. No testimonials or ratings have been invented.
- Added service-specific WhatsApp booking links for Japanese Style Massage and Foot Massage, each with the service prefilled and a prompt for the guest's preferred date and time.
- Added navigation links to Our Story, Photo Gallery, FAQ and Reviews.
- Preserved the existing PWA install guidance, service worker registration, reduced-motion support, service details, prices, business hours and contact details.

## Photo enhancement — source preservation requirements
The original photographs are present in the repository's historical `main` branch under `images/`. A contact sheet has been inspected to identify the shop and massage-session photographs. The live gallery uses eight original photos directly from the repository's existing `images/` folder, with descriptive alt text, bilingual captions, responsive layout and lazy loading. No original file is overwritten. Natural-looking retouched copies are still pending and should be added only after downloading and checking the full-resolution originals.

When producing enhanced copies:
1. Keep every original file unchanged and preserve it in a separate original-photo location.
2. Create new JPEG copies only; never overwrite the originals.
3. Use restrained photographic adjustments only: exposure/brightness, white balance, mild contrast, natural colour and subtle sharpening.
4. Do not synthesize, replace, reshape or beautify faces, bodies, clothing, furniture, room details, signage or other real-world content.
5. Do not add artificial background blur, fake lighting, objects or people.
6. Compare each enhanced copy against its original at full size before publishing.
7. Use descriptive, truthful English and Khmer alternative text.
8. Optimize image dimensions and file sizes for mobile performance; use lazy loading for below-the-fold images.
9. Prefer a simple responsive gallery with no inaccessible carousel or modal lightbox.

## Not yet completed or verified
- The responsive photo gallery now displays eight original shop/practitioner photographs from the preserved repository image folder. The originals are not modified. Retouched derivative files have not yet been created.
- Actual browser rendering and hands-on TalkBack testing.
- Real WhatsApp handoff testing on Android.
- PWA installation and offline testing on devices.
- Customer reviews are linked to the source platforms; no review content has been copied or fabricated.

## Preservation and release status
- All changes are confined to `website/redesign-2027`.
- Do not merge to `main`, deploy or publish without the owner's explicit approval.
