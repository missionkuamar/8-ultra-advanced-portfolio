import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useRef, useEffect, useState, useMemo } from 'react'
import * as THREE from 'three'
import { EffectComposer, Bloom, DepthOfField } from '@react-three/postprocessing'
import { KernelSize } from 'postprocessing'
import { Text3D, Float, Sparkles, useTexture } from '@react-three/drei'
import gsap from 'gsap'

// Custom Shader Material for Quantum Particles
const QuantumParticles = ({ count = 5000 }) => {
  const meshRef = useRef()
  const materialRef = useRef()
  
  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)
    const velocities = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      // Spherical distribution with spiral pattern
      const radius = Math.random() * 20 + 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos((Math.random() * 2) - 1)
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
      
      // Quantum colors (cyan, magenta, green)
      const colorChoice = Math.random()
      if (colorChoice < 0.33) {
        colors[i * 3] = 0.0     // R
        colors[i * 3 + 1] = 1.0 // G
        colors[i * 3 + 2] = 1.0 // B
      } else if (colorChoice < 0.66) {
        colors[i * 3] = 1.0     // R
        colors[i * 3 + 1] = 0.0 // G
        colors[i * 3 + 2] = 1.0 // B
      } else {
        colors[i * 3] = 0.0     // R
        colors[i * 3 + 1] = 1.0 // G
        colors[i * 3 + 2] = 0.0 // B
      }
      
      sizes[i] = Math.random() * 0.1 + 0.05
      
      // Random velocity for floating animation
      velocities[i * 3] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.02
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.02
    }
    
    return { positions, colors, sizes, velocities }
  }, [count])
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001
      meshRef.current.rotation.x += 0.0005
      
      // Animate particles
      const positions = meshRef.current.geometry.attributes.position.array
      for (let i = 0; i < count * 3; i += 3) {
        positions[i] += (Math.sin(state.clock.elapsedTime + i) * 0.005)
        positions[i + 1] += (Math.cos(state.clock.elapsedTime + i) * 0.005)
      }
      meshRef.current.geometry.attributes.position.needsUpdate = true
    }
  })
  
  const shaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
      time: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      varying vec3 vColor;
      uniform float time;
      
      void main() {
        vColor = color;
        vec3 pos = position;
        pos.x += sin(time + position.y * 0.5) * 0.3;
        pos.y += cos(time + position.x * 0.5) * 0.3;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = size * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      
      void main() {
        float r = distance(gl_PointCoord, vec2(0.5, 0.5));
        if (r > 0.5) discard;
        float alpha = 1.0 - smoothstep(0.0, 0.5, r);
        gl_FragColor = vec4(vColor, alpha * 0.8);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  })
  
  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particles.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <primitive object={shaderMaterial} ref={materialRef} />
    </points>
  )
}

