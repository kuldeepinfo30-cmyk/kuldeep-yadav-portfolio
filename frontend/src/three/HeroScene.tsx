import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { HeroSkill } from "../data/content";

const INK = "#17140f";
const ACCENT = "#a13812";
const PAPER = "#f4f0e6";

/** A technical armillary, drawn rather than lit. No glow, no sci-fi haze. */
function Armillary({ reduced, focused }: { reduced: boolean; focused: boolean }) {
  const inner = useRef<THREE.Mesh>(null);
  const middle = useRef<THREE.Mesh>(null);
  const outer = useRef<THREE.Mesh>(null);
  const boost = useRef(1);

  useFrame((_, delta) => {
    boost.current += ((focused ? 1.7 : 1) - boost.current) * Math.min(1, delta * 3);
    if (reduced) return;
    if (inner.current) inner.current.rotation.z += delta * 0.28 * boost.current;
    if (middle.current) middle.current.rotation.y += delta * 0.2 * boost.current;
    if (outer.current) outer.current.rotation.x -= delta * 0.13 * boost.current;
  });

  return (
    <group>
      <mesh>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshStandardMaterial color={INK} roughness={0.55} metalness={0.25} />
      </mesh>

      <mesh ref={inner} rotation={[1.15, 0.35, 0.2]}>
        <torusGeometry args={[0.62, 0.0035, 6, 160]} />
        <meshBasicMaterial color={INK} transparent opacity={0.5} />
      </mesh>
      <mesh ref={middle} rotation={[0.35, 1.2, 0.5]}>
        <torusGeometry args={[0.88, 0.003, 6, 160]} />
        <meshBasicMaterial color={INK} transparent opacity={0.35} />
      </mesh>
      <mesh ref={outer} rotation={[1.45, 0.15, 0.1]}>
        <torusGeometry args={[1.12, 0.0025, 6, 160]} />
        <meshBasicMaterial color={INK} transparent opacity={0.26} />
      </mesh>

      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} rotation={[0, (i / 4) * Math.PI, Math.PI / 2.2]}>
          <torusGeometry args={[0.62, 0.0015, 4, 120, Math.PI * 0.52]} />
          <meshBasicMaterial color={ACCENT} transparent opacity={0.32} />
        </mesh>
      ))}
    </group>
  );
}

function OrbitRing({ radius, opacity }: { radius: number; opacity: number }) {
  const pts = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i <= 180; i++) {
      const a = (i / 180) * Math.PI * 2;
      arr.push([Math.cos(a) * radius, Math.sin(a) * radius, -0.7]);
    }
    return arr;
  }, [radius]);

  const ticks = useMemo(() => {
    return Array.from({ length: 48 }, (_, i) => {
      const a = (i / 48) * Math.PI * 2;
      const long = i % 6 === 0;
      const r1 = radius + 0.01;
      const r2 = radius + (long ? 0.13 : 0.055);
      return [
        [Math.cos(a) * r1, Math.sin(a) * r1, -0.7],
        [Math.cos(a) * r2, Math.sin(a) * r2, -0.7],
      ] as [number, number, number][];
    });
  }, [radius]);

  return (
    <group>
      <Line points={pts} color={INK} lineWidth={0.7} transparent opacity={opacity} />
      {ticks.map((t, i) => (
        <Line key={i} points={t} color={INK} lineWidth={0.7} transparent opacity={opacity * 0.85} />
      ))}
    </group>
  );
}

const WEB: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 0],
  [0, 3],
  [1, 6],
  [2, 5],
  [4, 7],
  [8, 2],
  [8, 3],
  [8, 7],
  [9, 2],
  [9, 10],
  [10, 3],
  [11, 0],
  [11, 6],
  [11, 5],
];

