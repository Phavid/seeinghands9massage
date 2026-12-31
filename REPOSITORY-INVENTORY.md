# Seeing Hands 9 Website — Repository Inventory

This document records the files visible in the `main` branch tree. It is an inventory, not an approval to remove or replace any file.

## Website entry files

| Path | Size | Notes |
|---|---:|---|
| `index.html` | 13,222 bytes | Main homepage file in the repository. |
| `index-.html` | 13,038 bytes | Separate HTML file. It is not byte-identical to `index.html`; review before deciding whether it is still needed. |
| `README.md` | 1,606 bytes | Repository maintenance notes. |

## Preserved website archives

| Archive | Size reported by GitHub |
|---|---:|
| `SeeingHands9_Bilingual_Website_Improved_KH_EN.zip` | 7,563,651 bytes |
| `SeeingHands9_Bilingual_Website_Improved_KH_EN_REVISED.zip` | 7,564,706 bytes |
| `SeeingHands9_Bilingual_Website_Package_With_Official_Logo.zip` | 6,899,032 bytes |

The archive names and sizes do not establish which package is newest or best. Their contents have not been compared in this inventory. Preserve all three until their contents and the live website have been checked.

## Image files

The tree contains 12 dated JPG files under `images/`. It also contains the same PNG blob at three paths:

- `logo.png`
- `images/logo.png`
- `file_0000000010e081faa085db8debaaf482.png`

GitHub reports the same blob SHA for those three paths, so they are identical file contents in Git. This does not prove that any copy is safe to delete: different pages, archives, or workflows may refer to different paths. Keep all paths until references have been checked.

## Website publishing workflows

The repository contains three workflows:

- `.github/workflows/extract-and-organize-website.yml`
- `.github/workflows/install-revised-website.yml`
- `.github/workflows/publish-approved-website.yml`

Review their triggers and file operations before running them. Do not trigger a workflow that may replace deployed website files unless the intended version has been reviewed and approved.

## Preservation and verification

- The active website is published at https://phavid.github.io/seeinghands9massage/.
- Do not change either HTML entry file, image paths, archive files, or publishing workflows as part of this inventory.
- Verify website content, links, business details, mobile layout, and accessibility separately before publishing any update.
