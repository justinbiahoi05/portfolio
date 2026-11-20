# Asset sources

## Resume

`public/resume.pdf` is copied from the user-provided
`docs/personal/DANG_HOANG_HUY_Resume.pdf`. No pages or text were removed.
The later supplied `docs/personal/image.png` visually corroborates the CV.
The public PDF intentionally retains the original document's information;
the website's primary contact email is always
`danghoangdanghoang2018@gmail.com`.

Both original and published PDF SHA-256:
`935B242BFCA9EBC60FEF263308FDE75B79B0B0940DBB96B3855A18CEA4DF4D52`.

The personal source folder is not included in the implementation commits.

## Fonts

Manrope (400 and 600) and Newsreader (400 normal and italic) were downloaded
from Google Fonts and are served locally through `next/font/local`. The fonts
include Vietnamese diacritics and are not fetched from Google during a build
or a visitor's page load. The four TTF sources total approximately 422 KB before
transport compression.

Sources and licenses:

- [Manrope family](https://fonts.google.com/specimen/Manrope),
  [upstream OFL text](https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt),
  local `public/fonts/manrope-OFL.txt`.
- [Newsreader family](https://fonts.google.com/specimen/Newsreader),
  [upstream OFL text](https://github.com/google/fonts/blob/main/ofl/newsreader/OFL.txt),
  local `public/fonts/newsreader-OFL.txt`.

## Project illustrations and branding

Seven original illustrations are implemented in
`src/components/projects/ProjectVisual.tsx`, with palette and responsive rules
in `src/app/globals.css`. Every figure is explicitly labeled conceptual in EN/VI.
No application UI, hardware photograph, or verified architecture is fabricated.
The SVGs are inline vectors with reserved aspect ratios; no third-party image
hotlinks or missing screenshot files are required.

The `h.` personal mark, geometric hero, SVG favicon, generated app/Apple icons,
and localized Open Graph artwork are original typography/geometric compositions.
Social images are also used by the Twitter card metadata.

No repository media was copied: explicit reuse permissions were not confirmed.
Real screenshots or hardware photos can be added later with authorization and
appropriate descriptions. VNC code and assets remain private/proprietary.

## Code licensing

`LICENSE` remains the original MIT text. `public/LICENSE.txt` is an identical
copy accessible from the localized credits pages. Historical upstream preview
assets under `docs/assets/` are not imported or served as portfolio imagery.
