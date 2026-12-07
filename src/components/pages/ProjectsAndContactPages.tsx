"use client";

import React from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";
import { EmbeddedPageVideo } from "./EmbeddedPageVideo";

export function Page14TvPrograms() {
  return (
    <section className="profile-page" id="page-14">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">
              Chương Trình Chuyên Đề &amp; Phát Sóng
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <h2 className="sec-title">
            CÁC CHƯƠNG TRÌNH <span>CHUYÊN ĐỀ TRUYỀN HÌNH</span>
          </h2>
          <p className="sec-subtitle">
            Sản xuất, phối hợp phát sóng các chuyên mục uy tín trên VTV, HTV và
            hệ thống đài truyền hình toàn quốc.
          </p>
        </div>

        <table className="data-table" style={{ marginBottom: 16 }}>
          <thead>
            <tr>
              <th style={{ width: "28%" }}>Chuyên Đề</th>
              <th style={{ width: "10%" }}>Kênh</th>
              <th style={{ width: "17%" }}>Giờ Phát</th>
              <th style={{ width: "11%" }}>Thời Lượng</th>
              <th style={{ width: "34%" }}>Nội Dung &amp; Ghi Chú</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Doanh Nhân Việt Nam</strong>
              </td>
              <td>
                <span className="channel-tag">VTV1</span>
              </td>
              <td>
                21h45 Thứ 3
                <br />
                15h00 Thứ 4
              </td>
              <td>
                <strong>30 phút</strong>
              </td>
              <td>
                Chương trình chính luận giới thiệu và tôn vinh doanh nhân Đất
                Việt.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Bạn Nhà Nông</strong>
                <br />
                <em>Tạp Chí Khoa Học Nông Nghiệp</em>
              </td>
              <td>
                <span className="channel-tag vtv2">VTV2</span>
              </td>
              <td>
                18h T3 &bull; 11h T4
                <br />
                07h T5
              </td>
              <td>
                <strong>3 – 30 phút</strong>
              </td>
              <td>
                Chuyên đề khoa học kết nối nhà sản xuất – nhà khoa học – nhà
                nông (Viện KH Nông Nghiệp Miền Nam cố vấn).
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cùng Bạn Đến Trường</strong>
              </td>
              <td>
                <span className="channel-tag htv">HTV9</span>
              </td>
              <td>20h50</td>
              <td>
                <strong>10 phút</strong>
              </td>
              <td>
                Chương trình xã hội nhân văn dành riêng cho các bạn học sinh –
                sinh viên.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Vì Tuổi Thơ</strong>
              </td>
              <td>
                <span className="channel-tag htv">HTV9</span>
              </td>
              <td>20h30 Thứ 4</td>
              <td>
                <strong>15 phút</strong>
              </td>
              <td>
                Chương trình xã hội ý nghĩa dành cho thiếu nhi và các em tuổi
                thơ.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Ngày Khởi Nghiệp</strong>
              </td>
              <td>
                <span className="channel-tag vtv9">VTV9</span>
              </td>
              <td>20h50 Thứ 6</td>
              <td>
                <strong>15 phút</strong>
              </td>
              <td>
                Chuyên mục đồng hành và tôn vinh cộng đồng doanh nghiệp Việt.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cẩm Nang Ôtô</strong>
              </td>
              <td>
                <span className="channel-tag vtv9">VTV9</span>
              </td>
              <td>
                21h00 Thứ 6
                <br />
                hàng tuần
              </td>
              <td>
                <strong>10 phút</strong>
              </td>
              <td>
                Chuyên đề chuyên sâu về thị trường ôtô, xe máy và công nghệ giao
                thông.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cẩm Nang Sức Khỏe</strong>
              </td>
              <td>
                <span className="channel-tag vtv9">VTV9</span>
              </td>
              <td>
                21h00 Thứ 2
                <br />
                hàng tuần
              </td>
              <td>
                <strong>10 phút</strong>
              </td>
              <td>
                Chuyên đề tư vấn chăm sóc sức khỏe cộng đồng cùng đội ngũ y bác
                sĩ.
              </td>
            </tr>
          </tbody>
        </table>

        <div
          className="card"
          style={{ padding: "13px 15px", marginBottom: 14 }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              marginBottom: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              Mạng lưới Book Quảng Cáo trên Sóng Truyền Hình &amp; Báo Chí
            </span>
            <span style={{ color: "var(--red)", fontSize: 10.5 }}>
              Phủ sóng toàn quốc
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 7,
            }}
          >
            <div className="station-chip">VTV</div>
            <div className="station-chip">HTV</div>
            <div className="station-chip">BTV</div>
            <div className="station-chip">SCTV</div>
            <div className="station-chip">HTVC</div>
            <div className="station-chip">Đài Đồng Nai</div>
            <div className="station-chip">Đài Hà Nội</div>
            <div className="station-chip">Đài Vĩnh Long</div>
            <div className="station-chip">Đài Cần Thơ</div>
            <div className="station-chip">Đài Huế</div>
            <div className="station-chip">Đài Đà Nẵng</div>
            <div className="station-chip">Đài Vũng Tàu</div>
            <div className="station-chip">Đài Long An</div>
            <div className="station-chip" style={{ gridColumn: "span 2" }}>
              Báo Doanh nghiệp Việt Nam
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 12, marginTop: "auto" }}>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g4_40.webp"
              alt="Chương trình Tư vấn Sức khỏe BV ĐH Y Dược & Pfizer"
            />
            <div className="photo-caption">
              Chương trình Tư vấn Sức khỏe — BV Đại học Y Dược TP.HCM &amp;
              Pfizer
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g4_28.webp"
              alt="Talkshow Truyền hình chuyên đề"
            />
            <div className="photo-caption">
              Ghi hình Talkshow &amp; Chương trình Truyền hình tại trường quay
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">12</span>
      </div>
    </section>
  );
}

