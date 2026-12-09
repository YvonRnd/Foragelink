import { useEffect, useRef } from "react";
import type { Shape } from "../../types/home.types";

interface GeoBgProps {
  fullPage?: boolean;
}

export default function GeoBg({
  fullPage = false,
}: GeoBgProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;

    let raf: number;

    const shapes: Shape[] = [];

    const palette = [
      "rgba(124,58,237,",
      "rgba(6,182,212,",
      "rgba(99,102,241,",
      "rgba(167,139,250,",
      "rgba(14,165,233,",
    ];

    function spawn() {
      shapes.length = 0;

      const types: Shape["type"][] = [
        "square",
        "circle",
        "x",
        "triangle",
        "ring",
      ];

      const count = Math.floor((c.width * c.height) / 7000);

      for (let i = 0; i < count; i++) {
        shapes.push({
          type: types[Math.floor(Math.random() * types.length)],
          x: Math.random() * c.width,
          y: Math.random() * c.height,
          size: 4 + Math.random() * 10,
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.008,
          opacity: 0.04 + Math.random() * 0.1,
          color: palette[Math.floor(Math.random() * palette.length)],
          drift: 8 + Math.random() * 20,
          driftPhase: Math.random() * Math.PI * 2,
        });
      }
    }

    function resize() {
      c.width = window.innerWidth;

      c.height = fullPage
        ? document.body.scrollHeight
        : window.innerHeight;

      spawn();
    }

    resize();

    window.addEventListener("resize", resize);

    function drawShape(s: Shape, now: number) {
      const fy =
        s.y +
        Math.sin(now * 0.0004 + s.driftPhase) * s.drift;

      const fx =
        s.x +
        Math.cos(now * 0.0003 + s.driftPhase) *
          (s.drift * 0.4);

      ctx.save();

      ctx.translate(fx, fy);

      ctx.rotate(s.rot + now * s.rotSpeed);

      ctx.strokeStyle = s.color + s.opacity + ")";
      ctx.fillStyle = s.color + s.opacity * 0.25 + ")";
      ctx.lineWidth = 1.2;

      const sz = s.size;

      switch (s.type) {
        case "square":
          ctx.beginPath();
          ctx.rect(-sz, -sz, sz * 2, sz * 2);
          ctx.fill();
          ctx.stroke();
          break;

        case "circle":
          ctx.beginPath();
          ctx.arc(0, 0, sz, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          break;

        case "ring":
          ctx.beginPath();
          ctx.arc(0, 0, sz, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(0, 0, sz * 0.5, 0, Math.PI * 2);
          ctx.stroke();
          break;

        case "x":
          ctx.beginPath();
          ctx.moveTo(-sz, -sz);
          ctx.lineTo(sz, sz);
          ctx.moveTo(sz, -sz);
          ctx.lineTo(-sz, sz);
          ctx.stroke();
          break;

        case "triangle":
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.lineTo(sz * 0.866, sz * 0.5);
          ctx.lineTo(-sz * 0.866, sz * 0.5);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
      }

      ctx.restore();
    }

    function frame(now: number) {
      ctx.clearRect(0, 0, c.width, c.height);

      shapes.forEach((s) => drawShape(s, now));

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [fullPage]);

  return (
    <canvas
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
      }}
    />
  );
}