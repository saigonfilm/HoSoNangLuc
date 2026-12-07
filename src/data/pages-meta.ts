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
    section: "Bìa trước",
    title: "Trang Bìa — Hồ Sơ Năng Lực SaigonFilm",
    shortTitle: "Trang Bìa",
    isCover: true,
  },
  {
    pageNumber: 2,
    index: 1,
    section: "Mục lục",
    title: "Mục Lục — Table of Contents",
    shortTitle: "Mục Lục",
  },
  {
    pageNumber: 3,
    index: 2,
    section: "Phần 01",
    title: "Thư Ngỏ từ Ban Lãnh Đạo",
    shortTitle: "Thư Ngỏ",
  },
  {
    pageNumber: 4,
    index: 3,
    section: "Phần 02",
    title: "Giới Thiệu Tổng Quan Doanh Nghiệp",
    shortTitle: "Giới Thiệu",
  },
  {
    pageNumber: 5,
    index: 4,
    section: "Phần 02",
    title: "Tầm Nhìn, Sứ Mệnh & 6 Cam Kết Vàng",
    shortTitle: "Tầm Nhìn & Cam Kết",
  },
  {
    pageNumber: 6,
    index: 5,
    section: "Phần 03",
    title: "Các Dịch Vụ & Sản Xuất Phim",
    shortTitle: "Sản Xuất Phim",
  },
  {
    pageNumber: 7,
    index: 6,
    section: "Phần 03",
    title: "Quảng Cáo & Tổ Chức Sự Kiện",
    shortTitle: "Quảng Cáo & Sự Kiện",
  },
  {
    pageNumber: 8,
    index: 7,
    section: "Phần 03",
    title: "Tư Vấn Chiến Lược & Nghiên Cứu Thị Trường",
    shortTitle: "Tư Vấn & NCTT",
  },
  {
    pageNumber: 9,
    index: 8,
    section: "Phần 03",
    title: "Thi Công Pano, Bảng Hiệu, LED & OCOP",
    shortTitle: "Thi Công OOH & LED",
  },
  {
    pageNumber: 10,
    index: 9,
    section: "Phần 04",
    title: "Quy Trình Sản Xuất TVC & Phim Tài Liệu",
    shortTitle: "Quy Trình TVC & PTL",
  },
  {
    pageNumber: 11,
    index: 10,
    section: "Phần 04",
    title: "Quy Trình Phim Phóng Sự & Hậu Trường",
    shortTitle: "Quy Trình Phóng Sự",
  },
  {
    pageNumber: 12,
    index: 11,
    section: "Phần 05",
    title: "Cơ Cấu Tổ Chức & Nhân Sự Chủ Chốt",
    shortTitle: "Nhân Sự Chủ Chốt",
  },
  {
    pageNumber: 13,
    index: 12,
    section: "Phần 06",
    title: "Năng Lực Máy Móc, Thiết Bị & Hạ Tầng",
    shortTitle: "Máy Móc & Thiết Bị",
  },
  {
    pageNumber: 14,
    index: 13,
    section: "Phần 07",
    title: "Chương Trình Chuyên Đề & Book Quảng Cáo",
    shortTitle: "Chương Trình TV",
  },
  {
    pageNumber: 15,
    index: 14,
    section: "Phần 07",
    title: "Dự Án Tiêu Biểu Đã Thực Hiện",
    shortTitle: "Dự Án Tiêu Biểu",
  },
  {
    pageNumber: 16,
    index: 15,
    section: "Phần 08",
    title: "Thành Tích, Đối Tác & Khách Hàng Tiêu Biểu",
    shortTitle: "Đối Tác & Khách Hàng",
  },
  {
    pageNumber: 17,
    index: 16,
    section: "Phần 09",
    title: "Thông Tin Pháp Lý & Năng Lực Hợp Tác",
    shortTitle: "Thông Tin Pháp Lý",
  },
  {
    pageNumber: 18,
    index: 17,
    section: "Bìa sau",
    title: "Thông Tin Liên Hệ & Bìa Sau",
    shortTitle: "Liên Hệ (Bìa Sau)",
    isCover: true,
  },
];

export const TOC_CHAPTERS: TocChapter[] = [
  {
    num: "01",
    name: "Thư Ngỏ",
    desc: "Lời chào trân trọng từ Ban Lãnh đạo Sài Gòn Phim",
    pageLabel: "03",
    targetIndex: 2,
  },
  {
    num: "02",
    name: "Giới Thiệu Tổng Quan Doanh Nghiệp",
    desc: "Hành trình phát triển, Tầm nhìn, Sứ mệnh & 6 Cam kết vàng",
    pageLabel: "04–05",
    targetIndex: 3,
  },
  {
    num: "03",
    name: "Lĩnh Vực Hoạt Động (6 Mảng Dịch Vụ)",
    desc: "Sản xuất Phim, Quảng cáo, Sự kiện, Tư vấn, Nghiên cứu & Thi công OOH/LED",
    pageLabel: "06–09",
    targetIndex: 5,
  },
  {
    num: "04",
    name: "Quy Trình Triển Khai Sản Xuất",
    desc: "Quy trình chuẩn TVC (7 bước), Phim Tài liệu (7 bước) & Phóng sự (9 bước)",
    pageLabel: "10–11",
    targetIndex: 9,
  },
  {
    num: "05",
    name: "Nhân Sự Chủ Chốt & Cơ Cấu Tổ Chức",
    desc: "Sơ đồ tổ chức chuyên môn & Đội ngũ chuyên gia đạo diễn, truyền thông",
    pageLabel: "12",
    targetIndex: 11,
  },
  {
    num: "06",
    name: "Năng Lực Máy Móc, Thiết Bị & Hậu Kỳ",
    desc: "Hệ thống máy quay, bàn trộn Multi-Cam, Livestream & Truyền hình nội bộ",
    pageLabel: "13",
    targetIndex: 12,
  },
  {
    num: "07",
    name: "Chương Trình Chuyên Đề & Dự Án Tiêu Biểu",
    desc: "Các chương trình VTV/HTV, Book quảng cáo & Hình ảnh dự án thực tế",
    pageLabel: "14–15",
    targetIndex: 13,
  },
  {
    num: "08",
    name: "Thành Tích, Đối Tác & Khách Hàng Tiêu Biểu",
    desc: "Hệ sinh thái đài truyền hình, cơ quan & tập đoàn lớn đồng hành",
    pageLabel: "16",
    targetIndex: 15,
  },
  {
    num: "09",
    name: "Thông Tin Pháp Lý & Năng Lực Hợp Tác",
    desc: "Hồ sơ pháp nhân, năng lực thực thi dự án & đấu thầu",
    pageLabel: "17",
    targetIndex: 16,
  },
  {
    num: "10",
    name: "Thông Tin Liên Hệ",
    desc: "Kết nối trực tiếp cùng đội ngũ Sai Gon Film Productions",
    pageLabel: "18",
    targetIndex: 17,
  },
];