export function Page15Portfolio() {
  return (
    <section className="profile-page" id="page-15">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">Dự Án Tiêu Biểu</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 12 }}>
          <h2 className="sec-title">
            DỰ ÁN TIÊU BIỂU <span>ĐÃ THỰC HIỆN</span>
          </h2>
          <p className="sec-subtitle">
            Những khung hình thực tế từ các dự án phim điện ảnh 4K, TVC quảng
            cáo, sự kiện nghệ thuật và chương trình truyền hình do SaigonFilm
            sản xuất.
          </p>
        </div>

        <div className="grid-2" style={{ gap: 11, marginBottom: 11 }}>
          <div className="photo-frame" style={{ height: 212 }}>
            <img
              src="/assets/images/g4_30.webp"
              alt="Flycam Metro TP.HCM hoàng hôn"
            />
            <div className="photo-caption">
              Phim Điện Ảnh &amp; Hình ảnh Đô thị 4K — Metro TP.HCM &amp;
              Landmark 81
            </div>
          </div>
          <div className="photo-frame" style={{ height: 212 }}>
            <img
              src="/assets/images/g4_35.webp"
              alt="Flycam Kỳ Đài Huế 4K"
            />
            <div className="photo-caption">
              Ghi hình Flycam chuẩn 4K — Di sản Văn hóa &amp; Kỳ Đài Huế
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ gap: 10, marginBottom: 11 }}>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_27.webp" alt="TVC Vietlott" />
            <div className="photo-caption">TVC Vietlott — Vui là Sẻ Chia</div>
          </div>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_38.webp" alt="TVC Kỹ xảo 3D" />
            <div className="photo-caption">TVC Quảng cáo Kỹ xảo 3D</div>
          </div>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_31.webp" alt="Nước mắm Ba Vui" />
            <div className="photo-caption">Quảng bá thương hiệu Ba Vui</div>
          </div>
        </div>

        <div className="grid-3" style={{ gap: 10, marginBottom: 14 }}>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_32.webp" alt="Sự kiện ánh sáng" />
            <div className="photo-caption">Sự kiện Nghệ thuật Đêm</div>
          </div>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_33.webp" alt="Festival Huế" />
            <div className="photo-caption">Chương trình Festival Huế</div>
          </div>
          <div className="photo-frame" style={{ height: 166 }}>
            <img src="/assets/images/g4_34.webp" alt="Hội thảo truyền hình" />
            <div className="photo-caption">
              Hội thảo Chuỗi cung ứng Toàn cầu
            </div>
          </div>
        </div>

        <div
          className="card"
          style={{ marginTop: "auto", padding: "13px 16px" }}
        >
          <div
            style={{
              fontSize: 11.5,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              marginBottom: 8,
              letterSpacing: 0.5,
            }}
          >
            Dấu ấn Các Tác Phẩm &amp; Chiến Dịch Nổi Bật Khác
          </div>
          <div className="grid-2" style={{ gap: 14 }}>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "var(--red)",
                  marginBottom: 4,
                }}
              >
                Phim Tài Liệu &amp; Ký Sự Địa Phương — Doanh Nghiệp
              </div>
              <ul className="bullet-list">
                <li>
                  <em>Về Cà Mau</em> — Phim tài liệu văn hóa &amp; vùng đất
                </li>
                <li>
                  <em>Rừng chiều Xamat - Tây Ninh</em> — Phim tài liệu chuyên
                  sâu
                </li>
                <li>
                  <em>Long An Tiềm Năng Lợi Thế</em> — Phim xúc tiến đầu tư
                </li>
                <li>
                  <em>Pvpro 20 Năm Chặng Đường Hình Thành Và Phát Triển</em>
                </li>
              </ul>
            </div>
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  color: "var(--red)",
                  marginBottom: 4,
                }}
              >
                TVC Quảng Cáo &amp; Truyền Thông Thương Hiệu Lớn
              </div>
              <ul className="bullet-list">
                <li>
                  TVC ngành Ô tô – Xe máy:{" "}
                  <strong>Mercedes, Ô tô Trường Hải, Xe máy SYM</strong>
                </li>
                <li>
                  TVC Tài chính – Xây dựng:{" "}
                  <strong>Ngân hàng Tín Nghĩa, Tập đoàn Cienco 5</strong>
                </li>
                <li>
                  TVC Hàng tiêu dùng – Xã hội:{" "}
                  <strong>Vietlott, Tân Hiệp Phát, Masan, Vinamilk</strong>
                </li>
                <li>
                  Chuỗi hình ảnh quảng bá đặc sản vùng miền &amp; sản phẩm{" "}
                  <strong>OCOP</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">13</span>
      </div>
    </section>
  );
}

