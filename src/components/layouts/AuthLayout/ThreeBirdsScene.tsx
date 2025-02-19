import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

// -------------- 1) BOID/”Flock” CLASS --------------
class Flock {
  position = new THREE.Vector3();
  velocity = new THREE.Vector3();
  private acceleration = new THREE.Vector3();

  // You can tweak these for different behaviors
  private maxSpeed = 5;
  private maxSteerForce = 0.1;
  private neighborhoodRadius = 200;

  // Bounds
  private width = 500;
  private height = 500;
  private depth = 400;
  private avoidWalls = true;

  setAvoidWalls(value: boolean) {
    this.avoidWalls = value;
  }

  setWorldSize(width: number, height: number, depth: number) {
    this.width = width;
    this.height = height;
    this.depth = depth;
  }

  repulse(target: THREE.Vector3) {
    const distance = this.position.distanceTo(target);
    if (distance < 150) {
      const steer = new THREE.Vector3().subVectors(this.position, target);
      steer.multiplyScalar(0.1 / distance);
      this.acceleration.add(steer);
    }
  }

  run(others: Flock[]) {
    if (this.avoidWalls) {
      this._avoidEdges();
    }
    // The original code sometimes partially skips
    // alignment/cohesion/separation for performance
    if (Math.random() > 0.5) {
      this.flock(others);
    }
    this.move();
    this.checkBounds();
  }

  flock(others: Flock[]) {
    // Classic boid: alignment, cohesion, separation
    this.acceleration.add(this.alignment(others));
    this.acceleration.add(this.cohesion(others));
    this.acceleration.add(this.separation(others));
  }

  move() {
    this.velocity.add(this.acceleration);
    const len = this.velocity.length();
    if (len > this.maxSpeed) {
      this.velocity.divideScalar(len / this.maxSpeed);
    }
    this.position.add(this.velocity);
    this.acceleration.set(0, 0, 0);
  }

  checkBounds() {
    // “Wrap” around. You can also do “bounce” if you prefer.
    if (this.position.x > this.width) this.position.x = -this.width;
    if (this.position.x < -this.width) this.position.x = this.width;
    if (this.position.y > this.height) this.position.y = -this.height;
    if (this.position.y < -this.height) this.position.y = this.height;
    if (this.position.z > this.depth) this.position.z = -this.depth;
    if (this.position.z < -this.depth) this.position.z = this.depth;
  }

  // For “avoidWalls”, push away from edges
  private _avoidEdges() {
    const { x, y, z } = this.position;
    const steer = new THREE.Vector3();
    const push = 5;

    // left
    steer.set(-this.width, y, z);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
    // right
    steer.set(this.width, y, z);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
    // top
    steer.set(x, this.height, z);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
    // bottom
    steer.set(x, -this.height, z);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
    // front
    steer.set(x, y, this.depth);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
    // back
    steer.set(x, y, -this.depth);
    this.acceleration.add(this.avoid(steer).multiplyScalar(push));
  }

  avoid(target: THREE.Vector3) {
    const steer = new THREE.Vector3().subVectors(this.position, target);
    const distSq = this.position.distanceToSquared(target);
    if (distSq > 0) {
      steer.multiplyScalar(1 / distSq);
    }
    return steer;
  }

  alignment(flocks: Flock[]) {
    const velSum = new THREE.Vector3();
    let count = 0;
    for (const other of flocks) {
      if (Math.random() > 0.6) continue;
      const dist = this.position.distanceTo(other.position);
      if (dist > 0 && dist <= this.neighborhoodRadius) {
        velSum.add(other.velocity);
        count++;
      }
    }
    if (count > 0) {
      velSum.divideScalar(count);
      const l = velSum.length();
      if (l > this.maxSteerForce) {
        velSum.divideScalar(l / this.maxSteerForce);
      }
    }
    return velSum;
  }

  cohesion(flocks: Flock[]) {
    const posSum = new THREE.Vector3();
    let count = 0;
    for (const other of flocks) {
      if (Math.random() > 0.6) continue;
      const dist = this.position.distanceTo(other.position);
      if (dist > 0 && dist <= this.neighborhoodRadius) {
        posSum.add(other.position);
        count++;
      }
    }
    if (count > 0) {
      posSum.divideScalar(count);
    }
    const steer = new THREE.Vector3().subVectors(posSum, this.position);
    const l = steer.length();
    if (l > this.maxSteerForce) {
      steer.divideScalar(l / this.maxSteerForce);
    }
    return steer;
  }

