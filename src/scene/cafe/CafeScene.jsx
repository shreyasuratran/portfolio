import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Html, Lightformer, PerformanceMonitor } from '@react-three/drei';
import { cityMap, menuBoard, oakFloor, softDot } from './textures.js';

// A cutaway café diorama, about 8 x 6 m: back and left walls, open to the
// front and right like an architectural section model.
//
// Interactive objects call onSelect(id): 'menu', 'map', 'jar', 'passport', 'directory', 'door'.

const box = new THREE.BoxGeometry(1, 1, 1);
const cyl = new THREE.CylinderGeometry(0.5, 0.5, 1, 32);
const sphere = new THREE.SphereGeometry(0.5, 24, 16);
const dome = new THREE.SphereGeometry(0.5, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2);
const leaf = new THREE.SphereGeometry(0.5, 10, 6);

const M = {
  wall: new THREE.MeshStandardMaterial({ color: '#efe6d5', roughness: 0.95 }),
  sage: new THREE.MeshStandardMaterial({ color: '#8c9a7e', roughness: 0.85 }),
  walnut: new THREE.MeshStandardMaterial({ color: '#5f4330', roughness: 0.6 }),
  oak: new THREE.MeshStandardMaterial({ color: '#b98b5e', roughness: 0.55 }),
  stone: new THREE.MeshStandardMaterial({ color: '#f2ede4', roughness: 0.35 }),
  steel: new THREE.MeshStandardMaterial({ color: '#c9c6c0', roughness: 0.3, metalness: 0.7 }),
  ceramic: new THREE.MeshStandardMaterial({ color: '#f7f3ea', roughness: 0.4 }),
  base: new THREE.MeshStandardMaterial({ color: '#3a2c23', roughness: 0.7 }),
  olive: new THREE.MeshStandardMaterial({ color: '#5f6a4b', roughness: 0.8, side: THREE.DoubleSide }),
  leafLight: new THREE.MeshStandardMaterial({ color: '#7f8f68', roughness: 0.8, side: THREE.DoubleSide }),
  terracotta: new THREE.MeshStandardMaterial({ color: '#b4694a', roughness: 0.85 }),
  glass: new THREE.MeshPhysicalMaterial({
    color: '#ffffff',
    roughness: 0.05,
    transmission: 0.9,
    thickness: 0.02,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
  }),
  paper: new THREE.MeshStandardMaterial({ color: '#f6efe2', roughness: 0.9 }),
  passport: new THREE.MeshStandardMaterial({ color: '#2e3a2f', roughness: 0.7 }),
  brass: new THREE.MeshStandardMaterial({ color: '#c8a66a', roughness: 0.35, metalness: 0.6 }),
  bulb: new THREE.MeshStandardMaterial({ color: '#fff2d6', emissive: '#ffd9a0', emissiveIntensity: 2.2 }),
  // Invisible ceiling: casts shadow so sunlight enters only through the window.
  shadowOnly: new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }),
};

function B({ p, s, m = M.wall, r, cast = true }) {
  return <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow={cast} receiveShadow />;
}
function C({ p, s, m, r }) {
  return <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
}

// Camera poses: [position, look target]. `null` key is the overview.
const POSES = {
  overview: [[6.9, 5.3, 8.6], [-0.4, 1.0, -0.8]],
  menu: [[2.1, 2.0, 1.6], [2.1, 2.1, -3]],
  map: [[-2.3, 1.9, 1.5], [-2.3, 1.9, -3]],
  jar: [[1.9, 1.75, 0.1], [0.95, 1.1, -2.5]],
  passport: [[2.8, 1.7, -0.7], [2.5, 1.05, -2.3]],
  directory: [[0.9, 1.9, 4.2], [-0.7, 0.7, 1.5]],
  door: [[0.6, 1.7, 2.4], [-4, 1.2, 1.85]],
};

