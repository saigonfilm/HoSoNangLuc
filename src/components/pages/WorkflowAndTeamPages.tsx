import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

export function Page10WorkflowTvcDoc() {
  return (
    <section className="profile-page" id="page-10">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 04</span>
            <span className="top-bar-sec">Quy Trình Triển Khai</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div className="sec-eyebrow">Production Workflow</div>
          <h2 className="sec-title">
            QUY TRÌNH SẢN XUẤT <span>TVC &amp; PHIM TÀI LIỆU</span>
          </h2>
          <p className="sec-subtitle">
            Quy trình vận hành chuẩn hóa, phối hợp đồng bộ giữa các phòng ban
            nhằm đảm bảo chất lượng sáng tạo và đúng tiến độ hợp đồng.
          </p>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 9,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--noir)",
                textTransform: "uppercase",
                borderLeft: "4px solid var(--red)",
                paddingLeft: 10,
              }}
            >
              A. Quy trình Sản xuất Phim Quảng Cáo (TVC) — 7 Bước
            </div>
            <span className="pill-badge">
              10&quot; &bull; 15&quot; &bull; 20&quot; &bull; 30&quot;
            </span>
          </div>

          <div className="workflow-grid">
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B1</span>
                <span className="step-dept">P. Kinh Doanh</span>
              </div>
              <div className="step-desc">
                Tiếp nhận hồ sơ, lắng nghe mục tiêu và yêu cầu truyền thông của
                khách hàng.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B2</span>
                <span className="step-dept">P. Kinh Doanh</span>
              </div>
              <div className="step-desc">
                Lập biên bản ghi nhớ thống nhất hạng mục và tiến hành ký kết hợp
                đồng.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B3</span>
                <span className="step-dept">P. Sáng Tạo</span>
              </div>
              <div className="step-desc">
                Phát triển ý tưởng sáng tạo (Concept), thông điệp chủ đạo và
                kịch bản TVC.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B4</span>
                <span className="step-dept">P. Kỹ Thuật</span>
              </div>
              <div className="step-desc">
                Dựng Storyboard chi tiết gửi đối tác duyệt, chỉnh sửa và thống
                nhất khung hình.
              </div>
            </div>
          </div>

          <div className="workflow-grid-3" style={{ marginTop: 10 }}>
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B5</span>
                <span className="step-dept">P. Kỹ Thuật</span>
              </div>
              <div className="step-desc">
                Lập dự toán chi phí chi tiết, phân bổ thiết bị và phương án sản
                xuất tối ưu.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span className="step-badge">B6</span>
                <span className="step-dept">Ekip Sản Xuất</span>
              </div>
              <div className="step-desc">
                Tổ chức tiền kỳ, bấm máy, dựng hậu kỳ 2D/3D &amp; bàn giao đúng
                hẹn hợp đồng.
              </div>
            </div>
            <div
              className="step-card"
              style={{
                background: "var(--red-soft)",
                borderColor: "var(--red-border)",
              }}
            >
              <div className="step-head">
                <span className="step-badge">B7</span>
                <span className="step-dept">Nghiệm Thu</span>
              </div>
              <div className="step-desc">
                Hoàn thiện hiệu chỉnh cuối cùng cùng đối tác, nghiệm thu &amp;
                tư vấn phát sóng.
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 9,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                color: "var(--noir)",
                textTransform: "uppercase",
                borderLeft: "4px solid var(--noir)",
                paddingLeft: 10,
              }}
            >
              B. Quy trình Sản xuất Phim Tài Liệu — 7 Bước
            </div>
            <span
              className="pill-badge"
              style={{
                background: "var(--paper)",
                color: "var(--noir)",
                borderColor: "var(--line)",
              }}
            >
              Chuẩn Phát Sóng Truyền Hình
            </span>
          </div>

          <div className="workflow-grid">
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B1
                </span>
                <span className="step-dept">P. Kinh Doanh</span>
              </div>
              <div className="step-desc">
                Nhận hồ sơ yêu cầu sản xuất phim tài liệu từ cơ quan, doanh
                nghiệp.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B2
                </span>
                <span className="step-dept">P. Kinh Doanh</span>
              </div>
              <div className="step-desc">
                Tiếp nhận tư liệu, lập biên bản ghi nhớ với khách hàng &amp; ký
                kết hợp đồng.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B3
                </span>
                <span className="step-dept">P. Nội Dung</span>
              </div>
              <div className="step-desc">
                Nghiên cứu đề tài chuyên sâu, biên tập và viết kịch bản phim tài
                liệu.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B4
                </span>
                <span className="step-dept">P. Kỹ Thuật</span>
              </div>
              <div className="step-desc">
                Khảo sát thực địa, lựa chọn bối cảnh quay và nhân vật phỏng vấn
                phù hợp.
              </div>
            </div>
          </div>

          <div className="workflow-grid-3" style={{ marginTop: 10 }}>
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B5
                </span>
                <span className="step-dept">P. Kỹ Thuật</span>
              </div>
              <div className="step-desc">
                Lên dự toán chi phí, lịch trình ghi hình và phương án sản xuất
                chi tiết.
              </div>
            </div>
            <div className="step-card">
              <div className="step-head">
                <span
                  className="step-badge"
                  style={{ background: "var(--noir)" }}
                >
                  B6
                </span>
                <span className="step-dept">Đạo Diễn &amp; Ekip</span>
              </div>
              <div className="step-desc">
                Chọn Đạo diễn, thành lập ê-kíp sản xuất, ghi hình – hậu kỳ &amp;
                giao đúng hạn.
              </div>
            </div>
            <div
              className="step-card"
              style={{
                background: "var(--red-soft)",
                borderColor: "var(--red-border)",
              }}
            >
              <div className="step-head">
                <span className="step-badge">B7</span>
                <span className="step-dept">Phát Sóng</span>
              </div>
              <div className="step-desc">
                Tư vấn kế hoạch và hỗ trợ phát sóng trên các đài truyền hình
                theo yêu cầu.
              </div>
            </div>
          </div>
        </div>

        <div className="grid-2" style={{ gap: 12, marginTop: "auto" }}>
          <div className="photo-frame" style={{ height: 190 }}>
            <img
              src="/assets/images/g1_02.jpg"
              alt="Ghi hình tiền kỳ hiện trường"
            />
            <div className="photo-caption">
              Tiền kỳ: Ghi hình thực tế với hệ thống chống rung DJI Ronin
            </div>
          </div>
          <div className="photo-frame" style={{ height: 190 }}>
            <img src="/assets/images/g2_15.jpg" alt="Dựng phim hậu kỳ" />
            <div className="photo-caption">
              Hậu kỳ: Dựng phim đa lớp, chỉnh màu &amp; xử lý âm thanh chuẩn
              phát sóng
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">10</span>
      </div>
    </section>
  );
}

