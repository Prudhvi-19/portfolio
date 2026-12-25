import { useEffect, useRef } from 'react';
import { Rotate3d } from 'lucide-react';

const initialYaw = 0.02;
const initialPitch = 0.03;

function draw(canvas, yaw, pitch) {
  const ctx = canvas.getContext('2d');
  const { sin, cos, PI, hypot } = Math;
  const point = (t) => {
    const a = sin(t) + 2 * sin(2 * t);
    const b = cos(t) - 2 * cos(2 * t);
    const c = -1.22 * sin(3 * t);
    const x = a * cos(yaw) + c * sin(yaw);
    const z = c * cos(yaw) - a * sin(yaw);
    const y = b * cos(pitch) - z * sin(pitch);
    return [
      x * cos(0.36) - y * sin(0.36),
      x * sin(0.36) + y * cos(0.36),
      b * sin(pitch) + z * cos(pitch),
    ];
  };
  // Each slice projects to an ellipse perpendicular to the centerline.
  const count = 336;
  const slices = Array.from({ length: count }, (_, i) => {
    const t = (i * 2 * PI) / count;
    const [x, y, z] = point(t);
    const [u, v, w] = point(t + 0.001);
    const angle = Math.atan2(v - y, u - x) + PI / 2;
    const ratio = (w - z) / hypot(u - x, v - y, w - z);
    return { x, y, z, angle, ratio };
  });
  const xs = slices.map((s) => s.x),
    ys = slices.map((s) => s.y);
  const scale = Math.min(
    490 / (Math.max(...xs) - Math.min(...xs) + 1.6),
    440 / (Math.max(...ys) - Math.min(...ys) + 1.6),
  );
  ctx.setTransform(canvas.width / 500, 0, 0, canvas.height / 450, 0, 0);
  ctx.clearRect(0, 0, 500, 450);
  ctx.translate(
    250 - (scale * (Math.max(...xs) + Math.min(...xs))) / 2,
    225 - (scale * (Math.max(...ys) + Math.min(...ys))) / 2,
  );
  const r = scale * 0.695;
  // Join the visible halves of consecutive ellipses, then paint from back to front.
  function crossSection(s, backwards) {
    const behind = s.ratio < 0;
    ctx.ellipse(
      s.x * scale,
      s.y * scale,
      r,
      r * Math.abs(s.ratio),
      s.angle,
      backwards ? PI : 0,
      backwards ? 0 : PI,
      backwards !== behind,
    );
  }
  const cells = slices.map((s, i) => [s, slices[(i + 1) % count]]);
  cells
    .sort(([a, b], [c, d]) => a.z + b.z - c.z - d.z)
    .forEach(([a, b]) => {
      const x = a.x * scale,
        y = a.y * scale;
      const u = r * cos(a.angle),
        v = r * sin(a.angle);
      const gradient = ctx.createLinearGradient(x + u, y + v, x - u, y - v);
      const shade = Math.round(Math.max(0, 1 - a.z) * 25);
      const blue = '#183ffa';
      const light = 'rgb(' + (252 - shade) + ',' + (253 - shade) + ',255)';
      const mid = 'rgb(' + (210 - shade) + ',' + (224 - shade) + ',255)';
      gradient.addColorStop(0, blue);
      gradient.addColorStop(0.055, mid);
      gradient.addColorStop(0.39, light);
      gradient.addColorStop(0.58, light);
      gradient.addColorStop(0.945, mid);
      gradient.addColorStop(1, blue);
      ctx.beginPath();
      crossSection(a, false);
      crossSection(b, true);
      ctx.closePath();
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.lineWidth = 1.22;
      ctx.strokeStyle = blue;
      ctx.stroke();
    });
}

export default function Knot() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    let yaw = initialYaw,
      pitch = initialPitch,
      start;
    let frame;
    const render = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => draw(canvas, yaw, pitch));
    };
    render();
    canvas.onpointerdown = (e) => {
      if (!e.isPrimary || e.button !== 0 || start) return;
      canvas.setPointerCapture(e.pointerId);
      start = [e.clientX, e.clientY, yaw, pitch];
    };
    canvas.onpointermove = (e) => {
      if (!start || !canvas.hasPointerCapture(e.pointerId)) return;
      yaw = start[2] + (e.clientX - start[0]) * 0.01;
      pitch = start[3] + (e.clientY - start[1]) * 0.01;
      render();
    };
    canvas.onlostpointercapture = () => {
      start = null;
    };
    canvas.onkeydown = (e) => {
      if (
        !['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'Home'].includes(
          e.key,
        )
      )
        return;
      e.preventDefault();
      if (e.key === 'Home') {
        yaw = initialYaw;
        pitch = initialPitch;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
        yaw += e.key === 'ArrowLeft' ? -0.15 : 0.15;
      else pitch += e.key === 'ArrowUp' ? -0.15 : 0.15;
      render();
    };
    return () => {
      cancelAnimationFrame(frame);
      canvas.onkeydown =
        canvas.onpointerdown =
        canvas.onpointermove =
        canvas.onlostpointercapture =
          null;
    };
  }, []);
  return (
    <div className="art">
      <canvas
        ref={ref}
        width="1500"
        height="1350"
        tabIndex="0"
        aria-label="Blue trefoil knot. Drag or use arrow keys to rotate. Home resets."
      />
      <span>
        <Rotate3d size={16} aria-hidden="true" /> <b>Drag to rotate</b>
        <em>Arrow keys to rotate · Home to reset</em>
      </span>
    </div>
  );
}