export function Page16Partners() {
  return (
    <section className="profile-page" id="page-16">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">
              Đối Tác &amp; Khách Hàng Tiêu Biểu
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <h2 className="sec-title">
            ĐỐI TÁC &amp; <span>KHÁCH HÀNG TIÊU BIỂU</span>
          </h2>
          <p className="sec-subtitle">
            Niềm tin và sự đồng hành bền chặt của các cơ quan, đài truyền hình
            trung ương – địa phương và các tập đoàn kinh tế hàng đầu là minh
            chứng rõ nét nhất cho uy tín của SaigonFilm.
          </p>
        </div>

        <div
          style={{
            borderRadius: 10,
            overflow: "hidden",
            border: "1px solid var(--line)",
            background: "#F5F6F8",
            marginBottom: 16,
            height: 360,
            padding: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src="/assets/images/g4_37_clean.webp"
            alt="Hệ sinh thái Đối tác & Khách hàng Saigon Film"
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </div>

        <div className="grid-2" style={{ gap: 16, marginBottom: 16 }}>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--red)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--red)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Đối tác Cơ quan &amp; Đài Truyền hình
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              <span className="station-chip">
                Đài Truyền hình Việt Nam (VTV)
              </span>
              <span className="station-chip">
                Đài Truyền hình TP.HCM (HTV)
              </span>
              <span className="station-chip">
                Đài PT-TH Bình Dương (BTV)
              </span>
              <span className="station-chip">
                Đài Truyền hình Kỹ thuật số VTC
              </span>
              <span className="station-chip">
                Đài PT-TH Vĩnh Long (THVL)
              </span>
              <span className="station-chip">
                Đài PT-TH Đồng Nai (ĐNRTV)
              </span>
              <span className="station-chip">
                Đài Truyền hình Cần Thơ (CVTV)
              </span>
              <span className="station-chip">Bộ Giáo Dục &amp; Đào Tạo</span>
              <span className="station-chip">Chicilon Media</span>
              <span className="station-chip">
                Viện KH Nông Nghiệp Miền Nam
              </span>
              <span className="station-chip">SCTV &bull; HTVC</span>
            </div>
          </div>

          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--noir)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                textTransform: "uppercase",
                marginBottom: 10,
              }}
            >
              Khách hàng Doanh nghiệp &amp; Tập đoàn
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Tập đoàn Tân Hiệp Phát (THP Group)
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Tập đoàn Masan (Masan Group)
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Vinamilk
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Vietlott
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Ngân hàng Việt Nam Tín Nghĩa
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Cienco 5 &bull; Cienco 5 Land &bull; Cienco 585
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Bệnh viện ĐH Y Dược TP.HCM
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Pfizer
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Mercedes &bull; Ô tô Trường Hải &bull; SYM
              </span>
              <span
                className="station-chip"
                style={{ borderLeftColor: "var(--noir)" }}
              >
                Các Doanh nghiệp OCOP Sóc Trăng &amp; ĐBSCL
              </span>
            </div>
          </div>
        </div>

        <div className="card-accent" style={{ marginTop: "auto" }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 800,
              color: "var(--red-dark)",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            Thành tựu &amp; Giá trị Hợp tác Bền vững
          </div>
          <p style={{ fontSize: 11.6, color: "var(--ink)", lineHeight: 1.55 }}>
            Hơn 18 năm liên tục giữ vững niềm tin của các đối tác lớn trên khắp
            cả nước; trực tiếp sản xuất hàng trăm tác phẩm phim tài liệu, TVC,
            chương trình truyền hình và sự kiện trực tiếp có sức lan tỏa rộng
            rãi trong cộng đồng doanh nghiệp và xã hội.
          </p>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">14</span>
      </div>
    </section>
  );
}

