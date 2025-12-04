"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";

function GlassShape({ position, geometry, color, scale }: any) {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (mesh.current) {
            mesh.current.rotation.x = state.clock.getElapsedTime() * 0.2;
            mesh.current.rotation.y = state.clock.getElapsedTime() * 0.1;
        }
    });

    return (
        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
            <mesh ref={mesh} position={position} scale={scale}>
                {geometry}
                <MeshTransmissionMaterial
                    backside
                    samples={4}
                    thickness={2}
                    chromaticAberration={0.2}
                    anisotropy={0.1}
                    distortion={0.1}
                    distortionScale={0.1}
                    temporalDistortion={0.1}
                    color={color}
                    roughness={0.2}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    );
}

export function FloatingShapes() {
    return (
        <group>
            {/* Main Torus - Yellow/Gold */}
            <GlassShape
                position={[3, 0, -3]}
                scale={2.5}
                geometry={<torusGeometry args={[1, 0.4, 32, 100]} />}
                color="#fbbf24" // Bright yellow
            />

            {/* Floating Sphere - Amber */}
            <GlassShape
                position={[-4, 2, -5]}
                scale={1.8}
                geometry={<sphereGeometry args={[1, 32, 32]} />}
                color="#f59e0b" // Amber
            />

            {/* Icosahedron - Orange-yellow */}
            <GlassShape
                position={[-3, -2, -3]}
                scale={1.5}
                geometry={<icosahedronGeometry args={[1, 0]} />}
                color="#d97706" // Dark amber
            />

            {/* Additional accent shape - Light yellow */}
            <GlassShape
                position={[4, 3, -6]}
                scale={1.2}
                geometry={<octahedronGeometry args={[1, 0]} />}
                color="#fcd34d" // Light yellow
            />

            {/* Extra torus for depth - Gold */}
            <GlassShape
                position={[-2, -3, -4]}
                scale={1.3}
                geometry={<torusGeometry args={[0.8, 0.3, 24, 80]} />}
                color="#fde68a" // Pale yellow
            />
        </group>
    );
}
