# Báo cáo cập nhật TOEIC và CV - 09/12/2026

## A. Tổng quan

Đã bổ sung TOEIC 795/990 trong mục Học vấn trên `/en/about`, `/vi/about`, `/en/resume` và `/vi/resume`, ngay sau GPA 3.30/4.00. Tên bài thi và tháng được dịch qua dictionary hiện có: `TOEIC Listening & Reading`, `December 2026`; `TOEIC Nghe & Đọc`, `Tháng 12/2026`. Tổng điểm được in đậm; không tạo route, thẻ trang trí, biểu đồ hay mục mới.

Nguồn dùng chung `toeicResult` trong `src/content/site.ts` lưu tổng điểm 795/990, Listening 410/495, Reading 385/495 và ngày thi 2026-12-09. Theo yêu cầu bổ sung, giao diện hiển thị cả điểm thành phần bằng chữ nhỏ, màu phụ: `Listening: 410/495 · Reading: 385/495` (EN), `Nghe: 410/495 · Đọc: 385/495` (VI), giữa tổng điểm và tháng thi. Không thêm CEFR, mức thông thạo hay trạng thái chứng chỉ. Ngày/subscores đến từ brief xác nhận của chủ portfolio; PDF chỉ ghi tổng điểm và tháng.

Đã thay `public/resume.pdf` bằng tệp được chỉ định, nguyên byte. Giữ thiết kế, bảy dự án, toàn bộ URL và kiến trúc hiện có. Không thay đổi metadata infrastructure, canonical origin, repository visibility, font tracing, giấy phép hay dependencies.

## B. Tệp thay đổi

| Tệp | Mục đích |
| --- | --- |
| `public/resume.pdf` | CV mới thay bản cũ 83.764 byte; bản mới 84.605 byte. |
| `src/content/site.ts` | Dữ liệu TOEIC dùng chung, dictionary EN/VI; đồng bộ chức danh, summary, địa điểm FAU và các trách nhiệm có trong CV. |
| `src/components/shared/ToeicResult.tsx` | Component dùng lại ở About/Resume, hiển thị tổng điểm, Listening/Reading và ngày từ dictionary/data chung. |
| `src/app/[locale]/about/page.tsx` | Chèn TOEIC cạnh GPA; bổ sung Android trong nhóm công nghệ. |
| `src/app/[locale]/resume/page.tsx` | Chèn cùng kết quả TOEIC trong Học vấn. |
| `src/components/shared/ExperienceSection.tsx` | Hiển thị địa điểm FAU từ dictionary. |
| `src/app/globals.css` | Hai quy tắc nhỏ: màu tổng điểm và cỡ chữ nhỏ cho điểm thành phần/ngày; dùng token hiện có. |
| `src/content/projects/file-storage.en.mdx` | Bổ sung đóng góp tìm kiếm trong personal/shared/group workspaces theo CV. |
| `src/content/projects/file-storage.vi.mdx` | Bản dịch tương ứng của cùng đóng góp. |
| `e2e/toeic-resume.spec.ts` | 12 ca TOEIC theo locale/theme/viewport, mỗi ca kiểm tra About và Resume; một ca PDF/links/download EN/VI. |
| `docs/toeic-resume-update-report.md` | Báo cáo bàn giao này. |
| `AI-TEMPLATE/` (Git ignored) | Copy nguyên bộ 89 tệp từ template người dùng chỉ định. Trong đó `context/PROJECT.md` đã được điền facts và source locators của portfolio; các tệp còn lại giữ theo bản nguồn tại thời điểm copy. |

`AGENTS.md` là thay đổi của người dùng giữa phiên, được giữ nguyên nội dung. `DANG_HOANG_HUY_Resume.pdf` là tệp nguồn người dùng cung cấp, ban đầu untracked; không sửa hay di chuyển. Theo yêu cầu bổ sung tại mục J, cả hai được đưa vào các commit riêng. Không tạo thêm bản sao CV ngoài các tệp người dùng yêu cầu lưu.