export function Page17LegalProfile() {
  return (
    <section className="profile-page" id="page-17">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">
              Thông Tin Pháp Lý &amp; Năng Lực Hợp Tác
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 16 }}>
          <h2 className="sec-title">
            THÔNG TIN <span>PHÁP LÝ</span> &amp; NĂNG LỰC HỢP TÁC
          </h2>
          <p className="sec-subtitle">
            Thông tin pháp nhân minh bạch và năng lực sẵn sàng đáp ứng các dự án
            truyền thông, sự kiện và gói thầu chuyên nghiệp.
          </p>
        </div>

        <div
          style={{
            border: "1px solid var(--line)",
            borderRadius: 8,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <table className="legal-table">
            <tbody>
              <tr>
                <th>Tên doanh nghiệp (Tiếng Việt)</th>
                <td>
                  <strong>
                    CÔNG TY CỔ PHẦN CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
                  </strong>
                </td>
              </tr>
              <tr>
                <th>Tên thương hiệu / Giao dịch</th>
                <td>
                  <strong>SAI GON FILM PRODUCTIONS (SaigonFilm)</strong>
                </td>
              </tr>
              <tr>
                <th>Khẩu hiệu (Slogan)</th>
                <td>
                  <em>“Chọn lối tiên phong” — Leading Choice</em>
                </td>
              </tr>
              <tr>
                <th>Thời điểm thành lập</th>
                <td>Tháng 01 năm 2008</td>
              </tr>
              <tr>
                <th>Trụ sở chính</th>
                <td>
                  1/5E1 Ngô Tất Tố, Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh
                </td>
              </tr>
              <tr>
                <th>Điện thoại &amp; Hotline</th>
                <td>
                  (028) 6684 9986 &nbsp;&bull;&nbsp; Hotline:{" "}
                  <strong>0918.995.991</strong>
                </td>
              </tr>
              <tr>
                <th>Email &amp; Website chính thức</th>
                <td>
                  saigonfilmvn@gmail.com &nbsp;&bull;&nbsp;{" "}
                  <strong>www.saigonfilm.vn</strong>
                </td>
              </tr>
              <tr>
                <th>Lĩnh vực đăng ký hoạt động chính</th>
                <td>
                  Sản xuất &amp; phát hành phim điện ảnh, phim quảng cáo (TVC),
                  phim tài liệu, phóng sự, chương trình truyền hình; Dịch vụ
                  quảng cáo &amp; truyền hình nội bộ; Tổ chức sự kiện &amp;
                  Livestream; Tư vấn chiến lược kinh doanh &amp; truyền thông;
                  Nghiên cứu thị trường; Thi công pano, hộp đèn, bảng hiệu, màn
                  hình LED.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 11,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          LỢI THẾ NĂNG LỰC KHI THAM GIA DỰ ÁN &amp; ĐẤU THẦU
        </div>

        <div className="grid-2" style={{ gap: 12, marginBottom: 18 }}>
          <div
            className="card-white"
            style={{ borderLeft: "4px solid var(--red)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 4,
              }}
            >
              01. Pháp nhân uy tín &amp; Bề dày từ 2008
            </div>
            <p
              style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.5 }}
            >
              Hơn 18 năm hoạt động ổn định trong ngành truyền hình – truyền
              thông, sở hữu kinh nghiệm thực thi phong phú với cơ quan nhà nước,
              ngân hàng và tập đoàn lớn.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderLeft: "4px solid var(--noir)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 4,
              }}
            >
              02. Quy trình khép kín — Chủ động tiến độ
            </div>
            <p
              style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.5 }}
            >
              Làm chủ toàn bộ chuỗi giá trị từ khảo sát, biên tập kịch bản,
              thiết bị ghi hình 4K, bàn trộn livestream đến hậu kỳ và book sóng
              phát thanh – truyền hình.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderLeft: "4px solid var(--noir)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 4,
              }}
            >
              03. Đội ngũ Chuyên gia Quốc tế &amp; Bản địa
            </div>
            <p
              style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.5 }}
            >
              Kết hợp tư duy đạo diễn chuẩn Hollywood cùng đội ngũ cố vấn từng
              giữ vị trí lãnh đạo tại TNS Media Vietnam, đảm bảo cả nghệ thuật
              lẫn hiệu quả thị trường.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderLeft: "4px solid var(--red)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 4,
              }}
            >
              04. Năng lực Tài chính &amp; Hồ sơ Minh bạch
            </div>
            <p
              style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.5 }}
            >
              Đáp ứng đầy đủ năng lực tài chính triển khai dự án quy mô lớn; sẵn
              sàng cung cấp Giấy chứng nhận ĐKKD, báo cáo tài chính và hợp đồng
              tương tự theo yêu cầu gói thầu.
            </p>
          </div>
        </div>

        <div className="card-accent" style={{ marginTop: "auto" }}>
          <div
            style={{ fontSize: 11.2, color: "var(--ink)", lineHeight: 1.55 }}
          >
            <strong>Lưu ý dành cho Quý Đối tác &amp; Chủ đầu tư:</strong> Bản
            sao chứng thực Giấy chứng nhận Đăng ký Doanh nghiệp, Báo cáo tài
            chính các năm gần nhất và bộ hồ sơ hợp đồng tương tự sẽ được đính
            kèm đầy đủ theo từng hồ sơ dự thầu hoặc yêu cầu thẩm định năng lực
            cụ thể.
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">15</span>
      </div>
    </section>
  );
}

