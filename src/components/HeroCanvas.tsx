import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ErrorBoundaryState {
  hasError: boolean
}

class CanvasErrorBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function NeuralSphere({ reducedMotion, isCompact }: { reducedMotion: boolean; isCompact: boolean }) {
  const groupRef = useRef<THREE.Group>(null)
  const ringRef = useRef<THREE.Mesh>(null)
  const ringTwoRef = useRef<THREE.Mesh>(null)
  const particlesRef = useRef<THREE.Points>(null)

  const nodeCount = isCompact ? 72 : 128
  const particleCount = isCompact ? 180 : 360

  const { nodePositions, linePositions, particlePositions, particleColors } = useMemo(() => {
    const nodes: THREE.Vector3[] = []
    const radius = 1.85
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2
      const r = Math.sqrt(Math.max(0, 1 - y * y))
      const theta = goldenAngle * i
      nodes.push(
        new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
      )
    }

    const nodePos = new Float32Array(nodeCount * 3)
    nodes.forEach((v, idx) => {
      nodePos[idx * 3] = v.x
      nodePos[idx * 3 + 1] = v.y
      nodePos[idx * 3 + 2] = v.z
    })

    const lineCoords: number[] = []
    const threshold = isCompact ? 0.98 : 0.86
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (nodes[i].distanceTo(nodes[j]) < threshold) {
          lineCoords.push(nodes[i].x, nodes[i].y, nodes[i].z)
          lineCoords.push(nodes[j].x, nodes[j].y, nodes[j].z)
        }
      }
    }

    const pPos = new Float32Array(particleCount * 3)
    const pCol = new Float32Array(particleCount * 3)
    const palette = [
      new THREE.Color('#3B82F6'),
      new THREE.Color('#8B5CF6'),
      new THREE.Color('#22D3EE'),
    ]

    for (let i = 0; i < particleCount; i++) {
      // Deterministic pseudo-random spiral distribution
      const seed = (i + 1) * 12.9898
      const randA = (Math.sin(seed) * 43758.5453) % 1
      const randB = (Math.sin(seed * 1.7) * 23421.631) % 1
      const randC = (Math.sin(seed * 2.3) * 19283.419) % 1
      const u = Math.abs(randA)
      const v = Math.abs(randB)
      const w = Math.abs(randC)

      const dist = 2.4 + u * 2.6
      const theta = v * Math.PI * 2
      const phi = Math.acos(2 * w - 1)

      pPos[i * 3] = dist * Math.sin(phi) * Math.cos(theta)
      pPos[i * 3 + 1] = dist * Math.sin(phi) * Math.sin(theta)
      pPos[i * 3 + 2] = dist * Math.cos(phi)

      const color = palette[i % palette.length]
      pCol[i * 3] = color.r
      pCol[i * 3 + 1] = color.g
      pCol[i * 3 + 2] = color.b
    }

    return {
      nodePositions: nodePos,
      linePositions: new Float32Array(lineCoords),
      particlePositions: pPos,
      particleColors: pCol,
    }
  }, [nodeCount, particleCount, isCompact])

  useFrame((state, delta) => {
    if (reducedMotion) return
    const t = state.clock.getElapsedTime()

    if (groupRef.current) {
      const targetRotY = state.pointer.x * 0.38 + t * 0.12
      const targetRotX = -state.pointer.y * 0.28 + Math.sin(t * 0.25) * 0.08
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, Math.min(1, delta * 3))
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, Math.min(1, delta * 3))
    }

    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.16
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= delta * 0.12
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y -= delta * 0.04
      particlesRef.current.rotation.x = THREE.MathUtils.lerp(
        particlesRef.current.rotation.x,
        state.pointer.y * 0.12,
        Math.min(1, delta * 2)
      )
    }
  })

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[5, 5, 5]} intensity={1.8} color="#3B82F6" />
      <pointLight position={[-5, -4, 4]} intensity={1.4} color="#8B5CF6" />

      <group ref={groupRef}>
        {/* Inner glowing icosahedron wireframe */}
        <mesh>
          <icosahedronGeometry args={[1.18, 2]} />
          <meshBasicMaterial color="#3B82F6" wireframe transparent opacity={0.14} />
        </mesh>

        {/* Core energy sphere */}
        <mesh>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshStandardMaterial
            color="#0B1120"
            emissive="#4F46E5"
            emissiveIntensity={0.65}
            roughness={0.25}
            metalness={0.8}
            transparent
            opacity={0.78}
          />
        </mesh>

        {/* Synaptic connections */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial color="#60A5FA" transparent opacity={0.28} />
        </lineSegments>

        {/* Neural nodes */}
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial color="#22D3EE" size={0.065} sizeAttenuation transparent opacity={0.95} />
        </points>

        {/* Orbital telemetry rings */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.6, 0.35, 0]}>
          <torusGeometry args={[2.35, 0.008, 12, 120]} />
          <meshBasicMaterial color="#3B82F6" transparent opacity={0.45} />
        </mesh>

        <mesh ref={ringTwoRef} rotation={[-Math.PI / 3.2, -0.45, 0]}>
          <torusGeometry args={[2.68, 0.006, 12, 120]} />
          <meshBasicMaterial color="#8B5CF6" transparent opacity={0.35} />
        </mesh>
      </group>

      {/* Ambient interactive particle cloud */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[particlePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[particleColors, 3]} />
        </bufferGeometry>
        <pointsMaterial vertexColors size={0.036} sizeAttenuation transparent opacity={0.72} />
      </points>
    </>
  )
}

function StaticOrbFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center" aria-hidden="true">
      <div className="h-72 w-72 rounded-full bg-gradient-to-br from-blue-500/20 via-violet-500/20 to-cyan-400/20 blur-3xl" />
      <svg
        viewBox="0 0 320 320"
        className="absolute h-72 w-72 opacity-75 sm:h-96 sm:w-96"
        fill="none"
      >
        <circle cx="160" cy="160" r="110" stroke="url(#orbGrad)" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="160" cy="160" r="78" stroke="url(#orbGrad)" strokeWidth="1.2" opacity="0.7" />
        <ellipse cx="160" cy="160" rx="135" ry="48" transform="rotate(-24 160 160)" stroke="#3B82F6" strokeOpacity="0.45" />
        <ellipse cx="160" cy="160" rx="135" ry="48" transform="rotate(28 160 160)" stroke="#8B5CF6" strokeOpacity="0.4" />
        <circle cx="160" cy="160" r="24" fill="url(#orbGrad)" fillOpacity="0.25" />
        <defs>
          <linearGradient id="orbGrad" x1="40" y1="40" x2="280" y2="280">
            <stop stopColor="#3B82F6" />
            <stop offset="0.5" stopColor="#8B5CF6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export function HeroCanvas() {
  const [reducedMotion, setReducedMotion] = useState(false)
  const [isCompact, setIsCompact] = useState(false)

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compactQuery = window.matchMedia('(max-width: 768px)')

    const updateMotion = () => setReducedMotion(motionQuery.matches)
    const updateCompact = () => setIsCompact(compactQuery.matches)

    updateMotion()
    updateCompact()

    motionQuery.addEventListener('change', updateMotion)
    compactQuery.addEventListener('change', updateCompact)

    return () => {
      motionQuery.removeEventListener('change', updateMotion)
      compactQuery.removeEventListener('change', updateCompact)
    }
  }, [])

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <CanvasErrorBoundary fallback={<StaticOrbFallback />}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.2], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          style={{ pointerEvents: 'auto' }}
        >
          <NeuralSphere reducedMotion={reducedMotion} isCompact={isCompact} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  )
}

