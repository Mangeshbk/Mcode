import React, { useState, useMemo, useRef, useEffect } from "react";
import { Canvas, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useTransition } from "@react-spring/three";
import { motion, AnimatePresence } from "framer-motion";

import DeviceOrientationControlsWrapper from "../../components/deviceOrientationControlsWrapper";
import SceneSphere from "../../components/sceneSphere";
import Hotspot from "../../components/hotspot";
import CurvedPopup3D from "../../components/curvedPopup3d";
import type { IScene, IHotspot } from "../../utils/types";

const scenes: IScene[] = [
  {
    id: "001_1",
    img: "/images/001_1_lobby_welcome.jpg",
    hotspots: [
      {
        pos: [900, 0, -150],
        to: "001_2",
        icon: "/icons/arrow.svg",
        label: "enter to the office",
        showLabel: "always",
      },
    ],
  },
  {
    id: "001_2",
    img: "/images/001_2_entrance_frontview.jpg",
    hotspots: [
      {
        pos: [900, -100, -50],
        to: "001_3",
        icon: "/icons/arrow.svg",
        label: "move here",
        showLabel: "hover",
      },
      {
        pos: [80, 0, -200],
        type: "playflat",
        icon: "/icons/video.svg",
        label: "Play Flat Video",
        showLabel: "always",
        content: {
          kind: "video",
          src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
          title: "Flat Room Video",
          // prefer width (arc length) to control visual width on the curved panel
          popupSize: { width: 500, height: 320 },
          // open automatically when the scene loads
          openOnLoad: true,
        },
      },
      {
        pos: [10, 0, 200],
        // pos: [10, 0, 0],
        icon: "/icons/arrow.svg",
        label: "View Image",
        showLabel: "hover",
        content: {
          kind: "image",
          src: "https://picsum.photos/200/300",
          title: "Sample Image",
          popupSize: { width: 300, height: 200 },
        },
      },
      {
        pos: [-220, 40, 100],
        icon: "/icons/arrow.svg",
        label: "About this area",
        showLabel: "hover",
        content: {
          kind: "info",
          title: "About this area",
          text: "This section of the office houses the design and collaboration teams.\nClick hotspots to learn more or view media.",
          popupSize: { width: 64, height: 40 },
        },
      },
      {
        pos: [-650, -50, -10],
        to: "001_1",
        icon: "/icons/arrow.svg",
        label: "Out",
        showLabel: "always",
      },
    ],
  },
];

function WebGLContextLogger() {
  const { gl } = useThree();
  React.useEffect(() => {
    const onLost = (e: Event) => {
      e.preventDefault();
      console.warn("⚠️ WebGL Context Lost");
    };
    const onRestored = () => console.info("✅ WebGL Context Restored");
    gl.domElement.addEventListener("webglcontextlost", onLost);
    gl.domElement.addEventListener("webglcontextrestored", onRestored);
    return () => {
      gl.domElement.removeEventListener("webglcontextlost", onLost);
      gl.domElement.removeEventListener("webglcontextrestored", onRestored);
    };
  }, [gl]);
  return null;
}

