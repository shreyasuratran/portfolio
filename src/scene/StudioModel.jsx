import { forwardRef, useMemo } from 'react';
import { box, ball, cyl, mats } from './materials.js';

// A 6 x 4 pavilion split into a 3 x 2 grid of rooms, one per part of the
// experience. Units are arbitrary model units; y = 0 is the top of the site.
export const ROOM = 2;
export const WALL_H = 0.8;
const T = 0.06; // wall thickness
const W = 6;
const D = 4;

// Room centers, matching experience.js order.
export const rooms = [
  { id: 'roblox', x: -2, z: -1 },
  { id: 'capital-one', x: 0, z: -1 },
  { id: 'touchdrive', x: 2, z: -1 },
  { id: 'texas-convergent', x: -2, z: 1 },
  { id: 'research', x: 0, z: 1 },
  { id: 'pitch-to-prototype', x: 2, z: 1 },
];

function B({ p, s, m = mats.model, r }) {
  return <mesh geometry={box} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
}

function C({ p, s, m = mats.furniture, r }) {
  return <mesh geometry={cyl} material={m} position={p} scale={s} rotation={r} castShadow receiveShadow />;
}

// Straight wall along x (axis 'x') or z (axis 'z'), with window openings as
// [from, to] intervals along its length. Openings get a sill, a header and glass.
function Wall({ axis, at, from, to, openings = [], sill = 0.22, head = 0.66 }) {
  const parts = [];
  const along = (a, b, y0, y1, m = mats.model, key) => {
    const len = b - a;
    const mid = (a + b) / 2;
    const h = y1 - y0;
    const p = axis === 'x' ? [mid, y0 + h / 2, at] : [at, y0 + h / 2, mid];
    const s = axis === 'x' ? [len, h, m === mats.glass ? 0.01 : T] : [m === mats.glass ? 0.01 : T, h, len];
    parts.push(<B key={key} p={p} s={s} m={m} />);
  };
  let cursor = from;
  openings.forEach(([a, b], i) => {
    if (a > cursor) along(cursor, a, 0, WALL_H, mats.model, `pier${i}`);
    along(a, b, 0, sill, mats.model, `sill${i}`);
    along(a, b, head, WALL_H, mats.model, `head${i}`);
    along(a, b, sill, head, mats.glass, `glass${i}`);
    cursor = b;
  });
  if (cursor < to) along(cursor, to, 0, WALL_H, mats.model, 'end');
  return <group>{parts}</group>;
}

function Chair({ p, r = 0 }) {
  return (
    <group position={p} rotation={[0, r, 0]}>
      <B p={[0, 0.09, 0]} s={[0.12, 0.02, 0.12]} m={mats.furniture} />
      <B p={[0, 0.16, -0.055]} s={[0.12, 0.14, 0.015]} m={mats.furniture} />
    </group>
  );
}

// Product: a meeting room. Long table, chairs, whiteboard.
function ProductRoom() {
  return (
    <group>
      <B p={[0, 0.16, 0.1]} s={[1.1, 0.03, 0.4]} m={mats.furniture} />
      <B p={[0, 0.08, 0.1]} s={[0.9, 0.15, 0.06]} m={mats.furniture} />
      {[-0.4, 0, 0.4].map((x) => (
        <group key={x}>
          <Chair p={[x, 0, -0.22]} />
          <Chair p={[x, 0, 0.42]} r={Math.PI} />
        </group>
      ))}
      <B p={[0, 0.45, -0.9]} s={[0.9, 0.38, 0.02]} m={mats.site} />
    </group>
  );
}

// Engineering: two rows of desks with monitors.
function EngineeringRoom() {
  const desks = [];
  for (const z of [-0.45, 0.35]) {
    for (const x of [-0.5, 0, 0.5]) {
      desks.push(
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <B p={[0, 0.15, 0]} s={[0.4, 0.02, 0.24]} m={mats.furniture} />
          <B p={[0, 0.075, 0]} s={[0.36, 0.15, 0.02]} m={mats.furniture} />
          <B p={[0, 0.23, -0.07]} s={[0.2, 0.12, 0.012]} m={mats.screen} />
          <Chair p={[0, 0, 0.2]} r={Math.PI} />
        </group>,
      );
    }
  }
  return <group>{desks}</group>;
}

