import React from "react";
import type { HotspotContent } from "../utils/types";

interface CurvedPopupProps {
  content: HotspotContent;
  onClose: () => void;
}

const CurvedPopup: React.FC<CurvedPopupProps> = ({ content, onClose }) => {
  return (
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        width: 880,
        maxWidth: "95vw",
        maxHeight: "80vh",
        borderRadius: 18,
        overflow: "hidden",
        background:
          "linear-gradient(135deg, rgba(10,10,10,0.98), rgba(30,30,30,0.95))",
        boxShadow: "0 10px 40px rgba(0,0,0,0.6)",
        transform: "perspective(1000px) rotateX(6deg)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <button
        onClick={onClose}
        aria-label='Close popup'
        style={{
          position: "absolute",
          top: 10,
          right: 10,
          zIndex: 20,
          background: "rgba(255,255,255,0.85)",
          border: "none",
          borderRadius: 6,
          padding: "6px 10px",
          cursor: "pointer",
        }}
      >
        ✕
      </button>

      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {content.kind === "video" && content.src ? (
          <video
            src={content.src}
            controls
            style={{
              width: "100%",
              height: "100%",
              display: "block",
              background: "#000",
            }}
          />
        ) : content.kind === "image" && content.src ? (
          <img
            src={content.src}
            alt={content.title || "hotspot"}
            style={{ maxWidth: "100%", maxHeight: "100%", display: "block" }}
          />
        ) : (
          <div
            style={{
              padding: 20,
              color: "#fff",
              fontSize: 16,
              lineHeight: 1.4,
            }}
          >
            {content.title && <h3 style={{ marginTop: 0 }}>{content.title}</h3>}
            <div>{content.text}</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CurvedPopup;
