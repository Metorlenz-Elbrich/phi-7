"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";
import { buildBrain } from "@/lib/brain-geometry";

interface BrainModelProps {
  theme: "light" | "dark";
  quality: "high" | "medium";
}

/**
 * The logo-brain: left = engineered circuit hemisphere,
 * right = organic glowing node network. One recognisable brain.
 */
export function BrainModel({ theme, quality }: BrainModelProps) {
  const group = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  const count = quality === "high" ? 270 : 150;
  const data = useMemo(() => buildBrain(count, 7), [count]);

  // ---- Left hemisphere: circuit nodes (metallic chips) ----
  const leftChipRef = useRef<THREE.InstancedMesh>(null);
  const leftMatrix = useMemo(() => new THREE.Object3D(), []);

  // ---- Right hemisphere: glowing network nodes ----
  const rightNodeRef = useRef<THREE.InstancedMesh>(null);

  const leftCount = data.left.length / 3;
  const rightCount = data.right.length / 3;

  // Place instanced chips / nodes once.
  useMemo(() => {
    // deferred to first frame via flag
  }, []);
  const placed = useRef(false);

  const cyan = "#22D3EE";
  const indigo = "#6366F1";
  const glow = theme === "dark" ? 1.5 : 0.85;

  const leftLineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.BufferAttribute(data.leftEdges, 3),
    );
    return g;
  }, [data]);

  const rightLineGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute(
      "position",
      new THREE.BufferAttribute(data.rightEdges, 3),
    );
    return g;
  }, [data]);

  useFrame((state, delta) => {
    if (!placed.current) {
      if (leftChipRef.current) {
        for (let i = 0; i < leftCount; i++) {
          leftMatrix.position.set(
            data.left[i * 3],
            data.left[i * 3 + 1],
            data.left[i * 3 + 2],
          );
          const s = 0.026 + (i % 5) * 0.004;
          leftMatrix.scale.setScalar(s);
          leftMatrix.rotation.set(i * 0.3, i * 0.7, 0);
          leftMatrix.updateMatrix();
          leftChipRef.current.setMatrixAt(i, leftMatrix.matrix);
        }
        leftChipRef.current.instanceMatrix.needsUpdate = true;
      }
      if (rightNodeRef.current) {
        for (let i = 0; i < rightCount; i++) {
          leftMatrix.position.set(
            data.right[i * 3],
            data.right[i * 3 + 1],
            data.right[i * 3 + 2],
          );
          leftMatrix.scale.setScalar(0.03 + (i % 7) * 0.003);
          leftMatrix.rotation.set(0, 0, 0);
          leftMatrix.updateMatrix();
          rightNodeRef.current.setMatrixAt(i, leftMatrix.matrix);
        }
        rightNodeRef.current.instanceMatrix.needsUpdate = true;
      }
      placed.current = true;
    }

    if (!group.current) return;
    const t = state.clock.elapsedTime;

    // Mouse parallax — the brain looks toward the pointer.
    const tx = pointer.x * 0.35;
    const ty = -pointer.y * 0.22;
    group.current.rotation.y +=
      (tx + t * 0.04 - group.current.rotation.y) * Math.min(1, delta * 2);
    group.current.rotation.x +=
      (ty + Math.sin(t * 0.3) * 0.04 - group.current.rotation.x) *
      Math.min(1, delta * 2);

    // Scroll response — settle & recede slightly as the hero scrolls away.
    const sp =
      typeof window !== "undefined"
        ? Math.min(1, window.scrollY / (window.innerHeight || 800))
        : 0;
    group.current.position.y = -sp * 0.6;
    const scale = 1 - sp * 0.12;
    group.current.scale.setScalar(scale);
  });

  return (
    <Float
      speed={1.1}
      rotationIntensity={0.25}
      floatIntensity={0.55}
      floatingRange={[-0.06, 0.06]}
    >
      <group ref={group} dispose={null}>
        {/* central fissure light seam */}
        <mesh>
          <capsuleGeometry args={[0.02, 2.1, 4, 8]} />
          <meshBasicMaterial color={cyan} transparent opacity={0.5} />
        </mesh>

        {/* LEFT — engineered circuit hemisphere */}
        <group>
          <instancedMesh
            ref={leftChipRef}
            args={[undefined, undefined, leftCount]}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshStandardMaterial
              color={theme === "dark" ? "#9fb3c8" : "#5b6b80"}
              metalness={0.92}
              roughness={0.28}
              emissive={cyan}
              emissiveIntensity={0.18}
            />
          </instancedMesh>
          <lineSegments geometry={leftLineGeo}>
            <lineBasicMaterial
              color={theme === "dark" ? "#7dd3fc" : "#0ea5b7"}
              transparent
              opacity={0.45}
            />
          </lineSegments>
        </group>

        {/* RIGHT — organic glowing network hemisphere */}
        <group>
          <instancedMesh
            ref={rightNodeRef}
            args={[undefined, undefined, rightCount]}
          >
            <icosahedronGeometry args={[1, quality === "high" ? 1 : 0]} />
            <meshStandardMaterial
              color={cyan}
              emissive={cyan}
              emissiveIntensity={glow}
              roughness={0.35}
              metalness={0.1}
              toneMapped={false}
            />
          </instancedMesh>
          <lineSegments geometry={rightLineGeo}>
            <lineBasicMaterial
              color={indigo}
              transparent
              opacity={0.5}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </lineSegments>
        </group>
      </group>
    </Float>
  );
}
