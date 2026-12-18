import * as THREE from "three";

/**
 * Surface detail drawn in code at start-up, so the scene needs no image or
 * model downloads.
 */
function paint(width: number, height: number, draw: (c: CanvasRenderingContext2D) => void, color = true) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  if (color) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Repeatable pseudo-random value from 0 to 1. */
const noise = (n: number) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

/** Circuit board: copper traces under the solder mask, vias, silkscreen outlines and gold contacts. */
export function boardTexture() {
  return paint(1024, 683, (c) => {
    c.fillStyle = "#0f1d1a";
    c.fillRect(0, 0, 1024, 683);
    // Traces run in straight lines with 45-degree turns, as routed boards do.
    c.lineCap = "round";
    for (let i = 0; i < 260; i++) {
      const x = noise(i) * 1024;
      const y = noise(i + 0.5) * 683;
      const run = 30 + noise(i + 0.2) * 160;
      const horizontal = noise(i + 0.7) > 0.5;
      c.strokeStyle = `rgba(70, 120, 96, ${0.35 + noise(i + 0.9) * 0.35})`;
      c.lineWidth = noise(i + 0.3) > 0.85 ? 3 : 1.4;
      c.beginPath();
      c.moveTo(x, y);
      const bend = 12 + noise(i + 0.4) * 30;
      if (horizontal) {
        c.lineTo(x + run, y);
        c.lineTo(x + run + bend, y + bend * (noise(i + 0.6) > 0.5 ? 1 : -1));
      } else {
        c.lineTo(x, y + run);
        c.lineTo(x + bend * (noise(i + 0.6) > 0.5 ? 1 : -1), y + run + bend);
      }
      c.stroke();
    }
    for (let i = 0; i < 500; i++) {
      c.fillStyle = "rgba(196, 170, 110, 0.55)";
      c.beginPath();
      c.arc(noise(i + 3.1) * 1024, noise(i + 4.7) * 683, 1.6, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = "rgba(235, 235, 225, 0.5)";
    c.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) {
      const w = 14 + noise(i + 9) * 40;
      c.strokeRect(noise(i + 7) * 980, noise(i + 8) * 640, w, w * (0.4 + noise(i + 6)));
    }
    // Mezzanine connector pads along two edges.
    for (let i = 0; i < 120; i++) {
      c.fillStyle = "#c9a24a";
      c.fillRect(70 + i * 7.3, 646, 4, 26);
      c.fillRect(70 + i * 7.3, 11, 4, 26);
    }
  });
}

/** Top of the processor die: a floorplan of compute blocks with faint colour, like light on silicon. */
export function dieTexture(glow = false) {
  return paint(
    512,
    512,
    (c) => {
      c.fillStyle = glow ? "#000" : "#101318";
      c.fillRect(0, 0, 512, 512);
      const columns = 12;
      const rows = 12;
      for (let x = 0; x < columns; x++)
        for (let y = 0; y < rows; y++) {
          const px = 22 + x * 39;
          const py = 22 + y * 39;
          if (glow) {
            if (noise(x * 31 + y) > 0.72) {
              c.fillStyle = noise(x + y * 13) > 0.5 ? "#6ef2c5" : "#4fb8ff";
              c.globalAlpha = 0.35 + noise(x * 7 + y) * 0.5;
              c.fillRect(px + 4, py + 4, 27, 27);
              c.globalAlpha = 1;
            }
          } else {
            const hue = 200 + noise(x * 5 + y * 3) * 80;
            c.fillStyle = `hsl(${hue} 22% ${15 + noise(x + y * 7) * 7}%)`;
            c.fillRect(px, py, 35, 35);
            c.fillStyle = "rgba(255,255,255,0.05)";
            c.fillRect(px + 3, py + 3, 29, 3);
          }
        }
    },
    !glow,
  );
}

/** Brushed aluminium: fine streaks in one direction. */
export function brushed() {
  const texture = paint(512, 64, (c) => {
    c.fillStyle = "#8a8f98";
    c.fillRect(0, 0, 512, 64);
    for (let i = 0; i < 900; i++) {
      c.fillStyle = `rgba(${noise(i) > 0.5 ? "255,255,255" : "0,0,0"},${0.04 + noise(i + 0.5) * 0.06})`;
      c.fillRect(noise(i + 0.2) * 512, noise(i + 0.8) * 64, 30 + noise(i + 0.4) * 160, 1);
    }
  });
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}
