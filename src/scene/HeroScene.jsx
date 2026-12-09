import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Html, Lightformer, PerformanceMonitor } from '@react-three/drei';
import StudioModel, { WALL_H, rooms } from './StudioModel.jsx';
import { mats } from './materials.js';
import { experience } from '../data/experience.js';
import { scrollToId } from '../app/scrollTo.js';

const clamp01 = (x) => Math.min(1, Math.max(0, x));
const range = (p, a, b) => clamp01((p - a) / (b - a));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const FOV = 28;

// Spherical camera poses around the model: azimuth, polar angle from +y.
const HERO = { az: 0.72, polar: 0.98 };
const PLAN = { az: 0.0, polar: 0.001 };

// Distance that fits a width x depth footprint in view at this aspect.
function fitRadius(aspect, w, d) {
  const t = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
  return Math.max(d / t, w / (t * aspect));
}

function Rig({ progress, still, pointer }) {
  const { camera, size } = useThree();
  const roof = useRef();
  const labels = useRef([]);
  const smooth = useRef(still ? 0 : progress.current);
  const look = useMemo(() => new THREE.Vector3(0, 0.25, 0), []);
  const sph = useMemo(() => new THREE.Spherical(), []);

  useFrame((state, dt) => {
    // Smooth the scroll value so the camera glides even on wheel steps.
    const target = still ? 0 : progress.current;
    smooth.current = THREE.MathUtils.damp(smooth.current, target, 6, dt);
    const p = smooth.current;
    const aspect = size.width / size.height;
    const wide = aspect > 1.05;

    const cam = ease(range(p, 0.12, 0.88));
    const heroR = wide ? 27 : fitRadius(aspect, 11, 8.5) * 2.1;
    const planR = fitRadius(aspect, 9.8, 7.6);
    const px = still ? 0 : pointer.current.x * (1 - cam);
    const py = still ? 0 : pointer.current.y * (1 - cam);
    sph.set(
      THREE.MathUtils.lerp(heroR, planR, cam),
      THREE.MathUtils.lerp(HERO.polar - py * 0.05, PLAN.polar, cam),
      THREE.MathUtils.lerp(HERO.az + px * 0.08, PLAN.az, cam),
    );
    camera.position.setFromSpherical(sph).add(look);
    camera.up.set(0, 1, 0);
    camera.lookAt(look);

    // Frame the model center-right (desktop) or upper half (mobile) in the
    // hero, then centered in plan view.
    const frame = 1 - cam;
    const ox = wide ? -size.width * 0.27 * frame : 0;
    const oy = wide ? -size.height * 0.03 * frame : size.height * 0.36 * frame;
    camera.setViewOffset(size.width, size.height, ox, oy, size.width, size.height);
    camera.updateProjectionMatrix();

    // Roof lifts and fades as the camera rises.
    const lift = ease(range(p, 0.08, 0.5));
    if (roof.current) {
      roof.current.position.y = lift * 3.2;
      roof.current.rotation.z = lift * 0.05;
      mats.roof.opacity = 1 - range(p, 0.28, 0.5);
      roof.current.visible = mats.roof.opacity > 0.01;
    }

    // Room labels appear once the plan is mostly overhead.
    const show = range(p, 0.7, 0.9);
    labels.current.forEach((el) => {
      if (el) {
        el.style.opacity = show;
        el.style.pointerEvents = show > 0.5 ? 'auto' : 'none';
      }
    });
  });

  return (
    <>
      <StudioModel roofRef={roof} />
      {rooms.map((r, i) => {
        const e = experience.find((x) => x.id === r.id);
        return (
          <Html key={r.id} position={[r.x, WALL_H + 0.1, r.z]} center zIndexRange={[10, 0]}>
            <button
              type="button"
              ref={(el) => (labels.current[i] = el)}
              onClick={() => scrollToId(`exp-${r.id}`)}
              aria-hidden="true"
              tabIndex={-1}
              className="whitespace-nowrap rounded-full bg-paper/90 px-3 py-1.5 text-center text-[13px] font-medium leading-tight text-charcoal shadow-[0_1px_0_rgba(0,0,0,0.04),0_8px_24px_-12px_rgba(0,0,0,0.25)] transition-colors hover:bg-charcoal hover:text-paper"
              style={{ opacity: 0 }}
            >
              {e.room}
              {e.kind !== e.room && (
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-blue">{e.kind}</span>
              )}
            </button>
          </Html>
        );
      })}
    </>
  );
}

// Late-afternoon sun that drifts slowly; the shadows move with it.
function Sun({ still }) {
  const light = useRef();
  useFrame(({ clock }) => {
    if (!light.current || still) return;
    const t = clock.elapsedTime * 0.05;
    light.current.position.set(-8 + Math.sin(t) * 1.5, 8.5, 5 + Math.cos(t) * 1.5);
  });
  return (
    <directionalLight
      ref={light}
      position={[-8, 8.5, 5]}
      intensity={2.8}
      color="#fff4e6"
      castShadow
      shadow-mapSize={[2048, 2048]}
      shadow-bias={-0.0004}
      shadow-normalBias={0.02}
      shadow-radius={4}
      shadow-camera-left={-8}
      shadow-camera-right={8}
      shadow-camera-top={8}
      shadow-camera-bottom={-8}
      shadow-camera-near={1}
      shadow-camera-far={30}
    />
  );
}

export default function HeroScene({ progress, active = true, still = false }) {
  const [dpr, setDpr] = useState(1.5);
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (still) return undefined;
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, [still]);

  return (
    <Canvas
      shadows="soft"
      dpr={dpr}
      frameloop={active ? (still ? 'demand' : 'always') : 'never'}
      camera={{ fov: FOV, near: 0.5, far: 120, position: [10, 10, 14] }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
      }}
    >
      <PerformanceMonitor bounds={() => [45, 60]} onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
      <hemisphereLight args={['#fbf7ef', '#a9a294', 0.35]} />
      <Sun still={still} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.1} position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[12, 12, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#dfe7f0" position={[-8, 3, 4]} rotation={[0, Math.PI / 2, 0]} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={0.5} color="#fff1df" position={[8, 2, -4]} rotation={[0, -Math.PI / 2, 0]} scale={[8, 4, 1]} />
      </Environment>
      {/* Soft contact shadow of the plinth on the page */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.43, 0]} receiveShadow>
        <planeGeometry args={[40, 40]} />
        <shadowMaterial opacity={0.12} />
      </mesh>
      <Rig progress={progress} still={still} pointer={pointer} />
    </Canvas>
  );
}
