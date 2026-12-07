export interface PageMeta {
  pageNumber: number; // 1-based (1..18)
  index: number; // 0-based (0..17)
  section: string;
  title: string;
  shortTitle: string;
  isCover?: boolean;
}

export interface TocChapter {
  num: string;
  name: string;
  desc: string;
  pageLabel: string;
  targetIndex: number; // 0-based page index
}

export const PROFILE_PAGES_META: PageMeta[] = [
  {
    pageNumber: 1,
    index: 0,
    section: "Trang 01",
    title: "Trang Bìa — Hồ Sơ Năng Lực Sài Gòn Phim",
    shortTitle: "Trang Bìa",
    isCover: true,
  },
  {
    pageNumber: 2,
    index: 1,
    section: "Trang 02",
    title: "Giới Thiệu Tổng Quan Doanh Nghiệp",
    shortTitle: "Giới Thiệu",
  },
  {
    pageNumber: 3,
    index: 2,
    section: "Trang 03",
    title: "Thư Ngỏ từ Ban Lãnh Đạo",
    shortTitle: "Thư Ngỏ",
  },
  {
    pageNumber: 4,
    index: 3,
    section: "Trang 04",
    title: "Giấy Phép Kinh Doanh — ĐKKD 0313667659",
    shortTitle: "Giấy Phép KD",
  },
  {
    pageNumber: 5,
    index: 4,
    section: "Trang 05",
    title: "Tầm Nhìn, Sứ Mệnh & Giá Trị Cốt Lõi",
    shortTitle: "Tầm Nhìn & Sứ Mệnh",
  },
  {
    pageNumber: 6,
    index: 5,
    section: "Trang 06",
    title: "Các Dịch Vụ & Sản Xuất Phim",
    shortTitle: "Sản Xuất Phim",
  },
  {
    pageNumber: 7,
    index: 6,
    section: "Trang 07",
    title: "Quảng Cáo & Tổ Chức Sự Kiện",
    shortTitle: "Quảng Cáo & Sự Kiện",
  },
  {
    pageNumber: 8,
    index: 7,
    section: "Trang 08",
    title: "Tư Vấn Chiến Lược & Nghiên Cứu Thị Trường",
    shortTitle: "Tư Vấn & NCTT",
  },
  {
    pageNumber: 9,
    index: 8,
    section: "Trang 09",
    title: "Thi Công Pano, Bảng Hiệu, LED & OCOP",
    shortTitle: "Thi Công Pano & LED",
  },
  {
    pageNumber: 10,
    index: 9,
    section: "Trang 10",
    title: "Quy Trình Sản Xuất TVC & Phim Tài Liệu",
    shortTitle: "Quy Trình TVC & PTL",
  },
  {
    pageNumber: 11,
    index: 10,
    section: "Trang 11",
    title: "Quy Trình Phim Phóng Sự & Hậu Trường",
    shortTitle: "Quy Trình Phóng Sự",
  },
  {
    pageNumber: 12,
    index: 11,
    section: "Trang 12",
    title: "Cơ Cấu Tổ Chức & Nhân Sự Chủ Chốt",
    shortTitle: "Nhân Sự Chủ Chốt",
  },
  {
    pageNumber: 13,
    index: 12,
    section: "Trang 13",
    title: "Năng Lực Máy Móc, Thiết Bị & Hạ Tầng",
    shortTitle: "Máy Móc & Thiết Bị",
  },
  {
    pageNumber: 14,
    index: 13,
    section: "Trang 14",
    title: "Chương Trình Chuyên Đề & Book Quảng Cáo",
    shortTitle: "Chương Trình TV",
  },
  {
    pageNumber: 15,
    index: 14,
    section: "Trang 15",
    title: "Dự Án Tiêu Biểu Đã Thực Hiện",
    shortTitle: "Dự Án Tiêu Biểu",
  },
  {
    pageNumber: 16,
    index: 15,
    section: "Trang 16",
    title: "Thành Tích, Đối Tác & Khách Hàng Tiêu Biểu",
    shortTitle: "Đối Tác & Khách Hàng",
  },
  {
    pageNumber: 17,
    index: 16,
    section: "Trang 17",
    title: "Thông Tin Pháp Lý & Năng Lực Hợp Tác",
    shortTitle: "Thông Tin Pháp Lý",
  },
  {
    pageNumber: 18,
    index: 17,
    section: "Trang 18",
    title: "Thông Tin Liên Hệ & Bìa Sau",
    shortTitle: "Liên Hệ (Bìa Sau)",
    isCover: true,
  },
];

