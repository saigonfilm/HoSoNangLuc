import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

export function Page06FilmProduction() {
  return (
    <section className="profile-page" id="page-06">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 03</span>
            <span className="top-bar-sec">Lĩnh Vực Hoạt Động</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div className="sec-eyebrow">Core Services &bull; Business Areas</div>
          <h2 className="sec-title">
            CÁC DỊCH VỤ &amp; <span>SẢN XUẤT PHIM</span>
          </h2>
        </div>

        <div className="grid-3" style={{ gap: 9, marginBottom: 16 }}>
          <div
            style={{
              background: "var(--red)",
              color: "#fff",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, opacity: 0.85, fontWeight: 700 }}>
              01 / TRỌNG TÂM
            </div>
            <div style={{ fontSize: 12, fontWeight: 800 }}>
              Sản xuất Phim &amp; Truyền hình
            </div>
          </div>
          <div
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, color: "var(--red)", fontWeight: 700 }}>
              02 / DỊCH VỤ
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 800, color: "var(--noir)" }}
            >
              Quảng cáo &amp; Truyền hình Nội bộ
            </div>
          </div>
          <div
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, color: "var(--red)", fontWeight: 700 }}>
              03 / DỊCH VỤ
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 800, color: "var(--noir)" }}
            >
              Tổ chức Sự kiện &amp; Livestream
            </div>
          </div>
          <div
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, color: "var(--red)", fontWeight: 700 }}>
              04 / DỊCH VỤ
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 800, color: "var(--noir)" }}
            >
              Tư vấn Chiến lược Kinh doanh &amp; TT
            </div>
          </div>
          <div
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, color: "var(--red)", fontWeight: 700 }}>
              05 / DỊCH VỤ
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 800, color: "var(--noir)" }}
            >
              Nghiên cứu Thị trường
            </div>
          </div>
          <div
            style={{
              background: "var(--paper)",
              border: "1px solid var(--line)",
              borderRadius: 6,
              padding: "9px 12px",
            }}
          >
            <div style={{ fontSize: 10, color: "var(--red)", fontWeight: 700 }}>
              06 / DỊCH VỤ
            </div>
            <div
              style={{ fontSize: 12, fontWeight: 800, color: "var(--noir)" }}
            >
              Thi công Pano, Bảng hiệu &amp; LED
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 13.5,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 10,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          01. SẢN XUẤT PHIM &amp; CHƯƠNG TRÌNH TRUYỀN HÌNH
        </div>

        <div className="grid-2" style={{ gap: 12, marginBottom: 14 }}>
          <div className="card-white">
            <div className="pill-badge" style={{ marginBottom: 6 }}>
              Thể loại 1
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Phim Quảng Cáo (TVC) &amp; 3D/2D
            </div>
            <ul className="bullet-list">
              <li>
                Đa dạng định dạng:{" "}
                <strong>Phim 3D &amp; 2D, Phim nhựa, HDV / 4K</strong>.
              </li>
              <li>
                Thời lượng linh hoạt:{" "}
                <strong>10&quot;, 15&quot;, 20&quot;, 30&quot;</strong> đáp ứng
                mọi yêu cầu ý tưởng và kênh phát sóng.
              </li>
              <li>
                Mang đến cho doanh nghiệp giải pháp tối ưu về hình ảnh, âm thanh
                và thông điệp bán hàng.
              </li>
            </ul>
          </div>

          <div className="card-white">
            <div className="pill-badge" style={{ marginBottom: 6 }}>
              Thể loại 2
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Phim Phóng Sự
            </div>
            <ul className="bullet-list">
              <li>
                Khai thác ngắn gọn, nhanh chóng, tập trung giới thiệu sự kiện
                hoặc sản phẩm cụ thể.
              </li>
              <li>
                <strong>Phóng sự ngắn (1 – 5 phút):</strong> Thể hiện dưới dạng
                Bản tin / Lịch tin lưu giữ hình ảnh cơ quan, doanh nghiệp.
              </li>
              <li>
                <strong>Phóng sự dài (5 – 15 phút):</strong> Bản tin chuyên sâu
                hơn, cô đọng và trực quan.
              </li>
            </ul>
          </div>

          <div className="card-white">
            <div className="pill-badge" style={{ marginBottom: 6 }}>
              Thể loại 3
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Phim Tài Liệu Doanh Nghiệp
            </div>
            <ul className="bullet-list">
              <li>
                Chuyên sâu về mọi đề tài, cung cấp một tác phẩm hoàn chỉnh về{" "}
                <strong>thương hiệu &amp; lịch sử doanh nghiệp</strong>.
              </li>
              <li>
                Đạt chuẩn phát sóng trên các kênh truyền hình trung ương &amp;
                địa phương.
              </li>
              <li>
                Trở thành bộ phim truyền thống và phương thức quảng bá thương
                hiệu có chiều sâu đặc biệt.
              </li>
            </ul>
          </div>

          <div className="card-white">
            <div className="pill-badge" style={{ marginBottom: 6 }}>
              Thể loại 4
            </div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Phim Điện Ảnh &amp; Chương Trình Truyền Hình
            </div>
            <ul className="bullet-list">
              <li>
                Sản xuất và phát hành phim điện ảnh, chương trình truyền hình
                chuyên đề, talkshow trường quay.
              </li>
              <li>
                Quay dựng chuẩn điện ảnh 4K, flycam nghệ thuật và hậu kỳ màu sắc
                – âm thanh chuyên nghiệp.
              </li>
              <li>
                Tư vấn kịch bản, biên tập nội dung và kết nối phát sóng trọn
                gói.
              </li>
            </ul>
          </div>
        </div>

        <div className="grid-4" style={{ gap: 10, marginTop: "auto" }}>
          <div className="photo-frame" style={{ height: 142 }}>
            <img src="/assets/images/g4_26.jpg" alt="TVC Quảng cáo" />
            <div className="photo-caption">TVC Quảng cáo</div>
          </div>
          <div className="photo-frame" style={{ height: 142 }}>
            <img src="/assets/images/g4_38.jpg" alt="Quảng cáo 3D VFX" />
            <div className="photo-caption">Kỹ xảo 3D / VFX</div>
          </div>
          <div className="photo-frame" style={{ height: 142 }}>
            <img src="/assets/images/g4_28.jpg" alt="Chương trình truyền hình" />
            <div className="photo-caption">Chương trình Truyền hình</div>
          </div>
          <div className="photo-frame" style={{ height: 142 }}>
            <img src="/assets/images/g4_43.jpg" alt="Phim điện ảnh" />
            <div className="photo-caption">Phim Điện Ảnh 4K</div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">06</span>
      </div>
    </section>
  );
}