function Hotspot({ id, label, onSelect, children, labelAt = [0, 0.5, 0], still }) {
  const [hover, setHover] = useState(false);
  const g = useRef();
  useFrame((_, dt) => {
    if (!g.current) return;
    const target = hover && !still ? 0.035 : 0;
    g.current.position.y = THREE.MathUtils.damp(g.current.position.y, target, 10, dt);
  });
  useEffect(() => () => (document.body.style.cursor = ''), []);
  return (
    <group
      ref={g}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = '';
      }}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
    >
      {children}
      {hover && (
        <Html position={labelAt} center zIndexRange={[20, 0]} style={{ pointerEvents: 'none' }}>
          <span className="whitespace-nowrap rounded-full bg-espresso px-3 py-1.5 text-[13px] font-medium text-cream shadow-lg">{label}</span>
        </Html>
      )}
    </group>
  );
}

function Chair({ p, r = 0 }) {
  return (
    <group position={p} rotation={[0, r, 0]}>
      <C p={[0, 0.46, 0]} s={[0.42, 0.04, 0.42]} m={M.oak} />
      {[
        [0.15, 0.15],
        [-0.15, 0.15],
        [0.15, -0.15],
        [-0.15, -0.15],
      ].map(([x, z]) => (
        <C key={`${x}${z}`} p={[x, 0.23, z]} s={[0.03, 0.46, 0.03]} m={M.walnut} />
      ))}
      <B p={[0, 0.72, -0.19]} s={[0.36, 0.22, 0.03]} m={M.oak} />
      <C p={[0.15, 0.6, -0.19]} s={[0.025, 0.3, 0.025]} m={M.walnut} />
      <C p={[-0.15, 0.6, -0.19]} s={[0.025, 0.3, 0.025]} m={M.walnut} />
    </group>
  );
}

function Table({ p, size = 0.8 }) {
  return (
    <group position={p}>
      <C p={[0, 0.74, 0]} s={[size, 0.04, size]} m={M.oak} />
      <C p={[0, 0.37, 0]} s={[0.07, 0.72, 0.07]} m={M.walnut} />
      <C p={[0, 0.02, 0]} s={[0.45, 0.04, 0.45]} m={M.walnut} />
    </group>
  );
}

function Plant({ p, s = 1, leaves = 14, still, seed = 1 }) {
  const g = useRef();
  const parts = useMemo(() => {
    const out = [];
    for (let i = 0; i < leaves; i++) {
      const a = (i / leaves) * Math.PI * 2 + seed;
      const tilt = 0.5 + ((i * 37 + seed * 11) % 10) / 22;
      out.push({ a, tilt, len: 0.55 + ((i * 13) % 7) / 18, light: i % 3 === 0 });
    }
    return out;
  }, [leaves, seed]);
  useFrame(({ clock }) => {
    if (!g.current || still) return;
    const t = clock.elapsedTime;
    g.current.rotation.z = Math.sin(t * 0.6 + seed) * 0.025;
    g.current.rotation.x = Math.cos(t * 0.45 + seed) * 0.02;
  });
  return (
    <group position={p} scale={s}>
      <C p={[0, 0.22, 0]} s={[0.42, 0.44, 0.42]} m={M.ceramic} />
      <C p={[0, 0.45, 0]} s={[0.38, 0.02, 0.38]} m={M.walnut} />
      <group ref={g} position={[0, 0.45, 0]}>
        {parts.map((l, i) => (
          <group key={i} rotation={[0, l.a, 0]}>
            <mesh
              geometry={leaf}
              material={l.light ? M.leafLight : M.olive}
              position={[0, Math.cos(l.tilt) * l.len * 0.5, Math.sin(l.tilt) * l.len * 0.5]}
              rotation={[l.tilt, 0, 0]}
              scale={[0.16, l.len, 0.03]}
              castShadow
            />
          </group>
        ))}
      </group>
    </group>
  );
}

