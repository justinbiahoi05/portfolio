# Asset sources

## Resume

The supplied `DANG_HOANG_HUY_Resume.pdf` and `public/resume.pdf` match byte for byte.
The download retains the original contact details and education results.

Current SHA-256 is `d6939eda054e9d4d9afd195a98215683b8c330fa20dc742a861b98de5e134017`.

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

## Project galleries and branding

The mobile banner features VNC Viewer and links to DocumentApp, SafeBite and 3HRecorder. Its frames reuse the local project galleries.
The VNC Viewer images come from its Google Play listing. Other galleries use project README assets. The gallery captions live in
`src/lib/content/gallery.ts`. Several captures use example data, including the account names and authentication codes.
The project screenshots illustrate the UI and do not establish live service availability.

| Gallery | Source | Images |
| --- | --- | ---: |
| vnc-viewer | [VNC Viewer on Google Play](https://play.google.com/store/apps/details?id=org.termuxstudio.vncviewer) | 6 |
| 3hrecorder | [XRecorder](https://github.com/duyhoang17930/XRecorder) | 5 |
| document-app | [document_app](https://github.com/duyhoang17930/document_app) | 6 |
| safebite | [SafeBite](https://github.com/justinbiahoi05/SafeBite) | 5 |
| authenticator | [authenticator](https://github.com/duyhoang17930/authenticator) | 5 |
| follower-reports | [reports_instagram](https://github.com/duyhoang17930/reports_instagram) | 4 |
| smart-farm | [smart_farm](https://github.com/phanpdat/smart_farm) | 6 |
| smart-trash | [Smart_Trash](https://github.com/justinbiahoi05/Smart_Trash) | 3 |
| file-storage | [file-storage-socket](https://github.com/justinbiahoi05/file-storage-socket) | 4 |
| news-aggregator | [NewsAggregator-Project](https://github.com/justinbiahoi05/NewsAggregator-Project) | 5 |

For the nine repositories, screens come from each repository's `.github/assets/` folder, except the two model photos
in `docs/images/` from Smart Farm and Smart Trash.
VNC Viewer uses unmodified English promotional images 8, 3, 4, 5, 6 and 7 from the Google Play listing by Professional Mobile App Studio LLC. The app source stays private. The Google Play figure of 50K+ refers to downloads. The ten decorative SVG backgrounds are local assets in the gallery directories.
The local font and upstream code notices are preserved.

## Code licensing

`LICENSE` remains the original MIT text. `public/LICENSE.txt` is an identical
copy accessible from the localized credits pages. Historical upstream preview
assets under `docs/assets/` are not imported or served as portfolio imagery.
