import React, { useEffect, useRef } from "react";

interface VideoModalProps {
  src: string;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ src, onClose }) => {
  const vref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = vref.current;
    if (video) {
      video.muted = false;
      video.play().catch(() => {});
    }
    return () => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };
  }, []);

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: "12px",
          overflow: "hidden",
          background: "#000",
          maxWidth: "90%",
          maxHeight: "80%",
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 10,
            background: "rgba(255,255,255,0.8)",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            padding: "6px 10px",
            fontWeight: 600,
          }}
        >
          ✕
        </button>

        <video
          ref={vref}
          controls
          src={src}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: "8px",
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export default VideoModal;
