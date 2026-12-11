"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RotateCw, Sparkles } from "lucide-react";

const finishes = [
  { id: "champagne", name: "Champagne", color: "#cba366", metalness: 0.88, roughness: 0.24 },
  { id: "graphite", name: "Graphite", color: "#353432", metalness: 0.78, roughness: 0.3 },
  { id: "steel", name: "Satin steel", color: "#b9b6ad", metalness: 0.92, roughness: 0.19 },
];

export function ThreeHardwareViewer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<{ renderer: THREE.WebGLRenderer; scene: THREE.Scene; camera: THREE.PerspectiveCamera; group: THREE.Group; material: THREE.MeshStandardMaterial } | null>(null);
  const dragRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const [finish, setFinish] = useState(finishes[0]);
  const [hotspot, setHotspot] = useState(false);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      setFallback(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(33, canvas.clientWidth / Math.max(1, canvas.clientHeight), 0.1, 100);
    camera.position.set(0, 0.05, 4.7);
    scene.add(new THREE.AmbientLight(0xffffff, 1.45));
    const key = new THREE.DirectionalLight(0xffe0ad, 3.7);
    key.position.set(-2.5, 3, 4);
    scene.add(key);
    const rim = new THREE.PointLight(0x8aa0b2, 2.6, 10);
    rim.position.set(2.8, -0.8, 1.5);
    scene.add(rim);

    const group = new THREE.Group();
    scene.add(group);
    const initialFinish = finishes[0];
    const material = new THREE.MeshStandardMaterial({ color: initialFinish.color, metalness: initialFinish.metalness, roughness: initialFinish.roughness });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.8, 36, 1, false), material);
    bar.rotation.z = Math.PI / 2;
    group.add(bar);
    for (const x of [-0.65, 0.65]) {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.24, 24), material);
      stem.position.set(x, -0.13, 0);
      group.add(stem);
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.035, 32), material);
      foot.position.set(x, -0.25, 0);
      group.add(foot);
    }
    const shadow = new THREE.Mesh(new THREE.CircleGeometry(1.05, 64), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.14 }));
    shadow.scale.set(1.2, 0.26, 1);
    shadow.position.set(0, -0.72, -0.3);
    group.add(shadow);
    group.rotation.set(0.28, -0.35, 0.06);
    sceneRef.current = { renderer, scene, camera, group, material };
    renderer.render(scene, camera);

    const resize = () => {
      if (!canvasRef.current || !sceneRef.current) return;
      const { renderer: current, camera: activeCamera } = sceneRef.current;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      activeCamera.aspect = width / Math.max(1, height);
      activeCamera.updateProjectionMatrix();
      current.setSize(width, height, false);
      current.render(scene, activeCamera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    const handleContextLoss = () => setFallback(true);
    canvas.addEventListener("webglcontextlost", handleContextLoss);
    return () => {
      observer.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLoss);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    const current = sceneRef.current;
    if (!current) return;
    current.material.color.set(finish.color);
    current.material.metalness = finish.metalness;
    current.material.roughness = finish.roughness;
    current.renderer.render(current.scene, current.camera);
  }, [finish]);

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    dragRef.current = { x: event.clientX, y: event.clientY, active: true };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    const current = sceneRef.current;
    if (!current || !dragRef.current.active) return;
    const dx = event.clientX - dragRef.current.x;
    const dy = event.clientY - dragRef.current.y;
    dragRef.current.x = event.clientX;
    dragRef.current.y = event.clientY;
    current.group.rotation.y += dx * 0.008;
    current.group.rotation.x += dy * 0.006;
    current.renderer.render(current.scene, current.camera);
  }
  function handlePointerUp() { dragRef.current.active = false; }
  function handleKeyDown(event: React.KeyboardEvent<HTMLCanvasElement>) {
    const current = sceneRef.current;
    if (!current) return;
    const step = event.shiftKey ? 0.2 : 0.1;
    let rotateX = 0;
    let rotateY = 0;
    if (event.key === "ArrowLeft") rotateY = -step;
    else if (event.key === "ArrowRight") rotateY = step;
    else if (event.key === "ArrowUp") rotateX = -step;
    else if (event.key === "ArrowDown") rotateX = step;
    else return;
    event.preventDefault();
    current.group.rotation.x += rotateX;
    current.group.rotation.y += rotateY;
    current.renderer.render(current.scene, current.camera);
  }

  return <div className={`hardware-viewer${fallback ? " hardware-viewer--fallback" : ""}`}>
    <div className="hardware-viewer__frame">
      <canvas ref={canvasRef} aria-label="Illustrative 3D hardware study. Drag to rotate or use the arrow keys." role="img" tabIndex={0} onKeyDown={handleKeyDown} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={handlePointerUp} onPointerCancel={handlePointerUp} />
      {fallback && <div className="hardware-fallback" aria-hidden="true"><span className="hardware-fallback__base" /><span className="hardware-fallback__standoff hardware-fallback__standoff--left" /><span className="hardware-fallback__standoff hardware-fallback__standoff--right" /><span className="hardware-fallback__bar" /></div>}
      <span className="hardware-viewer__dimension dimension-left">ILLUSTRATIVE FORM</span><span className="hardware-viewer__dimension dimension-right">MATERIAL STUDY</span>
      <button className="hardware-viewer__hotspot" type="button" onClick={() => setHotspot((open) => !open)} aria-expanded={hotspot} aria-label="Show visualization note"><Sparkles size={16} /></button>
      {hotspot && <div className="hardware-viewer__note" role="status">Illustrative 3D study only. Not a specific Kreations Hardware product or specification.</div>}
      <span className="hardware-viewer__hint"><RotateCw size={14} /> DRAG · ARROW KEYS TO ROTATE</span>
    </div>
    <div className="hardware-viewer__controls"><div><span className="eyebrow">Material study</span><strong>One detail. Different moods.</strong></div><div className="finish-selector" role="group" aria-label="Choose an illustrative finish">{finishes.map((item) => <button key={item.id} type="button" className={finish.id === item.id ? "is-selected" : ""} onClick={() => setFinish(item)} aria-label={item.name} aria-pressed={finish.id === item.id}><i style={{ background: item.color }} />{item.name}</button>)}</div></div>
  </div>;
}
