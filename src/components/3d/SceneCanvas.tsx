"use client";

import { useLayoutEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { AbstractSystem } from "./scene/AbstractSystem";

export function useCompact() {
  const [compact, setCompact] = useState(() =>
    typeof window === "undefined" ? false : window.innerWidth < 768
  );
  useLayoutEffect(() => {
    const onResize = () => setCompact(window.innerWidth < 768);
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return compact;
}

export default function SceneCanvas() {
  const compact = useCompact();

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 38 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
      aria-hidden="true"
    >
      <AbstractSystem compact={compact} />
    </Canvas>
  );
}