# Project content evidence

## Mobile portfolio update

The portfolio owner confirmed these contributions for the current bilingual project pages.

| Project | Contribution | Screens that illustrate it |
| --- | --- | --- |
| DocumentApp | Tools and Templates | File tools, template library, career templates |
| Authenticator | Flutter UI | PIN, account rows, password settings |
| Follower Reports | Flutter UI | Dashboard, relationship tabs, preferences |

The gallery sources are listed in [Asset sources](asset-sources.md).
The source review below predates the galleries and records the original seven case studies.

## November 2026 source review

Reviewed on 2026-11-21 for the portfolio. This is source inspection, not a runtime
test of the projects. User-supplied contribution statements and the local CV are
distinct from repository evidence of whole-system capabilities. No proprietary
source, credentials, screenshots or external project code were copied into this
repository.

## VNC Viewer

- [Google Play listing](https://play.google.com/store/apps/details?id=org.termuxstudio.vncviewer)
  was accessible and displayed **50K+ downloads**. This is the app's public
  milestone, not a personal user-acquisition achievement.
- Individual contributions come from the user's brief and accessible local CV:
  VNC library evaluation, connection implementation, interfaces, interaction
  improvements and promotional assets.
- Source is private/proprietary. No screenshots were reused because publication
  permission was not independently established.
- The listing description contains inconsistent iPhone/iPad wording. It should
  not be used to infer Android platform details beyond the verified listing.

## 3HRecorder

Revision: `7cf755fc268fbe25ea7760ad9eebbf75e5c31eb9`.
[Repository README](https://github.com/duyhoang17930/XRecorder/blob/7cf755fc268fbe25ea7760ad9eebbf75e5c31eb9/README.md).

The current README supports Android MediaProjection/Media3 capture, local media
catalog/SAF access, facecam, persisted editing drafts, editing operations, MP4/GIF
export queues, and whisper.cpp offline subtitles with editing, SRT and burn-in.
Android API 24+ is stated, with internal audio requiring API 29+ and
device-dependent codec/camera behavior.

**Current limits differ from historical contribution wording:** floating
recording controls and shake-to-stop are not exposed in the current UI;
livestream is deferred. Export should run with the app open. Physical-device and
production release gates remain open. Do not describe unattended background
export, floating controls or a production release as independently verified.

Personal contribution scope is provided by the user/CV. A complete commit-level
attribution audit was not performed. Real UI screenshots exist in the repository,
but no explicit project license or separate media permission was found, so none
were reused.

## File Storage & Sharing System

Revision: `7ef3add45ae5ebc152865013d93bec8abbc6afcc`.
[Repository README](https://github.com/justinbiahoi05/file-storage-socket/blob/7ef3add45ae5ebc152865013d93bec8abbc6afcc/README.md).

README names Dang Hoang Huy as author and dates the PBL4 submission to December
2025. It describes JavaFX clients, a multithreaded Java TCP server, a custom
text-based protocol, MySQL/JDBC metadata, and binary storage on server disk.
Documented capabilities include authentication, transfers, group workspaces,
password/TTL public links, versioning, rollback and pessimistic locking. These
are source/documentation claims, not independently executed scalability or
security results. No performance benchmarks should be added.

## Smart Trash

Revision: `f6a0bdab0994f4b0506298eccde76a182311686b`.

- [Python processing](https://github.com/justinbiahoi05/Smart_Trash/blob/f6a0bdab0994f4b0506298eccde76a182311686b/app.py)
  fetches an ESP32-CAM image, runs an Ultralytics YOLO model, maps detection to
  organic/inorganic routing commands, and updates bin status/counts in Firebase.
- [ESP32 controller](https://github.com/justinbiahoi05/Smart_Trash/blob/f6a0bdab0994f4b0506298eccde76a182311686b/vdk_trask_smart.ino)
  contains lid/sorting servo control, ultrasonic distance sensing and HTTP
  communication.
- [Camera firmware](https://github.com/justinbiahoi05/Smart_Trash/blob/f6a0bdab0994f4b0506298eccde76a182311686b/cam_trash_smart.ino)
  serves JPEG captures. A Flutter `smart_bin_app` directory is present.

This supports the conceptual flow camera → Python inference → ESP32 actuation
and Firebase monitoring. It does not establish classification accuracy,
deployment reliability or personal ownership of every module. Do not reproduce
repository configuration/credential files or incidental configuration values.

## Smart Farm

Revision: `5c3be1e5d49d0906b765995c4bef8c97357c075a`.

The top-level README is a default Flutter scaffold, so implementation is the
more useful source:

- [FarmProvider](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/lib/providers/farm_provider.dart)
  subscribes to Firebase devices, settings, sensors and tomato status; updates
  device/automatic-mode commands and persists diagnostic history locally.
- [Doctor screen](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/lib/screens/doctor_screen.dart)
  presents tomato disease status and saved diagnostic records.
- [ESP32-CAM firmware](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/firmware/esp32_cam/esp32_cam.ino)
  contains capture/send logic. Dashboard and control screens also exist.
- `ai-model/best.onnx`, `ai-model/train.ipynb`, `docs/PBL5.pdf`,
  `docs/images/farm-prototype.png` and `docs/images/control-center.png` are present.
  The report/images/model were inventoried, not visually or experimentally
  validated in this review.

Present as a team AIoT system. The user's exact personal contribution has not
been established; avoid an individual implementation claim or invented accuracy.

## News Aggregator

Revision: `494256c5fbacdfc2884a4fc37bcc1df31458d50f`.
[Repository README](https://github.com/justinbiahoi05/NewsAggregator-Project/blob/494256c5fbacdfc2884a4fc37bcc1df31458d50f/README.md).

README describes Java Servlet/JSP MVC, MySQL persistence, Jsoup scraping,
topic-based collection, a `fetch_jobs` queue with a worker and a periodic
scheduler. A listener starts the two background workers; AJAX polls job status.
The document inconsistently mentions the number of news sources, so omit a fixed
source count. Do not present README security wording as independently audited.

## SafeBite

Revision: `21da553517d62b6f32598a80bbda99ef32e1f27f`.

[README](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/README.md)
combines a product outline and semester plan; it alone does not prove completion.
It assigns a member named Huy data collection/AI training, but exact personal
deliverables still need confirmation.

Actual source contains:

- [OCRService](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/core/data/remote/services/ocr_service.dart)
  using ML Kit Latin text recognition.
- [ScanRepositoryImpl](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/modules/home/data/repository/scan_repository_impl.dart)
  delegating extraction/online analysis to Groq and exposing local inference.
- [AIService](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/core/data/remote/services/ai_service.dart)
  loading a bundled TensorFlow Lite model.
- [Scan result flow](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/modules/home/presentation/pages/scan_result_page.dart)
  choosing network/local analysis, applying profile-related rules and saving
  results. Firebase auth/history services and camera/gallery screens exist.

`ai_backend/` and `docs/` currently contain only `.gitkeep`. Do not imply a
separate implemented backend or full documentation set. Present as a prototype;
no medical efficacy, ingredient-safety accuracy or production-readiness claim is
supported. No app runtime or model evaluation was performed.

## Original media and licensing decision (November 2026)

The GitHub repository metadata did not declare a project license for any of the
six public repositories above. Bundled third-party library licenses in Smart
Farm do not license the team's own media. Repository visibility and ownership
alone are not a verified reusable-media license. Use original SVG/CSS editorial
illustrations, clearly framed as concepts rather than screenshots or measured
architecture, until explicit media permission is confirmed.

Keep the portfolio template's existing MIT notice intact. No external project
source is needed to tell these case studies accurately.