// Founder: a car and a workbench, for an in-car impairment sensor.
function FounderRoom() {
  return (
    <group>
      <group position={[-0.15, 0, 0.15]} rotation={[0, 0.35, 0]}>
        <B p={[0, 0.13, 0]} s={[0.9, 0.14, 0.42]} m={mats.furniture} />
        <B p={[-0.05, 0.25, 0]} s={[0.48, 0.12, 0.38]} m={mats.furniture} />
        <B p={[0.2, 0.25, 0]} s={[0.012, 0.1, 0.34]} m={mats.glass} />
        {[
          [-0.28, 0.21],
          [0.28, 0.21],
          [-0.28, -0.21],
          [0.28, -0.21],
        ].map(([x, z]) => (
          <C key={`${x}${z}`} p={[x, 0.07, z]} s={[0.14, 0.05, 0.14]} r={[Math.PI / 2, 0, 0]} m={mats.dark} />
        ))}
      </group>
      <B p={[0.25, 0.15, -0.75]} s={[0.9, 0.03, 0.28]} m={mats.furniture} />
      <B p={[0.25, 0.075, -0.75]} s={[0.86, 0.15, 0.02]} m={mats.furniture} />
      <B p={[0.05, 0.2, -0.75]} s={[0.1, 0.07, 0.07]} m={mats.screen} />
    </group>
  );
}

// Leadership: three team tables (three product teams).
function LeadershipRoom() {
  return (
    <group>
      {[
        [-0.45, -0.35],
        [0.45, -0.35],
        [0, 0.45],
      ].map(([x, z]) => (
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <C p={[0, 0.15, 0]} s={[0.42, 0.02, 0.42]} />
          <C p={[0, 0.075, 0]} s={[0.05, 0.15, 0.05]} />
          {[0, 1, 2, 3].map((i) => {
            const a = (i * Math.PI) / 2 + Math.PI / 4;
            return <Chair key={i} p={[Math.sin(a) * 0.3, 0, Math.cos(a) * 0.3]} r={a + Math.PI} />;
          })}
        </group>
      ))}
    </group>
  );
}

// Research: rows of server racks with status lights.
function ResearchRoom() {
  const racks = [];
  for (const z of [-0.4, 0.4]) {
    for (const x of [-0.6, -0.3, 0, 0.3, 0.6]) {
      racks.push(
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <B p={[0, 0.27, 0]} s={[0.24, 0.54, 0.36]} m={mats.furniture} />
          <B p={[0, 0.4, z < 0 ? 0.181 : -0.181]} s={[0.16, 0.015, 0.004]} m={mats.screen} />
          <B p={[0, 0.3, z < 0 ? 0.181 : -0.181]} s={[0.16, 0.015, 0.004]} m={mats.screen} />
        </group>,
      );
    }
  }
  return <group>{racks}</group>;
}

// Teaching: a board and rows of desks facing it.
function TeachingRoom() {
  const seats = [];
  for (const z of [-0.2, 0.2, 0.6]) {
    for (const x of [-0.5, 0, 0.5]) {
      seats.push(
        <group key={`${x}${z}`} position={[x, 0, z]}>
          <B p={[0, 0.13, 0]} s={[0.3, 0.02, 0.14]} m={mats.furniture} />
          <Chair p={[0, 0, 0.14]} r={Math.PI} />
        </group>,
      );
    }
  }
  return (
    <group>
      <B p={[0, 0.45, -0.9]} s={[1.2, 0.36, 0.02]} m={mats.dark} />
      <B p={[0.6, 0.18, -0.6]} s={[0.3, 0.02, 0.2]} m={mats.furniture} />
      {seats}
    </group>
  );
}

const roomContents = {
  roblox: ProductRoom,
  'capital-one': EngineeringRoom,
  touchdrive: FounderRoom,
  'texas-convergent': LeadershipRoom,
  research: ResearchRoom,
  'pitch-to-prototype': TeachingRoom,
};