function Steam({ p, still }) {
  const tex = useMemo(softDot, []);
  const puffs = useRef([]);
  useFrame(({ clock }) => {
    if (still) return;
    const t = clock.elapsedTime;
    puffs.current.forEach((s, i) => {
      if (!s) return;
      const k = (t * 0.35 + i / 4) % 1;
      s.position.set(Math.sin(t * 1.3 + i * 2) * 0.02 * k, k * 0.32, 0);
      s.scale.setScalar(0.04 + k * 0.09);
      s.material.opacity = Math.sin(k * Math.PI) * 0.35;
    });
  });
  return (
    <group position={p}>
      {[0, 1, 2, 3].map((i) => (
        <sprite key={i} ref={(el) => (puffs.current[i] = el)}>
          <spriteMaterial map={tex} transparent depthWrite={false} opacity={0} color="#ffffff" />
        </sprite>
      ))}
    </group>
  );
}

// Dust motes drifting in the window light.
function Dust({ still }) {
  const tex = useMemo(softDot, []);
  const ref = useRef();
  const count = 70;
  const base = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      a[i * 3] = -3.6 + Math.random() * 3.2;
      a[i * 3 + 1] = 0.4 + Math.random() * 2.2;
      a[i * 3 + 2] = -2.2 + Math.random() * 2.8;
    }
    return a;
  }, []);
  const pos = useMemo(() => base.slice(), [base]);
  useFrame(({ clock }) => {
    if (!ref.current || still) return;
    const t = clock.elapsedTime * 0.15;
    for (let i = 0; i < count; i++) {
      pos[i * 3] = base[i * 3] + Math.sin(t + i) * 0.12;
      pos[i * 3 + 1] = base[i * 3 + 1] + Math.sin(t * 0.7 + i * 1.7) * 0.15;
      pos[i * 3 + 2] = base[i * 3 + 2] + Math.cos(t * 0.8 + i) * 0.12;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={pos} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial map={tex} size={0.035} color="#fff4dc" transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Pendant({ x, z }) {
  return (
    <group position={[x, 0, z]}>
      <C p={[0, 2.95, 0]} s={[0.008, 0.5, 0.008]} m={M.base} />
      <mesh geometry={dome} material={M.sage} position={[0, 2.62, 0]} scale={[0.42, 0.3, 0.42]} castShadow />
      <mesh geometry={sphere} material={M.bulb} position={[0, 2.6, 0]} scale={0.09} />
      <pointLight position={[0, 2.5, 0]} intensity={1.3} distance={3.2} decay={2} color="#ffd8a3" />
    </group>
  );
}

function Room({ onSelect, still, menuTex, mapTex, floorTex }) {
  const floor = useMemo(() => new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.6 }), [floorTex]);
  const board = useMemo(() => new THREE.MeshStandardMaterial({ map: menuTex, roughness: 0.9 }), [menuTex]);
  const map = useMemo(() => new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.9 }), [mapTex]);

  // Left wall at x = -4 with a window (z -2.2..0.6, y 0.9..2.6) and a door (z 1.3..2.4, y 0..2.3).
  const LX = -4;
  const leftWall = [
    [-3, -2.2, 0, 3],
    [-2.2, 0.6, 0, 0.9],
    [-2.2, 0.6, 2.6, 3],
    [0.6, 1.3, 0, 3],
    [1.3, 2.4, 2.3, 3],
    [2.4, 3, 0, 3],
  ];
  const wainscot = [
    [-3, -2.2],
    [-2.2, 0.6],
    [0.6, 1.3],
    [2.4, 3],
  ];

  return (
    <group>
      {/* Diorama base and floor */}
      <B p={[0, -0.2, 0]} s={[8.5, 0.36, 6.5]} m={M.base} />
      <mesh geometry={box} material={floor} position={[0, -0.01, 0]} scale={[8, 0.04, 6]} receiveShadow />

      {/* Back wall with sage wainscot and walnut rail */}
      <B p={[0, 1.5, -3.06]} s={[8.12, 3, 0.12]} />
      <B p={[0, 0.5, -2.99]} s={[8, 1, 0.02]} m={M.sage} />
      <B p={[0, 1.01, -2.97]} s={[8, 0.04, 0.05]} m={M.walnut} />
      <B p={[0, 0.04, -2.98]} s={[8, 0.08, 0.04]} m={M.walnut} />

      {/* Left wall pieces */}
      {leftWall.map(([z0, z1, y0, y1]) => (
        <B key={`${z0}${y0}`} p={[LX - 0.06, (y0 + y1) / 2, (z0 + z1) / 2]} s={[0.12, y1 - y0, z1 - z0]} />
      ))}
      {wainscot.map(([z0, z1]) => (
        <B key={z0} p={[LX + 0.01, z0 === -2.2 ? 0.45 : 0.5, (z0 + z1) / 2]} s={[0.02, z0 === -2.2 ? 0.9 : 1, z1 - z0]} m={M.sage} />
      ))}

      {/* Window: frame, mullions, glass, deep sill */}
      <group position={[LX, 0, -0.8]}>
        <B p={[0, 0.9, 0]} s={[0.3, 0.06, 2.9]} m={M.oak} />
        <B p={[0, 2.6, 0]} s={[0.16, 0.06, 2.8]} m={M.oak} />
        {[-1.4, -0.47, 0.47, 1.4].map((z) => (
          <B key={z} p={[0, 1.75, z]} s={[0.12, 1.7, 0.05]} m={M.oak} />
        ))}
        <B p={[0, 1.75, 0]} s={[0.01, 1.7, 2.8]} m={M.glass} cast={false} />
        <Plant p={[0.05, 0.93, 0.9]} s={0.35} leaves={10} still={still} seed={4} />
      </group>
      {/* Bench under the window */}
      <B p={[-3.7, 0.22, -0.8]} s={[0.5, 0.44, 2.6]} m={M.walnut} />
      <B p={[-3.7, 0.47, -0.8]} s={[0.48, 0.07, 2.56]} m={M.sage} />

      {/* Front door */}
      <Hotspot id="door" label="Front door: back to the portfolio" onSelect={onSelect} labelAt={[LX + 0.4, 2.5, 1.85]} still={still}>
        <group position={[LX + 0.02, 0, 1.85]}>
          <B p={[0, 1.15, 0]} s={[0.06, 2.3, 1.1]} m={M.oak} />
          <B p={[0.035, 1.55, 0]} s={[0.01, 1.0, 0.7]} m={M.glass} cast={false} />
          <C p={[0.08, 1.05, 0.4]} s={[0.05, 0.12, 0.05]} r={[0, 0, Math.PI / 2]} m={M.steel} />
        </group>
      </Hotspot>

      {/* Counter along the back wall */}
      <group position={[2.15, 0, -2.5]}>
        <B p={[0, 0.5, 0]} s={[3.1, 1, 0.68]} m={M.walnut} />
        {Array.from({ length: 16 }, (_, i) => (
          <B key={i} p={[-1.45 + i * 0.193, 0.5, 0.345]} s={[0.08, 0.9, 0.02]} m={M.oak} />
        ))}
        <B p={[0, 1.02, 0.02]} s={[3.2, 0.05, 0.76]} m={M.stone} />

        {/* Espresso machine */}
        <group position={[0.85, 1.05, -0.08]}>
          <B p={[0, 0.22, 0]} s={[0.62, 0.44, 0.42]} m={M.steel} />
          <B p={[0, 0.46, -0.02]} s={[0.56, 0.04, 0.36]} m={M.walnut} />
          {[-0.14, 0.14].map((x) => (
            <C key={x} p={[x, 0.14, 0.26]} s={[0.07, 0.05, 0.07]} m={M.base} />
          ))}
          {[-0.18, 0, 0.18].map((x) => (
            <C key={x} p={[x, 0.53, -0.02]} s={[0.09, 0.08, 0.09]} m={M.ceramic} />
          ))}
        </group>

        {/* Pastry case */}
        <group position={[-0.55, 1.05, 0.02]}>
          <B p={[0, 0.2, 0]} s={[0.8, 0.4, 0.5]} m={M.glass} cast={false} />
          <B p={[0, 0.01, 0]} s={[0.8, 0.02, 0.5]} m={M.oak} />
          {[-0.25, 0, 0.25].map((x, i) => (
            <mesh key={x} geometry={sphere} material={i === 1 ? M.terracotta : M.oak} position={[x, 0.07, 0]} scale={[0.15, 0.08, 0.15]} castShadow />
          ))}
        </group>

        {/* Recommendation jar */}
        <Hotspot id="jar" label="Recommendation jar" onSelect={onSelect} labelAt={[-1.25, 1.55, 0.1]} still={still}>
          <group position={[-1.25, 1.05, 0.1]}>
            <C p={[0, 0.15, 0]} s={[0.22, 0.3, 0.22]} m={M.glass} />
            <C p={[0, 0.32, 0]} s={[0.17, 0.04, 0.17]} m={M.oak} />
            {Array.from({ length: 9 }, (_, i) => (
              <B
                key={i}
                p={[Math.sin(i * 2.1) * 0.05, 0.03 + (i % 4) * 0.04, Math.cos(i * 2.1) * 0.05]}
                s={[0.06, 0.012, 0.03]}
                r={[i, i * 0.7, 0]}
                m={M.paper}
              />
            ))}
          </group>
        </Hotspot>

        {/* Café passport */}
        <Hotspot id="passport" label="Café passport: Austin" onSelect={onSelect} labelAt={[0.4, 1.45, 0.18]} still={still}>
          <group position={[0.4, 1.055, 0.18]} rotation={[0, 0.35, 0]}>
            <B p={[0, 0.011, 0]} s={[0.16, 0.022, 0.22]} m={M.passport} />
            <mesh geometry={cyl} material={M.brass} position={[0, 0.0225, -0.01]} scale={[0.05, 0.002, 0.05]} />
            <B p={[0, 0.0225, 0.06]} s={[0.08, 0.002, 0.008]} m={M.brass} cast={false} />
          </group>
        </Hotspot>

        {/* Mug with steam */}
        <group position={[0.1, 1.05, 0.22]}>
          <C p={[0, 0.06, 0]} s={[0.09, 0.12, 0.09]} m={M.ceramic} />
          <C p={[0, 0.005, 0]} s={[0.16, 0.01, 0.16]} m={M.ceramic} />
          <Steam p={[0, 0.14, 0]} still={still} />
        </group>
      </group>

      {/* Menu board above the counter */}
      <Hotspot id="menu" label="Menu board: top rated" onSelect={onSelect} labelAt={[2.15, 2.95, -2.85]} still={still}>
        <group position={[2.15, 2.15, -2.96]}>
          <B p={[0, 0, 0]} s={[2.72, 1.28, 0.05]} m={M.walnut} />
          <mesh position={[0, 0, 0.03]} material={board}>
            <planeGeometry args={[2.6, 1.16]} />
          </mesh>
        </group>
      </Hotspot>

      {/* Wall map */}
      <Hotspot id="map" label="Wall map: by city" onSelect={onSelect} labelAt={[-2.3, 2.65, -2.85]} still={still}>
        <group position={[-2.3, 1.95, -2.97]}>
          <B p={[0, 0, 0]} s={[1.6, 1.04, 0.04]} m={M.oak} />
          <mesh position={[0, 0, 0.025]} material={map}>
            <planeGeometry args={[1.5, 0.95]} />
          </mesh>
        </group>
      </Hotspot>

      {/* Tables and chairs */}
      <Table p={[-2.75, 0, -0.8]} size={0.7} />
      <Chair p={[-2.1, 0, -0.8]} r={-Math.PI / 2} />
      <Table p={[-1.1, 0, 1.4]} />
      <Chair p={[-1.1, 0, 2.05]} r={Math.PI} />
      <Chair p={[-1.1, 0, 0.75]} />
      <Table p={[0.9, 0, 0.6]} size={0.7} />
      <Chair p={[1.55, 0, 0.6]} r={-Math.PI / 2} />
      <Chair p={[0.25, 0, 0.6]} r={Math.PI / 2} />

      {/* Table menu: tent card on the front table */}
      <Hotspot id="directory" label="Table menu: every place" onSelect={onSelect} labelAt={[-1.1, 1.25, 1.4]} still={still}>
        <group position={[-1.1, 0.76, 1.45]} rotation={[0, 0.5, 0]}>
          <B p={[0, 0.09, 0.03]} s={[0.24, 0.19, 0.006]} r={[-0.3, 0, 0]} m={M.paper} />
          <B p={[0, 0.09, -0.03]} s={[0.24, 0.19, 0.006]} r={[0.3, 0, 0]} m={M.paper} />
        </group>
      </Hotspot>
      {/* Cups on tables */}
      <C p={[-2.7, 0.81, -0.7]} s={[0.08, 0.1, 0.08]} m={M.ceramic} />
      <C p={[0.95, 0.81, 0.5]} s={[0.08, 0.1, 0.08]} m={M.ceramic} />

      {/* Plants */}
      <Plant p={[-3.45, 0, -2.5]} s={1.5} leaves={18} still={still} seed={1} />
      <Plant p={[3.55, 0, 2.3]} s={1.1} leaves={14} still={still} seed={2.5} />

      {/* Pendants */}
      {[1.2, 2.15, 3.1].map((x) => (
        <Pendant key={x} x={x} z={-2.3} />
      ))}

      {/* Invisible ceiling for shadows */}
      <mesh geometry={box} material={M.shadowOnly} position={[0, 3.05, 0]} scale={[8.2, 0.05, 6.2]} castShadow />
      <Dust still={still} />
    </group>
  );
}

