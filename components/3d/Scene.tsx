"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, PerspectiveCamera } from "@react-three/drei";
import { FloatingShapes } from "./FloatingShapes";
import { Suspense } from "react";

export default function Scene() {
    return (
        <div className="absolute inset-0 -z-10 h-full w-full">
            <Canvas dpr={[1, 2]}>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} fov={50} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                <Suspense fallback={null}>
                    <FloatingShapes />
                    <Environment preset="city" />
                </Suspense>
            </Canvas>
        </div>
    );
}