## C. Đối chiếu CV và portfolio

| Thông tin | CV mới | Portfolio trước | Portfolio sau | Trạng thái |
| --- | --- | --- | --- | --- |
| Tên/liên hệ | Dang Hoang Huy; email/GitHub/Đà Nẵng đúng identity hiện có | Đã khớp | Giữ nguyên | Khớp |
| Chức danh | Software Engineering Student \| Software Developer | Software Engineering Student & Developer | Khớp chức danh CV, có bản VI | Đồng bộ |
| Đại học/bằng | DUT; Engineer's Degree in Software Engineering | Đã khớp | Giữ nguyên | Khớp |
| Thời gian/GPA | 2023 - Present; 3.30/4.00 | Đã khớp, hiển thị `3.30 / 4.00` | Giữ nguyên | Khớp |
| TOEIC | 795/990 (Dec 2026); Listening/Reading xác nhận trong brief | Chưa có; PDF cũ cũng chưa có TOEIC | 795/990; Listening 410/495, Reading 385/495; tháng 12/2026; EN/VI; PDF mới | Đã thêm |
| FAU: chức danh/thời gian | Mobile Developer Intern; 09/2025 - Present | Đã khớp | Giữ nguyên | Khớp |
| FAU: địa điểm | Da Nang, Vietnam | Chưa ghi trực tiếp trong experience | Thêm EN/VI ở About và Resume | Đồng bộ |
| FAU: công việc | Flutter/BLoC; UI, navigation, animations, responsive layout; UI/UX, documentation, testing, debugging, optimization | Đã có phần lớn; chưa nói rõ responsive layout/UI/UX design | Bổ sung hai chi tiết; giữ ba bullet, không thêm metrics/end date | Đồng bộ |
| Summary | Mobile, Java client-server, networking, AI, multimedia, UI/UX, debugging | Đủ định hướng rộng, thiếu một số chi tiết trong summary | About intro nêu đủ các lĩnh vực; vẫn giữ định vị Software Engineering | Đồng bộ |
| Kỹ năng | Java, Dart, Python, SQL; TCP/IP, JDBC, REST, MySQL, Firebase; Flutter, Android, BLoC/native; Git/tools/OOP/MVC/multithreading | Các nhóm đã khớp; Android mới hiện trong project/native APIs | Thêm Android rõ ràng; không đưa TOEIC vào programming languages | Khớp |
| VNC Viewer | Android/VNC/networking/UI/UX; contribution; Google Play 50K+ | Đã khớp, Software Developer / Contributor, không có Team Lead; hai thành viên | Giữ nguyên nội dung và Play URL | Khớp |
| 3HRecorder / XRecorder | Flutter/native media APIs, Whisper.cpp, offline subtitles, SRT/burn-in, exports, MediaStore/SAF; XRecorder repo | Đã khớp, case study đầy đủ, Team Lead & Developer theo xác nhận trước của chủ portfolio | Giữ nguyên nội dung và repo URL | Khớp |
| File Storage & Sharing System | Java/JavaFX/TCP/MySQL/JDBC; auth, transfer, group/public sharing, version/rollback/locking, search | Đã khớp, thiếu bullet search | Thêm search EN/VI; giữ vai trò Sole Software Developer trong team project và repo URL | Đồng bộ |
| Dự án khác | CV chọn lọc, không liệt kê tất cả | Smart Trash, Smart Farm, News Aggregator, SafeBite | Giữ nguyên cả bốn và case studies | Đã bảo toàn |

Không phát hiện bất nhất chưa giải quyết giữa CV mới và các thông tin đã review. Vai trò chi tiết không ghi trong CV được giữ theo xác nhận chủ portfolio tại `docs/project-source-refresh.md`, thay vì suy đoán từ CV. Mốc Google Play 50K+ vẫn được ghi là kết quả của ứng dụng, có ngày review lịch sử 21/11/2026; không quy thành thành tích cá nhân hay tuyên bố số tải hiện tại.

## D. Kiểm tra PDF

