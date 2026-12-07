import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { FBXLoader } from "three/addons/loaders/FBXLoader.js";
import type { Project } from "@/data/portfolio";
import { CASE_TEXTURES_BY_PROJECT } from "@/components/ps2/caseTextures";
import { createDiscLabelTexture } from "@/components/ps2/discTexture";

interface PS2LauncherCanvasProps {
  project: Project;
}

const OPTICAL_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vNormalWorld = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const OPTICAL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalWorld;
  varying vec3 vViewDir;

  vec3 subtleSpectral(float t) {
    return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.25, 0.55)));
  }

  void main() {
    vec2 centered = vUv * 2.0 - 1.0;
    float r = length(centered);
    float angle = atan(centered.y, centered.x);

    vec3 n = normalize(vNormalWorld);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 2.2);

    float band = pow(abs(sin(angle * 2.0 + uTime * 0.25 + v.x * 2.2)), 4.0);
    float tracks = 0.96 + 0.04 * sin(r * 160.0);

    vec3 tint = subtleSpectral(angle * 0.35 + r * 0.75 + ndotv * 0.5);
    vec3 ps2DiscBlue = vec3(0.055, 0.115, 0.30);
    vec3 silverSheen = vec3(0.55, 0.66, 0.85);

    vec3 col = ps2DiscBlue * tracks;
    col += mix(silverSheen, tint, 0.38) * (0.34 * band + 0.16 * fresnel);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export function PS2LauncherCanvas({ project }: PS2LauncherCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const projectRef = useRef(project);
  const displayedProjectRef = useRef(project);
  const transitionRef = useRef<{
    phase: "idle" | "exit" | "enter";
    progress: number;
    pending: Project | null;
  }>({ phase: "idle", progress: 0, pending: null });
  const targetRotYRef = useRef(-0.28);
  const targetRotXRef = useRef(0.04);

  // Refs to live Three.js objects updated when switching projects
  const caseHolderRef = useRef<THREE.Group | null>(null);
  const discHolderRef = useRef<THREE.Group | null>(null);
  const caseFrontMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const caseBackMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const discLabelMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const textureLoaderRef = useRef<THREE.TextureLoader | null>(null);
  const caseTexCacheRef = useRef<Map<string, THREE.Texture>>(new Map());
  const discTexCacheRef = useRef<Map<string, THREE.CanvasTexture>>(new Map());
  const caseReadyRef = useRef(false);

  projectRef.current = project;

  const applyProjectToScene = (proj: Project) => {
    displayedProjectRef.current = proj;
    const casePair = CASE_TEXTURES_BY_PROJECT[proj.id];
    const hasCase = Boolean(casePair);

    if (caseHolderRef.current && discHolderRef.current) {
      caseHolderRef.current.visible = hasCase && caseReadyRef.current;
      discHolderRef.current.visible = !hasCase || !caseReadyRef.current;
    }

    if (hasCase && casePair) {
      const loader = textureLoaderRef.current;
      const loadTex = (url: string, onLoaded: (tex: THREE.Texture) => void) => {
        const cached = caseTexCacheRef.current.get(url);
        if (cached) {
          onLoaded(cached);
          return;
        }
        if (!loader) return;
        loader.load(url, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = 8;
          caseTexCacheRef.current.set(url, tex);
          onLoaded(tex);
        });
      };

      loadTex(casePair.front, (tex) => {
        if (displayedProjectRef.current.id !== proj.id) return;
        if (caseFrontMatRef.current) {
          caseFrontMatRef.current.map = tex;
          caseFrontMatRef.current.needsUpdate = true;
        }
      });

      loadTex(casePair.back, (tex) => {
        if (displayedProjectRef.current.id !== proj.id) return;
        if (caseBackMatRef.current) {
          caseBackMatRef.current.map = tex;
          caseBackMatRef.current.needsUpdate = true;
        }
      });
    } else if (discLabelMatRef.current) {
      let tex = discTexCacheRef.current.get(proj.id);
      if (!tex) {
        tex = createDiscLabelTexture(proj);
        discTexCacheRef.current.set(proj.id, tex);
      }
      discLabelMatRef.current.map = tex;
      discLabelMatRef.current.needsUpdate = true;
    }
  };

  useEffect(() => {
    if (project.id === displayedProjectRef.current.id) return;
    // Preload next case textures immediately so they are ready when sliding back in from the right
    const pair = CASE_TEXTURES_BY_PROJECT[project.id];
    if (pair && textureLoaderRef.current) {
      for (const url of [pair.front, pair.back]) {
        if (!caseTexCacheRef.current.has(url)) {
          textureLoaderRef.current.load(url, (tex) => {
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.anisotropy = 8;
            caseTexCacheRef.current.set(url, tex);
          });
        }
      }
    }

    const tr = transitionRef.current;
    tr.pending = project;
    if (tr.phase === "idle") {
      tr.phase = "exit";
      tr.progress = 0;
    } else if (tr.phase === "enter") {
      // Reverse smoothly back out to the right if user clicks rapidly
      tr.phase = "exit";
      tr.progress = 1 - tr.progress;
    }
  }, [project]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 5.2);
    camera.lookAt(0, 0, 0);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.14;
    roomEnv.dispose();
    pmrem.dispose();

    // Soft, even studio lighting — crisp cover art with no bright specular glare
    scene.add(new THREE.HemisphereLight(0xf0f4ff, 0x1a2648, 1.85));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.95);
    keyLight.position.set(2.5, 3.5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x88a8e8, 0.55);
    fillLight.position.set(-4, -1, 4);
    scene.add(fillLight);

    const texLoader = new THREE.TextureLoader();
    textureLoaderRef.current = texLoader;

    // Root pivot rotated by user drag & gentle showcase motion
    const showcaseRoot = new THREE.Group();
    scene.add(showcaseRoot);

    // =========================================================================
    // 1. REAL 3D PS1/PS2 JEWEL CASE (FBX)
    // =========================================================================
    const caseHolder = new THREE.Group();
    caseHolder.visible = false;
    showcaseRoot.add(caseHolder);
    caseHolderRef.current = caseHolder;

    let disposed = false;
    let loadedFbxRoot: THREE.Object3D | null = null;

    const fbxLoader = new FBXLoader();
    fbxLoader.load(
      "/models/ps1_case.fbx",
      (fbx) => {
        if (disposed) return;
        loadedFbxRoot = fbx;

        // Upgrade FBX Phong materials to realistic glossy jewel-case plastic
        fbx.traverse((obj) => {
          if (!(obj as THREE.Mesh).isMesh) return;
          const mesh = obj as THREE.Mesh;
          const origMat = Array.isArray(mesh.material)
            ? mesh.material[0]
            : mesh.material;
          const origMap = (origMat as THREE.MeshPhongMaterial)?.map ?? null;
          if (origMap) {
            origMap.colorSpace = THREE.SRGBColorSpace;
            origMap.anisotropy = 8;
          }

          const caseMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            map: origMap,
            roughness: 0.82,
            metalness: 0.0,
            envMapIntensity: 0.12,
          });

          if (mesh.name === "ntsc_case_front") {
            caseFrontMatRef.current = caseMat;
          } else if (mesh.name === "ntsc_case_back") {
            caseBackMatRef.current = caseMat;
          }
          mesh.material = caseMat;
        });

        // Auto-center and normalize scale to fill the hero stage boldly
        const box = new THREE.Box3().setFromObject(fbx);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSize = 2.75;
        const normScale = targetSize / maxDim;

        fbx.scale.multiplyScalar(normScale);
        fbx.position.sub(center.multiplyScalar(normScale));

        caseHolder.add(fbx);
        caseReadyRef.current = true;
        applyProjectToScene(projectRef.current);
      },
      undefined,
      (err) => {
        console.warn("Could not load 3D game case FBX:", err);
      }
    );

    // =========================================================================
    // 2. 3D PS2 CD/DVD DISC (Used for non-case projects & instant load fallback)
    // =========================================================================
    const discHolder = new THREE.Group();
    const discSpinGroup = new THREE.Group();
    discHolder.add(discSpinGroup);
    showcaseRoot.add(discHolder);
    discHolderRef.current = discHolder;

    const outerRadius = 1.48;
    const hubRadius = 0.44;
    const holeRadius = 0.23;
    const discThickness = 0.036;

    const frontGeo = new THREE.RingGeometry(hubRadius, outerRadius, 64, 1);
    const initDiscTex = createDiscLabelTexture(projectRef.current);
    discTexCacheRef.current.set(projectRef.current.id, initDiscTex);

    const discLabelMat = new THREE.MeshStandardMaterial({
      map: initDiscTex,
      roughness: 0.3,
      metalness: 0.22,
    });
    discLabelMatRef.current = discLabelMat;
    const frontMesh = new THREE.Mesh(frontGeo, discLabelMat);
    frontMesh.position.z = discThickness * 0.5;
    discSpinGroup.add(frontMesh);

    const backGeo = new THREE.RingGeometry(hubRadius, outerRadius, 64, 1);
    const opticalUniforms = { uTime: { value: 0 } };
    const opticalMat = new THREE.ShaderMaterial({
      uniforms: opticalUniforms,
      vertexShader: OPTICAL_VERTEX_SHADER,
      fragmentShader: OPTICAL_FRAGMENT_SHADER,
    });
    const backMesh = new THREE.Mesh(backGeo, opticalMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -discThickness * 0.5;
    discSpinGroup.add(backMesh);

    const hubGeo = new THREE.RingGeometry(holeRadius, hubRadius, 48, 1);
    const hubMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbe5f8,
      roughness: 0.1,
      metalness: 0.05,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
    });
    const hubFront = new THREE.Mesh(hubGeo, hubMat);
    hubFront.position.z = discThickness * 0.45;
    const hubBack = new THREE.Mesh(hubGeo, hubMat);
    hubBack.position.z = -discThickness * 0.45;
    discSpinGroup.add(hubFront, hubBack);

    const rimMat = new THREE.MeshStandardMaterial({
      color: 0xb7c9ea,
      metalness: 0.8,
      roughness: 0.2,
      side: THREE.DoubleSide,
    });
    const outerRimGeo = new THREE.CylinderGeometry(
      outerRadius,
      outerRadius,
      discThickness,
      64,
      1,
      true
    );
    const outerRim = new THREE.Mesh(outerRimGeo, rimMat);
    outerRim.rotation.x = Math.PI / 2;
    discSpinGroup.add(outerRim);

    const innerRimGeo = new THREE.CylinderGeometry(
      holeRadius,
      holeRadius,
      discThickness,
      40,
      1,
      true
    );
    const innerRim = new THREE.Mesh(innerRimGeo, rimMat);
    innerRim.rotation.x = Math.PI / 2;
    discSpinGroup.add(innerRim);

    // Drag to rotate 360°, tap/click to flip 180° (front ↔ back)
    let isDragging = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let currentRotX = targetRotXRef.current;
    let currentRotY = targetRotYRef.current;

    const dom = renderer.domElement;
    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      movedDist = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotYRef.current += dx * 0.011;
      targetRotXRef.current = Math.max(
        -0.8,
        Math.min(0.8, targetRotXRef.current + dy * 0.008)
      );
    };
    const onPointerUp = () => {
      if (isDragging && movedDist < 6) {
        targetRotYRef.current += Math.PI;
      }
      isDragging = false;
    };

    dom.addEventListener("pointerdown", onPointerDown);
    dom.addEventListener("pointermove", onPointerMove);
    dom.addEventListener("pointerup", onPointerUp);
    dom.addEventListener("pointercancel", onPointerUp);

    const handleResize = () => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 540;
      const aspect = w / h;
      camera.aspect = aspect;
      // Keep full 3D case framed cleanly on narrow portrait screens too
      camera.position.z = aspect < 1.15 ? 5.8 / Math.max(0.55, aspect * 0.85) : 5.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    handleResize();
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const timer = new THREE.Timer();
    timer.connect(document);
    let elapsed = 0;

    renderer.setAnimationLoop(() => {
      timer.update();
      const dt = Math.min(Math.max(timer.getDelta(), 0), 0.1);
      elapsed += dt;
      opticalUniforms.uTime.value = elapsed;

      if (!isDragging && !prefersReduced) {
        targetRotYRef.current += dt * 0.22;
      }

      // Slide-out to the right -> swap -> slide-back-in from the right
      const tr = transitionRef.current;
      let slideX = 0;
      let slideYaw = 0;
      const slideDistance = 7.2;

      if (tr.phase === "exit") {
        tr.progress = Math.min(1, tr.progress + dt * 4.4);
        const eased = tr.progress * tr.progress; // smooth accelerate out to right
        slideX = eased * slideDistance;
        slideYaw = eased * 0.45;
        if (tr.progress >= 1) {
          if (tr.pending) {
            applyProjectToScene(tr.pending);
            tr.pending = null;
          }
          targetRotYRef.current = -0.28;
          targetRotXRef.current = 0.04;
          currentRotY = -0.28;
          currentRotX = 0.04;
          tr.phase = "enter";
          tr.progress = 0;
        }
      } else if (tr.phase === "enter") {
        tr.progress = Math.min(1, tr.progress + dt * 3.4);
        const inv = 1 - tr.progress;
        const eased = inv * inv * inv; // smooth cubic settle from right to center
        slideX = eased * slideDistance;
        slideYaw = -eased * 0.35;
        if (tr.progress >= 1) {
          tr.phase = "idle";
          tr.progress = 0;
        }
      }

      currentRotY += (targetRotYRef.current - currentRotY) * Math.min(1, dt * 6);
      currentRotX += (targetRotXRef.current - currentRotX) * Math.min(1, dt * 6);

      showcaseRoot.position.x = slideX;
      showcaseRoot.position.y = prefersReduced ? 0 : Math.sin(elapsed * 1.4) * 0.05;
      showcaseRoot.rotation.y = currentRotY + slideYaw;
      showcaseRoot.rotation.x = currentRotX;

      if (!prefersReduced && discHolder.visible) {
        discSpinGroup.rotation.z -= dt * 0.55;
      }

      renderer.render(scene, camera);
    });

    return () => {
      disposed = true;
      renderer.setAnimationLoop(null);
      timer.dispose();
      ro.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      dom.removeEventListener("pointermove", onPointerMove);
      dom.removeEventListener("pointerup", onPointerUp);
      dom.removeEventListener("pointercancel", onPointerUp);

      caseTexCacheRef.current.forEach((tex) => tex.dispose());
      caseTexCacheRef.current.clear();
      discTexCacheRef.current.forEach((tex) => tex.dispose());
      discTexCacheRef.current.clear();
      envRT.dispose();

      if (loadedFbxRoot) {
        loadedFbxRoot.traverse((obj) => {
          if ((obj as THREE.Mesh).isMesh) {
            const m = obj as THREE.Mesh;
            m.geometry.dispose();
            const mat = m.material;
            if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
            else mat?.dispose();
          }
        });
      }

      frontGeo.dispose();
      backGeo.dispose();
      hubGeo.dispose();
      outerRimGeo.dispose();
      innerRimGeo.dispose();
      discLabelMat.dispose();
      opticalMat.dispose();
      hubMat.dispose();
      rimMat.dispose();

      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (webglFailed) {
    return (
      <div className="flex size-full items-center justify-center">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="max-h-72 rounded-lg object-contain"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="size-full cursor-grab touch-pan-y active:cursor-grabbing"
      aria-label={`Interactive 3D showcase for ${project.title}. Drag to rotate or click to flip.`}
    />
  );
}