export function Page11WorkflowReportage() {
  return (
    <section className="profile-page" id="page-11">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 04</span>
            <span className="top-bar-sec">Quy Trình Phóng Sự &amp; Hậu Trường</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 12 }}>
          <div className="sec-eyebrow">
            Reportage Workflow &amp; Behind The Scenes
          </div>
          <h2 className="sec-title">
            QUY TRÌNH <span>PHIM PHÓNG SỰ (9 BƯỚC)</span> &amp; TÁC NGHIỆP
          </h2>
        </div>

        <div className="workflow-grid-3" style={{ gap: 9, marginBottom: 18 }}>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B1</span>
              <span className="step-dept">P. Kinh Doanh</span>
            </div>
            <div className="step-desc">
              Tiếp nhận yêu cầu sản xuất phóng sự ngắn (1–5&apos;) hoặc phóng sự
              dài (5–15&apos;).
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B2</span>
              <span className="step-dept">P. Kinh Doanh</span>
            </div>
            <div className="step-desc">
              Lập biên bản ghi nhớ nội dung làm việc gửi khách hàng xác nhận.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B3</span>
              <span className="step-dept">P. Nội Dung</span>
            </div>
            <div className="step-desc">
              Biên tập viên viết đề cương kịch bản bám sát thông điệp cốt lõi.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B4</span>
              <span className="step-dept">P. Kinh Doanh</span>
            </div>
            <div className="step-desc">
              Thống nhất phương án, tiến độ và ký kết hợp đồng sản xuất chính
              thức.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B5</span>
              <span className="step-dept">P. Nội Dung</span>
            </div>
            <div className="step-desc">
              Hoàn thiện kịch bản chi tiết chương trình, lời bình và danh sách
              phỏng vấn.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B6</span>
              <span className="step-dept">P. Nội Dung</span>
            </div>
            <div className="step-desc">
              Phối hợp điều phối và tổ chức ê-kíp quay phim, ánh sáng, MC chuyên
              trách.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B7</span>
              <span className="step-dept">Ekip Sản Xuất</span>
            </div>
            <div className="step-desc">
              Triển khai ghi hình hiện trường, thu âm trực tiếp và dựng hậu kỳ
              hoàn chỉnh.
            </div>
          </div>
          <div className="step-card">
            <div className="step-head">
              <span className="step-badge">B8</span>
              <span className="step-dept">Bàn Giao</span>
            </div>
            <div className="step-desc">
              Bàn giao sản phẩm hoàn thiện đảm bảo chất lượng, đúng thời hạn hợp
              đồng.
            </div>
          </div>
          <div
            className="step-card"
            style={{
              background: "var(--red-soft)",
              borderColor: "var(--red-border)",
            }}
          >
            <div className="step-head">
              <span className="step-badge">B9</span>
              <span className="step-dept">Phát Sóng</span>
            </div>
            <div className="step-desc">
              Tư vấn phát sóng trong các chuyên mục phù hợp của đài truyền hình
              theo yêu cầu.
            </div>
          </div>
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
          HÌNH ẢNH HẬU TRƯỜNG TÁC NGHIỆP THỰC TẾ CỦA EKIP SAIGONFILM
        </div>

        <div className="grid-3" style={{ gap: 10, flex: 1 }}>
          <div className="photo-frame" style={{ height: 175 }}>
            <img src="/assets/images/g1_01.jpg" alt="Quay phóng sự đêm" />
            <div className="photo-caption">
              Ghi hình phóng sự thực tế hiện trường đêm
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g1_03.jpg"
              alt="Tác nghiệp phóng sự thương mại"
            />
            <div className="photo-caption">
              Ekip quay phóng sự đời sống &amp; thị trường
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g1_06.jpg"
              alt="Setup ánh sáng hiện trường"
            />
            <div className="photo-caption">
              Bố trí ánh sáng &amp; quay phỏng vấn nhân vật
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img src="/assets/images/g3_20.jpg" alt="Ghi hình gimbal Ronin" />
            <div className="photo-caption">
              Ghi hình chuyển động mượt mà với Gimbal
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g1_05.jpg"
              alt="Đoàn quay phóng sự đêm"
              style={{ objectPosition: "center 35%" }}
            />
            <div className="photo-caption">
              Tác nghiệp nhóm hiện trường đa góc máy
            </div>
          </div>
          <div className="photo-frame" style={{ height: 175 }}>
            <img
              src="/assets/images/g1_09.jpg"
              alt="Ghi hình phóng sự nông nghiệp"
              style={{ objectPosition: "center 45%" }}
            />
            <div className="photo-caption">
              Ghi hình chuyên đề nông nghiệp &amp; tự nhiên
            </div>
          </div>
        </div>
      </div>

      <div className="page-footer">
        <span className="page-footer-brand">
          SAI GON FILM PRODUCTIONS &bull; HỒ SƠ NĂNG LỰC
        </span>
        <span className="page-num-badge">11</span>
      </div>
    </section>
  );
}

