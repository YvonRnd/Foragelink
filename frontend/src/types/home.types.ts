export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
  color: string;
}

export interface Shape {
  type: "square" | "circle" | "x" | "triangle" | "ring";
  x: number;
  y: number;
  size: number;
  rot: number;
  rotSpeed: number;
  opacity: number;
  color: string;
  drift: number;
  driftPhase: number;
}