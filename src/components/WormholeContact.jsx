import { useState, useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useSpring, animated } from '@react-spring/web'
import { 
  Send, 
  Mail, 
  MessageSquare, 
  User, 
  Globe,
  Sparkles,
  Zap,
  CheckCircle,
  XCircle
} from 'lucide-react'
import * as THREE from 'three'

// Wormhole 3D Effect
const WormholeEffect = () => {
  const meshRef = useRef()
  const torusRef = useRef()
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1
    }
    
    if (torusRef.current) {
      torusRef.current.rotation.x = state.clock.elapsedTime * 0.4
      torusRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })
  
  return (
    <>
      {/* Central Wormhole */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusKnotGeometry args={[2, 0.5, 256, 32]} />
        <meshPhysicalMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.5}
          metalness={1}
          roughness={0}
          transmission={0.9}
          thickness={2}
        />
      </mesh>
      
      {/* Orbiting Rings */}
      {[...Array(3)].map((_, i) => (
        <mesh key={i} ref={torusRef} position={[0, 0, 0]}>
          <torusGeometry args={[3 + i * 1.5, 0.1, 16, 100]} />
          <meshBasicMaterial
            color={i === 0 ? "#ff00ff" : i === 1 ? "#00ffaa" : "#ffaa00"}
            transparent
            opacity={0.3}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
      
      {/* Particles */}
      <points>
        <sphereGeometry args={[10, 32, 32]} />
        <pointsMaterial
          size={0.05}
          color="#ffffff"
          transparent
          opacity={0.5}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
        />
      </points>
    </>
  )
}

const WormholeContact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    quantumChannel: 'primary'
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState(null)
  const [particles, setParticles] = useState([])
  const canvasRef = useRef()
  
  const quantumChannels = [
    { id: 'primary', name: 'PRIMARY QUANTUM CHANNEL', color: '#00ffff' },
    { id: 'neural', name: 'NEURAL NETWORK', color: '#ff00ff' },
    { id: 'temporal', name: 'TEMPORAL LINK', color: '#00ffaa' },
    { id: 'crypto', name: 'QUANTUM ENCRYPTED', color: '#ffaa00' }
  ]
  
  // Create floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 0.5,
      color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`,
      direction: Math.random() * Math.PI * 2
    }))
    setParticles(newParticles)
    
    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: (p.x + Math.cos(p.direction) * p.speed) % 100,
        y: (p.y + Math.sin(p.direction) * p.speed) % 100,
        direction: p.direction + (Math.random() - 0.5) * 0.1
      })))
    }, 50)
    
    return () => clearInterval(interval)
  }, [])
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate quantum transmission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const success = Math.random() > 0.2
    setSubmissionStatus(success ? 'success' : 'error')
    setIsSubmitting(false)
    
    if (success) {
      setFormData({ name: '', email: '', message: '', quantumChannel: 'primary' })
    }
    
    // Reset status after 5 seconds
    setTimeout(() => setSubmissionStatus(null), 5000)
  }
  
  const [springs] = useSpring(() => ({
    from: { opacity: 0, transform: 'translateY(50px)' },
    to: { opacity: 1, transform: 'translateY(0px)' },
    config: { tension: 300, friction: 20 }
  }))
  
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      {/* Background Particles */}
      <div className="absolute inset-0">
        {particles.map(particle => (
          <div
            key={particle.id}
            className="absolute rounded-full"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              backgroundColor: particle.color,
              filter: 'blur(1px)',
              opacity: 0.7
            }}
          />
        ))}
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
      
      {/* 3D Wormhole Canvas */}
      <div className="absolute top-0 right-0 w-1/3 h-full">
        <Canvas camera={{ position: [0, 0, 15], fov: 60 }}>
          <color attach="background" args={['#000000']} />
          <ambientLight intensity={0.2} />
          <pointLight position={[10, 10, 10]} intensity={2} color="#00ffff" />
          <pointLight position={[-10, -10, 5]} intensity={1} color="#ff00ff" />
          <WormholeEffect />
          <fog attach="fog" args={['#000000', 10, 25]} />
        </Canvas>
        
        {/* Canvas Overlay Glow */}
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/50 to-black" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-32">
        <animated.div style={springs} className="max-w-2xl">
          {/* Header */}
          <div className="mb-16">
            <div className="inline-flex items-center gap-3 mb-6">
              <Zap className="w-6 h-6 text-cyan-400 animate-pulse" />
              <span className="text-cyan-300 font-mono tracking-widest text-sm">
                QUANTUM TRANSMISSION PROTOCOL
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
              <span className="text-white">WORMHOLE</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400">
                TRANSMISSION
              </span>
            </h1>
            
            <p className="text-gray-400 text-lg font-light">
              Establish a quantum-entangled connection across the digital multiverse.
              Your message will be transmitted through encrypted spacetime channels.
            </p>
          </div>
          
          {/* Transmission Status */}
          {submissionStatus && (
            <div className={`mb-8 p-6 rounded-2xl border backdrop-blur-sm flex items-center gap-4 
                           ${submissionStatus === 'success' 
                             ? 'border-green-500/30 bg-green-500/10' 
                             : 'border-red-500/30 bg-red-500/10'}`}>
              {submissionStatus === 'success' ? (
                <>
                  <CheckCircle className="w-8 h-8 text-green-400" />
                  <div>
                    <div className="text-xl font-bold text-green-400 mb-1">
                      TRANSMISSION SUCCESSFUL
                    </div>
                    <p className="text-green-300/80">
                      Message has been quantum-entangled and transmitted across the multiverse.
                      Response expected within 24-48 spacetime cycles.
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle className="w-8 h-8 text-red-400" />
                  <div>
                    <div className="text-xl font-bold text-red-400 mb-1">
                      TRANSMISSION FAILED
                    </div>
                    <p className="text-red-300/80">
                      Quantum interference detected. Please recalibrate and attempt transmission again.
                    </p>
                  </div>
                </>
              )}
            </div>
          )}
          
          {/* Contact Form */}
          <div className="relative rounded-3xl border border-gray-800/50 
                        bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-sm 
                        overflow-hidden">
            {/* Form Glow Effect */}
            <div className="absolute inset-0">
              <div className="absolute -inset-10 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-cyan-500/10 
                            blur-3xl" />
            </div>
            
            <form onSubmit={handleSubmit} className="relative p-8">
              {/* Quantum Channel Selector */}
              <div className="mb-12">
                <div className="flex items-center gap-3 mb-6">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-300 font-mono tracking-widest">
                    SELECT QUANTUM CHANNEL
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  {quantumChannels.map(channel => (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, quantumChannel: channel.id }))}
                      className={`relative p-4 rounded-xl border-2 text-left transition-all duration-300
                                ${formData.quantumChannel === channel.id 
                                  ? 'scale-105 shadow-lg' 
                                  : 'opacity-70 hover:opacity-100'}`}
                      style={{
                        borderColor: formData.quantumChannel === channel.id ? channel.color : '#374151',
                        backgroundColor: `${channel.color}05`
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold tracking-widest" style={{ color: channel.color }}>
                          {channel.name}
                        </span>
                        {formData.quantumChannel === channel.id && (
                          <Sparkles className="w-4 h-4" style={{ color: channel.color }} />
                        )}
                      </div>
                      <div className="text-xs text-gray-400">
                        {channel.id === 'primary' && 'Standard quantum entanglement protocol'}
                        {channel.id === 'neural' && 'Direct neural interface connection'}
                        {channel.id === 'temporal' && 'Time-stable quantum tunneling'}
                        {channel.id === 'crypto' && 'Quantum-resistant encryption'}
                      </div>
                      
                      {/* Active Indicator */}
                      {formData.quantumChannel === channel.id && (
                        <>
                          <div className="absolute -inset-1 border rounded-xl animate-ping opacity-20"
                            style={{ borderColor: channel.color }} />
                          <div className="absolute top-0 right-0 transform translate-x-1 -translate-y-1">
                            <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                          </div>
                        </>
                      )}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Form Fields */}
              <div className="space-y-8">
                {/* Name Field */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-4">
                    <User className="w-5 h-5 text-cyan-400" />
                    <label className="text-gray-300 font-mono tracking-widest">
                      QUANTUM IDENTIFIER
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      required
                      className="w-full px-6 py-4 bg-black/50 border-2 border-gray-800 rounded-xl
                               focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 
                               outline-none transition-all duration-300 font-mono"
                      placeholder="Enter your quantum signature"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r 
                                  from-cyan-500 to-transparent transform scale-x-0 
                                  group-focus-within:scale-x-100 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Email Field */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-4">
                    <Mail className="w-5 h-5 text-purple-400" />
                    <label className="text-gray-300 font-mono tracking-widest">
                      ENTANGLEMENT COORDINATES
                    </label>
                  </div>
                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      required
                      className="w-full px-6 py-4 bg-black/50 border-2 border-gray-800 rounded-xl
                               focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 
                               outline-none transition-all duration-300 font-mono"
                      placeholder="your@quantum.entanglement"
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r 
                                  from-purple-500 to-transparent transform scale-x-0 
                                  group-focus-within:scale-x-100 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Message Field */}
                <div className="group">
                  <div className="flex items-center gap-3 mb-4">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                    <label className="text-gray-300 font-mono tracking-widest">
                      QUANTUM MESSAGE PACKET
                    </label>
                  </div>
                  <div className="relative">
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      required
                      rows={6}
                      className="w-full px-6 py-4 bg-black/50 border-2 border-gray-800 rounded-xl
                               focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/30 
                               outline-none transition-all duration-300 font-mono resize-none"
                      placeholder="Transmit your quantum-entangled message across spacetime..."
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r 
                                  from-emerald-500 to-transparent transform scale-x-0 
                                  group-focus-within:scale-x-100 transition-transform duration-300" />
                  </div>
                </div>
              </div>
              
              {/* Submit Button */}
              <div className="mt-12">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-6 px-8 rounded-2xl overflow-hidden 
                           disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {/* Button Background */}
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 
                                opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Button Glow */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 
                                blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-500" />
                  
                  {/* Button Content */}
                  <div className="relative flex items-center justify-center gap-4">
                    {isSubmitting ? (
                      <>
                        <div className="w-6 h-6 border-2 border-white border-t-transparent 
                                     rounded-full animate-spin" />
                        <span className="text-xl font-bold tracking-widest">
                          TRANSMITTING...
                        </span>
                      </>
                    ) : (
                      <>
                        <Send className="w-6 h-6" />
                        <span className="text-xl font-bold tracking-widest">
                          INITIATE QUANTUM TRANSMISSION
                        </span>
                        <div className="relative w-6 h-6">
                          <div className="absolute inset-0 rounded-full border-2 border-white animate-spin" />
                          <div className="absolute inset-1 rounded-full border-2 border-white animate-spin-reverse" />
                        </div>
                      </>
                    )}
                  </div>
                  
                  {/* Transmission Beam Effect */}
                  {isSubmitting && (
                    <div className="absolute -inset-4 overflow-hidden">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-white to-transparent"
                          style={{
                            left: `${25 + i * 25}%`,
                            animation: `beam 1.5s ease-in-out infinite`,
                            animationDelay: `${i * 0.3}s`
                          }}
                        />
                      ))}
                    </div>
                  )}
                </button>
                
                {/* Security Note */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-gray-500 font-mono">
                    ⚡ All transmissions are quantum-encrypted and secure
                  </p>
                </div>
              </div>
            </form>
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-8 h-8 border-l-2 border-t-2 border-cyan-500" />
            <div className="absolute top-0 right-0 w-8 h-8 border-r-2 border-t-2 border-purple-500" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-emerald-500" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-r-2 border-b-2 border-amber-500" />
          </div>
        </animated.div>
      </div>
      
      {/* Transmission Animation */}
      {isSubmitting && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-transparent" />
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-64 bg-gradient-to-b from-transparent via-cyan-400 to-transparent"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10%',
                animation: `quantum-transmission ${1 + Math.random() * 2}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default WormholeContact