export const TOC_CHAPTERS: TocChapter[] = [
  {
    num: "01",
    name: "Giới Thiệu Tổng Quan Doanh Nghiệp",
    desc: "Hành trình phát triển & định vị giá trị Sài Gòn Phim",
    pageLabel: "02",
    targetIndex: 1,
  },
  {
    num: "02",
    name: "Thư Ngỏ",
    desc: "Lời chào trân trọng từ Ban Lãnh đạo Sài Gòn Phim",
    pageLabel: "03",
    targetIndex: 2,
  },
  {
    num: "03",
    name: "Giấy Phép Kinh Doanh",
    desc: "Giấy chứng nhận Đăng ký Doanh nghiệp — MST: 0313667659",
    pageLabel: "04",
    targetIndex: 3,
  },
  {
    num: "04",
    name: "Tầm Nhìn, Sứ Mệnh & Giá Trị Cốt Lõi",
    desc: "Định hướng phát triển & giá trị cốt lõi cùng đối tác",
    pageLabel: "05",
    targetIndex: 4,
  },
  {
    num: "05",
    name: "Lĩnh Vực Hoạt Động (6 Mảng Dịch Vụ)",
    desc: "Sản xuất Phim, Quảng cáo, Sự kiện, Tư vấn, Nghiên cứu & Thi công Pano/LED",
    pageLabel: "06–09",
    targetIndex: 5,
  },
  {
    num: "06",
    name: "Quy Trình Triển Khai Sản Xuất",
    desc: "Quy trình chuẩn TVC (7 bước), Phim Tài liệu (7 bước) & Phóng sự (9 bước)",
    pageLabel: "10–11",
    targetIndex: 9,
  },
  {
    num: "07",
    name: "Nhân Sự Chủ Chốt & Cơ Cấu Tổ Chức",
    desc: "Sơ đồ tổ chức chuyên môn & Đội ngũ chuyên gia đạo diễn, truyền thông",
    pageLabel: "12",
    targetIndex: 11,
  },
  {
    num: "08",
    name: "Năng Lực Máy Móc, Thiết Bị & Hậu Kỳ",
    desc: "Hệ thống máy quay, bàn trộn Multi-Cam, Livestream & Truyền hình nội bộ",
    pageLabel: "13",
    targetIndex: 12,
  },
  {
    num: "09",
    name: "Chương Trình Chuyên Đề & Dự Án Tiêu Biểu",
    desc: "Các chương trình VTV/HTV, Book quảng cáo & Hình ảnh dự án thực tế",
    pageLabel: "14–15",
    targetIndex: 13,
  },
  {
    num: "10",
    name: "Thành Tích, Đối Tác & Khách Hàng Tiêu Biểu",
    desc: "Hệ sinh thái đài truyền hình, cơ quan & tập đoàn lớn đồng hành",
    pageLabel: "16",
    targetIndex: 15,
  },
  {
    num: "11",
    name: "Thông Tin Pháp Lý & Năng Lực Hợp Tác",
    desc: "Hồ sơ pháp nhân, năng lực thực thi dự án & đấu thầu",
    pageLabel: "17",
    targetIndex: 16,
  },
  {
    num: "12",
    name: "Thông Tin Liên Hệ",
    desc: "Kết nối trực tiếp cùng đội ngũ Sài Gòn Phim",
    pageLabel: "18",
    targetIndex: 17,
  },
];
