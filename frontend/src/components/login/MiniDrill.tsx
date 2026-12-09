/* ─── Mini drill animation (side panel) ─── */
import { useState, useEffect, useRef } from "react";


function MiniDrill() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    let raf: number;

    const layers = [
      { top: "#4a7a3a", side: "#2a5a1a", front: "#1a4010" },
      { top: "#c8a87a", side: "#8a6040", front: "#6a4020" },
      { top: "#a07850", side: "#6a4820", front: "#4a2800" },
      { top: "#5a3c28", side: "#3a1c08", front: "#1a0c00" },
      { top: "#2a5a8a", side: "#0a3060", front: "#051840" },
    ];

    const COS30 = Math.cos(Math.PI / 6);
    const SIN30 = Math.sin(Math.PI / 6);

    function iso(x: number, y: number, z: number, cx: number, cy: number): [number,number] {
      return [(x - z) * COS30 + cx, (x + z) * SIN30 - y + cy];
    }

    interface P { x:number;y:number;vx:number;vy:number;life:number;sz:number;col:string }
    let pts: P[] = [];

    function spawn(cx: number, cy: number) {
      for (let i = 0; i < 2; i++) {
        const a = Math.random() * Math.PI * 2, s = 0.3 + Math.random() * 1.2;
        pts.push({ x:cx,y:cy, vx:Math.cos(a)*s, vy:Math.sin(a)*s-1.2,
          life:1, sz:1+Math.random()*2, col:Math.random()>.5?"#a78bfa":"#67e8f9" });
      }
    }

    function face(ps: [number,number][], fill: string) {
      ctx.beginPath();
      ctx.moveTo(ps[0][0], ps[0][1]);
      ps.slice(1).forEach(p => ctx.lineTo(p[0], p[1]));
      ctx.closePath();
      ctx.fillStyle = fill; ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.1)"; ctx.lineWidth = 0.4; ctx.stroke();
    }

    function frame(t: number) {
      const W = canvas.width, H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const CX = W * 0.5, CY = H * 0.46, S = Math.min(W,H) * 0.28;
      const rA = Math.sin(t * 0.00015) * 0.12;
      const cr = Math.cos(rA), sr = Math.sin(rA);

      function isoR(x:number,y:number,z:number): [number,number] {
        return iso(x*cr - z*sr, y, x*sr + z*cr, CX, CY);
      }

      // Shadow
      const sh = [[-S,-100,-S],[S,-100,-S],[S,-100,S],[-S,-100,S]]
        .map(([x,y,z]) => isoR(x, y+6, z));
      ctx.beginPath(); ctx.moveTo(sh[0][0],sh[0][1]);
      sh.forEach(p => ctx.lineTo(p[0],p[1])); ctx.closePath();
      const sg = ctx.createRadialGradient(CX,CY+120,5,CX,CY+120,S*1.5);
      sg.addColorStop(0,"rgba(0,0,0,0.25)"); sg.addColorStop(1,"rgba(0,0,0,0)");
      ctx.fillStyle=sg; ctx.fill();

      let yTop = -100;
      layers.forEach((l, li) => {
        const d = 38, yBot = yTop + d;
        const c0=isoR(-S,yTop,-S), c1=isoR(S,yTop,-S);
        const c2=isoR(S,yTop,S),   c3=isoR(-S,yTop,S);
        const c4=isoR(-S,yBot,-S), c5=isoR(S,yBot,-S);
        const c6=isoR(S,yBot,S),   c7=isoR(-S,yBot,S);
        if (li===0) face([c0,c1,c2,c3], l.top);
        face([c1,c2,c6,c5], l.side);
        face([c2,c3,c7,c6], l.front);
        yTop = yBot;
      });

      // Drill
      const depth = (Math.sin(t*0.0006)*0.5+0.5)*0.78;
      const sp = isoR(0,-100,0);
      const dX = sp[0], surfY = sp[1], endY = surfY + depth * S * 1.7;

      ctx.save(); ctx.globalAlpha=0.18;
      ctx.strokeStyle="#a78bfa"; ctx.lineWidth=10;
      ctx.beginPath(); ctx.moveTo(dX,surfY); ctx.lineTo(dX,endY); ctx.stroke();
      ctx.restore();

      const bG = ctx.createLinearGradient(0,surfY,0,endY);
      bG.addColorStop(0,"rgba(167,139,250,0.95)");
      bG.addColorStop(1,"rgba(6,182,212,0.4)");
      ctx.strokeStyle=bG; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(dX,surfY); ctx.lineTo(dX,endY); ctx.stroke();

      const spR = 2.5+Math.sin(t*0.014)*1.2;
      const spGrad = ctx.createRadialGradient(dX,endY,0,dX,endY,spR*5);
      spGrad.addColorStop(0,"rgba(255,255,255,1)");
      spGrad.addColorStop(0.35,"rgba(167,139,250,0.9)");
      spGrad.addColorStop(1,"rgba(6,182,212,0)");
      ctx.beginPath(); ctx.arc(dX,endY,spR*5,0,Math.PI*2);
      ctx.fillStyle=spGrad; ctx.fill();

      if (Math.random()<0.3) spawn(dX,endY);
      pts = pts.filter(p=>p.life>0.02);
      pts.forEach(p=>{
        p.x+=p.vx; p.y+=p.vy; p.vy+=0.05; p.life*=0.91;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.sz*p.life,0,Math.PI*2);
        ctx.fillStyle=p.col; ctx.globalAlpha=p.life*0.7; ctx.fill(); ctx.globalAlpha=1;
      });

      // Tower
      const tH=S*0.6, tTop=surfY-tH, aW=S*0.16;
      ctx.strokeStyle="#6366f1"; ctx.lineWidth=2.5;
      ctx.beginPath();
      ctx.moveTo(dX-aW,surfY); ctx.lineTo(dX,tTop+10); ctx.lineTo(dX+aW,surfY);
      ctx.stroke();
      [0.35,0.65].forEach(f=>{
        const cy=surfY-tH*f, cw=aW*(1-f*0.5);
        ctx.beginPath(); ctx.moveTo(dX-cw,cy); ctx.lineTo(dX+cw,cy);
        ctx.strokeStyle="rgba(99,102,241,0.55)"; ctx.lineWidth=1.2; ctx.stroke();
      });
      ctx.fillStyle="#1e1b4b";
      ctx.fillRect(dX-aW*0.8, tTop, aW*1.6, 14);
      const wG = ctx.createRadialGradient(dX,tTop,0,dX,tTop,aW*0.45);
      wG.addColorStop(0,"#a78bfa"); wG.addColorStop(1,"#06b6d4");
      ctx.beginPath(); ctx.arc(dX,tTop,aW*0.42,0,Math.PI*2);
      ctx.fillStyle=wG; ctx.fill();
      for (let i=0;i<4;i++){
        const a = t*0.006+i*Math.PI/2;
        ctx.beginPath();
        ctx.moveTo(dX,tTop);
        ctx.lineTo(dX+Math.cos(a)*aW*0.3, tTop+Math.sin(a)*aW*0.3);
        ctx.strokeStyle="rgba(255,255,255,0.5)"; ctx.lineWidth=1;
        ctx.globalAlpha=0.5; ctx.stroke(); ctx.globalAlpha=1;
      }

      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <canvas ref={ref}
      width={440} height={460}
      style={{ display:"block", width:"100%", height:"100%" }}
    />
  );
}

export default MiniDrill;