export function Page18BackCover({
  isStaticPreview,
  isActive,
  soundEnabled,
}: {
  isStaticPreview?: boolean;
  isActive?: boolean;
  soundEnabled?: boolean;
}) {
  const stopFlip = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <section className="profile-page back-cover" id="page-18">
      {/* Subtle atmospheric skyline + cinema filmstrip & geometric accents */}
      <img
        src="/assets/images/landmark81-spread.webp"
        alt=""
        aria-hidden="true"
        className="back-bg-photo cover-bg-photo"
      />
      <div className="back-bg-overlay" aria-hidden="true" />
      <div className="back-geo-accent" aria-hidden="true" />
      <div className="back-filmstrip-right" aria-hidden="true" />
      <div className="cover-red-band" />

      <div className="back-inner">
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 2.2,
              color: "#FFD782",
              textTransform: "uppercase",
            }}
          >
            SAI GON FILM PRODUCTIONS &bull; EST. 2008
          </span>
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: 1.6,
              color: "rgba(255,255,255,0.72)",
            }}
          >
            TP. HỒ CHÍ MINH &bull; SAIGONFILM.VN
          </span>
        </div>

        {/* Hero Brand & Headline */}
        <div style={{ textAlign: "center" }}>
          <div style={{ marginBottom: 8 }}>
            <SaigonFilmLogo height={54} withBadge />
          </div>
          <div
            style={{
              fontSize: 10,
              fontWeight: 800,
              letterSpacing: 3,
              color: "#FFD782",
              textTransform: "uppercase",
              marginBottom: 5,
            }}
          >
            “CHỌN LỐI TIÊN PHONG”
          </div>
          <h2
            style={{
              fontSize: 22.5,
              fontWeight: 900,
              lineHeight: 1.18,
              maxWidth: 560,
              margin: "0 auto",
            }}
          >
            SẴN SÀNG ĐỒNG HÀNH CÙNG THƯƠNG HIỆU CỦA BẠN
          </h2>
          <p
            style={{
              fontSize: 11.8,
              fontStyle: "italic",
              color: "rgba(255,255,255,0.86)",
              marginTop: 6,
              maxWidth: 520,
              marginLeft: "auto",
              marginRight: "auto",
              lineHeight: 1.45,
            }}
          >
            “Chân thành cảm ơn Quý Khách hàng và Đối tác đã tin tưởng đồng hành
            cùng Sài Gòn Phim trên hành trình kiến tạo giá trị thương hiệu.”
          </p>
        </div>

        {/* 4 Key Authority Metrics Strip */}
        <div className="back-metrics-strip">
          <div className="back-metric-item">
            <div className="back-metric-num">18+ NĂM</div>
            <div className="back-metric-lbl">Kinh nghiệm từ 01/2008</div>
          </div>
          <div className="back-metric-item">
            <div className="back-metric-num">500+ DỰ ÁN</div>
            <div className="back-metric-lbl">Phim, TVC &amp; Sự kiện</div>
          </div>
          <div className="back-metric-item">
            <div className="back-metric-num">15+ ĐÀI TH</div>
            <div className="back-metric-lbl">VTV, HTV &amp; Toàn quốc</div>
          </div>
          <div className="back-metric-item">
            <div className="back-metric-num">CHUẨN 4K</div>
            <div className="back-metric-lbl">Quy trình sản xuất khép kín</div>
          </div>
        </div>

        {/* Showreel Video Frame */}
        <div className="back-video-shell">
          <EmbeddedPageVideo
            src="/videos/videocuoi.mp4"
            poster="/assets/images/g4_37_clean.webp"
            frameClassName="back-video-frame"
            isStaticPreview={isStaticPreview}
            isActive={isActive}
            soundEnabled={soundEnabled}
            staticImageSrc="/assets/images/g4_37_clean.webp"
            alt="Sai Gon Film Showreel"
          />
        </div>

        {/* 6 Core Services Strip */}
        <div>
          <div
            style={{
              fontSize: 9.5,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "rgba(255,215,130,0.9)",
              textAlign: "center",
              marginBottom: 6,
            }}
          >
            HỆ SINH THÁI DỊCH VỤ TRỌN GÓI
          </div>
          <div className="back-services-strip">
            <div className="back-service-pill">Sản xuất Phim &amp; TVC 4K</div>
            <div className="back-service-pill">Chương trình Truyền hình</div>
            <div className="back-service-pill">Sự kiện &amp; Livestream</div>
            <div className="back-service-pill">Tư vấn &amp; Nghiên cứu TT</div>
            <div className="back-service-pill">Thi công Pano &amp; LED</div>
            <div className="back-service-pill">Truyền thông OCOP</div>
          </div>
        </div>

        {/* Direct Contact + Scannable QR Code */}
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: 10,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 10.2,
                  fontWeight: 800,
                  letterSpacing: 1.8,
                  textTransform: "uppercase",
                  color: "#FFD782",
                  marginBottom: 2,
                }}
              >
                THÔNG TIN LIÊN HỆ TRỰC TIẾP
              </div>
              <div
                style={{
                  fontSize: 15.5,
                  fontWeight: 900,
                  color: "#fff",
                }}
              >
                CÔNG TY CP CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
              </div>
            </div>
          </div>

          <div className="back-contact-wrap">
            <div className="contact-grid">
              <div className="contact-card">
                <div className="contact-lbl">
                  <MapPin size={11} />
                  <span>Trụ sở chính</span>
                </div>
                <div className="contact-val">
                  1/5E1 Ngô Tất Tố, Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-lbl">
                  <Phone size={11} />
                  <span>Điện thoại &amp; Hotline</span>
                </div>
                <div className="contact-val">
                  Tel:{" "}
                  <a
                    href="tel:02866849986"
                    onMouseDown={stopFlip}
                    onPointerDown={stopFlip}
                    onClick={stopFlip}
                  >
                    08 66849986
                  </a>
                  <br />
                  Hotline:{" "}
                  <a
                    href="tel:0918995991"
                    onMouseDown={stopFlip}
                    onPointerDown={stopFlip}
                    onClick={stopFlip}
                  >
                    0918.995.991
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-lbl">
                  <Mail size={11} />
                  <span>Email liên hệ</span>
                </div>
                <div className="contact-val">
                  <a
                    href="mailto:saigonfilmvn@gmail.com"
                    onMouseDown={stopFlip}
                    onPointerDown={stopFlip}
                    onClick={stopFlip}
                  >
                    saigonfilmvn@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-card">
                <div className="contact-lbl">
                  <Globe size={11} />
                  <span>Website chính thức</span>
                </div>
                <div className="contact-val">
                  <a
                    href="https://www.saigonfilm.vn"
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseDown={stopFlip}
                    onPointerDown={stopFlip}
                    onClick={stopFlip}
                  >
                    www.saigonfilm.vn
                  </a>
                </div>
              </div>
            </div>

            <div className="back-qr-card">
              <img
                src="/assets/images/qr-saigonfilm.webp"
                alt="Mã QR Website chính thức www.saigonfilm.vn"
              />
              <div>
                <div className="back-qr-title">Quét mã QR</div>
                <div className="back-qr-url">saigonfilm.vn</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: 10,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 10,
            color: "rgba(255,255,255,0.68)",
          }}
        >
          <span>&copy; SAI GON FILM PRODUCTIONS &bull; MST: 0313667659</span>
          <span>HỒ SƠ NĂNG LỰC DOANH NGHIỆP &bull; TRANG 16</span>
        </div>
      </div>
    </section>
  );
}