// Late-afternoon sun through the window; the light patch drifts slowly.
function Sun({ still }) {
  const ref = useRef();
  const target = useMemo(() => new THREE.Object3D(), []);
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = still ? 0 : clock.elapsedTime * 0.03;
    ref.current.position.set(-12, 6.8, -1.2 + Math.sin(t) * 2.2);
    target.position.set(0, 0, 0.4);
    ref.current.target = target;
  });
  return (
    <>
      <primitive object={target} />
      <directionalLight
        ref={ref}
        intensity={3.2}
        color="#ffe7c4"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0003}
        shadow-normalBias={0.03}
        shadow-radius={5}
        shadow-camera-left={-7}
        shadow-camera-right={7}
        shadow-camera-top={7}
        shadow-camera-bottom={-7}
        shadow-camera-near={2}
        shadow-camera-far={30}
      />
    </>
  );
}

function Rig({ focus, still, panelOpen }) {
  const { camera, size } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const pos = useMemo(() => new THREE.Vector3(...POSES.overview[0]), []);
  const look = useMemo(() => new THREE.Vector3(...POSES.overview[1]), []);
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpL = useMemo(() => new THREE.Vector3(), []);
  const shift = useRef(0);

  useEffect(() => {
    const move = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useFrame((_, dt) => {
    const [p, l] = POSES[focus] ?? POSES.overview;
    const aspect = size.width / size.height;
    tmpP.set(...p);
    tmpL.set(...l);
    if (!focus) {
      // Back off on narrow screens so the whole room fits.
      const k = aspect < 1 ? 1 + (1 - aspect) * 1.1 : 1;
      tmpP.sub(tmpL).multiplyScalar(k).add(tmpL);
      if (!still) {
        tmpP.x += pointer.current.x * 0.35;
        tmpP.y -= pointer.current.y * 0.2;
      }
    }
    const lambda = still ? 1000 : 2.6;
    pos.x = THREE.MathUtils.damp(pos.x, tmpP.x, lambda, dt);
    pos.y = THREE.MathUtils.damp(pos.y, tmpP.y, lambda, dt);
    pos.z = THREE.MathUtils.damp(pos.z, tmpP.z, lambda, dt);
    look.x = THREE.MathUtils.damp(look.x, tmpL.x, lambda, dt);
    look.y = THREE.MathUtils.damp(look.y, tmpL.y, lambda, dt);
    look.z = THREE.MathUtils.damp(look.z, tmpL.z, lambda, dt);
    camera.position.copy(pos);
    camera.lookAt(look);

    // With a side sheet open on wide screens, frame the object in the
    // uncovered left part of the view.
    // Otherwise sit the overview slightly low so the title has clear wall.
    const want = panelOpen && aspect > 1.1 ? Math.min(size.width * 0.22, 280) : 0;
    shift.current = THREE.MathUtils.damp(shift.current, want, lambda, dt);
    const drop = !focus && aspect > 1.1 ? -size.height * 0.1 : 0;
    camera.setViewOffset(size.width, size.height, shift.current, drop, size.width, size.height);
    camera.updateProjectionMatrix();
  });
  return null;
}

export default function CafeScene({ onSelect, focus, panelOpen, still = false, menuItems, cities, active = true }) {
  const [dpr, setDpr] = useState(1.5);
  const [fontsReady, setFontsReady] = useState(false);

  // Canvas textures draw text, so wait for the web fonts first.
  useEffect(() => {
    let live = true;
    Promise.all([
      document.fonts.load('italic 96px "Instrument Serif"'),
      document.fonts.load('500 40px "Inter Tight Variable"'),
      document.fonts.load('400 26px "Inter Variable"'),
    ])
      .catch(() => {})
      .finally(() => live && setFontsReady(true));
    return () => {
      live = false;
    };
  }, []);

  const floorTex = useMemo(oakFloor, []);
  const menuTex = useMemo(() => (fontsReady ? menuBoard(menuItems) : null), [fontsReady, menuItems]);
  const mapTex = useMemo(() => (fontsReady ? cityMap(cities) : null), [fontsReady, cities]);

  return (
    <Canvas
      shadows="soft"
      dpr={dpr}
      frameloop={active ? (still ? 'demand' : 'always') : 'never'}
      camera={{ fov: 30, near: 0.1, far: 80, position: POSES.overview[0] }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      onCreated={({ gl, scene }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.0;
        scene.background = new THREE.Color('#e9dfcd');
      }}
    >
      <PerformanceMonitor bounds={() => [45, 60]} onDecline={() => setDpr(1)} onIncline={() => setDpr(1.5)} />
      <hemisphereLight args={['#fff4e2', '#b98b5e', 0.5]} />
      <ambientLight intensity={0.18} color="#ffeedd" />
      <Sun still={still} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={1.2} color="#fff1dc" position={[-6, 3, -1]} rotation={[0, Math.PI / 2, 0]} scale={[6, 3, 1]} />
        <Lightformer form="rect" intensity={0.5} color="#ffe9cc" position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[10, 10, 1]} />
        <Lightformer form="rect" intensity={0.25} color="#dfe7ea" position={[8, 3, 6]} rotation={[0, -Math.PI / 3, 0]} scale={[8, 4, 1]} />
      </Environment>
      {menuTex && mapTex && <Room onSelect={onSelect} still={still} menuTex={menuTex} mapTex={mapTex} floorTex={floorTex} />}
      <Rig focus={focus} still={still} panelOpen={panelOpen} />
    </Canvas>
  );
}
