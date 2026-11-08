import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function SculptureCore({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const { mouse } = useThree();

  // Icosahedron geometry for the core — organic yet precise
  const coreGeo = useMemo(() => {
    const geo = new THREE.IcosahedronGeometry(1.4, 4);
    const pos = geo.attributes.position;
    const v = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      const noise = (Math.sin(v.x * 3) * Math.cos(v.y * 3) + Math.sin(v.z * 4)) * 0.08;
      v.normalize().multiplyScalar(1.4 + noise);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Wireframe outer shell
  const wireGeo = useMemo(() => new THREE.IcosahedronGeometry(2.2, 1), []);
  const wireMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color: 0xa6b6a0,
        wireframe: true,
        transparent: true,
        opacity: 0.08,
      }),
    [],
  );

  // Particle ring
  const particleGeo = useMemo(() => {
    const count = 400;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const radius = 3 + Math.random() * 0.6;
      const height = (Math.random() - 0.5) * 1.2;
      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // Cursor-responsive rotation
      const targetY = mouse.x * 0.4;
      const targetX = -mouse.y * 0.3;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.03;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.03;

      // Scroll-linked transformation — slight tilt and scale
      const sp = scrollRef.current;
      groupRef.current.position.y = -sp * 1.5;
      groupRef.current.rotation.z = sp * 0.3;
      const scale = 1 - sp * 0.15;
      groupRef.current.scale.set(scale, scale, scale);
    }

    if (innerRef.current) {
      innerRef.current.rotation.y += delta * 0.08;
      innerRef.current.rotation.x += delta * 0.03;
    }

    if (wireRef.current) {
      wireRef.current.rotation.y -= delta * 0.05;
      wireRef.current.rotation.z += delta * 0.02;
    }

    // Particles drift
    if (particleGeo) {
      particleGeo.rotateY(delta * 0.02);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Core translucent metallic mesh */}
      <mesh ref={innerRef} geometry={coreGeo}>
        <meshPhysicalMaterial
          color="#17191A"
          metalness={0.85}
          roughness={0.25}
          transmission={0.35}
          thickness={0.6}
          transparent
          opacity={0.9}
          envMapIntensity={1.2}
          clearcoat={0.4}
          clearcoatRoughness={0.3}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh scale={0.5}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#222526" transparent opacity={0.6} />
      </mesh>

      {/* Wireframe outer shell */}
      <mesh ref={wireRef} geometry={wireGeo} material={wireMat} />

      {/* Particle ring */}
      <points geometry={particleGeo}>
        <pointsMaterial
          color="#A6B6A0"
          size={0.02}
          transparent
          opacity={0.5}
          sizeAttenuation
        />
      </points>

      {/* Secondary ring of fine particles */}
      <points position={[0, 0.3, 0]}>
        <torusGeometry args={[2.6, 0.005, 8, 128]} />
        <meshBasicMaterial color="#8295A8" transparent opacity={0.3} />
      </points>
    </group>
  );
}

function Scene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#E8E6DF" />
      <directionalLight position={[-5, -3, -5]} intensity={0.3} color="#A6B6A0" />
      <pointLight position={[0, 2, 3]} intensity={0.5} color="#8295A8" distance={8} />

      <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.4}>
        <SculptureCore scrollRef={scrollRef} />
      </Float>

      <ContactShadows
        position={[0, -2.5, 0]}
        opacity={0.3}
        scale={10}
        blur={3}
        far={5}
        color="#000"
      />

      <Environment preset="warehouse" />
    </>
  );
}

export function Sculpture({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.5]}
    >
      <Scene scrollRef={scrollRef} />
    </Canvas>
  );
}

export function SculptureFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative">
        <div className="h-48 w-48 rounded-full border border-sage/20 animate-spin-slow" />
        <div className="absolute inset-8 rounded-full border border-steel/20" />
        <div className="absolute inset-16 rounded-full bg-graphite/40" />
      </div>
    </div>
  );
}