export function Page07AdvertisingEvents() {
  return (
    <section className="profile-page" id="page-07">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 03</span>
            <span className="top-bar-sec">Quảng Cáo &amp; Tổ Chức Sự Kiện</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div style={{ marginBottom: 20 }}>
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              marginBottom: 10,
              borderLeft: "4px solid var(--red)",
              paddingLeft: 10,
            }}
          >
            02. DỊCH VỤ QUẢNG CÁO &amp; TRUYỀN HÌNH NỘI BỘ
          </div>
          <div className="grid-2" style={{ gap: 14, alignItems: "stretch" }}>
            <div
              className="card-white"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <p
                  style={{
                    fontSize: 11.8,
                    color: "var(--muted)",
                    marginBottom: 10,
                  }}
                >
                  SaigonFilm cung cấp giải pháp quảng cáo đa phương tiện, kết
                  nối trực tiếp thông điệp thương hiệu đến đúng khách hàng mục
                  tiêu:
                </p>
                <ul className="bullet-list">
                  <li>
                    <strong>Hoạch định chiến dịch truyền thông</strong> nhằm
                    phát triển thương hiệu và hệ thống nhận diện thương hiệu.
                  </li>
                  <li>
                    <strong>Tư vấn và Book quảng cáo</strong> trên sóng truyền
                    hình trung ương và địa phương (VTV, HTV, BTV, SCTV,
                    THVL...).
                  </li>
                  <li>
                    <strong>Sáng tạo và phát triển ý tưởng quảng cáo</strong>{" "}
                    đột phá, ấn tượng cho từng dòng sản phẩm.
                  </li>
                  <li>
                    <strong>Phát triển Mạng truyền hình nội bộ</strong> dành
                    riêng cho hệ thống ngân hàng và các tập đoàn kinh tế lớn.
                  </li>
                </ul>
              </div>
              <div
                className="card-accent"
                style={{ marginTop: 12, padding: "9px 12px" }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    color: "var(--red-dark)",
                  }}
                >
                  Mạng Truyền Hình Nội Bộ — Tối Ưu Chi Phí
                </div>
                <div
                  style={{ fontSize: 10.8, color: "var(--ink)", marginTop: 2 }}
                >
                  Tạo kênh truyền hình riêng tại điểm giao dịch, tận dụng tối đa
                  lợi thế sẵn có để phổ biến thông tin đến khách hàng với chi
                  phí thấp nhất.
                </div>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="photo-frame" style={{ height: 176 }}>
                <img
                  src="/assets/images/g4_27.jpg"
                  alt="Chiến dịch quảng cáo Vietlott"
                />
                <div className="photo-caption">
                  Sản xuất TVC &amp; chiến dịch thương hiệu — Vietlott
                </div>
              </div>
              <div className="photo-frame" style={{ height: 152 }}>
                <img
                  src="/assets/images/g4_31.jpg"
                  alt="Quay chụp quảng cáo sản phẩm"
                />
                <div className="photo-caption">
                  Quay dựng hình ảnh quảng cáo sản phẩm thương mại
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 13.5,
              fontWeight: 800,
              color: "var(--noir)",
              textTransform: "uppercase",
              marginBottom: 10,
              borderLeft: "4px solid var(--red)",
              paddingLeft: 10,
            }}
          >
            03. TỔ CHỨC SỰ KIỆN &amp; LIVESTREAM CHUYÊN NGHIỆP
          </div>

          <div
            className="card"
            style={{ marginBottom: 12, padding: "13px 16px" }}
          >
            <p
              style={{ fontSize: 11.8, lineHeight: 1.56, marginBottom: 10 }}
            >
              Chúng tôi tự hào là những{" "}
              <strong>nhà tổ chức sự kiện chu đáo, chuyên nghiệp</strong> — giúp
              khách hàng khám phá những tính năng nổi bật của sản phẩm và cảm
              nhận trọn vẹn thông điệp thương hiệu. Mỗi sự kiện luôn kết hợp
              nhịp nhàng cùng <strong>chương trình PR hiệu quả</strong>, các
              kênh truyền thông tổng lực và{" "}
              <strong>phương án dự phòng sẵn sàng</strong> cho mọi tình huống
              phát sinh.
            </p>
            <div className="grid-4" style={{ gap: 8 }}>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: 6,
                  padding: "8px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{ fontSize: 11, fontWeight: 800, color: "var(--red)" }}
                >
                  Ra mắt sản phẩm
                </div>
                <div
                  style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}
                >
                  Product Launching
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: 6,
                  padding: "8px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{ fontSize: 11, fontWeight: 800, color: "var(--red)" }}
                >
                  Củng cố thương hiệu
                </div>
                <div
                  style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}
                >
                  Brand Activation &amp; Gala
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: 6,
                  padding: "8px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{ fontSize: 11, fontWeight: 800, color: "var(--red)" }}
                >
                  Triển lãm &amp; Hội thảo
                </div>
                <div
                  style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}
                >
                  Exhibition &amp; Summit
                </div>
              </div>
              <div
                style={{
                  background: "#fff",
                  border: "1px solid var(--line)",
                  borderRadius: 6,
                  padding: "8px 10px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{ fontSize: 11, fontWeight: 800, color: "var(--red)" }}
                >
                  Ca nhạc &amp; Festival
                </div>
                <div
                  style={{ fontSize: 10, color: "var(--muted)", marginTop: 2 }}
                >
                  Live Concert &amp; Livestream
                </div>
              </div>
            </div>
          </div>

          <div className="grid-3" style={{ gap: 10, flex: 1 }}>
            <div className="photo-frame" style={{ height: 175 }}>
              <img
                src="/assets/images/g4_32.jpg"
                alt="Sự kiện sân khấu nghệ thuật"
              />
              <div className="photo-caption">
                Sự kiện văn hóa &amp; sân khấu ánh sáng
              </div>
            </div>
            <div className="photo-frame" style={{ height: 175 }}>
              <img
                src="/assets/images/g4_33.jpg"
                alt="Chương trình nghệ thuật Festival"
              />
              <div className="photo-caption">
                Chương trình ca nhạc &amp; Festival Huế
              </div>
            </div>
            <div className="photo-frame" style={{ height: 175 }}>
              <img
                src="/assets/images/g2_18.jpg"
                alt="Livestream đa góc máy ca nhạc"
              />
              <div className="photo-caption">
                Đạo diễn hình &amp; Livestream ca nhạc
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">07</span>
      </div>
    </section>
  );
}

