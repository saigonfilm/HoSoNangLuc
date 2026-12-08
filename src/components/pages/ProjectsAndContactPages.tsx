"use client";

import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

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

        <table className="data-table" style={{ marginBottom: 18 }}>
          <thead>
            <tr>
              <th style={{ width: "25%" }}>Chuyên Đề</th>
              <th style={{ width: "13%" }}>Kênh</th>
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
                <img
                  src="/assets/vtv1-logo.png"
                  alt="VTV1"
                  style={{
                    height: 19,
                    width: "auto",
                    maxWidth: "100%",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/vtv2-logo.png"
                  alt="VTV2"
                  style={{
                    height: 19,
                    width: "auto",
                    maxWidth: "100%",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/htv9-logo.png?v=2"
                  alt="HTV9"
                  style={{
                    height: 17,
                    width: "auto",
                    maxWidth: "100%",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/htv9-logo.png?v=2"
                  alt="HTV9"
                  style={{
                    height: 17,
                    width: "auto",
                    maxWidth: "100%",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/vtv9-logo.png"
                  alt="VTV9"
                  style={{
                    height: 19,
                    width: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/vtv9-logo.png"
                  alt="VTV9"
                  style={{
                    height: 19,
                    width: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
                <img
                  src="/assets/vtv9-logo.png"
                  alt="VTV9"
                  style={{
                    height: 19,
                    width: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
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
            <tr>
              <td>
                <strong>Nông Dân Số</strong>
              </td>
              <td>
                <img
                  src="/assets/vtv10-logo.png"
                  alt="VTV10"
                  style={{
                    height: 19,
                    width: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
              </td>
              <td>
                6h15 – 6h30
                <br />
                sáng Chủ Nhật hàng tuần
              </td>
              <td>
                <strong>15 phút</strong>
              </td>
              <td>
                Chương trình kết nối chuyên gia và nhà vườn nhằm lan tỏa các mô
                hình nông nghiệp công nghệ cao, giải đáp tận gốc bài toán kỹ
                thuật – đầu ra và nâng tầm giá trị nông sản Việt.
              </td>
            </tr>
          </tbody>
        </table>

        <div
          className="card"
          style={{ padding: "16px 20px", marginTop: "auto" }}
        >
          <div
            style={{
              fontSize: 12.2,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              marginBottom: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span>
              Mạng lưới Book Quảng Cáo trên Sóng Truyền Hình &amp; Báo Chí
            </span>
            <span style={{ color: "var(--red)", fontSize: 11 }}>
              Phủ sóng toàn quốc
            </span>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 8,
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
    <section className="profile-page has-metro-bg" id="page-17">
      <div className="spread-bg-wrap" aria-hidden="true">
        <img
          className="spread-bg-img metro-bg-img"
          src="/assets/images/g4_30.webp"
          alt=""
        />
        <div className="metro-bg-veil" />
      </div>
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">
              Thông Tin Pháp Lý &amp; Liên Hệ
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        {/* Hero Brand, Slogan, Thank-you Note & Website QR Code */}
        <div
          style={{
            position: "relative",
            zIndex: 2,
            borderRadius: 14,
            overflow: "hidden",
            background:
              "linear-gradient(145deg, rgba(16, 18, 24, 0.9) 0%, rgba(27, 31, 41, 0.88) 52%, rgba(104, 14, 23, 0.88) 100%)",
            color: "#FFFFFF",
            padding: "20px 24px",
            marginBottom: 18,
            border: "1px solid rgba(255, 215, 130, 0.32)",
            boxShadow: "0 14px 32px rgba(15, 20, 30, 0.24)",
          }}
        >
          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 144px",
              gap: 20,
              alignItems: "center",
            }}
          >
            <div>
              <div style={{ marginBottom: 10 }}>
                <SaigonFilmLogo height={44} withBadge />
              </div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 800,
                  letterSpacing: 2.8,
                  color: "#FFD782",
                  textTransform: "uppercase",
                  marginBottom: 5,
                }}
              >
                “CHỌN LỐI TIÊN PHONG”
              </div>
              <h2
                style={{
                  fontSize: 20.5,
                  fontWeight: 900,
                  lineHeight: 1.2,
                  margin: 0,
                  color: "#FFFFFF",
                }}
              >
                SẴN SÀNG ĐỒNG HÀNH CÙNG THƯƠNG HIỆU CỦA BẠN
              </h2>
              <p
                style={{
                  fontSize: 11.8,
                  fontStyle: "italic",
                  color: "rgba(255,255,255,0.88)",
                  marginTop: 7,
                  marginBottom: 0,
                  lineHeight: 1.5,
                }}
              >
                “Chân thành cảm ơn Quý Khách hàng và Đối tác đã tin tưởng đồng
                hành cùng Sài Gòn Phim trên hành trình kiến tạo giá trị thương
                hiệu.”
              </p>
            </div>

            <div className="back-qr-card" style={{ padding: "9px 9px 8px" }}>
              <img
                src="/assets/images/qr-saigonfilm.webp"
                alt="Mã QR Website chính thức www.saigonfilm.vn"
                style={{ width: 116, height: 116 }}
              />
              <div>
                <div className="back-qr-title">Quét mã QR</div>
                <div className="back-qr-url">saigonfilm.vn</div>
              </div>
            </div>
          </div>
        </div>

        <div className="metro-legal-floating">
          <div className="sec-head" style={{ marginBottom: 4 }}>
            <h2 className="sec-title">
              THÔNG TIN <span>PHÁP LÝ</span> &amp; LIÊN HỆ
            </h2>
            <p className="sec-subtitle">
              Thông tin pháp nhân minh bạch và kênh liên hệ chính thức của Công
              ty Cổ phần Công nghệ Truyền hình Sài Gòn Phim.
            </p>
          </div>

          <div className="metro-legal-divider" aria-hidden="true" />

          <div className="metro-pyramid">
            <div className="metro-pyramid-tier tier-1">
              CÔNG TY CỔ PHẦN CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
            </div>
            <div className="metro-pyramid-tier tier-2">
              1/5E1 Ngô Tất Tố, Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh
            </div>
            <div className="metro-pyramid-tier tier-3">
              <span>
                (028) 6684 9986 &nbsp;&bull;&nbsp; Hotline:{" "}
                <strong style={{ color: "var(--red-dark)" }}>
                  0918.995.991
                </strong>
              </span>
            </div>
            <div className="metro-pyramid-tier tier-4">
              <span>
                <strong>Nguyễn Văn Chung</strong> — Tổng Giám đốc
              </span>
            </div>
            <div className="metro-pyramid-tier tier-5">
              saigonfilmvn@gmail.com
            </div>
            <div className="metro-pyramid-tier tier-6">www.saigonfilm.vn</div>
            <div className="metro-pyramid-apex" aria-hidden="true" />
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
  void isStaticPreview;
  void isActive;
  void soundEnabled;

  return (
    <section className="profile-page back-cover" id="page-18">
      {/* Mirrored crimson geometric anchor blocks matching front cover */}
      <div className="back-red-block back-red-block-1" aria-hidden="true" />
      <div className="back-red-block back-red-block-2" aria-hidden="true" />
      <div className="back-red-block back-red-block-3" aria-hidden="true" />

      {/* Subtle diagonal geometric diamond echoes matching front cover mosaic */}
      <div className="back-soft-diamond back-soft-diamond-1" aria-hidden="true" />
      <div className="back-soft-diamond back-soft-diamond-2" aria-hidden="true" />
      <div className="back-soft-diamond back-soft-diamond-3" aria-hidden="true" />
      <div className="back-outline-diamond back-outline-diamond-1" aria-hidden="true" />
      <div className="back-outline-diamond back-outline-diamond-2" aria-hidden="true" />

      {/* Crisp crimson spine bar along the right edge */}
      <div className="back-red-spine" aria-hidden="true" />
    </section>
  );
}
