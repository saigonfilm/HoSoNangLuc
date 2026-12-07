"use client";

import React from "react";
import { SaigonFilmLogo } from "@/components/SaigonFilmLogo";

export function Page01Cover() {
  return (
    <section className="profile-page cover-page" id="page-01">
      {/* Left-edge crimson red geometric anchor blocks */}
      <div className="cover-red-block cover-red-block-1" aria-hidden="true" />
      <div className="cover-red-block cover-red-block-2" aria-hidden="true" />
      <div className="cover-red-block cover-red-block-3" aria-hidden="true" />

      {/* Diagonal rounded-diamond photo mosaic with upright photos inside */}
      <div className="cover-mosaic-layer">
        <div className="cover-mosaic-tile tile-1">
          <img
            src="/assets/images/g4_30.webp"
            alt="Phim Điện Ảnh & Hình ảnh Đô thị 4K — Metro TP.HCM & Landmark 81"
          />
        </div>
        <div className="cover-mosaic-tile tile-2">
          <img
            src="/assets/images/g1_13.webp"
            alt="Truyền Hình & Livestream Đa Góc Máy"
          />
        </div>
        <div className="cover-mosaic-tile tile-3">
          <img
            src="/assets/images/g4_36.webp"
            alt="Ekip Sản Xuất Phim & TVC 4K"
          />
        </div>
        <div className="cover-mosaic-tile tile-4">
          <img
            src="/assets/images/g4_35.webp"
            alt="Ghi hình Flycam chuẩn 4K — Di sản Văn hóa Huế"
          />
        </div>
        <div className="cover-mosaic-tile tile-5">
          <img
            src="/assets/images/g4_32.webp"
            alt="Tổ Chức Sự Kiện Sân Khấu Ánh Sáng"
          />
        </div>
        <div className="cover-mosaic-tile tile-6">
          <img
            src="/assets/images/g4_27.webp"
            alt="Sản Xuất Phim Quảng Cáo TVC Thương Hiệu"
          />
        </div>
      </div>

      {/* Top-Right Official Logo */}
      <div className="cover-logo-top-right">
        <SaigonFilmLogo height={56} />
        <div className="cover-est-tag">THÀNH LẬP TỪ 01/2008</div>
      </div>

      {/* Bottom-Right Title, Company Name & Contact */}
      <div className="cover-bottom-right">
        <h1 className="cover-hsnl-title">
          HỒ SƠ
          <span>NĂNG LỰC</span>
        </h1>
        <div className="cover-br-divider" />
        <div className="cover-br-company">
          CÔNG TY CỔ PHẦN CÔNG NGHỆ TRUYỀN HÌNH
          <br />
          <span className="cover-br-company-brand">SÀI GÒN PHIM</span>
        </div>
        <div className="cover-br-contact">
          <div>1/5E1 Ngô Tất Tố, Phường Thạnh Mỹ Tây, TP. Hồ Chí Minh</div>
          <div>
            Hotline: <strong>0918.995.991</strong> &nbsp;&bull;&nbsp;{" "}
            <strong>www.saigonfilm.vn</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
