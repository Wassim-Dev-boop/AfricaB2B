'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';

function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

function GlobeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 } },
      vertexShader: \`
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vUv = uv;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      \`,
      fragmentShader: \`
        uniform float uTime;
        varying vec2 vUv;
        varying vec3 vNormal;
        void main() {
          vec3 baseColor = vec3(0.04, 0.04, 0.06);
          float gridX = step(0.98, fract(vUv.x * 36.0));
          float gridY = step(0.98, fract(vUv.y * 18.0));
          float grid = max(gridX, gridY) * 0.15;
          float continent = smoothstep(0.3, 0.7, sin(vUv.x * 10.0) * cos(vUv.y * 8.0) * 0.5 + 0.5);
          continent *= smoothstep(0.4, 0.8, vUv.y);
          vec3 continentColor = vec3(0.79, 0.66, 0.29) * 0.2;
          vec3 viewDirection = normalize(cameraPosition - vNormal);
          float fresnel = pow(1.0 - dot(viewDirection, vNormal), 3.0);
          vec3 atmosphereColor = vec3(0.18, 0.8, 0.54) * fresnel * 0.5;
          vec3 finalColor = mix(baseColor, continentColor, continent * 0.3);
          finalColor += vec3(grid);
          finalColor += atmosphereColor;
          gl_FragColor = vec4(finalColor, 1.0);
        }
      \`,
    });
  }, []);

  useFrame((state) => {
    if (material) material.uniforms.uTime.value = state.clock.elapsedTime * 0.1;
    if (meshRef.current) meshRef.current.rotation.y = state.clock.elapsedTime * 0.05;
  });

  return (
    <mesh ref={meshRef} material={material}>
      <sphereGeometry args={[2, 64, 64]} />
    </mesh>
  );
}

function Atmosphere() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.BackSide,
      vertexShader: \`varying vec3 vNormal; void main() { vNormal = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }\`,
      fragmentShader: \`varying vec3 vNormal; void main() { float intensity = pow(0.6 - dot(vNormal, vec3(0, 0, 1.0)), 2.0); vec3 goldColor = vec3(0.79, 0.66, 0.29); vec3 greenColor = vec3(0.18, 0.8, 0.54); vec3 finalColor = mix(goldColor, greenColor, 0.5); gl_FragColor = vec4(finalColor, intensity * 0.4); }\`,
    });
  }, []);
  return (
    <mesh material={material}>
      <sphereGeometry args={[2.3, 64, 64]} />
    </mesh>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    const colors = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const radius = 2.5 + Math.random() * 1.5;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
      const isGold = Math.random() > 0.5;
      colors[i * 3] = isGold ? 0.79 : 0.18;
      colors[i * 3 + 1] = isGold ? 0.66 : 0.8;
      colors[i * 3 + 2] = isGold ? 0.29 : 0.54;
    }
    return [positions, colors];
  }, []);

  useFrame((state) => {
    if (pointsRef.current) pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={200} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color" count={200} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors transparent opacity={0.8} sizeAttenuation />
    </points>
  );
}

const TRADE_ROUTES = [
  { from: [10.18, 36.8], to: [3.4, 6.5], city: 'Lagos' },
  { from: [10.18, 36.8], to: [-17.5, 14.7], city: 'Dakar' },
  { from: [10.18, 36.8], to: [36.8, -1.3], city: 'Nairobi' },
  { from: [10.18, 36.8], to: [-4.0, 5.3], city: 'Abidjan' },
  { from: [10.18, 36.8], to: [-0.2, 5.6], city: 'Accra' },
];

function Scene() {
  const tunisPos = latLonToVector3(36.8, 10.18, 2.02);
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#C9A84C" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#2ECC8A" />
      <GlobeSphere />
      <Atmosphere />
      <Particles />
      <Stars radius={100} depth={50} count={1000} factor={4} saturation={0} fade speed={1} />
      <OrbitControls enableZoom={false} enablePan={false} rotateSpeed={0.3} autoRotate autoRotateSpeed={0.5} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.5} />
    </>
  );
}

export default function AfricaGlobe() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Scene />
      </Canvas>
    </div>
  );
}
