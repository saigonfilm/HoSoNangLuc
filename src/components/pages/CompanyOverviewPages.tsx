import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

export function Page03OpenLetter() {
  return (
    <section className="profile-page" id="page-03">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 01</span>
            <span className="top-bar-sec">Thư Ngỏ</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 20,
            marginBottom: 10,
          }}
        >
          <div>
            <div className="letter-title-box">THƯ NGỎ</div>
            <div className="letter-salutation">
              Kính gửi: Quý Khách hàng và Quý Đối tác,
            </div>
          </div>
          <div
            style={{
              width: 140,
              height: 86,
              borderRadius: 8,
              overflow: "hidden",
              border: "2px solid var(--red-border)",
              flexShrink: 0,
            }}
          >
            <img
              src="/assets/images/g4_35.jpg"
              alt="Chất lượng 4K"
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="letter-body">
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

          <div className="letter-quote">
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

        <div className="signature-row">
          <div>
            <div
              style={{
                fontSize: 11,
                color: "var(--muted)",
                fontStyle: "italic",
              }}
            >
              TP. Hồ Chí Minh, Trân trọng!
            </div>
            <div
              style={{
                fontSize: 13.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginTop: 4,
                textTransform: "uppercase",
              }}
            >
              BAN LÃNH ĐẠO CÔNG TY
            </div>
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 700,
                color: "var(--red)",
                marginTop: 2,
              }}
            >
              CÔNG TY CP CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
            </div>
          </div>
          <SaigonFilmLogo height={56} />
        </div>

        <div
          className="grid-2"
          style={{ marginTop: 20, flex: 1, maxHeight: 215 }}
        >
          <div className="photo-frame" style={{ height: 200 }}>
            <img
              src="/assets/images/g1_12.jpg"
              alt="Ekip kỹ thuật truyền hình"
            />
            <div className="photo-caption">
              Đội ngũ kỹ thuật &amp; đạo diễn hình tác nghiệp tại sự kiện
            </div>
          </div>
          <div className="photo-frame" style={{ height: 200 }}>
            <img
              src="/assets/images/g4_27.jpg"
              alt="Sản xuất TVC thương hiệu"
            />
            <div className="photo-caption">
              Sản xuất phim quảng cáo &amp; truyền thông thương hiệu lớn
            </div>
          </div>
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
    <section className="profile-page" id="page-04">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 02</span>
            <span className="top-bar-sec">Giới Thiệu Tổng Quan</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head">
          <div className="sec-eyebrow">About Us &bull; Saigon Film Productions</div>
          <h2 className="sec-title">
            GIỚI THIỆU <span>CÔNG TY CỔ PHẦN SÀI GÒN PHIM</span>
          </h2>
          <p className="sec-subtitle">
            Đơn vị truyền thông, sản xuất phim và giải pháp thương hiệu đồng
            hành cùng doanh nghiệp Việt từ năm 2008.
          </p>
        </div>

        <div className="grid-2" style={{ gap: 14, marginBottom: 14 }}>
          <div className="photo-frame" style={{ height: 210 }}>
            <img
              src="/assets/images/g4_29.jpg"
              alt="Phim điện ảnh Saigon Film"
            />
            <div className="photo-caption">
              Sản xuất Phim Điện Ảnh &amp; Hình ảnh Thương hiệu chuẩn 4K
            </div>
          </div>
          <div className="photo-frame" style={{ height: 210 }}>
            <img src="/assets/images/g4_36.jpg" alt="Giải pháp sáng tạo" />
            <div className="photo-caption">
              Ekip tiền kỳ chuyên nghiệp — Sáng tạo trên từng khung hình
            </div>
          </div>
        </div>

        <div className="kpi-strip">
          <div className="kpi-box">
            <div className="kpi-val">
              01<span>/2008</span>
            </div>
            <div className="kpi-lbl">
              Chính thức thành lập &amp; hoạt động bền vững
            </div>
          </div>
          <div className="kpi-box">
            <div className="kpi-val">
              06<span>+</span>
            </div>
            <div className="kpi-lbl">
              Lĩnh vực dịch vụ truyền thông trọn gói
            </div>
          </div>
          <div className="kpi-box">
            <div className="kpi-val">
              14<span>+</span>
            </div>
            <div className="kpi-lbl">
              Đài truyền hình &amp; kênh phát sóng liên kết
            </div>
          </div>
          <div className="kpi-box">
            <div className="kpi-val">
              4K <span>&amp; LIVE</span>
            </div>
            <div className="kpi-lbl">
              Công nghệ quay phim &amp; livestream đa máy quay
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 16, marginTop: 4 }}>
          <div className="card-white">
            <div
              style={{
                fontSize: 12,
                fontWeight: 800,
                color: "var(--red)",
                textTransform: "uppercase",
                letterSpacing: 0.8,
                marginBottom: 8,
              }}
            >
              Hành trình &amp; Năng lực cốt lõi
            </div>
            <p style={{ fontSize: 12, lineHeight: 1.62, marginBottom: 10 }}>
              <strong>
                Công ty Cổ phần Công nghệ Truyền hình Sài Gòn Phim (SaigonFilm)
              </strong>{" "}
              được thành lập từ <strong>tháng 01/2008</strong>, hoạt động đa
              lĩnh vực bao gồm: phát hành phim điện ảnh, sản xuất chương trình
              truyền hình, phim quảng cáo, tổ chức sự kiện, dịch vụ quảng cáo,
              tư vấn chiến lược, nghiên cứu thị trường và thi công quảng cáo
              ngoài trời.
            </p>
            <p style={{ fontSize: 12, lineHeight: 1.62 }}>
              Với tiêu chí{" "}
              <strong>lấy khách hàng làm mục tiêu cho sự phát triển</strong>,
              SaigonFilm không chỉ cung cấp dịch vụ đơn lẻ mà xây dựng giải pháp
              truyền thông tổng thể, giúp doanh nghiệp nâng tầm hình ảnh và
              chinh phục thị trường.
            </p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div className="card-dark">
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: 2,
                  color: "#FFD782",
                  textTransform: "uppercase",
                  marginBottom: 6,
                }}
              >
                Khẩu hiệu hành động — Slogan
              </div>
              <div
                style={{
                  fontSize: 21,
                  fontWeight: 900,
                  color: "#fff",
                  lineHeight: 1.2,
                }}
              >
                “CHỌN LỐI TIÊN PHONG”
              </div>
              <div
                style={{
                  fontSize: 12.5,
                  color: "#F03543",
                  fontWeight: 700,
                  fontStyle: "italic",
                  marginTop: 2,
                }}
              >
                Leading Choice
              </div>
              <p
                style={{
                  fontSize: 11.5,
                  color: "rgba(255,255,255,0.82)",
                  marginTop: 8,
                  lineHeight: 1.55,
                }}
              >
                SaigonFilm mong muốn sẽ cùng Quý Đối tác chọn ra lối đi tiên
                phong để ghi lại dấu ấn riêng biệt trên con đường phát triển của
                khách hàng cũng như của SaigonFilm.
              </p>
            </div>

            <div className="card-accent">
              <div
                style={{
                  fontSize: 11.5,
                  fontWeight: 800,
                  color: "var(--red-dark)",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Định vị giá trị khác biệt
              </div>
              <p
                style={{
                  fontSize: 11.5,
                  color: "var(--ink)",
                  lineHeight: 1.52,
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

        <div style={{ marginTop: 16 }} className="card">
          <div
            style={{
              fontSize: 11,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              letterSpacing: 0.8,
              marginBottom: 8,
            }}
          >
            Hệ sinh thái giá trị dành cho Doanh nghiệp
          </div>
          <div className="grid-3" style={{ gap: 10 }}>
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 6,
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  color: "var(--red)",
                  fontSize: 11.5,
                }}
              >
                01. Tư duy Chiến lược
              </div>
              <div
                style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}
              >
                Nghiên cứu thị trường &amp; hoạch định chiến dịch bám sát mục
                tiêu kinh doanh.
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 6,
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  color: "var(--red)",
                  fontSize: 11.5,
                }}
              >
                02. Sản xuất Toàn diện
              </div>
              <div
                style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}
              >
                Chủ động 100% từ kịch bản, quay phim 4K, dựng hậu kỳ đến sự kiện
                &amp; OOH.
              </div>
            </div>
            <div
              style={{
                background: "#fff",
                border: "1px solid var(--line)",
                borderRadius: 6,
                padding: "10px 12px",
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  color: "var(--red)",
                  fontSize: 11.5,
                }}
              >
                03. Phát sóng Đa kênh
              </div>
              <div
                style={{ fontSize: 11, color: "var(--muted)", marginTop: 3 }}
              >
                Kết nối trực tiếp VTV, HTV, đài địa phương, livestream &amp;
                truyền hình nội bộ.
              </div>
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
            <span className="top-bar-tag">Phần 02</span>
            <span className="top-bar-sec">
              Tầm Nhìn &bull; Sứ Mệnh &bull; Cam Kết
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head">
          <div className="sec-eyebrow">
            Vision &bull; Mission &bull; Core Commitments
          </div>
          <h2 className="sec-title">
            TẦM NHÌN, SỨ MỆNH &amp; <span>CAM KẾT SAIGONFILM</span>
          </h2>
          <p className="sec-subtitle">
            SaigonFilm cam kết luôn là sự lựa chọn tốt nhất của Quý doanh nghiệp
            trên mọi chặng đường phát triển thương hiệu.
          </p>
        </div>

        <div className="grid-3" style={{ marginBottom: 18 }}>
          <div className="card-dark" style={{ padding: 16 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.8,
                color: "#FFD782",
                textTransform: "uppercase",
              }}
            >
              Tầm nhìn
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, margin: "5px 0 8px" }}>
              Dẫn đầu giải pháp truyền thông
            </div>
            <p
              style={{
                fontSize: 11.2,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.55,
              }}
            >
              Trở thành đối tác chiến lược tin cậy hàng đầu tại Việt Nam trong
              lĩnh vực sản xuất phim, chương trình truyền hình và truyền thông
              tích hợp đa nền tảng.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--red)", padding: 16 }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.8,
                color: "var(--red)",
                textTransform: "uppercase",
              }}
            >
              Sứ mệnh
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: "var(--noir)",
                margin: "5px 0 8px",
              }}
            >
              Ghi dấu ấn cho Đối tác
            </div>
            <p style={{ fontSize: 11.2, color: "var(--ink)", lineHeight: 1.55 }}>
              Cùng doanh nghiệp chọn ra lối đi tiên phong bằng những sản phẩm
              hình ảnh sắc nét, chiến dịch thực chiến hiệu quả và giá trị thương
              hiệu bền vững.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--noir)", padding: 16 }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 1.8,
                color: "var(--noir)",
                textTransform: "uppercase",
              }}
            >
              Giá trị cốt lõi
            </div>
            <div
              style={{
                fontSize: 15,
                fontWeight: 800,
                color: "var(--noir)",
                margin: "5px 0 8px",
              }}
            >
              Tiên phong &bull; Tận tâm &bull; Hiệu quả
            </div>
            <p style={{ fontSize: 11.2, color: "var(--ink)", lineHeight: 1.55 }}>
              Đặt lợi ích và niềm tin khách hàng lên hàng đầu; sáng tạo không
              ngừng; chuẩn xác trong tiến độ và minh bạch trong từng cam kết hợp
              tác.
            </p>
          </div>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            letterSpacing: 0.6,
            marginBottom: 11,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              background: "var(--red)",
              display: "inline-block",
              borderRadius: 2,
            }}
          />
          SAIGONFILM LUÔN CAM KẾT
        </div>

        <div className="grid-2" style={{ gap: 12 }}>
          <div className="commit-card">
            <div className="commit-num">01</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Lắng nghe &amp; Đem đến nhiều lựa chọn
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                Luôn lắng nghe nhu cầu thực tế và đề xuất đa dạng phương án sáng
                tạo, phù hợp từng mục tiêu và ngân sách doanh nghiệp.
              </div>
            </div>
          </div>

          <div className="commit-card">
            <div className="commit-num">02</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Tạo dựng Niềm tin &amp; Sự hài lòng tối đa
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                Luôn giữ chữ tín trong từng khâu triển khai, mang lại niềm tin
                bền vững và sự hài lòng ở mức cao nhất cho khách hàng.
              </div>
            </div>
          </div>

          <div className="commit-card">
            <div className="commit-num">03</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Chi phí tối ưu — Hiệu quả vượt trội
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                Tối ưu hóa chi phí đầu tư hợp lý nhất nhưng vẫn đảm bảo chất
                lượng sản xuất cao và hiệu quả truyền thông lan tỏa mạnh mẽ.
              </div>
            </div>
          </div>

          <div className="commit-card">
            <div className="commit-num">04</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Đột phá giải pháp — Gia tăng lợi nhuận
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                Không ngừng đổi mới tư duy và công nghệ để nâng cao hiệu quả
                công việc, mang lại tăng trưởng và lợi nhuận vượt mong đợi.
              </div>
            </div>
          </div>

          <div className="commit-card">
            <div className="commit-num">05</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Thành công của Khách hàng là thành công của chúng tôi
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                SaigonFilm tin rằng chúng tôi chỉ thực sự thành công khi chiến
                dịch và thương hiệu của Quý Khách hàng gặt hái thành công.
              </div>
            </div>
          </div>

          <div className="commit-card">
            <div className="commit-num">06</div>
            <div>
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 12.5,
                  color: "var(--noir)",
                  marginBottom: 3,
                }}
              >
                Bảo mật thông tin — An tâm tuyệt đối
              </div>
              <div
                style={{ fontSize: 11.3, color: "var(--muted)", lineHeight: 1.48 }}
              >
                Cam kết bảo mật chặt chẽ dữ liệu, kịch bản và chiến lược của đối
                tác, tạo sự yên tâm và tin tưởng cao nhất trong hợp tác.
              </div>
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 18, gap: 12 }}>
          <div className="photo-frame" style={{ height: 215 }}>
            <img
              src="/assets/images/g1_08.jpg"
              alt="Ghi hình phỏng vấn chuyên sâu"
              style={{ objectPosition: "center 30%" }}
            />
            <div className="photo-caption">
              Ghi hình phỏng vấn thực tế với hệ thống monitor kiểm soát
            </div>
          </div>
          <div className="photo-frame" style={{ height: 215 }}>
            <img
              src="/assets/images/g1_10.jpg"
              alt="Ekip quay ngoại cảnh"
              style={{ objectPosition: "center 35%" }}
            />
            <div className="photo-caption">
              Ekip quay phim tác nghiệp ngoại cảnh tận tâm
            </div>
          </div>
          <div className="photo-frame" style={{ height: 215 }}>
            <img
              src="/assets/images/g1_11.jpg"
              alt="Sản xuất phim tài liệu"
              style={{ objectPosition: "center 30%" }}
            />
            <div className="photo-caption">
              Sản xuất phim tài liệu &amp; phóng sự chuyên sâu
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
