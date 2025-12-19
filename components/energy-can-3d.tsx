"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Text } from "@react-three/drei"
import { Suspense, useRef } from "react"
import type * as THREE from "three"

function EnergyCan() {
  const canRef = useRef<THREE.Group>(null)

  return (
    <group ref={canRef}>
      {/* Main Can Body */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 0.95, 4.5, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Top Rim */}
      <mesh position={[0, 2.25, 0]} castShadow>
        <cylinderGeometry args={[1.05, 1, 0.15, 32]} />
        <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
      </mesh>

      {/* Bottom Rim */}
      <mesh position={[0, -2.25, 0]} castShadow>
        <cylinderGeometry args={[0.95, 1, 0.15, 32]} />
        <meshStandardMaterial color="#c0c0c0" metalness={1} roughness={0.2} />
      </mesh>

      {/* Green Accent Band - Top */}
      <mesh position={[0, 1.8, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.3, 32]} />
        <meshStandardMaterial color="#2ecc71" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Green Accent Band - Bottom */}
      <mesh position={[0, -1.8, 0]}>
        <cylinderGeometry args={[0.96, 0.96, 0.3, 32]} />
        <meshStandardMaterial color="#2ecc71" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* KEY Logo/Brand Name */}
      <Text
        position={[0, 1.2, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.5}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
        fontWeight={700}
      >
        KEY
      </Text>

      {/* Tagline */}
      <Text
        position={[0, 0.7, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.12}
        color="#2ecc71"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
      >
        KETONE ENERGY DRINK
      </Text>

      {/* Flavor Name */}
      <Text
        position={[0, 0.2, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.35}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
        fontWeight={600}
      >
        GINGER
      </Text>

      <Text
        position={[0, -0.2, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.35}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
        fontWeight={600}
      >
        LIME
      </Text>

      {/* Key Ingredients - Front */}
      <Text
        position={[0, -0.9, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.1}
        color="#2ecc71"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        11.5g AVELA™ PRE-KETONES
      </Text>

      <Text
        position={[0, -1.15, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.09}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
      >
        80mg Natural Caffeine
      </Text>

      <Text
        position={[0, -1.35, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.09}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
      >
        L-Theanine • Sugar Free
      </Text>

      {/* Side Label - Nutrition Facts */}
      <Text
        position={[-1.02, 0.8, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.08}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        NUTRITION FACTS
      </Text>

      <Text
        position={[-1.02, 0.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        fontSize={0.07}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        font="/fonts/GeistMono-Regular.ttf"
        lineHeight={1.4}
      >
        {"Calories: 20\nTotal Carbs: 4g\nProtein: 0g\nSodium: 40mg"}
      </Text>

      {/* Side Label - Ingredients List */}
      <Text
        position={[1.02, 0.6, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.08}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        INGREDIENTS
      </Text>

      <Text
        position={[1.02, 0, 0]}
        rotation={[0, -Math.PI / 2, 0]}
        fontSize={0.06}
        color="#cccccc"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
        maxWidth={3}
        textAlign="center"
        lineHeight={1.3}
      >
        {
          "Carbonated Water,\nAvela™ Pre-Ketones (R-1,3-\nButanediol), Natural Flavors,\nGreen Tea Extract (Caffeine),\nL-Theanine, Citric Acid,\nStevia Leaf Extract"
        }
      </Text>

      {/* Back Label - Benefits */}
      <Text
        position={[0, 0.9, -1.02]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.09}
        color="#2ecc71"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Bold.ttf"
      >
        BENEFITS
      </Text>

      <Text
        position={[0, 0.3, -1.02]}
        rotation={[0, Math.PI, 0]}
        fontSize={0.075}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
        maxWidth={1.8}
        textAlign="center"
        lineHeight={1.5}
      >
        {"• Long-Lasting Energy\n• Mental Clarity\n• No Sugar Crash\n• No Jitters\n• 100% Natural"}
      </Text>

      {/* Bottom Label - Volume */}
      <Text
        position={[0, -1.7, 1.02]}
        rotation={[0, 0, 0]}
        fontSize={0.09}
        color="#aaaaaa"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Geist-Regular.ttf"
      >
        12 FL OZ (355mL)
      </Text>
    </group>
  )
}

export function EnergyCan3D() {
  return (
    <div className="w-full flex flex-col items-center gap-4">
      <div className="w-full h-[600px] bg-gradient-to-b from-background to-secondary/20 rounded-xl overflow-hidden">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }} shadows>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
            <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={0.5} />
            <pointLight position={[0, 5, 5]} intensity={0.5} color="#2ecc71" />

            <EnergyCan />

            <Environment preset="studio" />
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={2}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 1.5}
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="text-center py-2">
        <p className="text-sm text-muted-foreground">Drag to rotate • Auto-rotating 3D view</p>
      </div>
    </div>
  )
}
