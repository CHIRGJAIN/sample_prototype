"use client"

import { useRef, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment } from "@react-three/drei"
import { Button } from "@/components/ui/button"
import { ArrowRight, Maximize2 } from "lucide-react"
import type * as THREE from "three"

function JewelryModel() {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
    }
  })

  return (
    <group>
      {/* Main ring/necklace representation */}
      <mesh
        ref={meshRef}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <torusGeometry args={[1, 0.15, 16, 100]} />
        <meshStandardMaterial color="#B48E60" metalness={0.9} roughness={0.1} envMapIntensity={1.5} />
      </mesh>

      {/* Gemstone */}
      <mesh position={[0, 0, 1]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial
          color="#4A90E2"
          metalness={0.1}
          roughness={0.05}
          transparent
          opacity={0.9}
          envMapIntensity={2}
        />
      </mesh>

      {/* Sparkle particles */}
      {[...Array(20)].map((_, i) => (
        <mesh
          key={i}
          position={[
            Math.sin((i / 20) * Math.PI * 2) * 2,
            Math.cos((i / 20) * Math.PI * 2) * 0.5,
            Math.cos((i / 20) * Math.PI * 2) * 2,
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshBasicMaterial color="#FFD700" />
        </mesh>
      ))}
    </group>
  )
}

export function Hero3D() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-secondary to-background">
      {/* 3D Canvas */}
      <div className="absolute inset-0 w-full h-full">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          <JewelryModel />
          <Environment preset="sunset" />
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.5}
          />
        </Canvas>
      </div>

      {/* Content Overlay */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-balance">
            Timeless Elegance,
            <br />
            <span className="italic">Crafted for You</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            Discover our curated collection of luxury jewelry, where each piece tells a story of artistry, passion, and
            unparalleled craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground group">
              Explore Collection
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setIsFullscreen(!isFullscreen)}>
              <Maximize2 className="mr-2 h-4 w-4" />
              View in 3D
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-foreground/20 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-foreground/40 rounded-full" />
        </div>
      </div>
    </section>
  )
}
