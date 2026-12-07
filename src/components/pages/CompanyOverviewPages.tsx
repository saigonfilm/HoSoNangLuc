import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

export function Page03OpenLetter() {
  return (
    <section className="profile-page has-spread-bg" id="page-03">
      <div className="spread-bg-wrap" aria-hidden="true">
        <img
          className="spread-bg-img spread-bg-right"
          src="/assets/images/landmark81-spread.webp"
          alt=""
        />
        <div className="spread-bg-veil" />
      </div>
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">Thư Ngỏ</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div style={{ marginBottom: 18 }}>
          <div className="letter-title-box">THƯ NGỎ</div>
          <div className="letter-salutation">
            Kính gửi: Quý Khách hàng và Quý Đối tác,
          </div>
        </div>

        <div
          className="letter-body"
          style={{ fontSize: 13.8, lineHeight: 1.84, gap: 16 }}
        >
          <p>
            Lời đầu tiên, thay mặt{" "}
            <strong>
              Công ty Cổ phần Công nghệ Truyền hình Sài Gòn Phim (SAI GON FILM
              PRODUCTIONS)
            </strong>
            , chúng tôi xin gửi tới Quý Khách hàng và Quý Đối tác lời chào trân
            trọng cùng lời chúc sức khỏe, thịnh vượng và thành công bền vững.
          </p>

          <p>
            Được thành lập từ <strong>tháng 01/2008</strong>, trải qua chặng
            đường dài hình thành và phát triển, SaigonFilm tự hào là đơn vị tiên
            phong hoạt động chuyên sâu trong lĩnh vực{" "}
            <em>
              phát hành phim điện ảnh, sản xuất phim quảng cáo (TVC), phim tài
              liệu, phóng sự, chương trình truyền hình, tổ chức sự kiện, tư vấn
              chiến lược, nghiên cứu thị trường và thi công quảng cáo ngoài trời
            </em>
            .
          </p>

          <div
            className="letter-quote"
            style={{ fontSize: 14, padding: "16px 20px", lineHeight: 1.7 }}
          >
            “Với khẩu hiệu <strong>‘Chọn lối tiên phong’ (Leading Choice)</strong>
            , SaigonFilm mong muốn cùng Quý Đối tác kiến tạo những giải pháp
            truyền thông đột phá, ghi dấu ấn khác biệt trên hành trình phát
            triển thương hiệu.”
          </div>

          <p>
            Lấy khách hàng làm mục tiêu trung tâm cho mọi hoạt động, chúng tôi
            không ngừng đầu tư nâng cấp hệ thống thiết bị sản xuất chuẩn 4K, hệ
            thống đạo diễn hình – livestream đa góc máy hiện đại và quy tụ đội
            ngũ đạo diễn, chuyên gia truyền thông giàu kinh nghiệm trong nước
            lẫn quốc tế. Mỗi sản phẩm ra đời đều là sự kết tinh giữa tư duy sáng
            tạo, quy trình chuẩn mực và tinh thần tận tâm cao nhất.
          </p>

          <p>
            Chúng tôi trân trọng gửi đến Quý vị cuốn{" "}
            <strong>Hồ sơ Năng lực</strong> này như lời giới thiệu chân thành
            về năng lực cốt lõi, kinh nghiệm thực chiến và những dự án tiêu biểu
            mà SaigonFilm đã triển khai cùng các đài truyền hình, cơ quan và tập
            đoàn hàng đầu.
          </p>

          <p>
            <em>
              Chân thành cảm ơn Quý Khách hàng đã tin tưởng, đồng hành và rất
              mong được phục vụ Quý vị một cách tốt nhất trong những dự án sắp
              tới!
            </em>
          </p>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">03</span>
      </div>
    </section>
  );
}