export function Page12TeamAndOrg() {
  return (
    <section className="profile-page" id="page-12">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 05</span>
            <span className="top-bar-sec">Nhân Sự &amp; Cơ Cấu Tổ Chức</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div className="sec-eyebrow">Organization &amp; Key Personnel</div>
          <h2 className="sec-title">
            CƠ CẤU TỔ CHỨC &amp; <span>NHÂN SỰ CHỦ CHỐT</span>
          </h2>
        </div>

        <div
          className="card"
          style={{ padding: "14px 14px 16px", marginBottom: 16 }}
        >
          <div className="org-box root">
            <div className="org-title">BAN GIÁM ĐỐC &bull; ĐIỀU HÀNH</div>
            <div className="org-sub">
              CÔNG TY CP CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
            </div>
          </div>
          <div
            style={{
              width: 2,
              height: 14,
              background: "var(--red)",
              margin: "0 auto",
            }}
          />
          <div
            style={{
              height: 2,
              background: "var(--red)",
              margin: "0 9%",
              position: "relative",
            }}
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 8,
              marginTop: 10,
            }}
          >
            <div className="org-box">
              <div className="org-title">P. Kinh Doanh</div>
              <div className="org-sub">
                Tiếp nhận, tư vấn, hợp đồng &amp; book sóng
              </div>
            </div>
            <div className="org-box">
              <div className="org-title">P. Sáng Tạo</div>
              <div className="org-sub">Concept TVC, ý tưởng quảng cáo</div>
            </div>
            <div className="org-box">
              <div className="org-title">P. Nội Dung</div>
              <div className="org-sub">
                Kịch bản, biên tập, điều phối sản xuất
              </div>
            </div>
            <div className="org-box">
              <div className="org-title">P. Kỹ Thuật</div>
              <div className="org-sub">
                Đạo diễn, quay phim, hậu kỳ &amp; Livestream
              </div>
            </div>
            <div className="org-box">
              <div className="org-title">Sự Kiện &amp; NCTT</div>
              <div className="org-sub">
                Event, Tư vấn chiến lược, OOH/LED
              </div>
            </div>
          </div>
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
          ĐỘI NGŨ CHUYÊN GIA &amp; NHÂN SỰ CHỦ CHỐT
        </div>

        <div className="grid-2" style={{ gap: 14, marginBottom: 14 }}>
          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--red)" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <div>
                <div
                  style={{ fontSize: 15, fontWeight: 900, color: "var(--noir)" }}
                >
                  DAVIT VO
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--red)",
                    textTransform: "uppercase",
                  }}
                >
                  Đạo diễn — Giám đốc Kỹ thuật
                </div>
              </div>
              <span className="pill-badge">Quốc tịch Mỹ</span>
            </div>
            <ul className="bullet-list">
              <li>
                <strong>Trình độ &amp; Kinh nghiệm:</strong> Tốt nghiệp Bằng Đạo
                diễn tại <strong>Hollywood</strong>; <strong>5 năm</strong> kinh
                nghiệm làm việc tại Mỹ và <strong>6 năm</strong> kinh nghiệm làm
                việc tại Việt Nam.
              </li>
              <li>
                <strong>Phim tài liệu tiêu biểu:</strong> <em>Về Cà Mau</em>,{" "}
                <em>Rừng chiều Xamat - Tây Ninh</em>,{" "}
                <em>Long An Tiềm Năng Lợi Thế</em>,{" "}
                <em>Pvpro 20 Năm Chặng Đường Hình Thành Và Phát Triển</em>...
              </li>
              <li>
                <strong>TVC tiêu biểu:</strong> Tham gia sản xuất cho nhiều
                thương hiệu lớn như{" "}
                <em>
                  Mercedes, Ô tô Trường Hải, Xe máy SYM, Ngân hàng Tín Nghĩa,
                  Cienco 5
                </em>
                ...
              </li>
            </ul>
          </div>

          <div
            className="card-white"
            style={{ borderTop: "4px solid var(--noir)" }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <div>
                <div
                  style={{ fontSize: 15, fontWeight: 900, color: "var(--noir)" }}
                >
                  CHUYÊN GIA CHIẾN LƯỢC
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--red)",
                    textTransform: "uppercase",
                  }}
                >
                  Truyền thông &amp; Nghiên cứu Thị trường
                </div>
              </div>
              <span
                className="pill-badge"
                style={{
                  background: "var(--paper)",
                  color: "var(--noir)",
                  borderColor: "var(--line)",
                }}
              >
                12+ Năm KN
              </span>
            </div>
            <ul className="bullet-list">
              <li>
                <strong>5 năm</strong> kinh doanh &amp; quản lý tại doanh nghiệp
                Nhật Bản; thành viên ban huấn luyện tổ chức quốc tế{" "}
                <strong>“Business Edge”</strong>.
              </li>
              <li>
                <strong>Hơn 7 năm tại TNS Media Vietnam</strong> (Nghiên cứu
                truyền thông quốc tế): 3 năm Dịch vụ Khách hàng, 3 năm Trưởng bộ
                phận Nghiên cứu, &gt;1 năm Giám đốc Kinh doanh.
              </li>
              <li>
                <strong>Huấn luyện truyền thông</strong> cho các đài{" "}
                <em>
                  VTV, HaNoi TV, DongNai TV, BinhDuong TV, VinhLong TV, HauGiang
                  TV, DongThap TV, Tiếp thị &amp; Gia đình...
                </em>{" "}
                và các agency lớn:{" "}
                <em>
                  Mindshare, Optimedia, Dentsu, Hakuhodo, Golden, VAC, TV Plus,
                  VMC...
                </em>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid-3" style={{ gap: 10, marginTop: "auto" }}>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g4_36.jpg"
              alt="Ekip đạo diễn quay phim"
            />
            <div className="photo-caption">
              Đoàn làm phim &amp; Đạo diễn tại hiện trường
            </div>
          </div>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g1_12.jpg"
              alt="Đội ngũ kỹ thuật truyền hình"
            />
            <div className="photo-caption">
              Kỹ thuật viên điều hành bàn trộn trực tiếp
            </div>
          </div>
          <div className="photo-frame" style={{ height: 165 }}>
            <img
              src="/assets/images/g1_07.jpg"
              alt="Tác nghiệp phóng sự"
              style={{ objectPosition: "center 35%" }}
            />
            <div className="photo-caption">Ekip sản xuất phóng sự linh hoạt</div>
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

