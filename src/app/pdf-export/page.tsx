"use client";

import React from "react";
import { PROFILE_PAGES_META } from "@/data/pages-meta";
import { renderProfilePage } from "@/components/pages";

export default function PdfExportPage() {
  return (
    <main className="pdf-export-root">
      {PROFILE_PAGES_META.map((meta) => (
        <div
          key={meta.pageNumber}
          className="pdf-export-sheet"
          data-page={meta.pageNumber}
        >
          {renderProfilePage(meta.index, undefined, {
            isStaticPreview: true,
          })}
        </div>
      ))}
    </main>
  );
}
