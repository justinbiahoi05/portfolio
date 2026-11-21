# Project source refresh — 2026-11-21

Private developer evidence notes for the project-case-study refinement. This file is not public portfolio copy. This review reads primary public sources; it does not run the applications, validate hardware, or measure model/performance results.

## Attribution

The owner's latest task directly confirms all roles and individual contributions. That confirmation supersedes earlier notes that individual ownership was unknown. Technical source inspection checks system behavior, not whether the owner is entitled to describe his confirmed work.

| Project | Owner-confirmed role |
| --- | --- |
| VNC Viewer | Software Developer / Contributor; two members, no designated team lead |
| 3HRecorder | Team Lead & Developer |
| File Storage & Sharing System | Sole Software Developer (Team Project) |
| Smart Trash | Team Lead & AI/Embedded Developer |
| Smart Farm | Team Lead & AI/Embedded Developer |
| News Aggregator | End-to-End Developer |
| SafeBite | Team Lead & Sole Software Developer |

File Storage and SafeBite remain team projects even though the owner implemented their software independently. Smart Farm's Flutter dashboard/device-control features belong to the wider system; the owner's confirmed implementation scope is ESP32-CAM, YOLO/AI, and server work.

## Fresh public checks

- [Google Play](https://play.google.com/store/apps/details?id=org.termuxstudio.vncviewer) currently displays **50K+ downloads**, verified on 2026-11-21. This is a listing milestone, not a count attributable to any individual contribution. The listing description contains inconsistent iPhone/iPad terminology; do not derive Android implementation details from that text. Owner-confirmed contributions and publication evidence are sufficient for the case study. No proprietary code or Play media was accessed or reused.
- GitHub's public commits API was queried on the same date. All six repository heads still match the pinned revisions below.

| Repository | Current reviewed revision |
| --- | --- |
| [XRecorder](https://github.com/duyhoang17930/XRecorder/tree/7cf755fc268fbe25ea7760ad9eebbf75e5c31eb9) | `7cf755fc268fbe25ea7760ad9eebbf75e5c31eb9` |
| [file-storage-socket](https://github.com/justinbiahoi05/file-storage-socket/tree/7ef3add45ae5ebc152865013d93bec8abbc6afcc) | `7ef3add45ae5ebc152865013d93bec8abbc6afcc` |
| [Smart_Trash](https://github.com/justinbiahoi05/Smart_Trash/tree/f6a0bdab0994f4b0506298eccde76a182311686b) | `f6a0bdab0994f4b0506298eccde76a182311686b` |
| [smart_farm](https://github.com/phanpdat/smart_farm/tree/5c3be1e5d49d0906b765995c4bef8c97357c075a) | `5c3be1e5d49d0906b765995c4bef8c97357c075a` |
| [NewsAggregator-Project](https://github.com/justinbiahoi05/NewsAggregator-Project/tree/494256c5fbacdfc2884a4fc37bcc1df31458d50f) | `494256c5fbacdfc2884a4fc37bcc1df31458d50f` |
| [SafeBite](https://github.com/justinbiahoi05/SafeBite/tree/21da553517d62b6f32598a80bbda99ef32e1f27f) | `21da553517d62b6f32598a80bbda99ef32e1f27f` |

## Technical findings

### 3HRecorder

The current [README](https://github.com/duyhoang17930/XRecorder/blob/7cf755fc268fbe25ea7760ad9eebbf75e5c31eb9/README.md) supports Flutter/native Android recording, media catalog/SAF access, facecam, persistent non-destructive editing drafts, editing operations, and MP4/GIF export queues. The repository includes whisper.cpp source. Existing pinned subtitle evidence in `docs/project-evidence.md` remains applicable because the revision is unchanged. Owner confirmation supports the recording, floating-control, multimedia, offline subtitle, SRT/burn-in, and background-export contribution descriptions. Do not turn this into a claim of production-validated background lifecycle, export speed, recognition accuracy, or public release.

### File Storage & Sharing

The [README](https://github.com/justinbiahoi05/file-storage-socket/blob/7ef3add45ae5ebc152865013d93bec8abbc6afcc/README.md) documents a custom text-based application protocol over TCP, JavaFX clients, one server thread per connected client, JDBC/MySQL metadata, filesystem-backed content, sharing, version history/rollback, and pessimistic file locking. The lock is application coordination, not a distributed lock service. Do not imply TLS, unbounded scalability, measured throughput, or production deployment.

### Smart Trash

The [Python application](https://github.com/justinbiahoi05/Smart_Trash/blob/f6a0bdab0994f4b0506298eccde76a182311686b/app.py) fetches camera images, loads an Ultralytics YOLO model, maps detections to sorting commands, and synchronizes counts/status with Firebase. The existing firmware evidence remains applicable. This supports recognition-to-embedded-control integration; it does not demonstrate training from scratch, accuracy, or latency. Hardware integration and server ownership come from the owner's confirmation.

### Smart Farm

The current [README](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/README.md) describes environmental monitoring, actuators, ESP32-CAM image upload, FastAPI/YOLO cloud inference, Firebase synchronization, and a Flutter dashboard. [ESP32-CAM firmware](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/firmware/esp32_cam/esp32_cam.ino) implements JPEG capture and multipart HTTP upload. [FarmProvider](https://github.com/phanpdat/smart_farm/blob/5c3be1e5d49d0906b765995c4bef8c97357c075a/lib/providers/farm_provider.dart) implements Firebase listeners, device/automatic commands, and persistent local diagnostic history. The tree contains a YOLO-related training notebook and ONNX model, but no Python server source was located. The owner's AI/server work is confirmed; independent verification of server internals and deployment is unavailable from this repository. Do not claim personal authorship of the whole Flutter app, validated agricultural diagnosis, or generalized accuracy.

### News Aggregator

The [README](https://github.com/justinbiahoi05/NewsAggregator-Project/blob/494256c5fbacdfc2884a4fc37bcc1df31458d50f/README.md) and [SchedulerWorker](https://github.com/justinbiahoi05/NewsAggregator-Project/blob/494256c5fbacdfc2884a4fc37bcc1df31458d50f/src/main/java/model/BO/SchedulerWorker.java) / [AppContextListener](https://github.com/justinbiahoi05/NewsAggregator-Project/blob/494256c5fbacdfc2884a4fc37bcc1df31458d50f/src/main/java/model/BO/AppContextListener.java) locators support Java web, scheduled collection and background processing. Prior pinned implementation inspection remains applicable. Omit unsupported source/article/user counts and deployment claims.

### SafeBite

Source is more informative than its conservative README:

- [OCRService](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/core/data/remote/services/ocr_service.dart) implements Google ML Kit Latin text recognition.
- The active [scanner page](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/modules/home/presentation/pages/scanner_page.dart) takes/selects an image, calls ingredient extraction through [ScanRepositoryImpl](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/modules/home/data/repository/scan_repository_impl.dart), and receives Groq-based extraction data. Do not claim this active scanner uses only ML Kit or works wholly offline.
- [ScanResultPage](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/modules/home/presentation/pages/scan_result_page.dart) checks connectivity, performs online ingredient analysis, and falls back to local classification when offline or online results are unavailable. It applies profile-related rules and provides cloud saving.
- [AIService](https://github.com/justinbiahoi05/SafeBite/blob/21da553517d62b6f32598a80bbda99ef32e1f27f/mobile_app/lib/src/core/data/remote/services/ai_service.dart) loads the bundled TFLite model; model/vocabulary/label assets exist. This is source-level implementation evidence, not model-quality validation.
- `ai_backend/` and `docs/` contain only placeholder files. Do not describe a completed independent backend or available report. Do not imply medical/allergy-safety guarantees.

## Media and validation boundary

No external source/configuration/model/media was copied into the portfolio. No credentials were printed or retained. Public repository visibility alone does not establish a media reuse license. Continue using original conceptual artwork unless real media permission is established. No source applications, hardware, AI endpoints, or benchmark suites were run during this research refresh.
