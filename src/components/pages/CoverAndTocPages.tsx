"use client";

import React from "react";
import { TOC_CHAPTERS } from "@/data/pages-meta";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";
import { EmbeddedPageVideo } from "./EmbeddedPageVideo";

interface PageNavProps {
  onNavigate?: (pageIndex: number) => void;
  isStaticPreview?: boolean;
}

export function Page01Cover({
  isStaticPreview,
  isActive,
  soundEnabled,
}: {
  isStaticPreview?: boolean;
  isActive?: boolean;
  soundEnabled?: boolean;
}) {
  return (
    <section className="profile-page cover-page" id="page-01">
      <img
        className="cover-bg-photo"
        src="/assets/images/g4_30.jpg"
        alt="Saigon Film Aerial Cinema"
      />
      <div className="cover-overlay" />
      <div className="cover-red-band" />

      <div className="cover-content">
        <div className="cover-header">
          <SaigonFilmLogo height={56} withBadge />
          <div className="cover-year-pill">COMPANY PROFILE &bull; EST. 2008</div>
        </div>

        <EmbeddedPageVideo
          src="/videos/videodau.mp4"
          poster="/assets/images/g4_30.jpg"
          frameClassName="cover-video-frame"
          isStaticPreview={isStaticPreview}
          isActive={isActive}
          soundEnabled={soundEnabled}
          staticImageSrc="/assets/saigonfilm_logo.png"
          staticImageStyle={{ objectFit: "contain", padding: 36 }}
          alt="Sai Gon Film Intro"
        />

        <div className="cover-hero">
          <div className="cover-kicker">
            Truyền Thông &bull; Sản Xuất Phim &bull; Tổ Chức Sự Kiện
          </div>
          <h1 className="cover-title">
            HỒ SƠ
            <span className="accent">NĂNG LỰC</span>
          </h1>
          <div className="cover-company">
            CÔNG TY CỔ PHẦN CÔNG NGHỆ TRUYỀN HÌNH SÀI GÒN PHIM
          </div>

          <div className="cover-services-row">
            <span className="cover-service-chip">Sản xuất Phim &amp; TVC</span>
            <span className="cover-service-chip">Chương trình Truyền hình</span>
            <span className="cover-service-chip">
              Tổ chức Sự kiện &amp; Livestream
            </span>
            <span className="cover-service-chip">
              Quảng cáo &amp; Truyền hình nội bộ
            </span>
            <span className="cover-service-chip">
              Tư vấn &amp; Nghiên cứu Thị trường
            </span>
            <span className="cover-service-chip">
              Thi công Pano, Bảng hiệu, LED
            </span>
          </div>
        </div>

        <div className="cover-footer">
          <div>
            <strong>Địa chỉ:</strong> 1/5E1 Ngô Tất Tố, P. 22, Q. Bình Thạnh,
            TP. HCM
          </div>
          <div>
            <strong>Hotline:</strong> 0918.995.991 &nbsp;|&nbsp;{" "}
            <strong>Web:</strong> www.saigonfilm.vn
          </div>
        </div>
      </div>
    </section>
  );
}

export function Page02Toc({ onNavigate }: PageNavProps) {
  const stopFlip = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <section className="profile-page" id="page-02">
      <div className="toc-page">
        <div className="toc-left">
          <div>
            <SaigonFilmLogo height={42} withBadge />
            <div
              style={{
                marginTop: 18,
                fontSize: 10,
                letterSpacing: 2.2,
                color: "#FFD782",
                fontWeight: 700,
                textTransform: "uppercase",
              }}
            >
              SAI GON FILM PRODUCTIONS
            </div>
            <div
              style={{
                marginTop: 6,
                fontSize: 18.5,
                fontWeight: 800,
                lineHeight: 1.24,
              }}
            >
              Hệ sinh thái Truyền thông &amp; Sản xuất Phim Trọn gói
            </div>
            <p
              style={{
                marginTop: 8,
                fontSize: 11,
                color: "rgba(255,255,255,0.78)",
                lineHeight: 1.55,
              }}
            >
              Từ ý tưởng sáng tạo, tiền kỳ, ghi hình chuẩn 4K, hậu kỳ chuyên sâu
              đến tư vấn chiến lược, tổ chức sự kiện và phát sóng đa kênh toàn
              quốc.
            </p>

            <div className="toc-left-gallery">
              <div className="toc-left-card">
                <img
                  src="/assets/images/g1_13.jpg"
                  alt="Livestream & Đạo diễn hình"
                />
                <div className="toc-left-card-label">
                  Truyền Hình &amp; Livestream Đa Góc Máy
                </div>
              </div>
              <div className="toc-left-card">
                <img
                  src="/assets/images/g4_36.jpg"
                  alt="Đoàn làm phim hiện trường"
                />
                <div className="toc-left-card-label">
                  Sản Xuất Phim &amp; TVC 4K
                </div>
              </div>
              <div className="toc-left-card">
                <img
                  src="/assets/images/g4_32.jpg"
                  alt="Tổ chức sự kiện chuyên nghiệp"
                />
                <div className="toc-left-card-label">
                  Tổ Chức Sự Kiện Quy Mô
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 9,
                marginTop: 14,
              }}
            >
              <div
                style={{
                  borderLeft: "3px solid var(--red)",
                  paddingLeft: 10,
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 900, color: "#fff" }}>
                  Từ 01/2008
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>
                  Đồng hành cùng hàng trăm thương hiệu
                </div>
              </div>
              <div
                style={{
                  borderLeft: "3px solid var(--gold)",
                  paddingLeft: 10,
                }}
              >
                <div style={{ fontSize: 16, fontWeight: 900, color: "#fff" }}>
                  14+ Đài Truyền Hình
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.7)" }}>
                  Mạng lưới phát sóng &amp; book quảng cáo
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: 10,
              color: "rgba(255,255,255,0.55)",
              borderTop: "1px solid rgba(255,255,255,0.14)",
              paddingTop: 12,
            }}
          >
            HỒ SƠ NĂNG LỰC &bull; TRANG 02
          </div>
        </div>

        <div className="toc-right">
          <div className="toc-header-row">
            <div>
              <div
                style={{
                  fontSize: 10.5,
                  letterSpacing: 2.5,
                  textTransform: "uppercase",
                  opacity: 0.85,
                  fontWeight: 700,
                  marginBottom: 4,
                }}
              >
                Table of Contents
              </div>
              <div className="toc-title">MỤC LỤC</div>
            </div>
            <div className="toc-arrows">&gt;&gt;&gt;</div>
          </div>

          <div className="toc-list">
            {TOC_CHAPTERS.map((chapter) => (
              <button
                key={chapter.num}
                type="button"
                className="toc-item"
                onMouseDown={stopFlip}
                onPointerDown={stopFlip}
                onTouchStart={stopFlip}
                onClick={(e) => {
                  e.stopPropagation();
                  onNavigate?.(chapter.targetIndex);
                }}
                title={`Chuyển tới trang ${chapter.pageLabel}`}
              >
                <div className="toc-num">{chapter.num}</div>
                <div className="toc-text">
                  <div className="toc-name">{chapter.name}</div>
                  <div className="toc-desc">{chapter.desc}</div>
                </div>
                <div className="toc-pg">{chapter.pageLabel}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
