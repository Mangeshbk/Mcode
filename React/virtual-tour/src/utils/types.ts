import React from "react";

export type HotspotContent = {
  kind: "video" | "image" | "info";
  src?: string;
  text?: string;
  title?: string;
  // optional popup size (world units) for 3D curved popup: radius controls width/curvature, height is panel height
  popupSize?: {
    // width (arc length) in world units. If provided, radius will be derived from width/theta.
    width?: number;
    // radius controls curvature (distance from center); if width is not provided, radius may be used.
    radius?: number;
    // panel height in world units
    height?: number;
  };
  // startMuted: when true, the popup's video will start muted (helps autoplay). Set false to start with audio.
  startMuted?: boolean;
  // openOnLoad: when true the popup will open automatically when its scene loads
  openOnLoad?: boolean;
  // alias for openOnLoad used in some scene data
  alwaysVisible?: boolean;
};

export interface IHotspot {
  pos: [number, number, number];
  to?: string;
  type?: "playflat" | "play360";
  icon: string | React.ReactNode;
  label?: string;
  showLabel?: "always" | "hover";
  onClick?: () => void;
  content?: HotspotContent;
}

export interface IScene {
  id: string;
  img: string;
  hotspots: IHotspot[];
}
