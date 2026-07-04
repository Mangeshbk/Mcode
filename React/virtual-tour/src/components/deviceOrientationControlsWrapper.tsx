import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import { DeviceOrientationControls } from "three-stdlib";

interface DeviceOrientationControlsWrapperProps {
  enabled?: boolean;
}

const DeviceOrientationControlsWrapper: React.FC<
  DeviceOrientationControlsWrapperProps
> = ({ enabled = true }) => {
  const { camera } = useThree();

  useEffect(() => {
    let controls: DeviceOrientationControls | null = null;
    let animationId: number;

    if (
      enabled &&
      typeof window !== "undefined" &&
      "DeviceOrientationEvent" in window
    ) {
      controls = new DeviceOrientationControls(camera);

      const tick = () => {
        controls?.update();
        animationId = requestAnimationFrame(tick);
      };
      tick();
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      controls?.dispose();
    };
  }, [camera, enabled]);

  return null;
};

export default DeviceOrientationControlsWrapper;
