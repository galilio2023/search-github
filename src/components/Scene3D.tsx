import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';

function Particles({ color = "#a855f7", density = 2000, speed = 1 }: { color?: string, density?: number, speed?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const materialRef = useRef<any>(null!);
  const scrollY = useRef(0);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      const theta = 2 * Math.PI * Math.random();
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 15 * Math.pow(Math.random(), 1/3);
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    return pos;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (materialRef.current) {
      gsap.to(materialRef.current.color, {
        r: new THREE.Color(color).r,
        g: new THREE.Color(color).g,
        b: new THREE.Color(color).b,
        duration: 1.5,
        ease: "power2.inOut"
      });
    }
  }, [color]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime() * (0.05 * speed);
    
    // Base rotation
    ref.current.rotation.y = t;
    
    // Parallax: Particles move slightly with scroll
    const targetY = -scrollY.current * 0.005;
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, 0.05);
    
    // Mouse follow
    const mouseX = state.mouse.x * 0.2;
    const mouseY = state.mouse.y * 0.2;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, mouseX, 0.1);
  });

  return (
    <Points ref={ref} positions={positions.slice(0, density * 3)} stride={3} frustumCulled={false}>
      <PointMaterial
        ref={materialRef}
        transparent
        color={color}
        size={0.05}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.4}
      />
    </Points>
  );
}

const Scene3D = ({ accentColor, density, speed }: { accentColor?: string, density?: number, speed?: number }) => {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <color attach="background" args={['#05020a']} />
        <ambientLight intensity={0.5} />
        <Particles color={accentColor} density={density} speed={speed} />
        <Float speed={2 * (speed || 1)} rotationIntensity={0.5} floatIntensity={0.5}>
          <mesh position={[5, 2, -10]}>
            <icosahedronGeometry args={[3, 1]} />
            <meshBasicMaterial color={accentColor || "#a855f7"} transparent opacity={0.03} wireframe />
          </mesh>
        </Float>
      </Canvas>
    </div>
  );
};

export default Scene3D;
