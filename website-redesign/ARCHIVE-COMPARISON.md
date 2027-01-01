# Historical ZIP archive comparison

Date: 2027-01-01
Repository: Phavid/seeinghands9massage
Source: the three ZIP files stored on the main branch.

## Method and limits

Read each ZIP's central directory directly from the GitHub file response. Compared entry paths, uncompressed sizes, compression methods, and CRC-32 values. Matching path + uncompressed size + CRC-32 is strong evidence that the uncompressed file contents are identical. This inspection did not render images or extract and semantically review HTML/text contents.

## Archive inventory

| Archive | Entries | Notes |
|---|---:|---|
| SeeingHands9_Bilingual_Website_Improved_KH_EN.zip | 35 | Files are under SeeingHands9_Website/ |
| SeeingHands9_Bilingual_Website_Improved_KH_EN_REVISED.zip | 35 | Same overall file set and image payloads as the first archive |
| SeeingHands9_Bilingual_Website_Package_With_Official_Logo.zip | 31 | Files are at archive root under index.html, assets/ |

## Findings

- All three archives contain the same 18 numbered JPG images (01.jpg through 18.jpg) and the same 9 FB_IMG JPG images by uncompressed size and CRC-32.
- The first and second archives contain the same logo PNG payload at assets/images/seeing-hands-9-logo.png.
- The first and second archives also contain assets/images/seeing-hands-9-promotional-poster.png, but its CRC-32 and uncompressed size are identical to the logo PNG. This indicates it is a duplicate copy of the same bytes, not a distinct poster image.
- The third archive contains the same logo PNG payload but does not contain the separate promotional-poster path.
- The first and second archives differ in index.html, CHANGELOG-AND-VALIDATION.txt, QA-REPORT-KH-EN.txt, README.md, and assets/media-inventory.txt.
- README-KH-EN.txt is identical between the first and second archives.
- The third archive has a different index.html and README/media-inventory files, and uses root-level paths rather than the SeeingHands9_Website/ folder prefix.
- ZIP compressed sizes differ slightly for some entries even when the uncompressed size and CRC-32 match. That is not evidence of different image content.

## Technical recommendation

Treat the REVISED archive as the stronger candidate for reviewing the latest HTML and documentation because it has the larger QA report and changelog, while retaining all image payloads from the first archive. Do not treat this as proof that its page is fully correct or that it should replace the current site. Review the actual HTML and QA text, then test the page and links. Keep all three archives unchanged as historical backups.

## Remaining checks

- Extract and read the three HTML files plus README, QA report, changelog, and media inventories.
- Render and inspect the images, including checking whether the logo and promotional-poster paths point to identical content.
- Verify image references in each HTML version and test accessibility, mobile layout, links, and actual business information.
