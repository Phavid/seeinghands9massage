# Redesign progress

Date: 2027-01-01

## Completed

- Created the safety branch `backup/pre-redesign-2027-01-01` from the original `main` commit.
- Created the isolated development branch `website/redesign-2027`.
- Preserved both original HTML versions under `archive/pre-redesign/`.
- Added an initial repository audit and a redesign workspace README.
- Built a bilingual English/Khmer responsive homepage prototype at `website-redesign/index.html`.
- Reused the repository's existing official logo by adding its existing Git blob to `website-redesign/logo.png`; no image binary was re-created or modified.
- Added service prices, opening hours, phone, WhatsApp, Telegram, Google Maps directions, and LocalBusiness-style structured data.
- Added a keyboard-visible focus treatment, skip link, semantic page landmarks, and reduced-motion support.

## Checks completed

- Confirmed the expected service prices and opening hours appear in the prototype.
- Confirmed English/Khmer language-toggle hooks are present.
- Confirmed the phone, WhatsApp, Telegram, and Google Maps links are present.
- Confirmed the skip link target and all in-page navigation targets exist.
- Confirmed there are no duplicate HTML IDs.
- Confirmed the prototype does not advertise the previously unconfirmed head, oil, Thai, or Khmer massage services.

## Not yet completed

- The 3 historical ZIP archives have not yet been compared internally.
- The existing JPG photographs have not yet been visually reviewed, so a photo gallery and meaningful photo captions/alt text are pending.
- Khmer copy and all business details still need the owner's final review.
- Mobile layout and TalkBack behavior have not yet been tested on a device.
- No GitHub Actions workflow has been run.
- The `main` branch and live website have not been changed. The redesign has not been published.

## Preview source

`website-redesign/index.html` on branch `website/redesign-2027`.
