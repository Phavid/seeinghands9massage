# Seeing Hands 9 Website Redesign — Initial Audit

Date: 2027-01-01
Source branch: `main`
Source commit: `b0495d9b55d2dc7bedd9f2a351ae3e6318445988`

## Safety and preservation

- A read-only backup branch was created: `backup/pre-redesign-2027-01-01`.
- A separate development branch was created: `website/redesign-2027`.
- The `main` branch and live website have not been changed.
- The original homepage files are preserved in this branch under `archive/pre-redesign/`.
- Existing ZIP archives, image assets, and all three Actions workflows remain untouched.

## Repository findings

- The default branch is `main`; repository visibility is public.
- The current homepage is `index.html`.
- `index-.html` is a separate legacy variant. It uses the existing short Google Maps link, while `index.html` uses a Google Maps search URL.
- The repository has three historical website ZIP archives. Their binary contents have not yet been inspected or compared; filenames alone do not prove which is newest.
- The repository contains the root logo and a set of dated JPG images under `images/`.
- Three existing GitHub Actions workflows can write to the repository or publish GitHub Pages. They must not be run during redesign until their effects are reviewed and a release is approved.

## Content corrections for the redesign

Use the established business details as the working source of truth:
- Business: Seeing Hands 9 Massage By Blind.
- Location: Kampot City, Kampot Province, Cambodia.
- Services: Japanese Style Massage — USD $7.50 per hour; Foot Massage — USD $10.00 per hour.
- Opening hours: Daily, 6:00 AM–11:00 PM.
- Contact phone / WhatsApp: +855 60 991 299.
- Telegram: @Phavid.
- The website must not advertise oil massage, Khmer massage, Thai massage, or head massage.
- Public business facts and external links should be rechecked before publication.

## Accessibility requirements

- Semantic landmarks and a skip link.
- Logical heading order and descriptive image alternative text.
- Keyboard-operable navigation and controls with visible focus.
- Language switch must announce its current state and update the document language.
- Respect reduced-motion preferences.
- Test with TalkBack on Android before release.

## Release rule

Do not change the live website or deploy the redesign until the owner has reviewed the preview and approved publication.