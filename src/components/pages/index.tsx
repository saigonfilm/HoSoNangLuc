"use client";

import React from "react";
import { Page01Cover, Page02Toc } from "./CoverAndTocPages";
import {
  Page03OpenLetter,
  Page04About,
  Page05VisionMission,
} from "./CompanyOverviewPages";
import {
  Page06FilmProduction,
  Page07AdvertisingEvents,
  Page08ConsultingResearch,
  Page09OohAndOcop,
} from "./ServicesPages";
import {
  Page10WorkflowTvcDoc,
  Page11WorkflowReportage,
  Page12TeamAndOrg,
  Page13Equipment,
} from "./WorkflowAndTeamPages";
import {
  Page14TvPrograms,
  Page15Portfolio,
  Page16Partners,
  Page17LegalProfile,
  Page18BackCover,
} from "./ProjectsAndContactPages";

export interface RenderPageOptions {
  isStaticPreview?: boolean;
  activePage?: number;
  soundEnabled?: boolean;
}

export function renderProfilePage(
  index: number,
  onNavigate?: (pageIndex: number) => void,
  options?: RenderPageOptions | boolean
): React.ReactNode {
  const opts: RenderPageOptions =
    typeof options === "boolean" ? { isStaticPreview: options } : options ?? {};

  switch (index) {
    case 0:
      return (
        <Page01Cover
          isStaticPreview={opts.isStaticPreview}
          isActive={opts.activePage === 0}
          soundEnabled={opts.soundEnabled}
        />
      );
    case 1:
      return <Page02Toc onNavigate={onNavigate} />;
    case 2:
      return <Page03OpenLetter />;
    case 3:
      return <Page04About />;
    case 4:
      return <Page05VisionMission />;
    case 5:
      return <Page06FilmProduction />;
    case 6:
      return <Page07AdvertisingEvents />;
    case 7:
      return <Page08ConsultingResearch />;
    case 8:
      return <Page09OohAndOcop />;
    case 9:
      return <Page10WorkflowTvcDoc />;
    case 10:
      return <Page11WorkflowReportage />;
    case 11:
      return <Page12TeamAndOrg />;
    case 12:
      return <Page13Equipment />;
    case 13:
      return <Page14TvPrograms />;
    case 14:
      return <Page15Portfolio />;
    case 15:
      return <Page16Partners />;
    case 16:
      return <Page17LegalProfile />;
    case 17:
      return (
        <Page18BackCover
          isStaticPreview={opts.isStaticPreview}
          isActive={opts.activePage === TOTAL_PAGES - 1}
          soundEnabled={opts.soundEnabled}
        />
      );
    default:
      return null;
  }
}

export const TOTAL_PAGES = 18;
