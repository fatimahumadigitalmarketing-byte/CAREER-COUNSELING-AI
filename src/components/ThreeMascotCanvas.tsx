import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { CartoonOwlMascotSvg } from "./RoadmapCartoonBuddy";

interface ThreeMascotCanvasProps {
  celebrating: boolean;
  allDone: boolean;
  isSpeaking?: boolean;
  celebrationKey?: number;
  className?: string;
  fallbackSize?: number;
  uid?: string;
}

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement("canvas");
    const gl = probe.getContext("webgl2") || probe.getContext("webgl");
    if (!gl) return true;
    const ext = gl.getExtension("WEBGL_debug_renderer_info");
    if (ext) {
      const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) || "");
      return /SwiftShader|llvmpipe|Software|ANGLE \(Google, Vulkan .*SwiftShader/i.test(renderer);
    }
    return false;
  } catch {
    return true;
  }
}

export const ThreeMascotCanvas: React.FC<ThreeMascotCanvasProps> = ({
  celebrating,
  allDone,
  isSpeaking = false,
  celebrationKey = 0,
  className = "w-full h-full",
  fallbackSize = 196,
  uid = "three-fallback",
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  const propsRef = useRef({
    celebrating,
    allDone,
    isSpeaking,
  });
  propsRef.current = { celebrating, allDone, isSpeaking };

  const burstTimeRef = useRef<number>(0);
  const pointerTargetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const prevCelebrationKeyRef = useRef<number>(celebrationKey);

  useEffect(() => {
    if (celebrationKey !== prevCelebrationKeyRef.current) {
      prevCelebrationKeyRef.current = celebrationKey;
      burstTimeRef.current = 1.65;
    }
  }, [celebrationKey]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      const isSoftwareGl = detectSoftwareWebGL();
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isSoftwareGl,
        powerPreference: isSoftwareGl ? "default" : "high-performance",
      });
      renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      renderer.shadowMap.enabled = !isSoftwareGl;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      container.innerHTML = "";
      container.appendChild(renderer.domElement);

      const width = Math.max(container.clientWidth, 180);
      const height = Math.max(container.clientHeight, 180);
      renderer.setSize(width, height, false);

      const scene = new THREE.Scene();

      // Environment lighting via RoomEnvironment + PMREMGenerator for glossy PBR eyes, gold specs & medal
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envScene = new RoomEnvironment();
      const envRT = pmrem.fromScene(envScene, 0.04);
      scene.environment = envRT.texture;
      envScene.dispose();

      const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
      camera.position.set(0, 0.45, 5.25);
      camera.lookAt(0, 0.2, 0);

      // Three-point warm/cool lighting rig
      const hemi = new THREE.HemisphereLight(0xf0fdf4, 0x0c3f29, 0.9);
      scene.add(hemi);

      const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
      keyLight.position.set(2.8, 4.2, 4.0);
      if (!isSoftwareGl) {
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(512, 512);
        keyLight.shadow.bias = -0.0005;
        keyLight.shadow.camera.near = 1;
        keyLight.shadow.camera.far = 12;
        keyLight.shadow.camera.left = -2.2;
        keyLight.shadow.camera.right = 2.2;
        keyLight.shadow.camera.top = 2.2;
        keyLight.shadow.camera.bottom = -2.2;
      }
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x6ee7b7, 0.95);
      rimLight.position.set(-3.2, 2.2, -2.8);
      scene.add(rimLight);

      const bounceLight = new THREE.PointLight(0xfde047, 0.55, 8);
      bounceLight.position.set(0, -1.3, 2.2);
      scene.add(bounceLight);

      // Disposable registry
      const geometries: THREE.BufferGeometry[] = [];
      const materials: THREE.Material[] = [];
      const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
        geometries.push(g);
        return g;
      };
      const trackMat = <T extends THREE.Material>(m: T): T => {
        materials.push(m);
        return m;
      };

      // Shared PBR Materials
      const emeraldBodyMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x15803d,
          roughness: 0.48,
          metalness: 0.04,
          sheen: 0.65,
          sheenRoughness: 0.5,
          sheenColor: new THREE.Color(0x6ee7b7),
        })
      );

      const emeraldWingMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x0f6b33,
          roughness: 0.44,
          metalness: 0.06,
          sheen: 0.5,
          sheenColor: new THREE.Color(0x34d399),
        })
      );

      const bellyCreamMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xecfdf5,
          roughness: 0.6,
          metalness: 0.0,
          sheen: 0.4,
          sheenColor: new THREE.Color(0xffffff),
        })
      );

      const goldMetalMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xfacc15,
          roughness: 0.22,
          metalness: 0.88,
        })
      );

      const beakOrangeMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          roughness: 0.35,
          metalness: 0.12,
        })
      );

      const whiteEyePatchMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0xffffff,
          roughness: 0.28,
          metalness: 0.0,
          clearcoat: 0.2,
        })
      );

      const glossyIrisMat = trackMat(
        new THREE.MeshPhysicalMaterial({
          color: 0x052014,
          roughness: 0.05,
          metalness: 0.05,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
        })
      );

      const catchlightMat = trackMat(
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );

      const cheekMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xfb7185,
          roughness: 0.55,
          metalness: 0.0,
          emissive: 0xf43f5e,
          emissiveIntensity: 0.16,
        })
      );

      const capFabricMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0x0c3f29,
          roughness: 0.58,
          metalness: 0.08,
        })
      );

      const pedestalMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xd1fae5,
          roughness: 0.5,
          metalness: 0.1,
          transparent: true,
          opacity: 0.72,
        })
      );

      const shadowDiscMat = trackMat(
        new THREE.MeshBasicMaterial({
          color: 0x062819,
          transparent: true,
          opacity: 0.18,
          depthWrite: false,
        })
      );

      const starGlowMat = trackMat(
        new THREE.MeshStandardMaterial({
          color: 0xfde047,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.55,
          roughness: 0.18,
          metalness: 0.82,
        })
      );

      // Soft grounding pedestal + shadow disc
      const pedestal = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(1.08, 1.16, 0.1, 36)),
        pedestalMat
      );
      pedestal.position.set(0, -1.16, 0);
      pedestal.receiveShadow = true;
      scene.add(pedestal);

      const shadowDisc = new THREE.Mesh(
        trackGeo(new THREE.CircleGeometry(0.92, 32)),
        shadowDiscMat
      );
      shadowDisc.rotation.x = -Math.PI / 2;
      shadowDisc.position.set(0, -1.105, 0);
      scene.add(shadowDisc);

      // Master Character Group
      const characterGroup = new THREE.Group();
      characterGroup.position.set(0, -0.05, 0);
      scene.add(characterGroup);

      // 1. Chubby Rounded 3D Body
      const bodyMesh = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.92, 36, 28)),
        emeraldBodyMat
      );
      bodyMesh.scale.set(1.02, 1.08, 0.94);
      bodyMesh.castShadow = true;
      bodyMesh.receiveShadow = true;
      characterGroup.add(bodyMesh);

      // 2. Plush Cream Belly Patch
      const bellyMesh = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.68, 32, 24)),
        bellyCreamMat
      );
      bellyMesh.position.set(0, -0.18, 0.44);
      bellyMesh.scale.set(0.96, 1.02, 0.62);
      bellyMesh.receiveShadow = true;
      characterGroup.add(bellyMesh);

      // 3. Cute Golden Feet
      const footGeo = trackGeo(new THREE.SphereGeometry(0.21, 20, 16));
      const leftFoot = new THREE.Mesh(footGeo, beakOrangeMat);
      leftFoot.position.set(-0.36, -0.98, 0.28);
      leftFoot.scale.set(1.05, 0.56, 1.45);
      leftFoot.castShadow = true;
      characterGroup.add(leftFoot);

      const rightFoot = new THREE.Mesh(footGeo, beakOrangeMat);
      rightFoot.position.set(0.36, -0.98, 0.28);
      rightFoot.scale.set(1.05, 0.56, 1.45);
      rightFoot.castShadow = true;
      characterGroup.add(rightFoot);

      // 4. Articulated Left & Right 3D Wings
      const wingGeo = trackGeo(new THREE.SphereGeometry(0.45, 24, 18));
      const leftWingPivot = new THREE.Group();
      leftWingPivot.position.set(-0.84, 0.04, 0.06);
      const leftWing = new THREE.Mesh(wingGeo, emeraldWingMat);
      leftWing.position.set(-0.14, -0.22, 0.04);
      leftWing.scale.set(0.48, 1.15, 0.72);
      leftWing.rotation.z = 0.26;
      leftWing.castShadow = true;
      leftWingPivot.add(leftWing);
      characterGroup.add(leftWingPivot);

      const rightWingPivot = new THREE.Group();
      rightWingPivot.position.set(0.84, 0.04, 0.06);
      const rightWing = new THREE.Mesh(wingGeo, emeraldWingMat);
      rightWing.position.set(0.14, -0.22, 0.04);
      rightWing.scale.set(0.48, 1.15, 0.72);
      rightWing.rotation.z = -0.26;
      rightWing.castShadow = true;
      rightWingPivot.add(rightWing);
      characterGroup.add(rightWingPivot);

      // 5. Head Tracking Group (Ears, Face, Eyes, Glasses, Beak, Scholar Cap)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.28, 0);
      characterGroup.add(headGroup);

      // Ear Tufts
      const earGeo = trackGeo(new THREE.ConeGeometry(0.2, 0.42, 16));
      const leftEar = new THREE.Mesh(earGeo, emeraldBodyMat);
      leftEar.position.set(-0.58, 0.66, 0.02);
      leftEar.rotation.z = 0.44;
      leftEar.rotation.x = -0.1;
      headGroup.add(leftEar);

      const rightEar = new THREE.Mesh(earGeo, emeraldBodyMat);
      rightEar.position.set(0.58, 0.66, 0.02);
      rightEar.rotation.z = -0.44;
      rightEar.rotation.x = -0.1;
      headGroup.add(rightEar);

      // Facial Eye Patches
      const patchGeo = trackGeo(new THREE.SphereGeometry(0.36, 26, 20));
      const leftPatch = new THREE.Mesh(patchGeo, whiteEyePatchMat);
      leftPatch.position.set(-0.32, 0.16, 0.66);
      leftPatch.scale.set(1.0, 1.0, 0.42);
      headGroup.add(leftPatch);

      const rightPatch = new THREE.Mesh(patchGeo, whiteEyePatchMat);
      rightPatch.position.set(0.32, 0.16, 0.66);
      rightPatch.scale.set(1.0, 1.0, 0.42);
      headGroup.add(rightPatch);

      // Expressive Glossy 3D Eyes + Catchlights (inside blink groups)
      const leftEyePivot = new THREE.Group();
      leftEyePivot.position.set(-0.31, 0.16, 0.78);
      const rightEyePivot = new THREE.Group();
      rightEyePivot.position.set(0.31, 0.16, 0.78);

      const irisGeo = trackGeo(new THREE.SphereGeometry(0.175, 22, 18));
      const catchBigGeo = trackGeo(new THREE.SphereGeometry(0.055, 12, 10));
      const catchSmallGeo = trackGeo(new THREE.SphereGeometry(0.028, 10, 8));

      const buildEye = (pivot: THREE.Group) => {
        const iris = new THREE.Mesh(irisGeo, glossyIrisMat);
        iris.scale.set(1, 1.06, 0.68);
        pivot.add(iris);

        const catchBig = new THREE.Mesh(catchBigGeo, catchlightMat);
        catchBig.position.set(0.058, 0.062, 0.11);
        pivot.add(catchBig);

        const catchSmall = new THREE.Mesh(catchSmallGeo, catchlightMat);
        catchSmall.position.set(-0.052, -0.045, 0.11);
        pivot.add(catchSmall);
      };

      buildEye(leftEyePivot);
      buildEye(rightEyePivot);
      headGroup.add(leftEyePivot);
      headGroup.add(rightEyePivot);

      // Gold-Rimmed Scholar Spectacles
      const rimGeo = trackGeo(new THREE.TorusGeometry(0.355, 0.032, 14, 42));
      const leftRim = new THREE.Mesh(rimGeo, goldMetalMat);
      leftRim.position.set(-0.32, 0.16, 0.8);
      leftRim.rotation.y = -0.14;
      headGroup.add(leftRim);

      const rightRim = new THREE.Mesh(rimGeo, goldMetalMat);
      rightRim.position.set(0.32, 0.16, 0.8);
      rightRim.rotation.y = 0.14;
      headGroup.add(rightRim);

      const bridge = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 10)),
        goldMetalMat
      );
      bridge.rotation.z = Math.PI / 2;
      bridge.position.set(0, 0.18, 0.84);
      headGroup.add(bridge);

      // Cute 3D Golden Beak
      const beak = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(0.135, 0.25, 18)),
        beakOrangeMat
      );
      beak.rotation.x = Math.PI * 0.62;
      beak.position.set(0, -0.02, 0.86);
      headGroup.add(beak);

      // Glowing Rosy Cheeks
      const cheekGeo = trackGeo(new THREE.SphereGeometry(0.14, 16, 14));
      const leftCheek = new THREE.Mesh(cheekGeo, cheekMat);
      leftCheek.position.set(-0.56, -0.06, 0.64);
      leftCheek.scale.set(1.1, 0.72, 0.45);
      headGroup.add(leftCheek);

      const rightCheek = new THREE.Mesh(cheekGeo, cheekMat);
      rightCheek.position.set(0.56, -0.06, 0.64);
      rightCheek.scale.set(1.1, 0.72, 0.45);
      headGroup.add(rightCheek);

      // 6. Tilted 3D Graduation Mortarboard Cap + Swaying Tassel
      const capGroup = new THREE.Group();
      capGroup.position.set(0, 0.7, 0.02);
      capGroup.rotation.z = -0.08;
      capGroup.rotation.x = 0.08;
      headGroup.add(capGroup);

      const capCrown = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.42, 0.48, 0.22, 24)),
        capFabricMat
      );
      capCrown.castShadow = true;
      capGroup.add(capCrown);

      const capBoard = new THREE.Mesh(
        trackGeo(new THREE.BoxGeometry(1.18, 0.065, 1.18)),
        capFabricMat
      );
      capBoard.position.set(0, 0.13, 0);
      capBoard.rotation.y = Math.PI / 4;
      capBoard.castShadow = true;
      capGroup.add(capBoard);

      const capButton = new THREE.Mesh(
        trackGeo(new THREE.SphereGeometry(0.065, 14, 12)),
        goldMetalMat
      );
      capButton.position.set(0, 0.18, 0);
      capGroup.add(capButton);

      const tasselPivot = new THREE.Group();
      tasselPivot.position.set(0.46, 0.11, 0.2);
      const tasselCord = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.28, 8)),
        goldMetalMat
      );
      tasselCord.position.set(0, -0.14, 0);
      tasselPivot.add(tasselCord);

      const tasselEnd = new THREE.Mesh(
        trackGeo(new THREE.ConeGeometry(0.07, 0.18, 12)),
        goldMetalMat
      );
      tasselEnd.position.set(0, -0.32, 0);
      tasselPivot.add(tasselEnd);
      capGroup.add(tasselPivot);

      // 7. Champion Gold Star Badge (Visible when 100% done)
      const medalBadge = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.17, 0)),
        starGlowMat
      );
      medalBadge.position.set(0, -0.2, 0.85);
      medalBadge.scale.set(1.0, 1.0, 0.45);
      medalBadge.visible = false;
      characterGroup.add(medalBadge);

      // 8. Orbiting 3D Celebration Sparkle Gems
      const sparkleGroup = new THREE.Group();
      characterGroup.add(sparkleGroup);
      const sparkleGeo = trackGeo(new THREE.OctahedronGeometry(0.11, 0));
      const sparkles: Array<{
        mesh: THREE.Mesh;
        angle: number;
        radius: number;
        yBase: number;
        speed: number;
      }> = [];

      for (let i = 0; i < 6; i++) {
        const mesh = new THREE.Mesh(sparkleGeo, starGlowMat);
        sparkleGroup.add(mesh);
        sparkles.push({
          mesh,
          angle: (i / 6) * Math.PI * 2,
          radius: 1.25 + (i % 2) * 0.24,
          yBase: 0.1 + (i % 3) * 0.36,
          speed: 1.5 + (i % 3) * 0.35,
        });
      }

      // Pointer tracking on container
      const onPointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        pointerTargetRef.current = {
          x: THREE.MathUtils.clamp(nx, -1, 1),
          y: THREE.MathUtils.clamp(ny, -1, 1),
        };
      };

      const onPointerLeave = () => {
        pointerTargetRef.current = { x: 0, y: 0 };
      };

      const onPointerDown = () => {
        burstTimeRef.current = 1.4;
      };

      container.addEventListener("pointermove", onPointerMove);
      container.addEventListener("pointerleave", onPointerLeave);
      container.addEventListener("pointerdown", onPointerDown);

      // Resize observer
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const w = Math.max(Math.round(entry.contentRect.width), 120);
          const h = Math.max(Math.round(entry.contentRect.height), 120);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h, false);
        }
      });
      resizeObserver.observe(container);

      // Animation Loop with Clock + Software GL safe frame pacing
      const clock = new THREE.Clock();
      let rafId = 0;
      let timeoutId: ReturnType<typeof setTimeout> | null = null;
      let disposed = false;

      const afterDraw = (fn: () => void) => {
        if (isSoftwareGl) {
          timeoutId = setTimeout(() => {
            if (!disposed) rafId = requestAnimationFrame(fn);
          }, 24);
        } else {
          rafId = requestAnimationFrame(fn);
        }
      };

      const animate = () => {
        if (disposed) return;

        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.getElapsedTime();
        const { celebrating: isCel, allDone: isDone, isSpeaking: speaking } = propsRef.current;

        if (burstTimeRef.current > 0) {
          burstTimeRef.current = Math.max(0, burstTimeRef.current - dt);
        }

        const activeCheer = isCel || isDone || burstTimeRef.current > 0;
        const burstFactor = burstTimeRef.current > 0 ? Math.sin((burstTimeRef.current / 1.4) * Math.PI) : 0;

        // Smooth jump + float + squash & stretch
        const jumpOffset = burstFactor * 0.36 + (isCel ? Math.abs(Math.sin(t * 5.2)) * 0.14 : 0);
        const idleFloat = Math.sin(t * 2.1) * 0.065;
        characterGroup.position.y = -0.05 + idleFloat + jumpOffset;

        const squashY = 1 + burstFactor * 0.08 + (speaking ? Math.sin(t * 10) * 0.025 : 0);
        const squashXZ = 1 / Math.sqrt(squashY);
        characterGroup.scale.set(squashXZ, squashY, squashXZ);

        // Shadow shrinks subtly as mascot jumps higher
        const shadowScale = Math.max(0.68, 1 - jumpOffset * 0.55);
        shadowDisc.scale.set(shadowScale, shadowScale, 1);

        // Cursor-following damped head & body gaze
        const targetYaw = pointerTargetRef.current.x * 0.38;
        const targetPitch = pointerTargetRef.current.y * 0.22;
        characterGroup.rotation.y = THREE.MathUtils.damp(
          characterGroup.rotation.y,
          targetYaw * 0.48 + (activeCheer ? Math.sin(t * 3.4) * 0.14 : Math.sin(t * 0.9) * 0.05),
          6,
          dt
        );
        headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetYaw * 0.55, 8, dt);
        headGroup.rotation.x = THREE.MathUtils.damp(
          headGroup.rotation.x,
          targetPitch + (speaking ? Math.sin(t * 8.5) * 0.05 : 0),
          8,
          dt
        );

        // Cheerful Wing Animation
        if (activeCheer) {
          rightWingPivot.rotation.z = 1.15 + Math.sin(t * 11) * 0.45;
          leftWingPivot.rotation.z = -0.55 - Math.sin(t * 11) * 0.24;
        } else if (speaking) {
          rightWingPivot.rotation.z = 0.45 + Math.sin(t * 7.5) * 0.22;
          leftWingPivot.rotation.z = -0.15 - Math.cos(t * 6.5) * 0.12;
        } else {
          rightWingPivot.rotation.z = THREE.MathUtils.damp(
            rightWingPivot.rotation.z,
            0.08 + Math.sin(t * 2.1) * 0.06,
            6,
            dt
          );
          leftWingPivot.rotation.z = THREE.MathUtils.damp(
            leftWingPivot.rotation.z,
            -0.08 - Math.sin(t * 2.1) * 0.06,
            6,
            dt
          );
        }

        // Tassel gentle swing
        tasselPivot.rotation.z = Math.sin(t * 3.1) * 0.09 + (activeCheer ? Math.sin(t * 9) * 0.18 : 0);

        // Cute periodic eye blink
        const blinkCycle = t % 3.6;
        const eyeScaleY = blinkCycle > 3.46 ? 0.12 : activeCheer ? 0.85 : 1.0;
        leftEyePivot.scale.y = THREE.MathUtils.damp(leftEyePivot.scale.y, eyeScaleY, 22, dt);
        rightEyePivot.scale.y = THREE.MathUtils.damp(rightEyePivot.scale.y, eyeScaleY, 22, dt);

        // Champion Medal & Sparkle Gems
        medalBadge.visible = isDone;
        if (isDone) {
          medalBadge.rotation.y = t * 1.4;
        }

        sparkles.forEach((sp, idx) => {
          sp.mesh.visible = activeCheer || idx % 2 === 0;
          const a = sp.angle + t * sp.speed;
          const r = activeCheer ? sp.radius + burstFactor * 0.32 : sp.radius * 0.92;
          sp.mesh.position.set(
            Math.cos(a) * r,
            sp.yBase + Math.sin(t * 2.8 + idx) * 0.18,
            Math.sin(a) * r * 0.65
          );
          sp.mesh.rotation.y = t * 2.5 + idx;
          sp.mesh.rotation.x = t * 1.6;
          const sScale = activeCheer ? 1.05 + Math.sin(t * 6 + idx) * 0.25 : 0.55;
          sp.mesh.scale.setScalar(sScale);
        });

        renderer.render(scene, camera);
        afterDraw(animate);
      };

      animate();

      return () => {
        disposed = true;
        cancelAnimationFrame(rafId);
        if (timeoutId) clearTimeout(timeoutId);
        resizeObserver.disconnect();
        container.removeEventListener("pointermove", onPointerMove);
        container.removeEventListener("pointerleave", onPointerLeave);
        container.removeEventListener("pointerdown", onPointerDown);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        envRT.dispose();
        pmrem.dispose();
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      };
    } catch {
      setWebglFailed(true);
    }
  }, []);

  if (webglFailed) {
    return (
      <div className={`flex items-center justify-center ${className}`}>
        <CartoonOwlMascotSvg
          celebrating={celebrating}
          allDone={allDone}
          size={fallbackSize}
          uid={uid}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`select-none ${className}`}
      style={{ minHeight: "100%", minWidth: "100%" }}
      aria-label="Interactive 3D Scholar Owl Mascot"
    />
  );
};
