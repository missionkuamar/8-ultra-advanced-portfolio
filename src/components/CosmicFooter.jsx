import { useEffect, useRef } from 'react'
import React from 'react';

import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, Text3D, Float } from '@react-three/drei'
import * as THREE from 'three'
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Code, 
  Cpu,
  Satellite,
  Orbit,
  Globe,
  Zap
} from 'lucide-react'

// Animated Stars
const AnimatedStars = () => {
  const starsRef = useRef()
  
  useFrame((state) => {
    if (starsRef.current) {
      starsRef.current.rotation.x = state.clock.elapsedTime * 0.01
      starsRef.current.rotation.y = state.clock.elapsedTime * 0.005
    }
  })
  
  return (
    <Stars
      ref={starsRef}
      radius={100}
      depth={50}
      count={5000}
      factor={4}
      saturation={0}
      fade
      speed={1}
    />
  )
}

// Nebula Effect
const Nebula = () => {
  const meshRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.02
    }
  })
  
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[30, 32, 32]} />
      <shaderMaterial
        uniforms={{
          time: { value: 0 }
        }}
        vertexShader={`
          varying vec3 vPosition;
          void main() {
            vPosition = position;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform float time;
          varying vec3 vPosition;
          
          void main() {
            float d = length(vPosition);
            float a = 0.5 + 0.5 * sin(d * 0.5 + time);
            vec3 color1 = vec3(0.0, 0.5, 1.0);
            vec3 color2 = vec3(1.0, 0.0, 0.5);
            vec3 color = mix(color1, color2, a);
            gl_FragColor = vec4(color, 0.1 * (1.0 - d/30.0));
          }
        `}
        transparent
        blending={THREE.AdditiveBlending}
        side={THREE.BackSide}
      />
    </mesh>
  )
}

// Floating Satellites
const FloatingSatellites = () => {
  const satellites = useRef([])
  
  useFrame((state) => {
    satellites.current.forEach((sat, i) => {
      if (sat) {
        const angle = state.clock.elapsedTime * (0.5 + i * 0.1)
        const radius = 8 + i * 2
        sat.position.x = Math.cos(angle) * radius
        sat.position.z = Math.sin(angle) * radius
        sat.position.y = Math.sin(angle * 2) * 2
        sat.rotation.x = state.clock.elapsedTime
        sat.rotation.y = state.clock.elapsedTime * 0.5
      }
    })
  })
  
  return (
    <>
      {[...Array(6)].map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={1} floatIntensity={2}>
          <mesh
            ref={el => satellites.current[i] = el}
            position={[Math.cos(i) * 10, 0, Math.sin(i) * 10]}
          >
            <octahedronGeometry args={[0.3, 0]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
              emissive={i % 2 === 0 ? "#00ffff" : "#ff00ff"}
              emissiveIntensity={0.5}
            />
          </mesh>
        </Float>
      ))}
    </>
  )
}