- Nguồn: `D:\portfolio\DANG_HOANG_HUY_Resume.pdf`.
- Đích: `D:\portfolio\public\resume.pdf`.
- Cả hai: 1 trang, 84.605 byte, đọc thành công bằng `pypdf 7.3.1` với `strict=True`.
- Đã kiểm nội dung: `DANG HOANG HUY`, email đúng, `GPA: 3.30/4.00`, `TOEIC: 795/990 (Dec 2026)`.
- SHA256 nguồn: `d6939eda054e9d4d9afd195a98215683b8c330fa20dc742a861b98de5e134017`.
- SHA256 đích: `d6939eda054e9d4d9afd195a98215683b8c330fa20dc742a861b98de5e134017`.
- Hai tệp được so sánh nguyên byte; không tái tạo, chỉnh sửa hay nén PDF.
- URL tiếp tục là `/resume.pdf`; header đi tới `/{locale}/resume`, các nút download dùng URL public cũ.
- HTTP/PDF/download browser: PASS; HTTP 200, `Content-Type: application/pdf`, response bytes trùng `public/resume.pdf`, tải thực tế qua nút đầu trang EN và VI cho bytes trùng tệp đích. Header và các nút ở trang CV giữ đúng URL.

## E. Kiểm chứng

Môi trường: Windows, Node.js v24.14.1, Next.js 16.4.6; production build local, Edge headless, server `http://127.0.0.1:4321`. Đã đọc tài liệu Next.js cài trong `node_modules/next/dist/docs/` về localization, Server Components và public assets trước khi sửa code.

| Lệnh/check | Kết quả | Bằng chứng |
| --- | --- | --- |
| `npm.cmd ci --no-audit --no-fund --fetch-retries=0 --fetch-timeout=20000` | PASS | Cài 580 packages theo lockfile; không đổi package.json/package-lock.json. Lần sandbox trước bị dừng vì không hoàn tất; lần được cấp quyền hoàn tất. |
| `npm.cmd run typecheck` | PASS | Type generation + `tsc --noEmit`, exit 0; kiểm lại thành công sau sửa test. |
| `npm.cmd run lint` | PASS | Exit 0, không lỗi; 8 warnings unused-vars trong `.github/modernize/.../guardModernizeDelegation.mjs` và bản copy dưới `AI-TEMPLATE/`. |
| `npm.cmd test` | PASS | 11 files, 39 tests passed. |
| `npm.cmd run build` | PASS | Production build thành công; 33/33 static pages. |
| `npm.cmd run start` | PASS | Production server sẵn sàng ở port 4321. |
| `npm.cmd run test:e2e` lần đầu | FAIL | 28/29 pass. Một selector mới chọn nhầm nút download trong menu mobile đang ẩn; không phải lỗi link/PDF. Đã sửa selector sang `.hero-actions` và thêm kiểm tra tệp download thực tế. |
| `npm.cmd run test:e2e` sau sửa selector | PASS | 29/29 passed (1,3 phút); gồm 13 ca mới và 16 ca hiện có. |
| `node node_modules/eslint/bin/eslint.js e2e/toeic-resume.spec.ts` | PASS | Kiểm riêng test sau sửa selector, exit 0, không warning/error. |
| `git diff --check` | PASS | Không có lỗi whitespace. |
| Python `pypdf.PdfReader(..., strict=True)` + byte equality/SHA256 | PASS | Hai tệp đúng tên/email/GPA/TOEIC, 1 trang, hash trùng. Công cụ parser chỉ nằm trong cache local, không thêm dependency dự án. |

Phạm vi E2E hiện có gồm toàn bộ 26 trang, kiểm canonical/hreflang, localized 404, sitemap/robots/social assets, navigation, keyboard/theme/system preference và internal links. Responsive audit kiểm 390 tổ hợp locale/route/viewport/theme. Các ca mới kiểm thêm 24 trạng thái Học vấn (2 trang x 2 ngôn ngữ x 2 theme x 3 kích thước 390/768/1440), GPA/TOEIC/date, không tràn ngang/chồng lấn và chuyển ngôn ngữ; một ca kiểm HTTP 200/application/pdf, bytes phục vụ và tải thực tế EN/VI.

