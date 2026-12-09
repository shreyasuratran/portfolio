// Static axonometric line drawing of the studio model. Shown while the 3D
// chunk loads and when WebGL is unavailable.
export default function ModelPoster() {
  // Isometric projection of a 6 x 4 x 0.8 pavilion on a plinth.
  const iso = (x, y, z) => {
    const cx = (x - z) * 0.866;
    const cy = (x + z) * 0.5 - y;
    return `${(cx * 34 + 360).toFixed(1)},${(cy * 34 + 230).toFixed(1)}`;
  };
  const poly = (pts) => pts.map((p) => iso(...p)).join(' ');
  const W = 3;
  const D = 2;
  const H = 0.8;
  return (
    <div className="absolute inset-0 flex items-start justify-center pt-[10svh] md:items-center md:justify-end md:pr-[6vw] md:pt-0">
      <svg viewBox="0 0 720 460" className="w-[min(92vw,760px)] text-blue" fill="none" stroke="currentColor" strokeWidth="1.1">
        <polygon points={poly([[-5.2, -0.4, -4], [5.2, -0.4, -4], [5.2, -0.4, 4], [-5.2, -0.4, 4]])} fill="#26272b" stroke="none" opacity="0.9" />
        <polygon points={poly([[-5, 0, -3.8], [5, 0, -3.8], [5, 0, 3.8], [-5, 0, 3.8]])} fill="#e9e5dc" stroke="none" />
        <polygon points={poly([[-W, 0, D], [W, 0, D], [W, H, D], [-W, H, D]])} fill="#efebe2" />
        <polygon points={poly([[W, 0, -D], [W, 0, D], [W, H, D], [W, H, -D]])} fill="#e4dfd3" />
        <polygon points={poly([[-W, H, -D], [W, H, -D], [W, H, D], [-W, H, D]])} fill="#f6f3ec" />
        {[-1, 1].map((x) => (
          <line key={x} x1={iso(x, H, -D).split(',')[0]} y1={iso(x, H, -D).split(',')[1]} x2={iso(x, H, D).split(',')[0]} y2={iso(x, H, D).split(',')[1]} strokeDasharray="3 4" opacity="0.6" />
        ))}
        {(() => {
          const [a, b] = [iso(-W, H, 0), iso(W, H, 0)].map((s) => s.split(','));
          return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeDasharray="3 4" opacity="0.6" />;
        })()}
      </svg>
    </div>
  );
}
