"use client";

import { Component, type ReactNode, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { StaticScene } from "./StaticScene";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <StaticScene className="h-full w-full" />,
});

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return <StaticScene className="h-full w-full" />;
    }
    return this.props.children;
  }
}

function supportsWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

/**
 * Lazy, progressive 3D backdrop.
 * - No WebGL  -> static SVG fallback
 * - Render error -> static SVG fallback
 * - prefers-reduced-motion -> static SVG (skips 3D entirely)
 * - Mobile (<768px) -> simplified node set inside SceneCanvas
 */
export function HeroScene({ className }: { className?: string }) {
  const reduced = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    // Detect after mount so server and first client render match.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setWebgl(reduced ? false : supportsWebGL());
  }, [reduced]);

  const root = cn("h-full w-full", className);

  if (webgl === null) {
    return (
      <div aria-hidden="true" className={root}>
        <StaticScene className="h-full w-full" />
      </div>
    );
  }

  if (!webgl) {
    return (
      <div aria-hidden="true" className={root}>
        <StaticScene className="h-full w-full" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className={root}>
      <SceneErrorBoundary>
        <SceneCanvas />
      </SceneErrorBoundary>
    </div>
  );
}