function SkillNode({
  skill,
  index,
  active,
  reduced,
  onSelect,
  onHover,
}: {
  skill: HeroSkill;
  index: number;
  active: boolean;
  reduced: boolean;
  onSelect: (skill: HeroSkill) => void;
  onHover: (name: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const halo = useRef<THREE.Mesh>(null);
  const pulse = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const base = useMemo(() => new THREE.Vector3(...skill.position), [skill.position]);
  const start = useMemo(() => base.clone().normalize().multiplyScalar(0.5), [base]);

  useEffect(() => {
    onHover(hovered ? skill.name : null);
    return () => onHover(null);
  }, [hovered, onHover, skill.name]);

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    const step = Math.min(delta, 1 / 30);
    if (group.current) {
      const bob = reduced ? 0 : Math.sin(t * 0.55 + index * 0.9) * 0.05;
      group.current.position.set(base.x, base.y + bob + (hovered ? 0.025 : 0), base.z);
    }
    if (core.current) {
      const target = hovered ? 1.16 : 1;
      core.current.scale.x += (target - core.current.scale.x) * Math.min(1, delta * 12);
      core.current.scale.y = core.current.scale.z = core.current.scale.x;
    }
    if (ring.current) {
      ring.current.rotation.z += reduced ? 0 : step * 0.55;
      const target = active ? 1 : hovered ? 1.08 : 0;
      ring.current.scale.x += (target - ring.current.scale.x) * 0.12;
      ring.current.scale.y = ring.current.scale.z = ring.current.scale.x;
      const m = ring.current.material as THREE.MeshBasicMaterial;
      const opacity = active ? 0.95 : hovered ? 0.8 : 0;
      m.opacity += (opacity - m.opacity) * 0.1;
    }
    if (halo.current) {
      halo.current.rotation.z += reduced ? 0 : step * 0.9;
      const m = halo.current.material as THREE.MeshBasicMaterial;
      const opacity = hovered ? 0.55 : 0;
      m.opacity += (opacity - m.opacity) * 0.1;
      const target = hovered ? 1 + Math.sin(t * 2.4) * 0.04 : 0.86;
      halo.current.scale.x += (target - halo.current.scale.x) * 0.1;
      halo.current.scale.y = halo.current.scale.z = halo.current.scale.x;
    }
    if (pulse.current) {
      const speed = active ? 0.34 : hovered ? 0.3 : 0.22;
      const travel = (t * speed + index * 0.11) % 1;
      pulse.current.position.lerpVectors(start, base, travel);
      const m = pulse.current.material as THREE.MeshBasicMaterial;
      const target = active ? 0.95 : hovered ? 0.9 : 0.24;
      m.opacity += (target - m.opacity) * 0.08;
    }
  });

  return (
    <>
      <Line
        points={[start, base]}
        color={active ? ACCENT : hovered ? "#7b4b36" : INK}
        lineWidth={active ? 1.4 : hovered ? 0.9 : 0.65}
        transparent
        opacity={active ? 0.9 : hovered ? 0.62 : 0.17}
      />

      <mesh ref={pulse}>
        <sphereGeometry args={[0.022, 10, 10]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0} depthWrite={false} />
      </mesh>

      <group ref={group} position={base}>
        <group ref={core}>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onSelect(skill);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(true);
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              setHovered(false);
              document.body.style.cursor = "";
            }}
          >
            <sphereGeometry args={[0.06, 18, 18]} />
            <meshStandardMaterial
              color={active ? ACCENT : hovered ? "#5c4634" : INK}
              emissive={ACCENT}
              emissiveIntensity={hovered ? 0.28 : 0}
              roughness={0.45}
              metalness={0.2}
              transparent
              opacity={active || hovered ? 1 : 0.8}
            />
          </mesh>

          <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.135, 0.0035, 6, 64]} />
            <meshBasicMaterial color={active ? ACCENT : INK} transparent opacity={0} />
          </mesh>

          <mesh ref={halo} rotation={[Math.PI / 2, 0.25, 0]}>
            <torusGeometry args={[0.2, 0.0015, 6, 64]} />
            <meshBasicMaterial color={ACCENT} transparent opacity={0} depthWrite={false} />
          </mesh>
        </group>

        <Html center position={[0, 0.19, 0]} zIndexRange={[30, 0]} wrapperClass="scene-label">
          <button
            type="button"
            onClick={() => onSelect(skill)}
            onPointerEnter={() => setHovered(true)}
            onPointerLeave={() => setHovered(false)}
            aria-pressed={active}
            aria-label={"Inspect " + skill.name}
            className={"scene-chip " + (active ? "is-active " : "")}
            style={{ ["--chip" as string]: skill.color }}
          >
            <span className="scene-dot" />
            {skill.name}
          </button>
        </Html>
      </group>
    </>
  );
}

