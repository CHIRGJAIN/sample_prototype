"use client"

import { useRef, useState, Suspense } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { Maximize2, RotateCw, Camera, Sparkles } from "lucide-react"
import type * as THREE from "three"

interface JewelryModel3DProps {
  productType?: "ring" | "necklace" | "earring"
}

function JewelryModel3D({ productType = "ring" }: JewelryModel3DProps) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      // Subtle floating animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05

      // Gentle rotation when not being controlled
      if (!hovered) {
        meshRef.current.rotation.y += 0.003
      }
    }
  })

  return (
    <group ref={meshRef} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      {productType === "ring" && (
        <>
          {/* Ring band */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.8, 0.08, 32, 100]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.95} roughness={0.05} envMapIntensity={2} />
          </mesh>

          {/* Center diamond */}
          <mesh position={[0, 0.3, 0]}>
            <octahedronGeometry args={[0.15, 0]} />
            <meshPhysicalMaterial
              color="#E8F4F8"
              metalness={0}
              roughness={0}
              transmission={0.95}
              thickness={0.5}
              envMapIntensity={3}
              clearcoat={1}
              clearcoatRoughness={0}
            />
          </mesh>

          {/* Side accent stones */}
          {[-0.3, 0.3].map((x, i) => (
            <mesh key={i} position={[x, 0.1, 0.7]} scale={0.5}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshPhysicalMaterial
                color="#E8F4F8"
                metalness={0}
                roughness={0}
                transmission={0.9}
                envMapIntensity={2}
              />
            </mesh>
          ))}
        </>
      )}

      {productType === "necklace" && (
        <>
          {/* Chain */}
          <mesh>
            <torusGeometry args={[1.2, 0.03, 16, 100]} />
            <meshStandardMaterial color="#D4AF37" metalness={0.9} roughness={0.1} envMapIntensity={1.5} />
          </mesh>

          {/* Pendant */}
          <mesh position={[0, -0.5, 0]}>
            <sphereGeometry args={[0.2, 32, 32]} />
            <meshPhysicalMaterial
              color="#4A90E2"
              metalness={0.1}
              roughness={0.05}
              transmission={0.9}
              thickness={0.5}
              envMapIntensity={3}
            />
          </mesh>
        </>
      )}

      {/* Sparkle particles */}
      {[...Array(15)].map((_, i) => {
        const angle = (i / 15) * Math.PI * 2
        const radius = 1.5
        return (
          <mesh key={i} position={[Math.cos(angle) * radius, Math.sin(angle * 2) * 0.3, Math.sin(angle) * radius]}>
            <sphereGeometry args={[0.015, 8, 8]} />
            <meshBasicMaterial color="#FFD700" transparent opacity={0.6} />
          </mesh>
        )
      })}
    </group>
  )
}

interface ProductViewer3DProps {
  productType?: "ring" | "necklace" | "earring"
  onARClick?: () => void
}

export function ProductViewer3D({ productType = "ring", onARClick }: ProductViewer3DProps) {
  const [autoRotate, setAutoRotate] = useState(true)
  const [showSparkles, setShowSparkles] = useState(true)

  return (
    <div className="relative w-full h-full min-h-[400px] lg:min-h-[600px] bg-gradient-to-br from-secondary via-background to-secondary rounded-lg overflow-hidden">
      {/* 3D Canvas */}
      <Canvas shadows>
        <PerspectiveCamera makeDefault position={[0, 0, 4]} />

        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} castShadow />
        <spotLight position={[-5, 5, -5]} angle={0.3} penumbra={1} intensity={1} />
        <pointLight position={[0, 2, 0]} intensity={0.5} />

        <Suspense fallback={null}>
          <JewelryModel3D productType={productType} />
          <ContactShadows position={[0, -1, 0]} opacity={0.3} scale={10} blur={2} far={4} />
          <Environment preset="studio" />
        </Suspense>

        <OrbitControls
          autoRotate={autoRotate}
          autoRotateSpeed={1}
          enableZoom={true}
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>

      {/* Control Buttons */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button
          size="icon"
          variant="secondary"
          className="bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={() => setAutoRotate(!autoRotate)}
          title={autoRotate ? "Stop rotation" : "Auto rotate"}
        >
          <RotateCw className={`h-4 w-4 ${autoRotate ? "animate-spin" : ""}`} />
        </Button>

        <Button
          size="icon"
          variant="secondary"
          className="bg-background/80 backdrop-blur-sm hover:bg-background"
          onClick={() => setShowSparkles(!showSparkles)}
          title="Toggle sparkles"
        >
          <Sparkles className="h-4 w-4" />
        </Button>

        <Button
          size="icon"
          variant="secondary"
          className="bg-background/80 backdrop-blur-sm hover:bg-background"
          title="Fullscreen"
        >
          <Maximize2 className="h-4 w-4" />
        </Button>
      </div>

      {/* AR Button */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
        <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg" onClick={onARClick}>
          <Camera className="mr-2 h-5 w-5" />
          Try in AR
        </Button>
      </div>

      {/* Instructions */}
      <div className="absolute bottom-4 left-4 text-xs text-muted-foreground bg-background/80 backdrop-blur-sm px-3 py-2 rounded-md">
        <p className="hidden sm:block">Drag to rotate • Scroll to zoom</p>
        <p className="sm:hidden">Pinch to zoom • Drag to rotate</p>
      </div>
    </div>
  )
}