Ảnh Học vấn được tạo trong `test-results/toeic-resume-TOEIC-education-in-*/education-{about,resume}.png`, Git ignored. Đã trực tiếp xem mẫu EN sáng 390 px, VI tối 390 px, EN tối 768 px và VI sáng 1440 px: điểm rõ, ngày gọn, không thấy lỗi khoảng cách/chồng chữ/tràn ngang.

## F. Giới hạn và việc còn lại

- Chỉ kiểm build local; chưa kiểm thay đổi trên production online. Chưa push/deploy hay đổi repository visibility. Các commit local được tách theo yêu cầu mới ở mục I.
- 8 lint warnings của công cụ modernize được giữ, không refactor ngoài phạm vi.
- Các ứng dụng dự án, phần cứng, hiệu năng, vòng đời background export và mô hình AI không được chạy/audit trong task này. Nội dung được đối chiếu CV và evidence notes hiện có.
- `AI-TEMPLATE/` đã tạo theo hướng dẫn mới nhưng đang được `.gitignore` có sẵn loại trừ; các ghi chú context là local.
- Tệp nguồn CV ở root và nội dung `AGENTS.md` của người dùng được bảo toàn; yêu cầu bổ sung cho phép commit cả hai được ghi ở mục J.

## G. Git

Snapshot trước khi người dùng yêu cầu chia commit (không stage):

```text
 M AGENTS.md
 M public/resume.pdf
 M src/app/[locale]/about/page.tsx
 M src/app/[locale]/resume/page.tsx
 M src/app/globals.css
 M src/components/shared/ExperienceSection.tsx
 M src/content/projects/file-storage.en.mdx
 M src/content/projects/file-storage.vi.mdx
 M src/content/site.ts
?? DANG_HOANG_HUY_Resume.pdf
?? docs/toeic-resume-update-report.md
?? e2e/toeic-resume.spec.ts
?? src/components/shared/ToeicResult.tsx
```

Diff tracked của task sau khi hiển thị điểm thành phần: 8 tệp thay đổi, 53 dòng thêm/8 dòng xóa cùng PDF binary 83.764 -> 84.605 byte; thêm 3 tệp source/test/report chưa tracked. `AGENTS.md` và CV ở root là thay đổi/tệp của người dùng được giữ nguyên. Template copy (89 tệp) không hiện trong status vì `AI-TEMPLATE` đã được ignore từ trước.

Các thay đổi của task chỉ gồm nội dung, component TOEIC dùng chung, CSS nhỏ, PDF, E2E và báo cáo. Không thay đổi dependencies, cấu hình SEO hay bảy project slugs.

**Chưa push, chưa deploy.** Việc chia commit local theo yêu cầu tiếp theo được ghi tại mục I.

## H. Kiểm tra bổ sung sau khi hiển thị Listening/Reading

Người dùng đồng ý hiển thị điểm thành phần và yêu cầu kiểm tra lần cuối. Tại lượt review đó, thay đổi chưa được commit, stage hay push; HEAD lúc đó là `6b2f4ae` trên nhánh `main`. Yêu cầu tiếp theo cho phép chia commit local, vẫn giữ việc push để người dùng xác nhận sau.

Đã cập nhật dictionary EN/VI, component TOEIC dùng chung, cỡ chữ nhỏ cho điểm thành phần và assertion E2E về chính xác nội dung Listening/Reading. Cả About và Resume đều dùng cùng component; tổng điểm tiếp tục in đậm.