export function Page04About() {
  return (
    <section className="profile-page has-spread-bg" id="page-02">
      <div className="spread-bg-wrap" aria-hidden="true">
        <img
          className="spread-bg-img spread-bg-left"
          src="/assets/images/landmark81-spread.webp"
          alt=""
        />
        <div className="spread-bg-veil" />
      </div>
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">Giới Thiệu Tổng Quan</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 28 }}>
          <h2 className="sec-title" style={{ fontSize: 27 }}>
            GIỚI THIỆU <span>CÔNG TY CỔ PHẦN SÀI GÒN PHIM</span>
          </h2>
          <p
            className="sec-subtitle"
            style={{ fontSize: 13.2, color: "#1F242D", fontWeight: 500 }}
          >
            Đơn vị truyền thông, sản xuất phim và giải pháp thương hiệu đồng
            hành cùng doanh nghiệp Việt từ năm 2008.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "space-evenly",
            paddingTop: 18,
            paddingBottom: 16,
          }}
        >
          {/* Floating Block 1: Hành trình & Năng lực cốt lõi */}
          <div style={{ maxWidth: "100%" }}>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                color: "var(--red)",
                textTransform: "uppercase",
                letterSpacing: 1.6,
                marginBottom: 10,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 28,
                  height: 2.5,
                  background: "var(--red)",
                  display: "inline-block",
                }}
              />
              Hành trình &amp; Năng lực cốt lõi
            </div>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.82,
                color: "#111317",
                fontWeight: 500,
                marginBottom: 14,
              }}
            >
              <strong>
                Công ty Cổ phần Công nghệ Truyền hình Sài Gòn Phim (SaigonFilm)
              </strong>{" "}
              được thành lập từ <strong>tháng 01/2008</strong>, hoạt động đa
              lĩnh vực bao gồm: phát hành phim điện ảnh, sản xuất chương trình
              truyền hình, phim quảng cáo, tổ chức sự kiện, dịch vụ quảng cáo,
              tư vấn chiến lược, nghiên cứu thị trường và thi công quảng cáo
              ngoài trời.
            </p>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.82,
                color: "#111317",
                fontWeight: 500,
              }}
            >
              Với tiêu chí{" "}
              <strong>lấy khách hàng làm mục tiêu cho sự phát triển</strong>,
              SaigonFilm không chỉ cung cấp dịch vụ đơn lẻ mà xây dựng giải pháp
              truyền thông tổng thể, giúp doanh nghiệp nâng tầm hình ảnh và
              chinh phục thị trường.
            </p>
          </div>

          {/* Floating Block 2: Khẩu hiệu hành động */}
          <div
            style={{
              borderLeft: "5px solid var(--red)",
              paddingLeft: 22,
              margin: "12px 0",
              maxWidth: 620,
            }}
          >
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 2.2,
                color: "var(--noir)",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              Khẩu hiệu hành động
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 900,
                color: "var(--red)",
                lineHeight: 1.15,
                letterSpacing: -0.4,
              }}
            >
              “CHỌN LỐI TIÊN PHONG”
            </div>
            <p
              style={{
                fontSize: 13.8,
                color: "#14181F",
                fontWeight: 500,
                marginTop: 10,
                lineHeight: 1.75,
              }}
            >
              SaigonFilm mong muốn sẽ cùng Quý Đối tác chọn ra lối đi tiên phong
              để ghi lại dấu ấn riêng biệt trên con đường phát triển của khách
              hàng cũng như của SaigonFilm.
            </p>
          </div>

          {/* Floating Block 3: Định vị giá trị khác biệt */}
          <div
            style={{
              borderTop: "1.5px solid rgba(20, 24, 31, 0.22)",
              paddingTop: 18,
              maxWidth: 640,
            }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 900,
                color: "var(--red-dark)",
                textTransform: "uppercase",
                letterSpacing: 1.4,
                marginBottom: 8,
              }}
            >
              Định vị giá trị khác biệt
            </div>
            <p
              style={{
                fontSize: 14,
                color: "#111317",
                fontWeight: 500,
                lineHeight: 1.8,
              }}
            >
              Kết hợp chặt chẽ giữa{" "}
              <strong>tư duy nghiên cứu thị trường bài bản</strong>,{" "}
              <strong>đạo diễn giàu kinh nghiệm quốc tế</strong> và{" "}
              <strong>hạ tầng kỹ thuật truyền hình hiện đại</strong>.
            </p>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">02</span>
      </div>
    </section>
  );
}