function Tree({ p, s = 1 }) {
  return (
    <group position={p} scale={s}>
      <C p={[0, 0.35, 0]} s={[0.04, 0.7, 0.04]} m={mats.wood} />
      <mesh geometry={ball} material={mats.foliage} position={[0, 0.85, 0]} scale={[0.6, 0.55, 0.6]} castShadow />
      <mesh geometry={ball} material={mats.foliage} position={[0.12, 1.12, 0.05]} scale={0.38} castShadow />
    </group>
  );
}

// `roofRef` lets the scroll rig lift the roof away.
const StudioModel = forwardRef(function StudioModel({ roofRef }, ref) {
  const exterior = useMemo(
    () => [
      // back (z = -D/2) and front (z = +D/2): window bands per room, front door in the middle room
      <Wall key="back" axis="x" at={-D / 2} from={-W / 2} to={W / 2} openings={[[-2.7, -1.3], [-0.7, 0.7], [1.3, 2.7]]} />,
      <Wall key="front" axis="x" at={D / 2} from={-W / 2} to={W / 2} openings={[[-2.7, -1.3], [-0.3, 0.3], [1.3, 2.7]]} sill={0.001} head={0.7} />,
      <Wall key="left" axis="z" at={-W / 2} from={-D / 2} to={D / 2} openings={[[-1.6, -0.4], [0.4, 1.6]]} />,
      <Wall key="right" axis="z" at={W / 2} from={-D / 2} to={D / 2} openings={[[-1.6, -0.4], [0.4, 1.6]]} />,
    ],
    [],
  );

  return (
    <group ref={ref}>
      {/* Plinth and site plate */}
      <B p={[0, -0.22, 0]} s={[9.6, 0.4, 7.2]} m={mats.plinth} />
      <B p={[0, -0.01, 0]} s={[9.2, 0.02, 6.8]} m={mats.site} />
      {/* Path to the door */}
      <B p={[0, 0.006, 2.7]} s={[0.6, 0.012, 1.4]} m={mats.floor} />

      {/* Floor slab */}
      <B p={[0, 0.02, 0]} s={[W + 0.1, 0.04, D + 0.1]} m={mats.floor} />

      {exterior}
      {/* Interior partitions with door gaps */}
      <Wall axis="x" at={0} from={-W / 2} to={W / 2} openings={[[-2.3, -1.7], [-0.3, 0.3], [1.7, 2.3]]} sill={0.001} head={0.62} />
      <Wall axis="z" at={-1} from={-D / 2} to={D / 2} openings={[[-1.3, -0.7], [0.7, 1.3]]} sill={0.001} head={0.62} />
      <Wall axis="z" at={1} from={-D / 2} to={D / 2} openings={[[-1.3, -0.7], [0.7, 1.3]]} sill={0.001} head={0.62} />

      {rooms.map((r) => {
        const Contents = roomContents[r.id];
        return (
          <group key={r.id} position={[r.x, 0.04, r.z]}>
            <Contents />
          </group>
        );
      })}

      {/* Roof: slab, parapet and a clerestory */}
      <group ref={roofRef}>
        <B p={[0, WALL_H + 0.04, 0]} s={[W + 0.3, 0.08, D + 0.3]} m={mats.roof} />
        <B p={[0, WALL_H + 0.16, -0.4]} s={[3.2, 0.16, 1.2]} m={mats.roof} />
        <B p={[0, WALL_H + 0.245, -0.4]} s={[3.4, 0.03, 1.4]} m={mats.roof} />
      </group>

      {/* Trees */}
      <Tree p={[-3.9, 0, 2.5]} s={1.1} />
      <Tree p={[-3.5, 0, -2.8]} s={0.9} />
      <Tree p={[3.95, 0, -2.4]} s={1.2} />
      <Tree p={[3.7, 0, 2.7]} s={0.85} />
      <Tree p={[-4.1, 0, -0.4]} s={0.75} />
    </group>
  );
});

export default StudioModel;
