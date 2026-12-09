import { useEffect, useRef } from "react";
import type { Particle } from "../../types/home.types";

function DrillCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;
    let particles: Particle[] = [];

    function resize() {
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width  = rect.width  || 560;
      canvas.height = rect.height || 460;
    }
    resize();
    window.addEventListener("resize", resize);

    const COS30 = Math.cos(Math.PI / 6);
    const SIN30 = Math.sin(Math.PI / 6);

    function iso(x: number, y: number, z: number, cx: number, cy: number) {
      return [(x - z) * COS30 + cx, (x + z) * SIN30 - y + cy] as [number, number];
    }

    const layers = [
      { top: "#3a7ab4", side: "#1a4a84", front: "#0a2a54", label: "Nappe" },
      { top: "#5a3c28", side: "#3a1c08", front: "#2a0c00", label: "Roche" },
      { top: "#a07850", side: "#7a5030", front: "#5a3010", label: "Grès poreux" },
      { top: "#c8a87a", side: "#9a7a4a", front: "#7a5a2a", label: "Argile" },
      { top: "#6dbf5a", side: "#4a9040", front: "#3a7030", label: "Surface" },
    ];

    function spawnParticle(cx: number, cy: number) {
      for (let i = 0; i < 2; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 0.3 + Math.random() * 1.5;
        particles.push({
          x: cx, y: cy,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.4,
          life: 1, size: 1 + Math.random() * 2.5,
          color: Math.random() > 0.5 ? "#a78bfa" : "#67e8f9",
        });
      }
    }

    function drawFace(pts: [number,number][], fill: string, stroke = "rgba(0,0,0,0.08)") {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      pts.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = 0.5; ctx.stroke(); }
    }

    function frame(t: number) {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const CX = W * 0.50, CY = H * 0.46;
      const S  = Math.min(W, H) * 0.30;
      const rA = Math.sin(t * 0.00018) * 0.14;
      const cr = Math.cos(rA), sr = Math.sin(rA);

      function isoR(x: number, y: number, z: number): [number,number] {
        return iso(x * cr - z * sr, y, x * sr + z * cr, CX, CY);
      }

      // Ground shadow
      const sh = [[-S,-130,-S],[S,-130,-S],[S,-130,S],[-S,-130,S]]
        .map(([x,y,z]) => isoR(x,y+6,z));
      ctx.beginPath();
      ctx.moveTo(sh[0][0], sh[0][1]);
      sh.forEach(p => ctx.lineTo(p[0], p[1]));
      ctx.closePath();
      const shG = ctx.createRadialGradient(CX, CY+140, 10, CX, CY+140, S*1.8);
      shG.addColorStop(0, "rgba(0,0,0,0.22)");
      shG.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = shG; ctx.fill();

      // Layers
      const LAYER_H = 42;
      let yTop = -120;
      layers.forEach((l, li) => {
        const yBot = yTop + LAYER_H;
        const c0 = isoR(-S, yTop, -S), c1 = isoR(S, yTop, -S);
        const c2 = isoR(S, yTop, S),   c3 = isoR(-S, yTop, S);
        const c4 = isoR(-S, yBot, -S), c5 = isoR(S, yBot, -S);
        const c6 = isoR(S, yBot, S),   c7 = isoR(-S, yBot, S);

        if (li === 0) drawFace([c0,c1,c2,c3], l.top);
        drawFace([c1,c2,c6,c5], l.side);
        drawFace([c2,c3,c7,c6], l.front);

        // layer label on right face
        const midR = isoR(S + 14, (yTop + yBot) / 2, 0);
        ctx.save();
        ctx.font = `500 ${Math.max(9, S * 0.1)}px 'Space Grotesk', sans-serif`;
        ctx.fillStyle = "rgba(226,232,240,0.7)";
        ctx.fillText(l.label, midR[0] + 4, midR[1] + 4);
        ctx.restore();

        yTop = yBot;
      });

      // Drill rig
      const drillDepth = (Math.sin(t * 0.0005) * 0.5 + 0.5) * 0.82;
      const surfPt  = isoR(0, -120, 0);
      const surfY   = surfPt[1];
      const drillEndY = surfY + drillDepth * S * 1.8;
      const dX = surfPt[0];

      // Glow beam
      ctx.save();
      ctx.globalAlpha = 0.2;
      ctx.strokeStyle = "#a78bfa";
      ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(dX, surfY); ctx.lineTo(dX, drillEndY); ctx.stroke();
      ctx.restore();

      // Core beam
      const bG = ctx.createLinearGradient(0, surfY, 0, drillEndY);
      bG.addColorStop(0,   "rgba(167,139,250,0.95)");
      bG.addColorStop(0.5, "rgba(99,102,241,0.75)");
      bG.addColorStop(1,   "rgba(6,182,212,0.4)");
      ctx.strokeStyle = bG; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(dX, surfY); ctx.lineTo(dX, drillEndY); ctx.stroke();

      // Tip spark
      const spR = 3 + Math.sin(t * 0.015) * 1.5;
      const spG = ctx.createRadialGradient(dX, drillEndY, 0, dX, drillEndY, spR * 5);
      spG.addColorStop(0,   "rgba(255,255,255,1)");
      spG.addColorStop(0.3, "rgba(167,139,250,0.9)");
      spG.addColorStop(1,   "rgba(6,182,212,0)");
      ctx.beginPath(); ctx.arc(dX, drillEndY, spR * 5, 0, Math.PI * 2);
      ctx.fillStyle = spG; ctx.fill();

      if (Math.random() < 0.35) spawnParticle(dX, drillEndY);
      particles = particles.filter(p => p.life > 0.02);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life *= 0.91;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life * 0.75; ctx.fill(); ctx.globalAlpha = 1;
      });

      // Tower
      const tH = S * 0.65, tTop = surfY - tH, aW = S * 0.18;
      ctx.strokeStyle = "#6366f1"; ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(dX - aW, surfY); ctx.lineTo(dX, tTop + 10); ctx.lineTo(dX + aW, surfY);
      ctx.stroke();
      [0.3, 0.6].forEach(f => {
        const cy = surfY - tH * f, cw = aW * (1 - f * 0.5);
        ctx.beginPath();
        ctx.moveTo(dX - cw, cy); ctx.lineTo(dX + cw, cy);
        ctx.strokeStyle = "rgba(99,102,241,0.6)"; ctx.lineWidth = 1.5; ctx.stroke();
      });
      ctx.fillStyle = "#1e1b4b";
      ctx.fillRect(dX - aW * 0.8, tTop, aW * 1.6, 16);
      const wG = ctx.createRadialGradient(dX, tTop, 0, dX, tTop, aW * 0.5);
      wG.addColorStop(0, "#a78bfa"); wG.addColorStop(1, "#06b6d4");
      ctx.beginPath(); ctx.arc(dX, tTop, aW * 0.45, 0, Math.PI * 2);
      ctx.fillStyle = wG; ctx.fill();
      for (let i = 0; i < 4; i++) {
        const a = t * 0.006 + i * Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(dX, tTop);
        ctx.lineTo(dX + Math.cos(a) * aW * 0.35, tTop + Math.sin(a) * aW * 0.35);
        ctx.strokeStyle = "rgba(255,255,255,0.6)"; ctx.lineWidth = 1;
        ctx.globalAlpha = 0.6; ctx.stroke(); ctx.globalAlpha = 1;
      }

      // Depth label
      ctx.font = `bold ${Math.max(10,S*0.11)}px 'Space Grotesk',sans-serif`;
      ctx.fillStyle = "rgba(167,139,250,0.9)";
      ctx.fillText(`${(drillDepth * 80).toFixed(1)} m`, dX + aW + 8, drillEndY - 4);

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return (
    <canvas ref={ref} style={{ display: "block", width: "100%", height: "100%" }} />
  );
}
export default DrillCanvas;