export function Page13Equipment() {
  return (
    <section className="profile-page" id="page-13">
      <div className="film-strip-v" />
      <div className="page-inner">
        <div className="top-bar">
          <div className="top-bar-left">
            <span className="top-bar-tag">Phần 06</span>
            <span className="top-bar-sec">Năng Lực Máy Móc &amp; Thiết Bị</span>
          </div>
          <SaigonFilmLogo height={36} />
        </div>

        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div className="sec-eyebrow">
            Equipment &amp; Technical Infrastructure
          </div>
          <h2 className="sec-title">
            NĂNG LỰC <span>MÁY MÓC, THIẾT BỊ</span> &amp; HẠ TẦNG
          </h2>
          <p className="sec-subtitle">
            Chủ động trang thiết bị quay phim, bàn trộn hình đa máy quay, hệ
            thống livestream và phòng dựng hậu kỳ chuyên nghiệp.
          </p>
        </div>

        <div className="grid-4" style={{ gap: 10, marginBottom: 14 }}>
          <div className="card" style={{ padding: "11px 12px" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 3,
              }}
            >
              Hệ thống Máy quay
            </div>
            <div
              style={{ fontSize: 10.8, color: "var(--ink)", lineHeight: 1.4 }}
            >
              Máy quay chuyên dụng 4K, <strong>Sony HDV-Z7</strong>,{" "}
              <strong>Betacam</strong>, Gimbal DJI Ronin, Flycam.
            </div>
          </div>
          <div className="card" style={{ padding: "11px 12px" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 3,
              }}
            >
              Bàn trộn &amp; Livestream
            </div>
            <div
              style={{ fontSize: 10.8, color: "var(--ink)", lineHeight: 1.4 }}
            >
              Bàn đạo diễn hình Multi-Cam Switcher lưu động, phát sóng trực tiếp
              đa nền tảng.
            </div>
          </div>
          <div className="card" style={{ padding: "11px 12px" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 3,
              }}
            >
              Kiểm soát Hình ảnh
            </div>
            <div
              style={{ fontSize: 10.8, color: "var(--ink)", lineHeight: 1.4 }}
            >
              Hệ thống Monitor chuyên dụng <strong>SWIT</strong> đa khung hình,
              truyền tín hiệu không dây.
            </div>
          </div>
          <div className="card" style={{ padding: "11px 12px" }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 800,
                color: "var(--red)",
                marginBottom: 3,
              }}
            >
              Phòng Dựng Hậu Kỳ
            </div>
            <div
              style={{ fontSize: 10.8, color: "var(--ink)", lineHeight: 1.4 }}
            >
              Hệ thống dựng phim phi tuyến tính, xử lý 2D/3D VFX, chỉnh màu
              &amp; phòng thu âm.
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ gap: 12, marginBottom: 16 }}>
          <div className="photo-frame" style={{ height: 224 }}>
            <img
              src="/assets/images/g1_13.jpg"
              alt="Bàn điều khiển phát sóng hội trường"
            />
            <div className="photo-caption">
              Bàn điều khiển phát sóng Multi-Cam sân khấu lớn
            </div>
          </div>
          <div className="photo-frame" style={{ height: 224 }}>
            <img
              src="/assets/images/g1_14.jpg"
              alt="Hệ thống bàn trộn lưu động ngoài trời"
            />
            <div className="photo-caption">
              Trạm đạo diễn hình lưu động sự kiện ngoài trời
            </div>
          </div>
          <div className="photo-frame" style={{ height: 224 }}>
            <img
              src="/assets/images/g2_16.jpg"
              alt="Trạm livestream sự kiện đêm"
            />
            <div className="photo-caption">
              Hệ thống Livestream &amp; ghi hình sự kiện ban đêm
            </div>
          </div>
          <div className="photo-frame" style={{ height: 224 }}>
            <img
              src="/assets/images/g2_17.jpg"
              alt="Monitor SWIT 4 góc quay"
            />
            <div className="photo-caption">
              Màn hình SWIT kiểm soát 4 góc máy trực tiếp
            </div>
          </div>
          <div className="photo-frame" style={{ height: 224 }}>
            <img src="/assets/images/g3_21.jpg" alt="Bàn switcher hội nghị" />
            <div className="photo-caption">
              Hệ thống trộn hình hội nghị – lễ kỷ niệm
            </div>
          </div>
          <div className="photo-frame" style={{ height: 224 }}>
            <img
              src="/assets/images/g2_15.jpg"
              alt="Dựng phim hậu kỳ chuyên sâu"
            />
            <div className="photo-caption">
              Hạ tầng dựng phim hậu kỳ chuyên nghiệp
            </div>
          </div>
        </div>

        <div
          className="card-dark"
          style={{
            marginTop: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 18,
            padding: "16px 20px",
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: 2,
                color: "#FFD782",
                textTransform: "uppercase",
                marginBottom: 4,
              }}
            >
              Giải pháp Công nghệ Độc quyền
            </div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 900,
                color: "#fff",
                marginBottom: 5,
              }}
            >
              HỆ THỐNG MẠNG TRUYỀN HÌNH NỘI BỘ DOANH NGHIỆP
            </div>
            <p
              style={{
                fontSize: 11.5,
                color: "rgba(255,255,255,0.84)",
                lineHeight: 1.52,
              }}
            >
              Áp dụng chuyên biệt cho{" "}
              <strong>hệ thống ngân hàng và các tập đoàn kinh tế lớn</strong> —
              kiến tạo một kênh truyền hình riêng đồng bộ trên toàn hệ thống chi
              nhánh, khai thác tối đa lợi thế hạ tầng sẵn có để tăng cường khả
              năng phổ biến thông tin tới khách hàng với{" "}
              <strong>chi phí thấp nhất</strong>.
            </p>
          </div>
          <div
            style={{
              background: "var(--red)",
              padding: "12px 16px",
              borderRadius: 6,
              textAlign: "center",
              minWidth: 132,
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 900 }}>100%</div>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                textTransform: "uppercase",
                marginTop: 2,
              }}
            >
              Chủ động thiết bị &amp; Ekip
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
