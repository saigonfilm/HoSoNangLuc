import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./profile-pages.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
};

export const metadata: Metadata = {
  title:
    "Hồ Sơ Năng Lực — Công Ty CP Công Nghệ Truyền Hình Sài Gòn Phim (SAI GON FILM PRODUCTIONS)",
  description:
    "Hồ sơ năng lực trực tuyến dạng sách lật trang 3D (E-Profile Flipbook) của Công ty Cổ phần Công nghệ Truyền hình Sài Gòn Phim — Truyền thông, Sản xuất Phim 4K, TVC, Chương trình Truyền hình & Tổ chức Sự kiện.",
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