export function PageBusinessLicense() {
  return (
    <section className="profile-page" id="page-04">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">Giấy Phép Kinh Doanh</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <h2 className="sec-title">
            GIẤY PHÉP <span>KINH DOANH</span>
          </h2>
          <p className="sec-subtitle">
            Giấy chứng nhận Đăng ký Doanh nghiệp Công ty Cổ phần — bấm trực tiếp
            vào văn bản để phóng to xem chi tiết.
          </p>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 0,
          }}
        >
          <div
            className="photo-frame"
            style={{
              height: 750,
              width: 536,
              background: "#FFFFFF",
              padding: 8,
              border: "1.5px solid #D5DAE2",
              boxShadow: "0 10px 28px rgba(15, 20, 30, 0.12)",
            }}
          >
            <img
              src="/assets/images/gpkd-sgf.webp"
              alt="Giấy chứng nhận Đăng ký Doanh nghiệp — Công ty CP Công nghệ Truyền hình Sài Gòn Phim (MST: 0313667659)"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
            />
          </div>
        </div>

        <div className="grid-3" style={{ gap: 10, marginTop: 14 }}>
          <div className="card" style={{ padding: "9px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.6 }}>
              Mã số doanh nghiệp
            </div>
            <div style={{ fontSize: 13, fontWeight: 900, color: "var(--red)", marginTop: 2 }}>
              0313667659
            </div>
          </div>
          <div className="card" style={{ padding: "9px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.6 }}>
              Vốn điều lệ
            </div>
            <div style={{ fontSize: 13, fontWeight: 900, color: "var(--noir)", marginTop: 2 }}>
              4.700.000.000 VNĐ
            </div>
          </div>
          <div className="card" style={{ padding: "9px 12px", textAlign: "center" }}>
            <div style={{ fontSize: 9.5, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: 0.6 }}>
              Đại diện pháp luật
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 900, color: "var(--noir)", marginTop: 2 }}>
              Nguyễn Văn Chung
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">04</span>
      </div>
    </section>
  );
}