  separation(flocks: Flock[]) {
    const sum = new THREE.Vector3();
    for (const other of flocks) {
      if (Math.random() > 0.6) continue;
      const dist = this.position.distanceTo(other.position);
      if (dist > 0 && dist <= this.neighborhoodRadius) {
        const repulse = new THREE.Vector3().subVectors(this.position, other.position);
        repulse.normalize();
        repulse.divideScalar(dist);
        sum.add(repulse);
      }
    }
    return sum;
  }
}

// -------------- 2) BUILD BIRD BUFFERGEOMETRY --------------
function createBirdBufferGeometry() {
  const positions = new Float32Array([
    // idx=0
    5, 0, 0,
    // idx=1
    -5, -2, 1,
    // idx=2
    -5, 0, 0,
    // idx=3
    -5, -2, -1,
    // idx=4 (wing L)
    0, 2, -6,
    // idx=5 (wing R)
    0, 2, 6,
    // idx=6
    2, 0, 0,
    // idx=7
    -3, 0, 0,
  ]);

  const indices = new Uint16Array([
    0, 2, 1,
    4, 7, 6,
    5, 6, 7,
  ]);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
  );
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();

  return geometry;
}

const WING_L_INDEX = 4; // The left wing vertex index
const WING_R_INDEX = 5; // The right wing vertex index

// -------------- 3) MAIN COMPONENT --------------
export const ThreeBirdsScene: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Create Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      1,
      5000
    );
    camera.position.z = 450;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    containerRef.current.appendChild(renderer.domElement);

    // Build our boids & bird meshes
    const flocks: Flock[] = [];
    const birds: THREE.Mesh[] = [];

    for (let i = 0; i < 200; i++) {
      // 1) Flock object
      const flock = new Flock();
      flock.position.set(
        Math.random() * 400 - 200,
        Math.random() * 400 - 200,
        Math.random() * 400 - 200
      );
      flock.velocity.set(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1
      );
      flock.setAvoidWalls(true);
      flock.setWorldSize(500, 500, 400);
      flocks.push(flock);

      // 2) Bird geometry + mesh
      const geometry = createBirdBufferGeometry();
      const material = new THREE.MeshBasicMaterial({
        color: Math.random() * 0xffffff,
        side: THREE.DoubleSide,
      });
      const bird = new THREE.Mesh(geometry, material);

      // Store a "phase" on the mesh for wing flapping
      (bird as any).phase = Math.random() * Math.PI * 2;
      scene.add(bird);
      birds.push(bird);
    }

    // Mouse repulsion
    const halfX = window.innerWidth / 2;
    const halfY = window.innerHeight / 2;

    const onMouseMove = (e: MouseEvent) => {
      // Turn 2D mouse coords into a 3D vector around z=0
      const vector = new THREE.Vector3(e.clientX - halfX, -e.clientY + halfY, 0);
      flocks.forEach((f) => {
        // Repel each boid from the mouse
        vector.z = f.position.z;
        f.repulse(vector);
      });
    };
    window.addEventListener('mousemove', onMouseMove);

    // Resize
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate);

      for (let i = 0; i < birds.length; i++) {
        const flock = flocks[i];
        const bird = birds[i];

        // 1) Update boid physics
        flock.run(flocks);

        // 2) Sync bird mesh position & rotation
        bird.position.copy(flock.position);
        const speed = flock.velocity.length();
        bird.rotation.y = Math.atan2(-flock.velocity.z, flock.velocity.x);
        bird.rotation.z = Math.asin(flock.velocity.y / speed);

        // 3) Wing flap
        (bird as any).phase += (Math.max(0, bird.rotation.z) + 0.1);
        const flapY = Math.sin((bird as any).phase) * 5;

        // Update the geometry's “wing” vertices #4 & #5
        const geom = bird.geometry as THREE.BufferGeometry;
        const posAttr = geom.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setY(WING_L_INDEX, flapY);
        posAttr.setY(WING_R_INDEX, flapY);
        posAttr.needsUpdate = true;

        // Optional: color shift based on z
        const mat = bird.material as THREE.MeshBasicMaterial;
        const shade = (500 - bird.position.z) / 1000; // simple grayscale
        mat.color.setScalar(shade);
      }

      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none', // so clicks pass through to your form
        zIndex: 1,
      }}
    />
  );
};