export function Page08ConsultingResearch() {
  return (
    <section className="profile-page" id="page-08">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 03</span>
            <span className="top-bar-sec">
              Tư Vấn &amp; Nghiên Cứu Thị Trường
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div
          style={{
            fontSize: 13.5,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 10,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          04. DỊCH VỤ TƯ VẤN CHIẾN LƯỢC KINH DOANH &amp; TRUYỀN THÔNG
        </div>

        <div className="grid-2" style={{ gap: 14, marginBottom: 14 }}>
          <div
            className="card-white"
            style={{ borderTop: "3px solid var(--red)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 6,
              }}
            >
              4.1 Tư vấn Chiến lược Kinh doanh
            </div>
            <div
              style={{
                background: "var(--paper)",
                padding: "8px 10px",
                borderRadius: 5,
                fontSize: 11,
                marginBottom: 8,
              }}
            >
              <strong>Mục tiêu:</strong> Giúp doanh nghiệp xây dựng kế hoạch
              kinh doanh bài bản và ứng dụng hiệu quả nghiên cứu thị trường,
              marketing vào thực tiễn vận hành.
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Nội dung tư vấn bao gồm:
            </div>
            <ul className="bullet-list">
              <li>Phân tích thị trường tổng thể &amp; đối thủ cạnh tranh</li>
              <li>Phân khúc thị trường và xác lập định vị thương hiệu</li>
              <li>Ứng dụng chiến lược marketing vào hoạt động kinh doanh</li>
              <li>Lập kế hoạch kinh doanh chi tiết theo giai đoạn</li>
            </ul>
          </div>

          <div
            className="card-white"
            style={{ borderTop: "3px solid var(--noir)" }}
          >
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 6,
              }}
            >
              4.2 Tư vấn Lập Chiến lược &amp; Kế hoạch Truyền thông
            </div>
            <div
              style={{
                background: "var(--paper)",
                padding: "8px 10px",
                borderRadius: 5,
                fontSize: 11,
                marginBottom: 8,
              }}
            >
              <strong>Mục tiêu:</strong> Giúp các đại lý quảng cáo và doanh
              nghiệp tối ưu hóa hiệu suất, sử dụng hiệu quả ngân sách truyền
              thông – quảng cáo.
            </div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--noir)",
                marginBottom: 5,
              }}
            >
              Nội dung tư vấn bao gồm:
            </div>
            <ul className="bullet-list">
              <li>Phân tích thị trường truyền thông &amp; hành vi khán giả</li>
              <li>Xây dựng chiến lược truyền thông đa kênh</li>
              <li>
                Lập kế hoạch truyền thông, mua bán và đo lường hiệu quả
              </li>
            </ul>
          </div>
        </div>

        <div
          className="card"
          style={{ padding: "12px 16px", marginBottom: 18 }}
        >
          <div
            style={{
              fontSize: 10.5,
              fontWeight: 800,
              color: "var(--charcoal)",
              textTransform: "uppercase",
              letterSpacing: 0.8,
              marginBottom: 10,
              textAlign: "center",
            }}
          >
            Chu Trình Hoạch Định &amp; Tối Ưu Kế Hoạch Truyền Thông Khép Kín
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 6,
            }}
          >
            <div
              style={{
                background: "var(--red)",
                color: "#fff",
                padding: "8px 10px",
                borderRadius: 6,
                fontSize: 10.2,
                fontWeight: 800,
                textAlign: "center",
                width: 112,
              }}
            >
              Thông tin Marketing đầu vào
            </div>
            <div style={{ color: "var(--red)", fontWeight: 900, fontSize: 14 }}>
              &rarr;
            </div>
            <div
              style={{
                background: "#fff",
                border: "1.5px solid var(--noir)",
                padding: "8px 8px",
                borderRadius: 6,
                fontSize: 10.2,
                fontWeight: 700,
                textAlign: "center",
                flex: 1,
              }}
            >
              1. Chiến lược truyền thông
            </div>
            <div style={{ color: "var(--red)", fontWeight: 900, fontSize: 14 }}>
              &rarr;
            </div>
            <div
              style={{
                background: "#fff",
                border: "1.5px solid var(--noir)",
                padding: "8px 8px",
                borderRadius: 6,
                fontSize: 10.2,
                fontWeight: 700,
                textAlign: "center",
                flex: 1,
              }}
            >
              2. Lập kế hoạch truyền thông
            </div>
            <div style={{ color: "var(--red)", fontWeight: 900, fontSize: 14 }}>
              &rarr;
            </div>
            <div
              style={{
                background: "#fff",
                border: "1.5px solid var(--noir)",
                padding: "8px 8px",
                borderRadius: 6,
                fontSize: 10.2,
                fontWeight: 700,
                textAlign: "center",
                flex: 1,
              }}
            >
              3. Mua bán truyền thông
            </div>
            <div style={{ color: "var(--red)", fontWeight: 900, fontSize: 14 }}>
              &rarr;
            </div>
            <div
              style={{
                background: "#fff",
                border: "1.5px solid var(--noir)",
                padding: "8px 8px",
                borderRadius: 6,
                fontSize: 10.2,
                fontWeight: 700,
                textAlign: "center",
                flex: 1,
              }}
            >
              4. Theo dõi &amp; Mục tiêu TT
            </div>
          </div>
        </div>

        <div
          style={{
            fontSize: 13.5,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 10,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          05. DỊCH VỤ NGHIÊN CỨU THỊ TRƯỜNG
        </div>

        <div
          className="card-accent"
          style={{ marginBottom: 12, padding: "10px 14px" }}
        >
          <strong style={{ color: "var(--red-dark)" }}>Mục tiêu:</strong> Thiết
          kế và thực hiện nghiên cứu thị trường nhằm thấu hiểu sâu sắc về sản
          phẩm, khách hàng và bối cảnh cạnh tranh — cung cấp thông tin hữu ích,
          có tính ứng dụng thực tiễn cao cho việc ra quyết định kinh doanh.
        </div>

        <div className="grid-3" style={{ gap: 11, marginBottom: 14 }}>
          <div className="card-white">
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 5,
              }}
            >
              Nghiên cứu Định lượng
            </div>
            <p style={{ fontSize: 11, color: "var(--ink)", lineHeight: 1.5 }}>
              Khảo sát thống kê khoa học nhằm xác định tỷ lệ và mức độ nhận
              biết, suy nghĩ, nhận định cũng như hành vi ứng xử của nhóm khách
              hàng mục tiêu.
            </p>
          </div>
          <div className="card-white">
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 5,
              }}
            >
              Nghiên cứu Định tính
            </div>
            <p style={{ fontSize: 11, color: "var(--ink)", lineHeight: 1.5 }}>
              Phỏng vấn chuyên sâu (In-depth Interview) hoặc thảo luận nhóm
              (Focus Group) nhằm thăm dò động cơ, giải thích hành vi và dự đoán
              xu hướng.
            </p>
          </div>
          <div className="card-white">
            <div
              style={{
                fontSize: 11.5,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 5,
              }}
            >
              Nghiên cứu Thứ cấp
            </div>
            <p style={{ fontSize: 11, color: "var(--ink)", lineHeight: 1.5 }}>
              Thu thập, tổng hợp và phân tích hệ thống dữ liệu sẵn có từ các
              nguồn báo chí, truyền hình, báo cáo ngành và nền tảng số
              (Internet).
            </p>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 12, marginTop: "auto" }}>
          <div className="photo-frame" style={{ height: 185 }}>
            <img
              src="/assets/images/g4_34.jpg"
              alt="Hội thảo Định vị Doanh nghiệp"
            />
            <div className="photo-caption">
              Hội thảo “Định vị Doanh nghiệp trong Chuỗi cung ứng Toàn cầu”
            </div>
          </div>
          <div className="photo-frame" style={{ height: 185 }}>
            <img
              src="/assets/images/g1_04.jpg"
              alt="Phỏng vấn khảo sát thực địa"
            />
            <div className="photo-caption">
              Triển khai phỏng vấn &amp; ghi nhận ý kiến thực địa
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">08</span>
      </div>
    </section>
  );
}

