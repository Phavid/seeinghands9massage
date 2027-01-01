# Redesign progress

Date: 2027-01-01

## Completed

- Created the safety branch `backup/pre-redesign-2027-01-01` from the original `main` commit.
- Created the isolated development branch `website/redesign-2027`.
- Preserved both original HTML versions under `archive/pre-redesign/`.
- Added an initial repository audit and a redesign workspace README.
- Built a bilingual English/Khmer responsive homepage prototype at `website-redesign/index.html`.
- Reused the repository's existing official logo at `website-redesign/logo.png`; its original binary content was not modified.
- Added accurate service prices, opening hours, phone, WhatsApp, Telegram, Google Maps directions, and Schema.org business structured data.
- Added keyboard focus visibility, skip navigation, semantic landmarks, reduced-motion support, and a polite live announcement when the language changes for TalkBack/screen-reader users.
- Added a QA and release checklist.
- Added a bilingual Japanese massage information section covering Shiatsu and Anma traditions, potential relaxation and muscle-tension benefits, evidence limitations, client safety guidance, and links to research sources.
- Added PWA support: web app manifest, scalable app icon, accessible install button and browser-specific installation guidance, plus a service worker that caches the homepage shell and logo for basic offline access.
- Added a GitHub Actions archive/photo audit workflow definition. The workflow has not executed; no archive contents or photo contents are claimed to have been inspected.

## Static checks completed

- Confirmed the expected service prices and opening hours appear in the prototype.
- Confirmed English/Khmer translation hooks and the accessible language control are present.
- Confirmed phone, WhatsApp, Telegram, and Google Maps links are present.
- Confirmed the skip link target and all in-page navigation targets exist.
- Confirmed there are no duplicate HTML IDs.
- Confirmed the prototype does not advertise unconfirmed head, oil, Thai, or Khmer massage services.
- Confirmed the Japanese massage section, Shiatsu / Anma descriptions, bilingual text hooks, research caveat, safety notice and three external research links are present.
- Rechecked HTML IDs and in-page navigation: no duplicate IDs and no missing anchor targets.
- Confirmed PWA manifest, app icon, service worker, install button, platform instructions and secure-context registration are included in source.

## Pending

- Compare the contents of the three historical ZIP archives.
- Inspect all 12 dated JPG photographs before selecting gallery images and writing meaningful alt text.
- Owner review of Khmer copy, Japanese massage technique descriptions, prices, hours, address and links.
- Test the site on Android with TalkBack and at different screen sizes.
- Test PWA installation on Android Chrome, iOS Safari and desktop Chrome / Edge, plus offline behavior after first load.
- Validate HTML, structured data, and external links.
- No publishing workflow has been run.
- The `main` branch and live website have not been changed. The redesign has not been published.

## Source

- Development branch: `website/redesign-2027`
- Homepage: `website-redesign/index.html`
- QA checklist: `website-redesign/QA-CHECKLIST.md`
- Archive/photo audit workflow: `.github/workflows/audit-website-assets.yml`
