import * as THREE from "three";
import type { Project } from "@/data/portfolio";

/**
 * Generates a clean PS2 CD/DVD-ROM front label texture using the project's thumbnail
 * and understated dark PS2-blue typography (no neon or glowing borders).
 */
export function createDiscLabelTexture(project: Project): THREE.CanvasTexture {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;

  const paint = (img?: HTMLImageElement) => {
    const cx = size / 2;
    const cy = size / 2;
    const outerR = size * 0.495;
    const innerR = size * 0.16;

    ctx.clearRect(0, 0, size, size);

    // Deep PS2 cobalt-navy disc base
    const bgGrad = ctx.createLinearGradient(0, 0, size, size);
    bgGrad.addColorStop(0, "#0b1942");
    bgGrad.addColorStop(0.55, "#060e26");
    bgGrad.addColorStop(1, "#030714");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, size, size);

    // Project cover art clipped cleanly to disc face
    if (img && img.naturalWidth > 0) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.clip();

      const aspect = img.naturalWidth / img.naturalHeight;
      let drawW = size;
      let drawH = size;
      if (aspect > 1) {
        drawW = size * aspect;
      } else {
        drawH = size / aspect;
      }
      ctx.globalAlpha = 0.78;
      ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2 - size * 0.03, drawW, drawH);
      ctx.restore();
    }

    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
    ctx.clip();

    // Clean dark PS2-blue lower gradient for readable disc title
    const lowerGrad = ctx.createLinearGradient(0, size * 0.54, 0, size);
    lowerGrad.addColorStop(0, "rgba(4, 9, 24, 0.12)");
    lowerGrad.addColorStop(0.38, "rgba(5, 11, 29, 0.9)");
    lowerGrad.addColorStop(1, "rgba(3, 7, 18, 0.98)");
    ctx.fillStyle = lowerGrad;
    ctx.fillRect(0, size * 0.54, size, size * 0.46);

    // Subtle metallic disc rim & inner hub ring
    ctx.beginPath();
    ctx.arc(cx, cy, outerR - 6, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(180, 198, 232, 0.35)";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Clean title printed on lower disc face
    ctx.fillStyle = "#eef2fb";
    const titleUpper = project.title.toUpperCase();
    const fontSize = titleUpper.length > 22 ? 32 : titleUpper.length > 16 ? 38 : 44;
    ctx.font = `700 ${fontSize}px "Space Grotesk", sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(titleUpper, cx, size * 0.77, size * 0.7);

    ctx.fillStyle = "#95a9d4";
    ctx.font = '500 20px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillText(`${project.year}  ·  DVD-ROM`, cx, size * 0.84, size * 0.62);

    // Inner hub ring
    ctx.beginPath();
    ctx.arc(cx, cy, innerR + 24, 0, Math.PI * 2);
    ctx.fillStyle = "#08122d";
    ctx.fill();
    ctx.strokeStyle = "rgba(180, 198, 232, 0.35)";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.restore();
    texture.needsUpdate = true;
  };

  paint();

  if (project.thumbnail) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => paint(img);
    img.src = project.thumbnail;
  }

  return texture;
}