export function Page05VisionMission() {
  return (
    <section className="profile-page" id="page-05">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-sec">
              Tầm Nhìn &bull; Sứ Mệnh &bull; Giá Trị Cốt Lõi
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 24 }}>
          <h2 className="sec-title">
            TẦM NHÌN, SỨ MỆNH &amp; <span>GIÁ TRỊ CỐT LÕI</span>
          </h2>
          <p className="sec-subtitle">
            SaigonFilm cam kết luôn là sự lựa chọn tốt nhất của Quý doanh nghiệp
            trên mọi chặng đường phát triển thương hiệu.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            flex: 1,
            justifyContent: "space-between",
            paddingBottom: 6,
          }}
        >
          {/* Row 1: Text Left — Photo Right */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.05fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "var(--red)",
                    lineHeight: 1,
                  }}
                >
                  01
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: "var(--red)",
                    textTransform: "uppercase",
                  }}
                >
                  Tầm nhìn
                </span>
              </div>
              <h3
                style={{
                  fontSize: 19,
                  fontWeight: 900,
                  color: "var(--noir)",
                  margin: "0 0 10px 0",
                  lineHeight: 1.25,
                }}
              >
                Dẫn đầu giải pháp truyền thông
              </h3>
              <div
                style={{
                  width: 44,
                  height: 3,
                  background: "var(--red)",
                  borderRadius: 99,
                  marginBottom: 12,
                }}
              />
              <p
                style={{
                  fontSize: 13.2,
                  color: "var(--ink)",
                  lineHeight: 1.72,
                }}
              >
                Trở thành đối tác chiến lược tin cậy hàng đầu tại Việt Nam trong
                lĩnh vực sản xuất phim, chương trình truyền hình và truyền thông
                tích hợp đa nền tảng.
              </p>
            </div>

            <div className="photo-frame" style={{ height: 226 }}>
              <img
                src="/assets/images/vision-studio.webp"
                alt="Sản xuất chương trình truyền hình tại trường quay Sài Gòn Phim"
                style={{ objectPosition: "center center" }}
              />
              <div className="photo-caption">
                Sản xuất chương trình truyền hình &amp; giải pháp truyền thông chuẩn 4K
              </div>
            </div>
          </div>

          <div style={{ height: 1, background: "var(--line)" }} />

          {/* Row 2: Photo Left — Text Right (Xen kẽ) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 1fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div className="photo-frame" style={{ height: 226 }}>
              <img
                src="/assets/images/g1_13.webp"
                alt="Sứ mệnh đồng hành và ghi dấu ấn thương hiệu"
              />
              <div className="photo-caption">
                Đồng hành kiến tạo chiến dịch &amp; dấu ấn thương hiệu khác biệt
              </div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "var(--red)",
                    lineHeight: 1,
                  }}
                >
                  02
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: "var(--red)",
                    textTransform: "uppercase",
                  }}
                >
                  Sứ mệnh
                </span>
              </div>
              <h3
                style={{
                  fontSize: 19,
                  fontWeight: 900,
                  color: "var(--noir)",
                  margin: "0 0 10px 0",
                  lineHeight: 1.25,
                }}
              >
                Ghi dấu ấn cho Đối tác
              </h3>
              <div
                style={{
                  width: 44,
                  height: 3,
                  background: "var(--red)",
                  borderRadius: 99,
                  marginBottom: 12,
                }}
              />
              <p
                style={{
                  fontSize: 13.2,
                  color: "var(--ink)",
                  lineHeight: 1.72,
                }}
              >
                Cùng doanh nghiệp chọn ra lối đi tiên phong bằng những sản phẩm
                hình ảnh sắc nét, chiến dịch thực chiến hiệu quả và giá trị
                thương hiệu bền vững.
              </p>
            </div>
          </div>

          <div style={{ height: 1, background: "var(--line)" }} />

          {/* Row 3: Text Left — Photo Right (Xen kẽ) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.05fr",
              gap: 28,
              alignItems: "center",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 32,
                    fontWeight: 900,
                    color: "var(--noir)",
                    lineHeight: 1,
                  }}
                >
                  03
                </span>
                <span
                  style={{
                    fontSize: 11.5,
                    fontWeight: 800,
                    letterSpacing: 2,
                    color: "var(--noir)",
                    textTransform: "uppercase",
                  }}
                >
                  Giá trị cốt lõi
                </span>
              </div>
              <h3
                style={{
                  fontSize: 19,
                  fontWeight: 900,
                  color: "var(--noir)",
                  margin: "0 0 10px 0",
                  lineHeight: 1.25,
                }}
              >
                Tiên phong &bull; Tận tâm &bull; Hiệu quả
              </h3>
              <div
                style={{
                  width: 44,
                  height: 3,
                  background: "var(--noir)",
                  borderRadius: 99,
                  marginBottom: 12,
                }}
              />
              <p
                style={{
                  fontSize: 13.2,
                  color: "var(--ink)",
                  lineHeight: 1.72,
                }}
              >
                Đặt lợi ích và niềm tin khách hàng lên hàng đầu; sáng tạo không
                ngừng; chuẩn xác trong tiến độ và minh bạch trong từng cam kết
                hợp tác.
              </p>
            </div>

            <div className="photo-frame" style={{ height: 226 }}>
              <img
                src="/assets/images/vision-field.webp"
                alt="Ê-kíp tác nghiệp ghi hình thực tế tại hiện trường"
                style={{ objectPosition: "center 45%" }}
              />
              <div className="photo-caption">
                Tận tâm, sáng tạo và chuẩn xác trong từng công đoạn sản xuất
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">05</span>
      </div>
    </section>
  );
}
