import type { Locale } from "@/lib/i18n/locales";

export type ProjectPhoto = { src: string; label: string };
type Frame = [file: string, en: string, vi: string];

const frames: Record<string, Frame[]> = {
  "vnc-viewer": [
    ["remote", "Remote desktop", "Điều khiển từ xa"],
    ["setup", "Connection setup", "Thiết lập kết nối"],
    ["connections", "Saved connections", "Kết nối đã lưu"],
    ["password", "Password prompt", "Nhập mật khẩu"],
    ["controls", "Mouse and gestures", "Chuột và cử chỉ"],
    ["help", "Help and guide", "Hướng dẫn sử dụng"],
  ],
  "3hrecorder": [
    ["editor","Video timeline","Dòng thời gian video"],
    ["setup","Recording setup","Thiết lập ghi hình"],
    ["edit","Editing studio","Phòng chỉnh sửa"],
    ["photo","Photo editor","Chỉnh sửa ảnh"],
    ["toolbox","Drawing tools","Công cụ vẽ"],
  ],
  "document-app": [
    ["tools","File tools","Công cụ xử lý tệp"],
    ["templates","Template library","Thư viện mẫu"],
    ["career","Career templates","Mẫu hồ sơ nghề nghiệp"],
    ["create","New document","Tạo tài liệu"],
    ["business-budget","Budget workbook","Bảng ngân sách"],
    ["event-wedding","Presentation","Bài trình chiếu"],
  ],
  "safebite": [
    ["intro","Scanning guide","Hướng dẫn quét"],
    ["review","Ingredient review","Kiểm tra thành phần"],
    ["insights","Weekly trends","Thống kê theo tuần"],
    ["detail","Scan details","Chi tiết lượt quét"],
    ["chat","Assistant","Trợ lý"],
  ],
  "authenticator": [
    ["accounts","Account list","Danh sách tài khoản"],
    ["pin","PIN setup","Đặt mã PIN"],
    ["generator","Password generator","Tạo mật khẩu"],
    ["settings","Vault settings","Cài đặt kho"],
    ["welcome","Welcome","Chào mừng"],
  ],
  "follower-reports": [
    ["dashboard","Overview","Tổng quan"],
    ["people","Follower list","Danh sách theo dõi"],
    ["compare","Account comparison","Đối chiếu tài khoản"],
    ["settings","History controls","Quản lý lịch sử"],
  ],
  "smart-farm": [
    ["dashboard","Sensor readings","Chỉ số cảm biến"],
    ["manual","Manual controls","Điều khiển thủ công"],
    ["doctor","Plant Doctor","Kiểm tra cây"],
    ["alerts","Sensor alerts","Cảnh báo cảm biến"],
    ["log","Scan history","Lịch sử quét"],
    ["farm-prototype","Greenhouse model","Mô hình nhà kính"],
  ],
  "smart-trash": [
    ["normal","Bin levels","Mức đầy của thùng"],
    ["alert","Full bin alert","Cảnh báo thùng đầy"],
    ["prototype","Physical model","Mô hình thực tế"],
  ],
  "file-storage": [
    ["homepage-view","Desktop client","Ứng dụng máy tính"],
    ["version-history-view","Version history","Lịch sử phiên bản"],
    ["share-dialog","Sharing options","Tùy chọn chia sẻ"],
    ["link","Share link","Liên kết chia sẻ"],
  ],
  "news-aggregator": [
    ["feed","Article feed","Bảng tin"],
    ["night","Dark theme","Giao diện tối"],
    ["topics","Mobile topics","Chủ đề trên di động"],
    ["login","Sign in","Đăng nhập"],
    ["register","Registration","Đăng ký"],
  ],
};

export function projectPhotos(slug: string, locale: Locale): ProjectPhoto[] {
  return (frames[slug] ?? []).map(([file, en, vi]) => ({
    src: `/projects/${slug}/${file}.png`,
    label: locale === "vi" ? vi : en,
  }));
}
