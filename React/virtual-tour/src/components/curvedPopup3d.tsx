import React, { useEffect, useRef, useState, useCallback } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { Html } from "@react-three/drei";
import type { HotspotContent } from "../utils/types";

interface CurvedPopup3DProps {
  content: HotspotContent;
  onClose: () => void;
  position?: [number, number, number];
  distance?: number;
  offset?: number;
  onOpen?: (c?: HotspotContent) => void;
  onPlay?: (c?: HotspotContent) => void;
  onPause?: (c?: HotspotContent) => void;
}

const CurvedPopup3D: React.FC<CurvedPopup3DProps> = ({
  content,
  onClose,
  position,
  distance = 2.5,
  offset = 0.6,
  onOpen,
  onPlay,
  onPause,
}) => {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { camera } = useThree();

  const [map, setMap] = useState<THREE.Texture | null>(null);
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playing, setPlaying] = useState<boolean>(false);
  const [isBuffering, setIsBuffering] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(content.startMuted !== false);
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [hovering, setHovering] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(1);
  const controlIdRef = useRef<string>(
    `curved-popup-controls-${Math.random().toString(36).slice(2, 9)}`
  );
  const controlVideoIdRef = useRef<string>(
    `curved-popup-video-${Math.random().toString(36).slice(2, 9)}`
  );
  const [sizeOverride, setSizeOverride] = useState<{
    width?: number;
    radius?: number;
    height?: number;
  }>({});

  // geometry defaults
  const theta = Math.PI / 2; // 90deg arc
  const defaultRadius = 1.2;
  const defaultHeight = 0.7;

  // compute from content.popupSize (width preferred)
  const radiusFromWidth =
    typeof sizeOverride.width === "number"
      ? sizeOverride.width / theta
      : typeof content.popupSize?.width === "number"
      ? content.popupSize!.width / theta
      : undefined;
  const appliedRadius =
    typeof sizeOverride.radius === "number"
      ? sizeOverride.radius
      : radiusFromWidth ?? content.popupSize?.radius ?? defaultRadius;
  const appliedHeight =
    typeof sizeOverride.height === "number"
      ? sizeOverride.height
      : content.popupSize?.height ?? defaultHeight;

  // responsive
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // create textures for image/info
  useEffect(() => {
    let active = true;
    setMap(null);
    if (content.kind === "image" && content.src) {
      const loader = new THREE.TextureLoader();
      loader.setCrossOrigin("anonymous");
      loader.load(
        content.src,
        (t) => {
          if (!active) return;
          t.needsUpdate = true;
          // fix mirrored images/text by flipping horizontally and centering
          try {
            t.wrapS = THREE.RepeatWrapping;
            t.repeat.x = -1;
            if (t.center) t.center.set(0.5, 0.5);
          } catch {
            // ignore if texture doesn't support
          }
          setMap(t);
        },
        undefined,
        () => {
          /* ignore */
        }
      );
    }

    if (content.kind === "info") {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "#0b0b0b";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "#fff";
        ctx.font = "bold 36px sans-serif";
        if (content.title) ctx.fillText(content.title, 40, 60);
        ctx.font = "20px sans-serif";
        const lines = (content.text || "").split("\n");
        lines.forEach((line, i) => ctx.fillText(line, 40, 110 + i * 28));
        const tex = new THREE.CanvasTexture(canvas);
        tex.needsUpdate = true;
        if (active) setMap(tex);
      }
    }

    return () => {
      active = false;
      // don't dispose map here; letting React handle unmount dispose in video effect
    };
  }, [content]);

  // video -> VideoTexture setup (wait for DOM video element mounted by Html)
  useEffect(() => {
    if (content.kind !== "video") return;
    let active = true;
    let vt: THREE.VideoTexture | null = null;
    let cleanup: (() => void) | undefined;

    const setupFromVideo = (v: HTMLVideoElement) => {
      if (!v) return;
      v.crossOrigin = "anonymous";
      v.playsInline = true;
      v.preload = "auto";

      vt = new THREE.VideoTexture(v);
      vt.minFilter = THREE.LinearFilter;
      vt.magFilter = THREE.LinearFilter;
      vt.format = THREE.RGBAFormat;
      // flip horizontally to compensate for UV orientation so text/info doesn't appear mirrored
      try {
        vt.wrapS = THREE.RepeatWrapping;
        vt.repeat.x = -1;
        vt.center.set(0.5, 0.5);
      } catch {
        // ignore
      }
      if (active) setMap(vt);

      const onLoaded = () => setDuration(v.duration || 0);
      const onTime = () => setCurrentTime(v.currentTime || 0);
      const onWaiting = () => setIsBuffering(true);
      const onPlaying = () => setIsBuffering(false);
      const onVolume = () => {
        setIsMuted(Boolean(v.muted));
        setVolume(typeof v.volume === "number" ? v.volume : 1);
      };

      v.addEventListener("loadedmetadata", onLoaded);
      v.addEventListener("timeupdate", onTime);
      v.addEventListener("waiting", onWaiting);
      v.addEventListener("playing", onPlaying);
      v.addEventListener("volumechange", onVolume);

      // respect startMuted flag from content; default to true for autoplay compatibility
      v.muted = content.startMuted !== false;
      setIsMuted(Boolean(v.muted));
      setVolume(typeof v.volume === "number" ? v.volume : 1);
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});

      cleanup = () => {
        v.pause();
        v.removeEventListener("loadedmetadata", onLoaded);
        v.removeEventListener("timeupdate", onTime);
        v.removeEventListener("waiting", onWaiting);
        v.removeEventListener("playing", onPlaying);
        v.removeEventListener("volumechange", onVolume);
      };
    };

    // try immediate ref
    if (videoRef.current) {
      setupFromVideo(videoRef.current);
    } else {
      const id = controlVideoIdRef.current;
      const observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          for (const n of Array.from(m.addedNodes)) {
            if (!(n instanceof HTMLElement)) continue;
            const found = n.querySelector
              ? (n.querySelector(`#${id}`) as HTMLVideoElement | null)
              : null;
            if (found) {
              videoRef.current = found;
              setupFromVideo(found);
              observer.disconnect();
              return;
            }
            if ((n as HTMLElement).id === id && n instanceof HTMLVideoElement) {
              videoRef.current = n;
              setupFromVideo(n);
              observer.disconnect();
              return;
            }
          }
        }
      });
      observer.observe(document.body, { childList: true, subtree: true });

      // small retry
      let attempts = 0;
      const tryFind = () => {
        const el = document.getElementById(id) as HTMLVideoElement | null;
        if (el) {
          videoRef.current = el;
          setupFromVideo(el);
          observer.disconnect();
          return;
        }
        attempts += 1;
        if (attempts < 8 && active) setTimeout(tryFind, 120);
      };
      tryFind();
    }

    return () => {
      active = false;
      if (cleanup) cleanup();
      if (vt) vt.dispose();
    };
  }, [content]);

  // call onOpen once when the popup mounts so analytics can record open event
  useEffect(() => {
    if (onOpen) {
      try {
        onOpen(content);
      } catch {
        // ignore
      }
    }
    // we intentionally only want to call this when content changes/mounts
  }, [onOpen, content]);

  // animation + positioning
  useFrame(() => {
    const mesh = meshRef.current;
    if (!mesh) return;

    // scale animation
    if (position && position.length === 3) {
      const baseLen = new THREE.Vector3(
        position[0],
        position[1],
        position[2]
      ).length();
      const scalar = Math.max(0.6, baseLen * 0.0025);
      mesh.scale.lerp(new THREE.Vector3(scalar, scalar, scalar), 0.12);
    } else {
      mesh.scale.lerp(new THREE.Vector3(1, 1, 1), 0.12);
    }

    if (materialRef.current) {
      materialRef.current.opacity =
        materialRef.current.opacity + (1 - materialRef.current.opacity) * 0.12;
    }

    if (position && position.length === 3) {
      const targetBase = new THREE.Vector3(
        position[0],
        position[1],
        position[2]
      );
      const normal = targetBase.clone().normalize();
      const camDist = camera.position.distanceTo(targetBase);
      const adaptiveExtra = Math.min(camDist * 0.12, 3);
      const target = targetBase
        .clone()
        .add(normal.multiplyScalar(offset + adaptiveExtra));
      mesh.position.lerp(target, 0.25);
      const m = new THREE.Matrix4();
      m.lookAt(mesh.position, camera.position, new THREE.Vector3(0, 1, 0));
      const q = new THREE.Quaternion().setFromRotationMatrix(m);
      mesh.quaternion.slerp(q, 0.25);
    } else {
      const dir = new THREE.Vector3();
      camera.getWorldDirection(dir);
      const target = camera.position.clone().add(dir.multiplyScalar(distance));
      mesh.position.lerp(target, 0.25);
      mesh.quaternion.slerp(camera.quaternion, 0.25);
    }
  });

  const handlePlayPause = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play()
        .then(() => setPlaying(true))
        .catch(() => {});
      if (onPlay) onPlay(content);
    } else {
      v.pause();
      setPlaying(false);
      if (onPause) onPause(content);
    }
  }, [onPlay, onPause, content]);

  const handleMuteToggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(Boolean(v.muted));
    // If unmuting, try to resume playback in case the browser blocked autoplay with sound
    if (!v.muted) {
      v.play().catch(() => {});
    }
  }, []);

  // keep DOM video element in sync with React volume state
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    try {
      // apply volume (0..1)
      v.volume = volume;
    } catch {
      // ignore
    }
  }, [volume]);

  // keep DOM muted state in sync with isMuted
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = isMuted;
    // Some browsers require a user gesture to enable audible playback; try to play when unmuting
    if (!isMuted) {
      v.play().catch(() => {});
    }
  }, [isMuted]);

  // simple diagnostics for video frames
  useEffect(() => {
    if (!map || !(map instanceof THREE.VideoTexture)) return;
    const vt = map as THREE.VideoTexture;
    const img = vt.image as HTMLVideoElement | undefined;
    if (!img) return;
    const check = () => {
      if (img.readyState >= 2)
        console.info(
          "CurvedPopup3D: video frames arriving",
          img.currentTime,
          img.paused
        );
    };
    const id = window.setInterval(check, 250);
    check();
    return () => window.clearInterval(id);
  }, [map]);

  return (
    <group>
      <mesh ref={meshRef} position={[0, 0, 0]} rotation={[0, 0, 0]}>
        <cylinderGeometry
          args={[
            appliedRadius,
            appliedRadius,
            appliedHeight,
            64,
            1,
            true,
            -theta / 2,
            theta,
          ]}
        />
        <meshBasicMaterial
          ref={materialRef}
          map={map ?? undefined}
          side={THREE.DoubleSide}
          toneMapped={false}
          transparent
          opacity={0}
        />

        <Html
          center
          distanceFactor={1.0}
          position={[0, 0, appliedRadius * Math.sin(theta / 2) - 0.05]}
        >
          <div
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            style={{ position: "relative", display: "inline-block" }}
          >
            <div
              id={controlIdRef.current}
              role='dialog'
              aria-modal='true'
              aria-label={content.title || "Popup"}
              tabIndex={-1}
              style={{
                display: "flex",
                gap: 8,
                alignItems: "center",
                background: "rgba(0,0,0,0.6)",
                padding: 8,
                borderRadius: 8,
              }}
            >
              {content.kind === "video" && (
                // keep the video element in the DOM and inside viewport (tiny & nearly transparent)
                // so browsers are less likely to suspend frame updates needed by VideoTexture.
                <video
                  id={controlVideoIdRef.current}
                  ref={videoRef}
                  src={content.src}
                  style={{
                    width: 4,
                    height: 4,
                    opacity: 0.01,
                    position: "absolute",
                    left: 4,
                    top: 4,
                  }}
                  autoPlay
                  playsInline
                  crossOrigin='anonymous'
                  muted={content.startMuted !== false}
                />
              )}

              {isBuffering && (
                <div style={{ marginRight: 8 }}>
                  <div
                    aria-hidden
                    style={{
                      width: 18,
                      height: 18,
                      borderRadius: 9,
                      border: "3px solid rgba(255,255,255,0.15)",
                      borderTopColor: "#fff",
                      animation: "spin 1s linear infinite",
                    }}
                  />
                  <style>{`@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
                </div>
              )}

              {content.kind === "video" && (
                <>
                  <button
                    aria-label='Play/Pause'
                    onClick={handlePlayPause}
                    style={{ padding: isMobile ? "10px 14px" : "6px 8px" }}
                  >
                    {playing ? "Pause" : "Play"}
                  </button>

                  <button
                    aria-label={isMuted ? "Unmute" : "Mute"}
                    onClick={handleMuteToggle}
                    style={{ padding: isMobile ? "10px 14px" : "6px 8px" }}
                  >
                    {isMuted ? "Unmute" : "Mute"}
                  </button>

                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <label
                      style={{
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginRight: 6,
                      }}
                    >
                      <span style={{ fontSize: 12 }}>Vol</span>
                      <input
                        aria-label='Volume'
                        type='range'
                        min={0}
                        max={1}
                        step={0.01}
                        value={volume}
                        onChange={(e) => {
                          const v = Number(
                            (e.target as HTMLInputElement).value
                          );
                          setVolume(v);
                          if (videoRef.current) videoRef.current.volume = v;
                        }}
                        style={{ width: isMobile ? 80 : 110 }}
                      />
                    </label>

                    <input
                      aria-label='Seek'
                      type='range'
                      min={0}
                      max={duration || 0}
                      value={currentTime}
                      onChange={(e) => {
                        const t = Number((e.target as HTMLInputElement).value);
                        if (videoRef.current) videoRef.current.currentTime = t;
                        setCurrentTime(t);
                      }}
                      style={{ width: isMobile ? 160 : 220 }}
                    />
                  </div>

                  <div style={{ color: "#fff", fontSize: 13, marginLeft: 6 }}>
                    {new Date((currentTime || 0) * 1000)
                      .toISOString()
                      .substr(14, 5)}{" "}
                    /{" "}
                    {new Date((duration || 0) * 1000)
                      .toISOString()
                      .substr(14, 5)}
                  </div>

                  <button
                    aria-label='Fullscreen'
                    onClick={() => {
                      if (videoRef.current)
                        videoRef.current.requestFullscreen?.();
                    }}
                    style={{ padding: isMobile ? "10px 14px" : "6px 8px" }}
                  >
                    ⤢
                  </button>
                </>
              )}

              {content.kind === "image" && content.src && (
                <div style={{ color: "#fff", padding: 6 }}>{content.title}</div>
              )}
              {content.kind === "info" && (
                <div style={{ color: "#fff", padding: 6, maxWidth: 300 }}>
                  {content.title && <strong>{content.title}</strong>}
                  <div>{content.text}</div>
                </div>
              )}
            </div>

            <button
              aria-label='Close popup'
              onClick={onClose}
              style={{
                position: "absolute",
                right: 6,
                top: 6,
                padding: "6px 8px",
                background: "rgba(0,0,0,0.6)",
                color: "#fff",
                borderRadius: 6,
                // make the close button visible by default but highlight on hover
                opacity: hovering ? 1 : 0.7,
                transition: "opacity 160ms",
              }}
            >
              ✕
            </button>

            <details style={{ marginLeft: 8 }}>
              <summary style={{ color: "#fff", cursor: "pointer" }}>
                Size
              </summary>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                  paddingTop: 8,
                }}
              >
                <label style={{ color: "#fff", fontSize: 12 }}>
                  Width (world units, arc length):
                  <input
                    type='range'
                    min={1}
                    max={200}
                    value={
                      sizeOverride.width ??
                      Math.round(appliedRadius * theta * 10) / 10
                    }
                    onChange={(e) =>
                      setSizeOverride((s) => ({
                        ...s,
                        width: Number((e.target as HTMLInputElement).value),
                      }))
                    }
                  />
                </label>
                <label style={{ color: "#fff", fontSize: 12 }}>
                  Height (world units):
                  <input
                    type='range'
                    min={0.2}
                    max={40}
                    step={0.1}
                    value={sizeOverride.height ?? appliedHeight}
                    onChange={(e) =>
                      setSizeOverride((s) => ({
                        ...s,
                        height: Number((e.target as HTMLInputElement).value),
                      }))
                    }
                  />
                </label>
                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => {
                      const width = Math.round(appliedRadius * theta * 10) / 10;
                      const h = Math.round(appliedHeight * 10) / 10;
                      const payload = { width, height: h };
                      console.log(
                        "Suggested popupSize:",
                        JSON.stringify(payload, null, 2)
                      );
                      alert(
                        "Suggested popupSize copied to console. Copy it into your scene data."
                      );
                    }}
                    style={{ padding: "6px 8px" }}
                  >
                    Copy config
                  </button>
                  <button
                    onClick={() => setSizeOverride({})}
                    style={{ padding: "6px 8px" }}
                  >
                    Reset
                  </button>
                </div>
              </div>
            </details>
          </div>
        </Html>
      </mesh>
    </group>
  );
};

export default CurvedPopup3D;
