"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { BrainModel } from "./brain-model";
import { useTheme } from "@/components/theme-provider";
import { useIsTablet } from "@/hooks/useMediaQuery";

/**
 * Desktop / tablet 3D centerpiece. Never mounted on mobile or with
 * reduced-motion (the parent swaps in <BrainFallback /> instead).
 */
export default function BrainScene() {
  const { theme } = useTheme();
  const isTablet = useIsTablet();

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={[1, isTablet ? 1.4 : 1.9]}
      camera={{ position: [0, 0, 6.2], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop="always"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={theme === "dark" ? 0.45 : 0.85} />
        <directionalLight position={[4, 6, 5]} intensity={1.1} />
        <pointLight position={[-4, 1, 3]} intensity={2.2} color="#22D3EE" />
        <pointLight position={[4, -2, 2]} intensity={1.6} color="#6366F1" />
        <BrainModel theme={theme} quality={isTablet ? "medium" : "high"} />
      </Suspense>
    </Canvas>
  );
}
