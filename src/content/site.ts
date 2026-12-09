import type { Locale } from "@/lib/i18n/locales";

// Confirmed in the updated CV and the owner's TOEIC result brief.
export const toeicResult = {
  total: 795,
  maximum: 990,
  listening: 410,
  reading: 385,
  sectionMaximum: 495,
  testDate: "2026-12-09",
} as const;

const en = {
  nav: {
    home: "Home",
    about: "About",
    projects: "Projects",
    contact: "Contact",
  },
  identity: "Software Engineering Student | Software Developer",
  location: "Da Nang, Vietnam",
  eyebrow: "Software engineering / Da Nang, Vietnam",
  headline: "Engineering ideas into",
  headlineEm: "working systems.",
  introduction:
    "I'm Huy, a Software Engineering student at DUT. I build practical software across networking, mobile applications, multimedia systems, and AI-integrated solutions.",
  explore: "Explore projects",
  resume: "Resume",
  getInTouch: "Get in touch",
  selected: "Selected work",
  selectedIntro: "Different domains. The same curiosity about how things work.",
  allProjects: "All Projects",
  viewProject: "Read case study",
  projectIndex: "Project index",
  projectsTitle: "Ideas, built into practice.",
  projectsIntro:
    "Seven projects across networking, multimedia systems, AI integration, and connected hardware. Explore the systems, my role, and the engineering behind them.",
  aboutEyebrow: "A little context",
  aboutTitle: "Curiosity, followed by implementation.",
  aboutPreview:
    "I enjoy understanding what happens beneath an interface: how a connection is established, a video is processed, or a device becomes part of a larger system.",
  aboutLink: "More about me",
  aboutPageIntro:
    "I'm Dang Hoang Huy, a Software Engineering student at The University of Danang - University of Science and Technology. I build mobile applications, Java client-server systems, and AI-integrated applications, with practical experience in networking, multimedia processing, UI/UX implementation, and debugging.",
  education: "Education",
  university:
    "The University of Danang - University of Science and Technology (DUT)",
  degree: "Engineer's Degree in Software Engineering",
  period: "2023 - Present",
  gpa: "GPA 3.30 / 4.00",
  toeic: {
    name: "TOEIC Listening & Reading",
    score: `${toeicResult.total}/${toeicResult.maximum}`,
    listening: `Listening: ${toeicResult.listening}/${toeicResult.sectionMaximum}`,
    reading: `Reading: ${toeicResult.reading}/${toeicResult.sectionMaximum}`,
    date: new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    }).format(new Date(`${toeicResult.testDate}T00:00:00Z`)),
  },
  skills: "Technical Skills",
  skillsIntro:
    "Tools and concepts I've worked with. No scores, just practical experience.",
  skillGroups: [
    "Programming languages",
    "Software engineering",
    "Frameworks & technologies",
    "Development tools",
  ],
  approach: "How I approach engineering",
  approachTitle: "Understand the system. Build with intention.",
  approachItems: [
    {
      title: "Look beyond the interface",
      text: "Connect the user experience to the data, protocols, and platform behavior underneath it.",
    },
    {
      title: "Work across boundaries",
      text: "Explore the meeting points of mobile, native APIs, server systems, AI, and physical devices.",
    },
    {
      title: "Make the work legible",
      text: "Explain implementation, individual contribution, and limitations with the same care as the result.",
    },
  ],
  contactEyebrow: "Start a conversation",
  contactTitle: "Let's build something considered.",
  contactIntro:
    "Have an internship opportunity, an engineering role, or a project worth discussing? I'd be happy to hear from you.",
  emailLabel: "Email",
  githubLabel: "Code & projects",
  locationLabel: "Based in",
  copyEmail: "Copy email",
  copied: "Email copied",
  copyFailed:
    "Could not copy. Please select the address or use the email link.",
  sendEmail: "Send email",
  gmailCompose: "Compose in Gmail",
  defaultEmail: "Use your email app",
  emailHint:
    "Gmail opens in a new tab. If you prefer another email app, use the alternative link or copy the address.",
  elsewhere: "Find me on GitHub",
  footerNote: "Thoughtful software. Practical systems.",
  copyright: "All rights reserved.",
  legal: "Credits & licenses",
  skip: "Skip to content",
  menuOpen: "Open navigation",
  menuClose: "Close navigation",
  navigation: "Main navigation",
  language: "Change language",
  theme: "Color theme",
  system: "System",
  light: "Light",
  dark: "Dark",
  backProjects: "All Projects",
  projectNavigation: "Project navigation",
  previousProject: "Previous Project",
  nextProject: "Next Project",
  role: "My role",
  highlights: "Engineering highlights",
  result: "Result",
  stack: "Built with",
  year: "Year",
  illustration: "Conceptual illustration",
  illustrationNote:
    "Original visual study - not an application screenshot or an architecture diagram.",
  projectEmpty: "No projects are available in this language yet.",
  notFoundTitle: "This page isn't here.",
  notFoundText:
    "The address may have changed, or the page doesn't exist. Let's get you back to the work.",
  backHome: "Back to home",
  errorTitle: "Something went wrong.",
  errorText: "This page couldn't be loaded. Please try again.",
  retry: "Try again",
  resumeTitle: "A concise view of my work.",
  resumeIntro:
    "Education, technical skills, and project experience in one document.",
  resumeLanguage: "PDF · English",
  resumeUnavailable:
    "The resume is being updated. Please email me for the latest copy.",
  experience: {
    title: "Professional Experience",
    position: "Mobile Developer Intern",
    company: "FAU",
    location: "Da Nang, Vietnam",
    start: "September 2025",
    present: "Present",
    summary: "Contributed to Flutter application development, focusing on interface implementation, navigation, state management, and user interactions.",
    responsibilities: [
      "Implemented UI components, responsive layouts, and user-facing features using BLoC-based state management.",
      "Contributed to UI/UX design, navigation, and interactive animations across application screens.",
      "Participated in debugging, performance refinement, testing, and technical documentation.",
    ],
  },
  legalTitle: "Credits & licenses",
  legalIntro:
    "Original portfolio design and writing for Dang Hoang Huy. Built upon the MIT-licensed Paperframe codebase.",
  fontCredit:
    "Manrope and Newsreader are self-hosted under the SIL Open Font License 1.1. Their license texts are distributed with the font files.",
  mediaCredit:
    "Project visuals are original conceptual illustrations. No third-party application screenshots or proprietary project source are reproduced.",
  mitLabel: "Upstream MIT license",
  fontLabel: "Font licenses",
  sourceLabel: "Portfolio source",
};
type Dictionary = { [K in keyof typeof en]: (typeof en)[K] };
const vi: Dictionary = {
  nav: {
    home: "Trang chủ",
    about: "Giới thiệu",
    projects: "Dự án",
    contact: "Liên hệ",
  },
  identity: "Sinh viên Kỹ thuật phần mềm | Lập trình viên phần mềm",
  location: "Đà Nẵng, Việt Nam",
  eyebrow: "Kỹ thuật phần mềm / Đà Nẵng, Việt Nam",
  headline: "Từ ý tưởng đến",
  headlineEm: "hệ thống thực tiễn.",
  introduction:
    "Mình là Huy, sinh viên Kỹ thuật phần mềm tại Đại học Bách khoa Đà Nẵng. Mình xây dựng phần mềm trong nhiều lĩnh vực: mạng máy tính, ứng dụng di động, xử lý đa phương tiện và tích hợp AI.",
  explore: "Khám phá dự án",
  resume: "CV",
  getInTouch: "Liên hệ với mình",
  selected: "Dự án tiêu biểu",
  selectedIntro:
    "Nhiều lĩnh vực khác nhau, cùng một niềm tò mò về cách hệ thống vận hành.",
  allProjects: "Tất cả dự án",
  viewProject: "Tìm hiểu dự án",
  projectIndex: "Danh mục dự án",
  projectsTitle: "Ý tưởng qua từng sản phẩm.",
  projectsIntro:
    "Bảy dự án về mạng máy tính, xử lý đa phương tiện, tích hợp AI và thiết bị kết nối. Khám phá cách các hệ thống được xây dựng, vai trò của tôi và những điểm nổi bật về kỹ thuật.",
  aboutEyebrow: "Đôi nét về mình",
  aboutTitle: "Tìm hiểu để xây dựng tốt hơn.",
  aboutPreview:
    "Mình thích tìm hiểu những gì diễn ra phía sau giao diện: một kết nối được thiết lập ra sao, video được xử lý thế nào, hay thiết bị phối hợp với cả hệ thống bằng cách nào.",
  aboutLink: "Tìm hiểu về mình",
  aboutPageIntro:
    "Mình là Đặng Hoàng Huy, sinh viên ngành Kỹ thuật phần mềm tại Trường Đại học Bách khoa - Đại học Đà Nẵng. Mình phát triển ứng dụng di động, hệ thống máy khách-máy chủ bằng Java và ứng dụng tích hợp AI, với kinh nghiệm thực tế về mạng máy tính, xử lý đa phương tiện, triển khai UI/UX và xử lý lỗi phần mềm.",
  education: "Học vấn",
  university: "Trường Đại học Bách khoa - Đại học Đà Nẵng (DUT)",
  degree: "Chương trình Kỹ sư ngành Kỹ thuật phần mềm",
  period: "2023 - Hiện tại",
  gpa: "Điểm trung bình 3.30 / 4.00",
  toeic: {
    name: "TOEIC Nghe & Đọc",
    score: `${toeicResult.total}/${toeicResult.maximum}`,
    listening: `Nghe: ${toeicResult.listening}/${toeicResult.sectionMaximum}`,
    reading: `Đọc: ${toeicResult.reading}/${toeicResult.sectionMaximum}`,
    date: `Tháng ${toeicResult.testDate.slice(5, 7)}/${toeicResult.testDate.slice(0, 4)}`,
  },
  skills: "Kỹ năng chuyên môn",
  skillsIntro:
    "Những công nghệ và nền tảng mình đã làm việc cùng, được trình bày theo kinh nghiệm thực tế.",
  skillGroups: [
    "Ngôn ngữ lập trình",
    "Nền tảng kỹ thuật phần mềm",
    "Nền tảng & công nghệ",
    "Công cụ phát triển",
  ],
  approach: "Cách mình làm phần mềm",
  approachTitle: "Hiểu hệ thống. Xây dựng có chủ đích.",
  approachItems: [
    {
      title: "Nhìn sâu hơn giao diện",
      text: "Kết nối trải nghiệm sử dụng với dữ liệu, giao thức và cách nền tảng vận hành bên dưới.",
    },
    {
      title: "Kết nối nhiều lĩnh vực",
      text: "Tìm hiểu cách ứng dụng di động, API gốc, hệ thống máy chủ, AI và thiết bị phần cứng làm việc cùng nhau.",
    },
    {
      title: "Trình bày rõ phần việc",
      text: "Mô tả cách triển khai, đóng góp cá nhân và giới hạn kỹ lưỡng như khi trình bày kết quả.",
    },
  ],
  contactEyebrow: "Bắt đầu cuộc trò chuyện",
  contactTitle: "Cùng tạo nên phần mềm chỉn chu.",
  contactIntro:
    "Nếu bạn có cơ hội thực tập, vị trí kỹ thuật phần mềm hoặc một dự án muốn trao đổi, mình rất sẵn lòng lắng nghe.",
  emailLabel: "Email",
  githubLabel: "Mã nguồn & dự án",
  locationLabel: "Địa điểm",
  copyEmail: "Sao chép email",
  copied: "Đã sao chép email",
  copyFailed:
    "Chưa sao chép được. Bạn có thể chọn địa chỉ hoặc mở liên kết email.",
  sendEmail: "Gửi email",
  gmailCompose: "Soạn thư trong Gmail",
  defaultEmail: "Mở ứng dụng email",
  emailHint:
    "Gmail sẽ mở trong tab mới. Bạn cũng có thể mở ứng dụng email đang dùng hoặc sao chép địa chỉ để soạn thư.",
  elsewhere: "Xem GitHub của mình",
  footerNote: "Phần mềm chỉn chu. Giải pháp thực tiễn.",
  copyright: "Bảo lưu mọi quyền.",
  legal: "Ghi nhận & giấy phép",
  skip: "Đến nội dung chính",
  menuOpen: "Mở điều hướng",
  menuClose: "Đóng điều hướng",
  navigation: "Điều hướng chính",
  language: "Đổi ngôn ngữ",
  theme: "Giao diện",
  system: "Theo hệ thống",
  light: "Sáng",
  dark: "Tối",
  backProjects: "Quay lại dự án",
  projectNavigation: "Điều hướng dự án",
  previousProject: "Dự án trước",
  nextProject: "Dự án tiếp theo",
  role: "Vai trò của tôi",
  highlights: "Điểm nổi bật về kỹ thuật",
  result: "Kết quả",
  stack: "Công nghệ",
  year: "Năm",
  illustration: "Minh họa ý tưởng",
  illustrationNote:
    "Minh họa nguyên bản, không phải ảnh chụp ứng dụng hay sơ đồ kiến trúc của dự án.",
  projectEmpty: "Chưa có dự án bằng ngôn ngữ này.",
  notFoundTitle: "Không tìm thấy trang này.",
  notFoundText:
    "Địa chỉ có thể đã thay đổi hoặc trang không tồn tại. Bạn có thể quay lại để khám phá các dự án.",
  backHome: "Về trang chủ",
  errorTitle: "Đã có lỗi xảy ra.",
  errorText: "Không thể tải trang này. Bạn vui lòng thử lại.",
  retry: "Thử lại",
  resumeTitle: "Kinh nghiệm qua một tài liệu.",
  resumeIntro:
    "Thông tin học vấn, kỹ năng và kinh nghiệm dự án được tổng hợp trong CV.",
  resumeLanguage: "PDF · Tiếng Anh",
  resumeUnavailable:
    "CV đang được cập nhật. Bạn có thể gửi email để nhận bản mới nhất.",
  experience: {
    title: "Kinh nghiệm làm việc",
    position: "Thực tập sinh phát triển ứng dụng di động",
    company: "FAU",
    location: "Đà Nẵng, Việt Nam",
    start: "Tháng 9/2025",
    present: "Hiện tại",
    summary: "Tham gia phát triển ứng dụng Flutter, tập trung vào xây dựng giao diện, điều hướng, quản lý trạng thái và các tương tác người dùng.",
    responsibilities: [
      "Xây dựng các thành phần giao diện, bố cục thích ứng với kích thước màn hình và chức năng cho người dùng, sử dụng BLoC để quản lý trạng thái.",
      "Tham gia thiết kế UI/UX, điều hướng và hiệu ứng tương tác giữa các màn hình ứng dụng.",
      "Tham gia xử lý lỗi, tối ưu hiệu năng, kiểm thử và xây dựng tài liệu kỹ thuật.",
    ],
  },
  legalTitle: "Ghi nhận & giấy phép",
  legalIntro:
    "Thiết kế và nội dung portfolio dành cho Đặng Hoàng Huy, phát triển từ mã nguồn Paperframe theo giấy phép MIT.",
  fontCredit:
    "Manrope và Newsreader được lưu trữ cùng website theo SIL Open Font License 1.1. Nội dung giấy phép được phân phối kèm các tệp phông chữ.",
  mediaCredit:
    "Hình ảnh dự án là minh họa ý tưởng nguyên bản. Website không sao chép ảnh ứng dụng của bên thứ ba hay mã nguồn dự án độc quyền.",
  mitLabel: "Giấy phép MIT gốc",
  fontLabel: "Giấy phép phông chữ",
  sourceLabel: "Mã nguồn portfolio",
};
export function getSiteContent(locale: Locale) {
  return locale === "vi" ? vi : en;
}
export type SiteDictionary = Dictionary;
