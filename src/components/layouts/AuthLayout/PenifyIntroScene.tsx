import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface LetterData {
  mesh: THREE.Mesh;
  initialPos: THREE.Vector3;
  velocity: THREE.Vector3;  
}

function createLetterTexture(letter: string): THREE.Texture {
  const size = 70;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 80px sans-serif';
  ctx.fillText(letter, size / 2, size / 2);

  const texture = new THREE.Texture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export const PenifyIntroScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [exploded, setExploded] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 1, 5000);
    camera.position.z = 300;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Create letters
    const phrase = 'Penify: Automating Software Documentation';
    const lettersData: LetterData[] = [];
    const xSpacing = 15;
    const totalWidth = (phrase.length - 1) * xSpacing;
    const startX = -totalWidth / 2;

    phrase.split('').forEach((char, i) => {
      const texture = createLetterTexture(char);
      const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), material);
      mesh.position.set(startX + i * xSpacing, 0, 0);
      scene.add(mesh);

      lettersData.push({
        mesh,
        initialPos: mesh.position.clone(),
        velocity: new THREE.Vector3()
      });
    });

    // Animation control
    setTimeout(() => setExploded(true), 1000);
    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const dt = clock.getDelta();

      lettersData.forEach((data) => {
        if (exploded) {
          // Initialize velocity
          if (data.velocity.lengthSq() === 0) {
            data.velocity.set(
              (Math.random() - 0.5) * 1500,
              (Math.random() - 0.5) * 5000,
              (Math.random() - 0.5) * 500
            );
          }

          // Add central force
          const centerForce = data.mesh.position.clone().multiplyScalar(-0.1);
          data.velocity.add(centerForce.multiplyScalar(dt));

          // Update position
          data.mesh.position.add(data.velocity.clone().multiplyScalar(dt));

          // Boundary constraints
          const bounds = 250;
          ['x', 'y', 'z'].forEach(axis => {
            if (Math.abs(data.mesh.position[axis]) > bounds) {
              data.velocity[axis] *= -0.8;
              data.mesh.position[axis] = Math.sign(data.mesh.position[axis]) * bounds;
            }
          });
        }
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, [exploded]);

  return <div ref={containerRef} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }} />;
};