const CosmicFooter = () => {
  const currentYear = new Date().getFullYear()
  const particleCanvasRef = useRef()
  
  useEffect(() => {
    const canvas = particleCanvasRef.current
    const ctx = canvas.getContext('2d')
    
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    
    const particles = []
    const particleCount = 100
    
    // Create particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.5 + 0.2,
        color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
        direction: Math.random() * Math.PI * 2
      })
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw particles
      particles.forEach(p => {
        p.x += Math.cos(p.direction) * p.speed
        p.y += Math.sin(p.direction) * p.speed
        
        // Wrap around edges
        if (p.x < 0) p.x = canvas.width
        if (p.x > canvas.width) p.x = 0
        if (p.y < 0) p.y = canvas.height
        if (p.y > canvas.height) p.y = 0
        
        // Draw particle
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()
        
        // Draw glow
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3)
        gradient.addColorStop(0, p.color)
        gradient.addColorStop(1, 'transparent')
        
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })
      
      requestAnimationFrame(animate)
    }
    
    animate()
    
    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])
  
  const techStack = [
    { name: 'React', icon: <Code />, color: '#61DAFB' },
    { name: 'Three.js', icon: <Globe />, color: '#000000' },
    { name: 'TypeScript', icon: <Cpu />, color: '#3178C6' },
    { name: 'Tailwind', icon: <Zap />, color: '#06B6D4' },
    { name: 'GSAP', icon: <Satellite />, color: '#88CE02' },
    { name: 'WebGL', icon: <Orbit />, color: '#990000' }
  ]
  
  const socialLinks = [
    { icon: <Github />, url: 'https://github.com', label: 'GitHub' },
    { icon: <Linkedin />, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: <Twitter />, url: 'https://twitter.com', label: 'Twitter' }
  ]
  
  return (
    <footer className="relative bg-black overflow-hidden">
      {/* 3D Space Background */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
          <color attach="background" args={['#000000']} />
          <ambientLight intensity={0.1} />
          <pointLight position={[10, 10, 10]} intensity={0.5} color="#00ffff" />
          <pointLight position={[-10, -10, 5]} intensity={0.3} color="#ff00ff" />
          
          <AnimatedStars />
          <Nebula />
          <FloatingSatellites />
          
          {/* Central Planet */}
          <mesh position={[0, -5, 0]}>
            <sphereGeometry args={[3, 32, 32]} />
            <meshPhysicalMaterial
              color="#00ffff"
              emissive="#00ffff"
              emissiveIntensity={0.2}
              metalness={0.8}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0}
            />
          </mesh>
          
          {/* Ring */}
          <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -5, 0]}>
            <ringGeometry args={[4, 5, 64]} />
            <meshBasicMaterial
              color="#ff00ff"
              transparent
              opacity={0.3}
              side={THREE.DoubleSide}
            />
          </mesh>
          
          <fog attach="fog" args={['#000000', 10, 50]} />
        </Canvas>
        
        {/* Canvas Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
      </div>
      
      {/* Particle Canvas */}
      <canvas
        ref={particleCanvasRef}
        className="absolute inset-0 w-full h-full opacity-30"
      />
      
      {/* Main Content */}
      <div className="relative z-10 py-32 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-4 mb-6">
              <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              <span className="text-cyan-300 font-mono tracking-widest text-sm">
                COSMIC CONNECTION TERMINAL
              </span>
              <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
            </div>
            
            <h2 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
              <span className="text-white">EXPLORE THE</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400">
                DIGITAL COSMOS
              </span>
            </h2>
          </div>
          
          {/* Tech Stack */}
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-center mb-12 text-gray-300">
              QUANTUM TECHNOLOGY STACK
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {techStack.map((tech, index) => (
                <div
                  key={index}
                  className="group relative"
                >
                  <div className="aspect-square rounded-2xl border-2 border-gray-800/50 
                                bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-sm 
                                flex flex-col items-center justify-center p-8 
                                transition-all duration-500 group-hover:scale-110">
                    <div className="mb-4" style={{ color: tech.color }}>
                      {React.cloneElement(tech.icon, { size: 40 })}
                    </div>
                    <div className="text-xl font-bold tracking-widest" style={{ color: tech.color }}>
                      {tech.name}
                    </div>
                  </div>
                  
                  {/* Hover Effect */}
                  <div className="absolute -inset-4 rounded-2xl opacity-0 group-hover:opacity-100 
                                transition-all duration-500 pointer-events-none -z-10">
                    <div 
                      className="absolute inset-0 rounded-2xl blur-xl"
                      style={{ backgroundColor: tech.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Social & Links */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-cyan-300 mb-6">QUANTUM CHANNELS</h4>
              <div className="space-y-4">
                {[
                  { label: 'Primary Transmission', value: 'hello@quantum.dev' },
                  { label: 'Neural Network', value: 'connect@neural.net' },
                  { label: 'Emergency Beacon', value: 'urgent@signal.space' }
                ].map((item, i) => (
                  <div key={i} className="group">
                    <div className="text-sm text-gray-400 mb-1">{item.label}</div>
                    <div className="text-lg font-mono text-gray-300 group-hover:text-cyan-400 
                                  transition-colors duration-300">
                      {item.value}
                    </div>
                    <div className="h-0.5 bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 
                                  group-hover:via-cyan-500 transition-all duration-300" />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Social Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-purple-300 mb-6">INTERSTELLAR NETWORK</h4>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, i) => (
                  <a
                    key={i}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative"
                  >
                    <div className="p-4 rounded-2xl border-2 border-gray-800/50 
                                  bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-sm 
                                  transition-all duration-500 group-hover:scale-110">
                      {React.cloneElement(social.icon, { 
                        size: 24,
                        className: 'text-gray-400 group-hover:text-white transition-colors duration-300'
                      })}
                    </div>
                    
                    {/* Tooltip */}
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 px-3 py-1 
                                  rounded-lg bg-black border border-gray-800 text-xs font-mono 
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                                  whitespace-nowrap pointer-events-none">
                      {social.label}
                      <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 
                                    w-2 h-2 bg-black border-b border-r border-gray-800 rotate-45" />
                    </div>
                    
                    {/* Hover Glow */}
                    <div className="absolute -inset-2 rounded-2xl opacity-0 group-hover:opacity-100 
                                  transition-opacity duration-500 pointer-events-none">
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 
                                    via-purple-500/20 to-cyan-500/20 blur-md" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
            
            {/* System Status */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-emerald-300 mb-6">SYSTEM STATUS</h4>
              <div className="space-y-4">
                {[
                  { label: 'Quantum Stability', value: '100%', status: 'optimal' },
                  { label: 'Neural Sync', value: '99.9%', status: 'stable' },
                  { label: 'Time Dilation', value: '0.001s', status: 'normal' },
                  { label: 'Cosmic Radiation', value: '2.7K', status: 'safe' }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="text-gray-400">{item.label}</span>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full animate-pulse
                                    ${item.status === 'optimal' ? 'bg-green-500' :
                                      item.status === 'stable' ? 'bg-cyan-500' :
                                      item.status === 'normal' ? 'bg-yellow-500' : 'bg-emerald-500'}`} />
                      <span className="font-mono text-gray-300">{item.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Divider */}
          <div className="relative h-px my-20">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 
                          px-8 py-2 bg-black rounded-full border border-cyan-500/30">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
                <span className="text-sm font-mono text-cyan-400">COSMIC BOUNDARY</span>
                <div className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              </div>
            </div>
          </div>
          
          {/* Copyright & Info */}
          <div className="text-center">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
              <div className="text-left">
                <div className="text-2xl font-bold tracking-widest mb-2">
                  <span className="text-cyan-400">QUANTUM</span>
                  <span className="text-purple-400">DEV</span>
                </div>
                <p className="text-gray-500 text-sm max-w-md">
                  Exploring the frontiers of digital reality through advanced 
                  quantum computing and neural interface technologies.
                </p>
              </div>
              
              <div className="text-right">
                <div className="text-sm text-gray-400 mb-2">SPACETIME COORDINATES</div>
                <div className="text-lg font-mono text-gray-300">
                  {new Date().toISOString()}
                </div>
              </div>
            </div>
            
            <div className="text-gray-600 text-sm font-mono">
              © {currentYear} QUANTUM DEVELOPMENT CORP. ALL DIMENSIONS RESERVED.
              <br />
              OPERATING IN {Math.floor(Math.random() * 100) + 900} PARALLEL UNIVERSES.
            </div>
            
            {/* Final Message */}
            <div className="mt-12 p-6 rounded-2xl border border-gray-800/50 
                          bg-gradient-to-r from-black/50 to-gray-900/50 backdrop-blur-sm 
                          max-w-2xl mx-auto">
              <p className="text-gray-400 italic text-center">
                "We are not just coding software; we are architecting realities.
                Every line of code is a star in our digital cosmos."
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 100 + 50}px`,
              height: `${Math.random() * 100 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(${
                i % 2 === 0 ? '0, 255, 255' : '255, 0, 255'
              }, 0.1), transparent 70%)`,
              filter: 'blur(40px)',
              animation: `cosmic-float ${20 + Math.random() * 20}s linear infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
    </footer>
  )
}

export default CosmicFooter