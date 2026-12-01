import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function supportsWebGL2() {
  try {
    const probe = document.createElement("canvas");
    return Boolean(probe.getContext("webgl2"));
  } catch {
    return false;
  }
}

export default function Hero3DCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!supportsWebGL2()) {
      setHasWebGL(false);
      return;
    }

    let renderer: THREE.WebGLRenderer | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let animationFrameId = 0;
    const disposables: Array<{ dispose: () => void }> = [];

    let targetRotationX = 0;
    let targetRotationY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      targetMouseX = x * 0.45;
      targetMouseY = y * 0.45;
    };

    const handleResize = () => {
      if (!renderer || !camera) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const dispose = () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      disposables.forEach((item) => item.dispose());
      disposables.length = 0;
      if (renderer) {
        renderer.dispose();
        renderer.domElement.remove();
        renderer = null;
      }
    };

    try {
      const width = container.clientWidth || 1;
      const height = container.clientHeight || 1;

      const scene = new THREE.Scene();
      scene.fog = new THREE.FogExp2(0x101011, 0.04);

      camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.set(0, 0, 5.8);

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.25;
      renderer.domElement.className = "w-full h-full block cursor-grab active:cursor-grabbing";
      container.appendChild(renderer.domElement);

      const ambientLight = new THREE.AmbientLight(0x18181a, 2.5);
      scene.add(ambientLight);

      const cyanLight = new THREE.PointLight(0x673de6, 4.5, 20);
      cyanLight.position.set(3, 2, 4);
      scene.add(cyanLight);

      const violetLight = new THREE.PointLight(0x9d99ff, 3.8, 20);
      violetLight.position.set(-3, -2, 3);
      scene.add(violetLight);

      const rimLight = new THREE.DirectionalLight(0x7b66ff, 2.0);
      rimLight.position.set(0, 5, 2);
      scene.add(rimLight);

      const coreGroup = new THREE.Group();
      scene.add(coreGroup);

      const sphereGeometry = new THREE.SphereGeometry(1.4, 64, 64);
      const sphereMaterial = new THREE.MeshStandardMaterial({
        color: 0x110c29,
        metalness: 0.95,
        roughness: 0.15,
      });
      disposables.push(sphereGeometry, sphereMaterial);
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      coreGroup.add(sphere);

      const wireframeGeometry = new THREE.IcosahedronGeometry(1.46, 3);
      const wireframeMaterial = new THREE.MeshBasicMaterial({
        color: 0x7b66ff,
        wireframe: true,
        transparent: true,
        opacity: 0.28,
      });
      disposables.push(wireframeGeometry, wireframeMaterial);
      const wireframe = new THREE.Mesh(wireframeGeometry, wireframeMaterial);
      coreGroup.add(wireframe);

      const createRing = (radius: number, tiltX: number, tiltY: number, color: number) => {
        const ringGeo = new THREE.TorusGeometry(radius, 0.012, 16, 120);
        const ringMat = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.65,
        });
        disposables.push(ringGeo, ringMat);
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = tiltX;
        ring.rotation.y = tiltY;
        return ring;
      };

      const ring1 = createRing(1.85, Math.PI / 3, Math.PI / 6, 0x673de6);
      const ring2 = createRing(2.15, -Math.PI / 4, Math.PI / 4, 0x7b66ff);
      const ring3 = createRing(2.4, Math.PI / 2.2, -Math.PI / 5, 0x9d99ff);
      coreGroup.add(ring1, ring2, ring3);

      const particleCount = 240;
      const particleGeometry = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount; i++) {
        const radius = 1.9 + Math.random() * 2.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(Math.random() * 2 - 1);

        particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
        particlePositions[i * 3 + 2] = radius * Math.cos(phi);
      }

      particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

      const particleMaterial = new THREE.PointsMaterial({
        color: 0x9d99ff,
        size: 0.045,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      disposables.push(particleGeometry, particleMaterial);

      const particles = new THREE.Points(particleGeometry, particleMaterial);
      coreGroup.add(particles);

      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      window.addEventListener("resize", handleResize);

      const clock = new THREE.Clock();
      const activeRenderer = renderer;

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();

        coreGroup.rotation.y += 0.0035;
        ring1.rotation.z += 0.006;
        ring2.rotation.z -= 0.0045;
        ring3.rotation.z += 0.003;
        particles.rotation.y -= 0.002;

        targetRotationX += (targetMouseY - targetRotationX) * 0.05;
        targetRotationY += (targetMouseX - targetRotationY) * 0.05;

        coreGroup.rotation.x = targetRotationX + Math.sin(elapsedTime * 0.6) * 0.08;
        coreGroup.position.y = Math.sin(elapsedTime * 0.8) * 0.09;
        coreGroup.position.x = THREE.MathUtils.lerp(coreGroup.position.x, targetMouseX * 0.3, 0.05);

        cyanLight.position.x = Math.sin(elapsedTime * 0.7) * 3 + 1;
        cyanLight.position.z = Math.cos(elapsedTime * 0.7) * 3 + 2;

        activeRenderer.render(scene, camera!);
      };

      animate();
    } catch (error) {
      console.warn("Hero canvas unavailable:", error);
      dispose();
      setHasWebGL(false);
      return;
    }

    return dispose;
  }, []);

  if (!hasWebGL) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-72 h-72 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-500/10 to-violet-500/20 blur-xl animate-pulse" />
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative w-full h-full min-h-[420px] md:min-h-[560px] flex items-center justify-center">
      <div className="absolute w-[340px] h-[340px] md:w-[480px] md:h-[480px] rounded-full bg-gradient-to-tr from-cyan-500/15 via-blue-600/10 to-purple-600/15 blur-[90px] pointer-events-none -z-10 animate-pulse-slow" />
    </div>
  );
}
