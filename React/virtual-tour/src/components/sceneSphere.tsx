// components/sceneSphere.tsx
import React, { useRef, useEffect, useMemo } from "react";
import * as THREE from "three";
// import { useLoader } from "@react-three/fiber";
import { a } from "@react-spring/three";
import { TextureLoader } from "three";

interface SceneSphereProps {
  src: string;
  isVideo?: boolean;
  videoEl?: HTMLVideoElement | null;
  opacity?: any; // animated spring value
}

const SceneSphere: React.FC<SceneSphereProps> = ({
  src,
  isVideo = false,
  videoEl = null,
  opacity = 1,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  const texture = useMemo(() => {
    return !isVideo ? new TextureLoader().load(src) : null;
  }, [isVideo, src]);

  const videoTexture = useMemo(() => {
    if (isVideo && videoEl) {
      const tex = new THREE.VideoTexture(videoEl);
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }
    return null;
  }, [isVideo, videoEl]);

  useEffect(() => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.MeshBasicMaterial;
    mat.map = isVideo ? videoTexture : texture;
    mat.needsUpdate = true;

    return () => {
      texture?.dispose();
      videoTexture?.dispose();
    };
  }, [texture, videoTexture, isVideo]);

  return (
    <a.mesh ref={meshRef} scale={[-1, 1, 1]}>
      <sphereGeometry args={[500, 60, 40]} />
      <a.meshBasicMaterial
        side={THREE.BackSide}
        transparent
        opacity={opacity}
      />
    </a.mesh>
  );
};

export default SceneSphere;