| Check sau thay đổi | Kết quả |
| --- | --- |
| `npm.cmd run typecheck` | PASS, exit 0 |
| `npm.cmd run lint` | PASS, 0 errors; 8 warnings modernize như trước |
| `npm.cmd test` | PASS, 39 tests / 11 files |
| `npm.cmd run build` | PASS, 33/33 static pages |
| `npm.cmd run start` cổng 4321 | FAIL do EADDRINUSE; giữ tiến trình đang dùng cổng này |
| `$env:PORT='4322'; npm.cmd run start` | PASS; production preview mới ở http://127.0.0.1:4322 |
| `$env:PLAYWRIGHT_BASE_URL='http://127.0.0.1:4322'; npm.cmd run test:e2e` | PASS, 29/29 tests (1,6 phút), gồm assertion Listening/Reading EN/VI |
| `git diff --check` | PASS |
| SHA256 nguồn/đích CV | Vẫn trùng `d6939eda054e9d4d9afd195a98215683b8c330fa20dc742a861b98de5e134017` |

Preview để người dùng review: `/en/about`, `/vi/about`, `/en/resume`, `/vi/resume` trên cổng 4322.

Đã xem ảnh mới sau khi hiển thị điểm thành phần: EN sáng 390 px, VI tối 390 px, EN tối 768 px và VI sáng 1440 px. Dòng Listening/Reading gọn trong một dòng, chữ nhỏ màu phụ, tổng điểm nổi bật; không thấy lỗi layout. Không có lỗi console trong các ca E2E; kiểm responsive toàn site đạt 390 tổ hợp. Server preview mới được giữ chạy để người dùng tự xem trước khi quyết định push.

## I. Chia commit local theo yêu cầu

Người dùng yêu cầu chia thay đổi thành nhiều commit, không gộp một lượt. Nhánh làm việc là `main`; điểm bắt đầu là `6b2f4ae`. Bốn commit nội dung/mã nguồn/tests đã được tạo riêng:

| Commit | Mục đích | Phạm vi |
| --- | --- | --- |
| `61d670b` | `docs(resume): replace CV with verified TOEIC update` | Chỉ `public/resume.pdf` |
| `f92e324` | `feat(portfolio): display bilingual TOEIC scores and sync CV details` | 6 tệp dictionary, component, About/Resume, Experience và CSS |
| `63efe83` | `docs(projects): sync file storage search contributions with CV` | Hai case study File Storage EN/VI |
| `e8b899c` | `test(education): verify TOEIC subscores and resume downloads` | Chỉ `e2e/toeic-resume.spec.ts` |

Báo cáo này được tách thành nhóm thứ năm: `docs(qa): record TOEIC resume verification and commit breakdown`. Từng nhóm được kiểm tra staged diff/whitespace trước commit. Không sửa thêm code sau lượt typecheck/lint/39 unit tests/build/29 E2E đạt ở mục H; không chạy lại các kiểm tra không bị ảnh hưởng chỉ vì chia commit.

Ở lượt chia 5 commit đầu tiên, `AGENTS.md` của người dùng và tệp nguồn `DANG_HOANG_HUY_Resume.pdf` ở root được giữ ngoài commit. Sau đó người dùng yêu cầu commit cả hai (mục J). `AI-TEMPLATE/` vẫn Git ignored. Không push, không deploy; chờ người dùng xác nhận sau khi review.

## J. Commit hướng dẫn dự án và CV nguồn

Theo yêu cầu mới, chủ portfolio muốn lưu cả thay đổi `AGENTS.md` và CV nguồn tại root. Thay đổi được tách thành hai nhóm local bổ sung:

- `d652651` - `chore(agents): update project template instructions`: chỉ `AGENTS.md`, giữ nguyên nội dung người dùng đã sửa.
- `docs(resume): retain supplied TOEIC CV source`: lưu `DANG_HOANG_HUY_Resume.pdf` nguyên bản và cập nhật báo cáo này về phạm vi đã được cho phép.

CV nguồn vẫn là 84.605 byte, SHA256 `d6939eda054e9d4d9afd195a98215683b8c330fa20dc742a861b98de5e134017`, trùng `public/resume.pdf`. Mỗi nhóm được kiểm tra staged paths và `git diff --cached --check`. Không đổi source ứng dụng; kết quả kiểm chứng ở mục H vẫn áp dụng. Chưa push/deploy.
