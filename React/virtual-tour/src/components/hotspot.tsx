import React from "react";
import { Html } from "@react-three/drei";
import type { IHotspot } from "../utils/types";

type HotspotProps = IHotspot & { hidden?: boolean };

const Hotspot: React.FC<HotspotProps> = ({
  pos = [0, 0, 0],
  icon = "/icons/play.svg",
  label = "",
  // showLabel = "hover",
  onClick = () => {},
  hidden = false,
}) => {
  return (
    <Html position={pos as [number, number, number]} center>
      <div
        // hide the hotspot entirely when requested (e.g., popup opened for this hotspot)
        className={`hotspot`}
        onClick={onClick}
        title={label}
        style={{
          cursor: hidden ? "default" : "pointer",
          display: hidden ? "none" : "block",
        }}
        aria-hidden={hidden}
      >
        {typeof icon === "string" ? (
          <img className='icon-img' src={icon} alt={label} />
        ) : (
          icon
        )}
      </div>
    </Html>
  );
};

export default Hotspot;