const Tour: React.FC = () => {
  const [sceneId, setSceneId] = useState<string>("001_1");
  const [play360, setPlay360] = useState<boolean>(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  type PopupContent = {
    kind: "video" | "image" | "info";
    src?: string;
    text?: string;
    title?: string;
    pos?: [number, number, number];
  };

  // allow multiple popups to be open simultaneously keyed by hotspot position string
  const [openPopups, setOpenPopups] = useState<Record<string, PopupContent>>(
    {}
  );

  const scene = useMemo(() => scenes.find((s) => s.id === sceneId), [sceneId]);

  const stop360 = (): void => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setPlay360(false);
  };

  // simple analytics hook - replace with your analytics provider later
  const analytics = (event: string, payload?: Record<string, unknown>) => {
    try {
      console.log("analytics:", event, { sceneId, ...payload });
      // TODO: send to real analytics endpoint if needed
    } catch {
      // ignore
    }
  };

  const sections = [
    "001",
    "002",
    "003",
    "004",
    "005",
    "006",
    "007",
    "008",
    "009",
    "010",
    "011",
  ];

  const handleTabClick = (section: string) => {
    const firstScene = scenes.find((s) =>
      s.id.startsWith(`${section}_${section !== "002" ? 1 : 2}`)
    );
    if (firstScene) setSceneId(firstScene.id);
  };

  // 🔄 Smooth transition between scenes
  const transitions = useTransition(scene, {
    key: scene?.id,
    from: { opacity: 0 },
    enter: { opacity: 1 },
    leave: { opacity: 0 },
    config: { duration: 800 },
  });

  // On scene change, open any hotspots marked `openOnLoad` and close others
  useEffect(() => {
    const map: Record<string, PopupContent> = {};
    const s = scenes.find((s) => s.id === sceneId);
    if (s) {
      s.hotspots.forEach((h) => {
        if (h.content && h.content.openOnLoad) {
          const key = h.pos.join(",");
          map[key] = { ...(h.content as PopupContent), pos: h.pos };
        }
      });
    }
    setOpenPopups(map);
  }, [sceneId]);

  // Close popup with Escape key when open
  useEffect(() => {
    if (!openPopups || Object.keys(openPopups).length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPopups({});
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openPopups]);

  if (!scene) return null;

  return (
    <div className='app p-4'>
      <h1 className='text-lg font-semibold mb-3'>🏢 Office Virtual Tour</h1>

      {/* Tabs */}
      <div className='flex flex-wrap gap-2 mb-4'>
        {sections.map((section) => {
          const isActive = sceneId.startsWith(section);
          return (
            <button
              key={section}
              onClick={() => handleTabClick(section)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "bg-gray-700 text-gray-200 hover:bg-gray-600"
              }`}
            >
              Section {section}
            </button>
          );
        })}
      </div>

      <div className='viewer w-full h-[80vh] bg-black rounded-lg overflow-hidden relative'>
        <div className='info absolute left-3 top-3 z-20 bg-black/40 px-3 py-1.5 rounded-md text-sm'>
          Scene: {sceneId}
        </div>

        {/* Optional black overlay for extra smoothness */}
        <AnimatePresence mode='wait'>
          <motion.div
            key={sceneId}
            initial={{ opacity: 0.6 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
            className='absolute inset-0 bg-black z-10 pointer-events-none'
          />
        </AnimatePresence>

        <Canvas
          camera={{ position: [-0.5, 0, 0.1], fov: 75 }}
          gl={{ powerPreference: "high-performance", antialias: true }}
        >
          <WebGLContextLogger />
          <DeviceOrientationControlsWrapper enabled={true} />
          <ambientLight intensity={0.8} />
          <OrbitControls enableZoom={false} enablePan={false} />

          {/* Smooth scene crossfade */}
          {transitions((style, item) =>
            item ? (
              <SceneSphere
                key={item.id}
                src={play360 ? "/videos/room_360.mp4" : item.img}
                isVideo={play360}
                videoEl={videoRef.current}
                opacity={style.opacity}
              />
            ) : null
          )}

          {scene.hotspots.map((h: IHotspot, idx: number) => {
            const key = h.pos.join(",");
            const isPopupForThis = Boolean(openPopups && openPopups[key]);
            return (
              <Hotspot
                key={idx}
                {...h}
                hidden={isPopupForThis}
                onClick={() => {
                  // If hotspot provides content, open the curved popup with that content
                  if (h.content) {
                    // When the user clicks a hotspot, treat this as a user gesture and
                    // prefer unmuted start so audio is playable. If the hotspot content
                    // explicitly sets startMuted, respect it; otherwise default to false.
                    const hc = h.content as PopupContent & {
                      startMuted?: boolean;
                    };
                    const contentWithMute = {
                      ...hc,
                      pos: h.pos,
                      startMuted:
                        typeof hc.startMuted === "boolean"
                          ? hc.startMuted
                          : false,
                    } as PopupContent & { startMuted?: boolean };
                    setOpenPopups((prev) => ({
                      ...(prev || {}),
                      [key]: contentWithMute,
                    }));
                  } else if (h.type === "play360") {
                    setPlay360(true);
                    setTimeout(() => {
                      const v = document.getElementById(
                        "room-360-video-hidden"
                      ) as HTMLVideoElement | null;
                      if (v) {
                        v.muted = false;
                        v.play().catch(() => {});
                      }
                    }, 100);
                  } else if (h.to) {
                    setSceneId(h.to);
                  }
                }}
              />
            );
          })}

          {/* Render 3D curved popups for every open popup */}
          {Object.keys(openPopups).map((k) => {
            const pc = openPopups[k];
            return (
              <CurvedPopup3D
                key={k}
                content={pc}
                position={pc.pos}
                onOpen={(c) => analytics("popup_open", { content: c })}
                onPlay={(c) => analytics("popup_play", { content: c })}
                onPause={(c) => analytics("popup_pause", { content: c })}
                onClose={() => {
                  analytics("popup_close", { content: pc });
                  setOpenPopups((prev) => {
                    const copy = { ...(prev || {}) };
                    delete copy[k];
                    return copy;
                  });
                }}
              />
            );
          })}
        </Canvas>

        <video
          id='room-360-video-hidden'
          ref={videoRef}
          src='/videos/room_360.mp4'
          className='hidden'
          playsInline
          muted
          loop
        />

        {/* popup rendered in-scene inside the Canvas */}

        {play360 && (
          <div className='back-btn absolute right-3.5 top-3.5 z-40'>
            <button
              onClick={stop360}
              className='bg-white/95 border-none p-2 rounded-md cursor-pointer'
            >
              <img src='/icons/back.svg' className='w-7 h-7' alt='Back' />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tour;