function SkillWeb({
  skills,
  active,
  onSelect,
  reduced,
  hovered,
  onHover,
}: {
  skills: HeroSkill[];
  active: string | null;
  onSelect: (skill: HeroSkill) => void;
  reduced: boolean;
  hovered: string | null;
  onHover: (name: string | null) => void;
}) {
  return (
    <group>
      {WEB.map(([a, b]) => {
        const activeOn = Boolean(active && (skills[a].name === active || skills[b].name === active));
        const hoverOn = Boolean(
          hovered && (skills[a].name === hovered || skills[b].name === hovered),
        );
        return (
          <Line
            key={a + "-" + b}
            points={[skills[a].position, skills[b].position]}
            color={activeOn ? ACCENT : hoverOn ? "#7b4b36" : INK}
            lineWidth={activeOn ? 0.9 : hoverOn ? 0.72 : 0.55}
            transparent
            opacity={activeOn ? 0.5 : hoverOn ? 0.26 : 0.09}
          />
        );
      })}
      {skills.map((skill, index) => (
        <SkillNode
          key={skill.name}
          skill={skill}
          index={index}
          active={active === skill.name}
          reduced={reduced}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

function FitGroup({
  skills,
  active,
  onSelect,
  reduced,
  focused,
}: {
  skills: HeroSkill[];
  active: string | null;
  onSelect: (skill: HeroSkill) => void;
  reduced: boolean;
  focused: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();
  const [hovered, setHovered] = useState<string | null>(null);
  const fit = Math.min(1, Math.max(0.62, viewport.width / 6.1));

  useFrame(({ clock }, delta) => {
    if (!group.current) return;
    const t = clock.elapsedTime;
    const damp = Math.min(1, delta * 4.5);

    const targetScale =
      fit *
      (reduced ? 1 : (1 + Math.sin(t * 0.45) * 0.007) * (focused ? 1.018 : 1));
    group.current.scale.x += (targetScale - group.current.scale.x) * Math.min(1, delta * 5);
    group.current.scale.y = group.current.scale.z = group.current.scale.x;

    const targetY =
      (reduced ? 0 : Math.sin(t * 0.22) * 0.085) + (focused && !reduced ? pointer.x * 0.09 : 0);
    const targetX =
      (reduced ? 0 : Math.sin(t * 0.18) * 0.028) + (focused && !reduced ? -pointer.y * 0.045 : 0);
    group.current.rotation.y += (targetY - group.current.rotation.y) * damp;
    group.current.rotation.x += (targetX - group.current.rotation.x) * damp;

    const targetPosY =
      (reduced ? 0 : Math.sin(t * 0.5) * 0.025) + (focused && !reduced ? 0.015 : 0);
    group.current.position.y += (targetPosY - group.current.position.y) * damp;
  });

  return (
    <group ref={group}>
      <Armillary reduced={reduced} focused={focused} />
      <OrbitRing radius={2.45} opacity={0.13} />
      <OrbitRing radius={2.05} opacity={0.06} />
      <SkillWeb
        skills={skills}
        active={active}
        onSelect={onSelect}
        reduced={reduced}
        hovered={hovered}
        onHover={setHovered}
      />
    </group>
  );
}

function InvalidateOnChange({ active }: { active: string | null }) {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    invalidate();
  }, [active, invalidate]);
  return null;
}

export default function HeroScene({
  reduced = false,
  paused = false,
  skills,
  activeSkill = null,
  onSelect,
  focused = false,
}: {
  reduced?: boolean;
  paused?: boolean;
  skills: HeroSkill[];
  activeSkill?: string | null;
  onSelect: (skill: HeroSkill) => void;
  focused?: boolean;
}) {
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCanDrag(mq.matches);
    const on = () => setCanDrag(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 7.6], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={paused ? "never" : reduced ? "demand" : "always"}
      style={{ touchAction: "pan-y" }}
      fallback={
        <div className="grid h-full place-items-center p-6 text-center">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/45">
              Interactive map unavailable
            </p>
            <p className="mx-auto mt-2 max-w-[28ch] text-[11px] leading-relaxed text-muted">
              Every core tool is listed in the grid above. Enable WebGL to use the 3D stack map.
            </p>
          </div>
        </div>
      }
    >
      <Suspense fallback={null}>
        <hemisphereLight args={[PAPER, "#cfc6b5", 2.1]} />
        <directionalLight position={[3, 5, 6]} intensity={1.8} color="#fffaf0" />
        <directionalLight position={[-4, -2, 3]} intensity={0.7} color="#e6dcc9" />

        <InvalidateOnChange active={activeSkill} />
        <FitGroup
          skills={skills}
          active={activeSkill}
          onSelect={onSelect}
          reduced={reduced}
          focused={focused}
        />

        {!reduced && (
          <OrbitControls
            makeDefault
            enableZoom={false}
            enablePan={false}
            enableRotate={canDrag}
            rotateSpeed={0.42}
            enableDamping
            dampingFactor={0.07}
            minPolarAngle={Math.PI / 2.8}
            maxPolarAngle={Math.PI / 1.8}
          />
        )}
      </Suspense>
    </Canvas>
  );
}