export function Page09OohAndOcop() {
  return (
    <section className="profile-page" id="page-09">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 03</span>
            <span className="top-bar-sec">
              Thi Công Quảng Cáo &amp; Hình Ảnh Sản Phẩm
            </span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div className="sec-eyebrow">
            OOH Construction &amp; Commercial Visuals
          </div>
          <h2 className="sec-title">
            THI CÔNG <span>PANO, BẢNG HIỆU, LED</span> &amp; HÌNH ẢNH THƯƠNG MẠI
          </h2>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 10,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          06. TƯ VẤN, SẢN XUẤT &amp; LẮP ĐẶT QUẢNG CÁO NGOÀI TRỜI (OOH)
        </div>

        <div className="grid-3" style={{ gap: 12, marginBottom: 16 }}>
          <div className="card-dark" style={{ padding: 15 }}>
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: "#F03543",
                marginBottom: 4,
              }}
            >
              01
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Bảng hiệu, Hộp đèn, Bảng điện tử
            </div>
            <p
              style={{
                fontSize: 11,
                color: "rgba(255,255,255,0.8)",
                lineHeight: 1.5,
              }}
            >
              Tư vấn thiết kế, gia công sản xuất và lắp đặt trọn gói hệ thống
              bảng hiệu, hộp đèn quảng cáo, bảng điện tử nhận diện thương hiệu
              cho trụ sở, showroom, chuỗi đại lý.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--red)", padding: 15 }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: "var(--red)",
                marginBottom: 4,
              }}
            >
              02
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Sản xuất &amp; Lắp đặt Pano, Billboard
            </div>
            <p style={{ fontSize: 11, color: "var(--ink)", lineHeight: 1.5 }}>
              Thi công kết cấu pano tấm lớn, billboard ngoài trời đạt chuẩn an
              toàn kỹ thuật, tối ưu tầm nhìn tại các tuyến giao thông trọng điểm
              và khu vực thương mại.
            </p>
          </div>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--noir)", padding: 15 }}
          >
            <div
              style={{
                fontSize: 20,
                fontWeight: 900,
                color: "var(--noir)",
                marginBottom: 4,
              }}
            >
              03
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--noir)",
                marginBottom: 6,
                textTransform: "uppercase",
              }}
            >
              Hệ thống Màn hình LED
            </div>
            <p style={{ fontSize: 11, color: "var(--ink)", lineHeight: 1.5 }}>
              Tư vấn, cung cấp và lắp đặt màn hình LED quảng cáo trong nhà,
              ngoài trời và hệ thống màn hình LED sân khấu độ phân giải cao cho
              sự kiện, hội nghị, lễ hội.
            </p>
          </div>
        </div>

        <div className="photo-frame" style={{ height: 164, marginBottom: 16 }}>
          <img
            src="/assets/images/g4_42.jpg"
            alt="Hệ thống màn hình LED sân khấu Festival"
          />
          <div className="photo-caption">
            Triển khai hệ thống Màn hình LED sân khấu &amp; Livestream sự kiện
            văn hóa – thương mại
          </div>
        </div>

        <div
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: "var(--noir)",
            textTransform: "uppercase",
            marginBottom: 6,
            borderLeft: "4px solid var(--red)",
            paddingLeft: 10,
          }}
        >
          SẢN XUẤT HÌNH ẢNH QUẢNG BÁ SẢN PHẨM DOANH NGHIỆP &amp; OCOP
        </div>
        <p
          style={{ fontSize: 11.5, color: "var(--muted)", marginBottom: 10 }}
        >
          Đồng hành cùng các thương hiệu thực phẩm, đặc sản vùng miền và sản
          phẩm đạt chuẩn OCOP trong khâu dàn dựng studio, quay TVC sản phẩm và
          thiết kế hình ảnh quảng bá đa kênh:
        </p>

        <div className="grid-2" style={{ gap: 11, flex: 1 }}>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g4_22.jpg"
              alt="Tỏi ngâm giấm đường Phượng Vĩ OCOP"
              style={{ objectPosition: "center 42%" }}
            />
            <div
              className="photo-caption"
              style={{ padding: "12px 10px 6px" }}
            >
              Tỏi ngâm giấm đường Phượng Vĩ (OCOP Sóc Trăng)
            </div>
          </div>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g4_23.jpg"
              alt="Bánh phồng tôm Cô Hai 3 OCOP"
              style={{ objectPosition: "center 38%" }}
            />
            <div
              className="photo-caption"
              style={{ padding: "12px 10px 6px" }}
            >
              Bánh phồng tôm Cô Hai 3 (Sản phẩm OCOP)
            </div>
          </div>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g4_24.jpg"
              alt="Bánh phồng tôm Nguyên Trân"
              style={{ objectPosition: "center 42%" }}
            />
            <div
              className="photo-caption"
              style={{ padding: "12px 10px 6px" }}
            >
              Bánh phồng tôm Nguyên Trân — Hình ảnh thương mại
            </div>
          </div>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g4_25.jpg"
              alt="Bánh Sữa Ba Xuyên"
              style={{ objectPosition: "center 42%" }}
            />
            <div
              className="photo-caption"
              style={{ padding: "12px 10px 6px" }}
            >
              Bánh Sữa Ba Xuyên — Dàn dựng Studio &amp; Truyền thông
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">09</span>
      </div>
    </section>
  );
}
