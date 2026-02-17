import { useRef, useMemo, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Float } from '@react-three/drei';
import { Points as PointsType } from 'three/src/objects/Points.js';
import { Color } from 'three/src/math/Color.js';
import { MathUtils } from 'three/src/math/MathUtils.js';
import { AdditiveBlending } from 'three/src/constants.js';
import gsap from 'gsap';

interface ParticlesProps {
    color?: string;
    density?: number;
    speed?: number;
}

function Particles({ color = "#a855f7", density = 2000, speed = 1 }: ParticlesProps) {
    const ref = useRef<PointsType>(null!);
    const materialRef = useRef<any>(null!);
    const scrollY = useRef(0);

    // Memoize positions based on density.
    // When density changes, a fresh Float32Array is created.
    const positions = useMemo(() => {
        const count = Math.min(density, 10000); // Safety limit
        const pos = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            const theta = 2 * Math.PI * Math.random();
            const phi = Math.acos(2 * Math.random() - 1);
            const r = 15 * Math.pow(Math.random(), 1/3);
            pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            pos[i * 3 + 2] = r * Math.cos(phi);
        }
        return pos;
    }, [density]);

    // Handle scroll tracking
    useEffect(() => {
        const handleScroll = () => {
            scrollY.current = window.scrollY;
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Animate color changes using GSAP
    useEffect(() => {
        if (materialRef.current) {
            const targetColor = new Color(color);
            gsap.to(materialRef.current.color, {
                r: targetColor.r,
                g: targetColor.g,
                b: targetColor.b,
                duration: 1.5,
                ease: "power2.inOut"
            });
        }
    }, [color]);

    useFrame((state) => {
        if (!ref.current) return;

        const t = state.clock.getElapsedTime() * (0.05 * speed);

        // Rotation animation
        ref.current.rotation.y = t;

        // Parallax scroll effect
        const targetY = -scrollY.current * 0.005;
        ref.current.position.y = MathUtils.lerp(ref.current.position.y, targetY, 0.05);

        // Mouse interaction
        const mouseX = state.mouse.x * 0.2;
        ref.current.position.x = MathUtils.lerp(ref.current.position.x, mouseX, 0.1);
    });

    return (
        /* The key prop is critical here. By including density in the key,
           React Three Fiber will completely destroy the old Points object
           and create a new one when the density changes, preventing
           the WebGL "Resizing buffer" error.
        */
        <Points
            key={`particles-layer-${density}`}
            ref={ref}
            positions={positions}
            stride={3}
            frustumCulled={false}
        >
            <PointMaterial
                ref={materialRef}
                transparent
                color={color}
                size={0.05}
                sizeAttenuation={true}
                depthWrite={false}
                blending={AdditiveBlending}
                opacity={0.4}
            />
        </Points>
    );
}

interface Scene3DProps {
    accentColor?: string;
    density?: number;
    speed?: number;
}

const Scene3D = ({ accentColor = "#a855f7", density = 2000, speed = 1 }: Scene3DProps) => {
    return (
        <div className="fixed inset-0 -z-10 pointer-events-none">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                gl={{ antialias: true, alpha: true }}
            >
                <Suspense fallback={null}>
                    <color attach="background" args={['#05020a']} />
                    <ambientLight intensity={0.5} />

                    <Particles color={accentColor} density={density} speed={speed} />

                    <Float
                        speed={2 * speed}
                        rotationIntensity={0.5}
                        floatIntensity={0.5}
                    >
                        <mesh position={[5, 2, -10]}>
                            <icosahedronGeometry args={[3, 1]} />
                            <meshBasicMaterial
                                color={accentColor}
                                transparent
                                opacity={0.03}
                                wireframe
                            />
                        </mesh>
                    </Float>
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Scene3D;