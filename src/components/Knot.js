import { useEffect, useRef } from 'react';
import { Rotate3d } from 'lucide-react';

// Project circular slices of a trefoil tube onto the screen, back to front.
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
  const slices = Array.from({ length: 348 }, (_, i) => {
    const t = (i * 2 * PI) / 348;
    const [x, y, z] = point(t);
    const [u, v, w] = point(t + 0.001);
    return {
      x,
      y,
      z,
      angle: Math.atan2(v - y, u - x),
      ratio: Math.abs(w - z) / hypot(u - x, v - y, w - z),
    };
  });
  const xs = slices.map((p) => p.x),
    ys = slices.map((p) => p.y);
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
  ctx.lineWidth = 1.45;
  ctx.strokeStyle = '#1846ff';
  slices
    .sort((a, b) => a.z - b.z)
    .forEach(({ x, y, z, angle, ratio }) => {
      const shade = Math.round(Math.min(255, 234 + z * 18));
      ctx.fillStyle = 'rgb(' + shade + ',' + Math.min(255, shade + 7) + ',255)';
      ctx.beginPath();
      ctx.ellipse(
        x * scale,
        y * scale,
        scale * 0.72 * ratio,
        scale * 0.72,
        angle,
        0,
        2 * PI,
      );
      ctx.fill();
      ctx.stroke();
    });
}

export default function Knot() {
  const ref = useRef();
  useEffect(() => {
    const canvas = ref.current;
    let yaw = 0.1,
      pitch = -0.09,
      start;
    const render = () => draw(canvas, yaw, pitch);
    render();
    canvas.onpointerdown = (e) => {
      canvas.setPointerCapture(e.pointerId);
      start = [e.clientX, e.clientY, yaw, pitch];
    };
    canvas.onpointermove = (e) => {
      if (!start) return;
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
        yaw = 0.1;
        pitch = -0.09;
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
        yaw += e.key === 'ArrowLeft' ? -0.15 : 0.15;
      else pitch += e.key === 'ArrowUp' ? -0.15 : 0.15;
      render();
    };
    return () => {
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
        <Rotate3d size={16} /> Drag to rotate
      </span>
    </div>
  );
}
