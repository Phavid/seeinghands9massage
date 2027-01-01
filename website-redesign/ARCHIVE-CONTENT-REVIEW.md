# Seeing Hands 9 Website — Historical Archive Content Review

Date: 2027-01-01  
Repository: `Phavid/seeinghands9massage`  
Reviewed branch: `website/redesign-2027`  
Scope: three historical website ZIP archives, their extracted HTML and documentation, the generated repository-photo contact sheet, and the current `website-redesign/index.html`.

## 1. Audit execution

- GitHub Actions run #3 completed successfully.
- Run ID: `53062512848`
- Commit audited: `0aa87b78a2727153529f02c0a81814388fbc034e`
- Artifact: `seeinghands9-website-audit` (ID `18369068658`)
- The artifact contains the archive inventory, extracted HTML/documentation for all three ZIP files, a repository-photo contact sheet, and a photo inventory.
- This confirms the automated archive inspection/extraction job passed. It does not certify website accessibility or browser/device behavior.

## 2. Comparison of the three supplied ZIP archives

### Improved bilingual package
- Contains 35 ZIP entries under `SeeingHands9_Website/`.
- HTML source: 50,178 bytes in the extracted archive.
- The accompanying QA report records 29 image files, 116 English spans, 116 Khmer spans, structured data, no missing local references, no duplicate HTML IDs, and no images missing alternative text.
- Its changelog says the original `index.html` was preserved rather than rewritten.
- The QA report explicitly leaves Android/TalkBack, cross-browser, external media, business-fact and deployment checks for manual review.

### Improved bilingual REVISED package
- Contains 35 ZIP entries under `SeeingHands9_Website/`.
- HTML source: 51,510 bytes in the extracted archive.
- The revised QA report records 13 HTML image elements, 29 image files, six local references, no missing local references, no duplicate IDs, no images missing alt text, structured data, and accessible names for both video players.
- It adds Open Graph and Twitter social-preview metadata, explicit language attributes for four price-unit labels, and language-aware accessible video names.
- Its README correctly warns that the logo and promotional-poster filenames contain byte-identical image data and should not be assumed to be two distinct designs.
- It also clearly states that physical TalkBack testing, cross-browser testing, external-media network testing and production deployment were not performed.

### Package with official logo
- Contains 31 ZIP entries at archive root.
- It has a different, older HTML layout and different documentation/media inventory.
- It retains the same supplied image payload family identified in the archive comparison, but has fewer archive entries and a different directory structure.

### Shared media finding
- The three archives contain the same 27 JPG photo files by size and CRC-32 comparison.
- The first and REVISED packages also contain a promotional-poster PNG whose bytes are identical to the official-logo PNG. This is a duplicate payload, not evidence of a separate poster image.
- The REVISED archive is the strongest historical package to consult for later content recovery because it includes the most developed QA and documentation. It is not a replacement for the current redesign.

## 3. Important content differences and conflicts

The REVISED historical website contains useful content absent from the current redesign:
- A 13-image HTML photo gallery with descriptive alternative text.
- Two welcome videos hosted on the existing WordPress site.
- FAQ content, booking guidance, group/payment information, and articles/travel tips.
- Links to Facebook, Instagram, TikTok, Pinterest, TripAdvisor, Telegram, Google Maps and the WordPress website.
- A hotel/outside-location massage section.

However, the historical HTML contains a significant pricing conflict:
- Its main in-shop service cards and FAQ show Japanese Style Massage at US$7.50/hour and Foot Massage at US$10/hour.
- Its hotel/outside-location section separately states starting prices of US$15/hour and US$20/hour.
- The current confirmed business information for this redesign is Japanese Style Massage US$7.50/hour and Foot Massage US$10/hour. The historical outside-location service and higher rates must not be silently copied into the current site without owner confirmation.

The historical HTML does not mention Shiatsu or Anma by name. The current redesign adds the new Shiatsu/Anma explanation and research references as a separate, evidence-qualified section.

## 4. Current redesign review

The current development homepage contains:
- English/Khmer language toggle with document-language and live-region updates.
- Japanese Style Massage and Foot Massage only, with the confirmed prices.
- Daily opening hours, 6:00 AM–11:00 PM.
- WhatsApp, Telegram, phone, Google Maps, Facebook, Instagram and TripAdvisor links.
- A descriptive logo alt text, skip link, labelled navigation, visible keyboard focus, reduced-motion support, and responsive layouts.
- The new Shiatsu/Anma information, qualified benefit wording, safety screening note and further-reading links.
- PWA manifest, install help and service-worker registration.

### Items to consider in a later enhancement
1. **Photo gallery:** the historical revised package has a 13-image gallery and 29 retained image files. Consider restoring a small, carefully selected gallery using the supplied images and accurate alt text. The contact sheet shows several near-duplicate photos of the same massage scene, multiple room views, and the official logo; avoid displaying repetitive near-duplicates.
2. **Videos:** the two historical videos are externally hosted on WordPress. They could be restored only after checking that the URLs still work, that captions/transcripts are available where needed, and that TalkBack can identify the player controls. External videos require internet access.
3. **Social links:** TikTok and Pinterest appear in the historical REVISED package but not in the current redesign. Restore them only if the owner still wants these links and confirms the exact account URLs.
4. **FAQ and booking details:** selected FAQ and booking instructions may improve visitor confidence, but any claims about walk-ins, group bookings, payment methods or off-site visits must be confirmed before publication.
5. **Pricing:** do not reintroduce US$15/US$20 or off-site pricing unless the owner explicitly confirms the service and rates.

## 5. Quality and accessibility limitations

- The historical QA reports are static checks, not accessibility certifications.
- The current redesign has not yet been physically tested with TalkBack on the owner's Android phone.
- Actual PWA installation, offline behavior, keyboard navigation, mobile layout, language-switching announcements and external link behavior still need hands-on browser/device checks.
- The contact sheet is a visual inventory, not a substitute for inspecting each original image at full resolution.
- Historical WordPress video/image URLs have not been network-tested as part of this archive comparison.

## 6. Preservation and publishing status

- This review is documentation only.
- Historical ZIP archives and original source files remain unchanged.
- The review does not authorize replacing the main branch, merging the redesign, or publishing/deploying the website.
- Continue development on `website/redesign-2027` and preserve the backup branch and archived originals.