// Quantum Strings (Connecting lines)
const QuantumStrings = ({ count = 200 }) => {
  const linesRef = useRef()
  
  const lines = useMemo(() => {
    const positions = []
    const colors = []
    
    for (let i = 0; i < count; i++) {
      const radius = Math.random() * 15 + 3
      const segments = 10
      
      for (let j = 0; j <= segments; j++) {
        const t = j / segments
        const angle = t * Math.PI * 2 + Math.random() * 0.5
        
        positions.push(
          radius * Math.cos(angle),
          radius * Math.sin(angle) * Math.sin(t * Math.PI),
          radius * Math.sin(angle) * Math.cos(t * Math.PI)
        )
        
        colors.push(
          0.2 + Math.sin(t * Math.PI) * 0.8,
          0.2 + Math.cos(t * Math.PI) * 0.8,
          1.0
        )
      }
    }
    
    return {
      positions: new Float32Array(positions),
      colors: new Float32Array(colors),
    }
  }, [count])
  
  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={lines.positions.length / 3}
          array={lines.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={lines.colors.length / 3}
          array={lines.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <lineBasicMaterial vertexColors transparent opacity={0.3} linewidth={2} />
    </lineSegments>
  )
}

const QuantumHero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const titleRef = useRef()
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    
    // Animate title
    gsap.from(titleRef.current.querySelectorAll('.char'), {
      y: 100,
      opacity: 0,
      rotateX: 90,
      stagger: 0.05,
      duration: 1.5,
      ease: 'power4.out'
    })
    
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  const title = "DEV MULTIVERSE"
  const subtitle = "QUANTUM DEVELOPER PORTAL"
  
  return (
    <div className="relative h-screen overflow-hidden bg-black">
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 15], fov: 60 }}
        className="absolute inset-0"
      >
        <color attach="background" args={['#000000']} />
        
        {/* Lights */}
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#00ffff" />
        <pointLight position={[-10, -10, 5]} intensity={1} color="#ff00ff" />
        <pointLight position={[0, 10, -10]} intensity={0.5} color="#00ffaa" />
        
        {/* Quantum Elements */}
        <QuantumParticles count={8000} />
        <QuantumStrings count={150} />
        
        {/* Central Quantum Core */}
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[2, 2]} />
          <meshPhysicalMaterial
            color="#00ffff"
            emissive="#00ffff"
            emissiveIntensity={0.5}
            metalness={1}
            roughness={0}
            clearcoat={1}
            clearcoatRoughness={0}
            transmission={0.9}
            thickness={1}
          />
        </mesh>
        
        {/* Orbiting Satellites */}
        {[...Array(6)].map((_, i) => (
          <Float key={i} speed={2 + i * 0.5} rotationIntensity={1} floatIntensity={2}>
            <mesh position={[
              Math.sin(i * Math.PI / 3) * 6,
              Math.cos(i * Math.PI / 3) * 6,
              0
            ]}>
              <octahedronGeometry args={[0.5, 0]} />
              <meshBasicMaterial color={i % 2 === 0 ? "#ff00ff" : "#00ffaa"} />
            </mesh>
          </Float>
        ))}
        
        {/* Post Processing */}
        <EffectComposer multisampling={8}>
          <DepthOfField
            focusDistance={0.02}
            focalLength={0.05}
            bokehScale={3}
          />
          <Bloom
            kernelSize={KernelSize.LARGE}
            luminanceThreshold={0.9}
            luminanceSmoothing={0.025}
            intensity={1.5}
          />
        </EffectComposer>
        
        <Sparkles count={200} speed={0.3} opacity={0.6} color="#ffffff" size={2} />
      </Canvas>
      
      {/* Overlay Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Animated Title */}
        <div ref={titleRef} className="relative mb-8">
          <h1 className="text-8xl md:text-9xl font-bold tracking-tighter">
            {title.split('').map((char, i) => (
              <span
                key={i}
                className="char inline-block"
                style={{
                  background: 'linear-gradient(45deg, #00ffff, #ff00ff, #00ffaa)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textShadow: '0 0 30px currentColor',
                }}
              >
                {char}
              </span>
            ))}
          </h1>
          
          {/* Title Glow Effect */}
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-emerald-500/20 blur-3xl -z-10" />
        </div>
        
        {/* Subtitle with Scanner Effect */}
        <div className="relative mb-12">
          <h2 className="text-2xl md:text-3xl font-mono tracking-widest text-gray-300">
            {subtitle}
            <span className="inline-block w-1 h-8 ml-1 bg-cyan-400 animate-pulse" />
          </h2>
          
          {/* Scanning Line */}
          <div className="absolute -inset-4 overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan" />
          </div>
        </div>
        
        {/* Quantum Stats */}
        <div className="flex gap-12 mb-12">
          {[
            { value: '∞', label: 'Quantum States' },
            { value: '100%', label: 'Code Efficiency' },
            { value: '0ms', label: 'Response Time' },
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <div className="text-4xl font-bold mb-2 text-cyan-300 group-hover:text-cyan-400 transition-colors">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 font-mono tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Enter Portal Button */}
        <button className="group relative px-12 py-4 overflow-hidden rounded-full border border-cyan-500/30 
                         hover:border-cyan-400 transition-all duration-500 hover:scale-105">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 
                        group-hover:from-cyan-500/20 group-hover:via-purple-500/20 group-hover:to-cyan-500/20" />
          <div className="relative flex items-center gap-3">
            <span className="text-lg font-semibold tracking-widest text-white">
              INITIALIZE PORTAL
            </span>
            <div className="relative w-6 h-6">
              <div className="absolute inset-0 rounded-full border-2 border-cyan-400 animate-spin" />
              <div className="absolute inset-1 rounded-full border-2 border-purple-400 animate-spin-reverse" />
            </div>
          </div>
          
          {/* Button Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 
                        blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-500 -z-10" />
        </button>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="relative">
            <div className="w-6 h-10 border-2 border-cyan-400/50 rounded-full overflow-hidden">
              <div className="w-1 h-3 bg-cyan-400 rounded-full mx-auto mt-2 animate-scroll" />
            </div>
            <div className="absolute -inset-2 border border-cyan-400/20 rounded-full animate-ping" />
          </div>
        </div>
      </div>
      
      {/* Matrix Rain Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 h-20 text-green-400 font-mono text-sm opacity-70"
            style={{
              left: `${(i * 5)}%`,
              animation: `matrix-rain ${3 + Math.random() * 5}s linear infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          >
            {Array.from({ length: 10 }).map((_, j) => (
              <div key={j} className="opacity-0 animate-matrix-char">
                {String.fromCharCode(33 + Math.random() * 93)}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default QuantumHero