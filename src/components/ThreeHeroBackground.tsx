"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, MeshWobbleMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Hexagon({ position, scale, rotation, color = "#1a1a1a" }: any) {
    const meshRef = useRef<THREE.Mesh>(null!);

    const shape = useMemo(() => {
        const s = new THREE.Shape();
        const sides = 6;
        const radius = 1;
        for (let i = 0; i <= sides; i++) {
            const angle = (i / sides) * Math.PI * 2;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;
            if (i === 0) s.moveTo(x, y);
            else s.lineTo(x, y);
        }
        return s;
    }, []);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.position.y += Math.sin(t + position[0]) * 0.002;
    });

    return (
        <mesh ref={meshRef} position={position} scale={scale} rotation={rotation}>
            <shapeGeometry args={[shape]} />
            <meshBasicMaterial
                color={color}
                transparent
                opacity={0.3}
                side={THREE.DoubleSide}
            />
        </mesh>
    );
}

function Square({ position, scale, rotation, color = "#1a1a1a" }: any) {
    const meshRef = useRef<THREE.Mesh>(null!);

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        meshRef.current.position.y += Math.cos(t + position[0]) * 0.002;
    });

    return (
        <mesh ref={meshRef} position={position} scale={scale} rotation={rotation}>
            <planeGeometry args={[1, 1]} />
            <meshBasicMaterial
                color={color}
                transparent
                opacity={0.2}
                side={THREE.DoubleSide}
            />
        </mesh>
    );
}

function CircleCluster({ position, count = 10 }: any) {
    const groupRef = useRef<THREE.Group>(null!);

    const points = useMemo(() => {
        const p = [];
        for (let i = 0; i < count; i++) {
            p.push({
                pos: [
                    (Math.random() - 0.5) * 1.5,
                    (Math.random() - 0.5) * 1.5,
                    (Math.random() - 0.5) * 0.5
                ],
                scale: Math.random() * 0.1 + 0.05
            });
        }
        return p;
    }, [count]);

    return (
        <group ref={groupRef} position={position}>
            {points.map((p, i) => (
                <mesh key={i} position={p.pos as any} scale={p.scale}>
                    <circleGeometry args={[1, 16]} />
                    <meshBasicMaterial color="#333" transparent opacity={0.4} />
                </mesh>
            ))}
        </group>
    );
}

function GeometricField() {
    const shapes = useMemo(() => {
        const s = [];
        // Add Hexagons
        for (let i = 0; i < 40; i++) {
            s.push(
                <Hexagon
                    key={`hex-${i}`}
                    position={[
                        (Math.random() - 0.5) * 25,
                        (Math.random() - 0.5) * 15,
                        (Math.random() - 1) * 10
                    ]}
                    scale={Math.random() * 1.5 + 0.5}
                    rotation={[0, 0, Math.random() * Math.PI]}
                    color={Math.random() > 0.8 ? "#222" : "#111"}
                />
            );
        }
        // Add Squares
        for (let i = 0; i < 20; i++) {
            s.push(
                <Square
                    key={`sq-${i}`}
                    position={[
                        (Math.random() - 0.5) * 30,
                        (Math.random() - 0.5) * 20,
                        (Math.random() - 1) * 15
                    ]}
                    scale={Math.random() * 2 + 0.5}
                    rotation={[0, 0, Math.random() * Math.PI]}
                />
            );
        }
        // Add Clusters
        for (let i = 0; i < 15; i++) {
            s.push(
                <CircleCluster
                    key={`cluster-${i}`}
                    position={[
                        (Math.random() - 0.5) * 25,
                        (Math.random() - 0.5) * 15,
                        (Math.random() - 5) * 5
                    ]}
                />
            );
        }
        return s;
    }, []);

    return <>{shapes}</>;
}

function Rig() {
    const { camera, mouse } = useThree();
    const vec = new THREE.Vector3();

    useFrame(() => {
        camera.position.lerp(vec.set(mouse.x * 2, mouse.y * 2, 12), 0.05);
        camera.lookAt(0, 0, 0);
    });

    return null;
}

export default function ThreeHeroBackground() {
    return (
        <div className="absolute inset-0 z-0 bg-[#0a0a0b]">
            <Canvas
                camera={{ position: [0, 0, 12], fov: 60 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
            >
                <color attach="background" args={['#0a0a0b']} />

                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} color="#3b82f6" />

                <GeometricField />

                <Rig />

                <EffectComposer enableNormalPass>
                    <Bloom
                        luminanceThreshold={0.2}
                        mipmapBlur
                        intensity={0.5}
                        radius={0.3}
                    />
                </EffectComposer>
            </Canvas>
        </div>
    );
}
