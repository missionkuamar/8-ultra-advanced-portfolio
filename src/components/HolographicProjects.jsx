import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Cpu, 
  Globe, 
  Database, 
  Shield, 
  Zap, 
  Code2,
  ExternalLink,
  Github,
  Eye,
  X
} from 'lucide-react'

const HolographicProjects = () => {
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [rotation, setRotation] = useState({ x: 0, y: 0 })
  const containerRef = useRef()
  
  const projects = [
    {
      id: 1,
      title: "QUANTUM DASHBOARD",
      description: "Real-time quantum computing simulation with 3D visualization",
      tech: ["React", "Three.js", "WebGL", "Quantum JS"],
      status: "ACTIVE",
      color: "#00ffff",
      icon: <Cpu />,
      metrics: {
        performance: "99.9%",
        users: "10K+",
        uptime: "100%"
      }
    },
    {
      id: 2,
      title: "NEURAL NETWORK VISUALIZER",
      description: "Interactive AI model training and visualization platform",
      tech: ["TensorFlow.js", "WebGPU", "TypeScript", "D3.js"],
      status: "LIVE",
      color: "#ff00ff",
      icon: <Globe />,
      metrics: {
        performance: "98.7%",
        users: "5K+",
        uptime: "99.9%"
      }
    },
    {
      id: 3,
      title: "BLOCKCHAIN EXPLORER",
      description: "Real-time blockchain analytics with 3D network visualization",
      tech: ["Web3.js", "Ethers.js", "Three.js", "Node.js"],
      status: "DEPLOYED",
      color: "#00ffaa",
      icon: <Database />,
      metrics: {
        performance: "99.5%",
        users: "50K+",
        uptime: "100%"
      }
    },
    {
      id: 4,
      title: "CYBERSECURITY SUITE",
      description: "Advanced threat detection with machine learning",
      tech: ["Python", "TensorFlow", "React", "WebSocket"],
      status: "SECURE",
      color: "#ffaa00",
      icon: <Shield />,
      metrics: {
        performance: "99.9%",
        users: "1K+",
        uptime: "100%"
      }
    },
    {
      id: 5,
      title: "REAL-TIME MONITOR",
      description: "Performance monitoring with predictive analytics",
      tech: ["Next.js", "WebSocket", "Redis", "Docker"],
      status: "SCALING",
      color: "#aa00ff",
      icon: <Zap />,
      metrics: {
        performance: "99.8%",
        users: "20K+",
        uptime: "99.9%"
      }
    },
    {
      id: 6,
      title: "DEV TOOLKIT PRO",
      description: "Complete development environment in browser",
      tech: ["TypeScript", "Vite", "WASM", "Monaco"],
      status: "BETA",
      color: "#00aaff",
      icon: <Code2 />,
      metrics: {
        performance: "97.5%",
        users: "2K+",
        uptime: "99.5%"
      }
    }
  ]
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return
      
      const rect = containerRef.current.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1
      
      setRotation({
        x: y * 10,
        y: -x * 10
      })
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  
  return (
    <div className="relative py-32 px-4 bg-black overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 via-transparent to-purple-900/10" />
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 255, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px'
        }} />
        
        {/* Animated Orbs */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-gradient-to-r from-cyan-500/20 to-purple-500/20"
            style={{
              width: `${100 + Math.random() * 200}px`,
              height: `${100 + Math.random() * 200}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              filter: 'blur(60px)',
              animation: `float ${10 + Math.random() * 20}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            <span className="text-cyan-300 font-mono tracking-widest text-sm">
              HOLOGRAPHIC PROJECT MATRIX
            </span>
            <div className="w-16 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
            <span className="text-white">QUANTUM</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              PORTFOLIO
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto font-light">
            Interactive holographic representations of advanced development projects.
            Each card contains a quantum state of the project's current status.
          </p>
        </div>
        
        {/* Projects Grid */}
        <div 
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          style={{
            transform: `perspective(1000px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
            transition: 'transform 0.1s linear'
          }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: project.id * 0.1 }}
              className="relative group"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
              onClick={() => setSelectedProject(project)}
            >
              {/* Holographic Card */}
              <div className="relative h-96 overflow-hidden rounded-2xl border border-gray-800/50
                            bg-gradient-to-br from-black/80 to-gray-900/80 backdrop-blur-sm">
                
                {/* Holographic Glow */}
                <div 
                  className="absolute inset-0 rounded-2xl transition-all duration-500"
                  style={{
                    background: `radial-gradient(circle at center, ${project.color}20, transparent 70%)`,
                    opacity: hoveredProject === project.id ? 1 : 0.3
                  }}
                />
                
                {/* Grid Pattern */}
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `
                      linear-gradient(${project.color} 1px, transparent 1px),
                      linear-gradient(90deg, ${project.color} 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                  }}
                />
                
                {/* Card Content */}
                <div className="relative p-8 h-full flex flex-col">
                  {/* Status Badge */}
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${project.color}20` }}
                      >
                        <div style={{ color: project.color }}>
                          {project.icon}
                        </div>
                      </div>
                      <div>
                        <span className="text-xs font-mono tracking-widest text-gray-400">
                          STATUS
                        </span>
                        <div className="flex items-center gap-2">
                          <div 
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ backgroundColor: project.color }}
                          />
                          <span 
                            className="text-sm font-bold tracking-widest"
                            style={{ color: project.color }}
                          >
                            {project.status}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Live Indicator */}
                    <div className="relative">
                      <div className="w-3 h-3 rounded-full bg-green-500 animate-ping" />
                      <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500" />
                    </div>
                  </div>
                  
                  {/* Project Title */}
                  <h3 className="text-2xl font-bold mb-4 tracking-tight">
                    {project.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-8 flex-grow">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-xs font-mono"
                        style={{
                          backgroundColor: `${project.color}15`,
                          color: project.color,
                          border: `1px solid ${project.color}30`
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-4 mt-auto">
                    {Object.entries(project.metrics).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold mb-1" style={{ color: project.color }}>
                          {value}
                        </div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider">
                          {key}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Hover Effect - Scanning Line */}
                <div className="absolute top-0 left-0 right-0 h-0.5 overflow-hidden opacity-0 
                              group-hover:opacity-100 transition-opacity duration-500">
                  <div 
                    className="h-full w-full"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
                      animation: 'scan 2s linear infinite'
                    }}
                  />
                </div>
                
                {/* Corner Accents */}
                <div className="absolute top-0 left-0 w-4 h-4 border-l-2 border-t-2"
                  style={{ borderColor: project.color }} />
                <div className="absolute top-0 right-0 w-4 h-4 border-r-2 border-t-2"
                  style={{ borderColor: project.color }} />
                <div className="absolute bottom-0 left-0 w-4 h-4 border-l-2 border-b-2"
                  style={{ borderColor: project.color }} />
                <div className="absolute bottom-0 right-0 w-4 h-4 border-r-2 border-b-2"
                  style={{ borderColor: project.color }} />
              </div>
              
              {/* Floating Action Buttons */}
              <div className="absolute -top-4 -right-4 flex gap-2 opacity-0 group-hover:opacity-100 
                            transition-all duration-300">
                <button 
                  className="p-3 rounded-xl bg-black border border-gray-800 hover:border-cyan-500 
                           transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.open('https://github.com', '_blank')
                  }}
                >
                  <Github className="w-5 h-5 text-gray-400 hover:text-white" />
                </button>
                <button 
                  className="p-3 rounded-xl bg-black border border-gray-800 hover:border-purple-500 
                           transition-colors"
                  onClick={(e) => {
                    e.stopPropagation()
                    window.open('https://demo.com', '_blank')
                  }}
                >
                  <ExternalLink className="w-5 h-5 text-gray-400 hover:text-white" />
                </button>
              </div>
              
              {/* 3D Hologram Effect */}
              <div className="absolute -inset-4 rounded-2xl opacity-0 group-hover:opacity-100 
                            transition-all duration-700 pointer-events-none -z-10">
                <div 
                  className="absolute inset-0 rounded-2xl blur-xl"
                  style={{ backgroundColor: project.color }}
                />
                <div className="absolute inset-0 rounded-2xl border"
                  style={{ 
                    borderColor: project.color,
                    animation: 'pulse 2s ease-in-out infinite'
                  }} 
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, rotateX: 15 }}
              animate={{ scale: 1, rotateX: 0 }}
              exit={{ scale: 0.8, rotateX: 15 }}
              className="relative w-full max-w-4xl h-[80vh] rounded-3xl overflow-hidden border border-gray-800"
              onClick={(e) => e.stopPropagation()}
              style={{
                background: `linear-gradient(135deg, ${selectedProject.color}10, ${selectedProject.color}05)`,
              }}
            >
              {/* Modal Content */}
              <div className="h-full flex flex-col">
                {/* Header */}
                <div className="p-8 border-b border-gray-800/50 flex justify-between items-start">
                  <div>
                    <h3 className="text-4xl font-bold mb-2">{selectedProject.title}</h3>
                    <div className="flex items-center gap-4">
                      <span className="px-4 py-1 rounded-full text-sm font-bold"
                        style={{
                          backgroundColor: `${selectedProject.color}20`,
                          color: selectedProject.color,
                          border: `1px solid ${selectedProject.color}40`
                        }}
                      >
                        {selectedProject.status}
                      </span>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Eye className="w-4 h-4" />
                        <span className="text-sm">ACTIVE</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-3 rounded-xl bg-black/50 border border-gray-800 hover:border-red-500 
                             transition-colors"
                  >
                    <X className="w-6 h-6 text-gray-400 hover:text-white" />
                  </button>
                </div>
                
                {/* Content */}
                <div className="flex-grow overflow-y-auto p-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Column */}
                    <div>
                      <h4 className="text-xl font-bold mb-4 text-gray-300">DESCRIPTION</h4>
                      <p className="text-gray-400 mb-8">{selectedProject.description}</p>
                      
                      <h4 className="text-xl font-bold mb-4 text-gray-300">TECHNOLOGY STACK</h4>
                      <div className="flex flex-wrap gap-2 mb-8">
                        {selectedProject.tech.map((tech, index) => (
                          <span
                            key={index}
                            className="px-4 py-2 rounded-lg text-sm font-mono"
                            style={{
                              backgroundColor: `${selectedProject.color}15`,
                              color: selectedProject.color,
                              border: `1px solid ${selectedProject.color}30`
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    {/* Right Column */}
                    <div>
                      <h4 className="text-xl font-bold mb-4 text-gray-300">PERFORMANCE METRICS</h4>
                      <div className="space-y-6 mb-8">
                        {Object.entries(selectedProject.metrics).map(([key, value]) => (
                          <div key={key}>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-400 capitalize">{key}</span>
                              <span className="text-xl font-bold" style={{ color: selectedProject.color }}>
                                {value}
                              </span>
                            </div>
                            <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                              <div 
                                className="h-full rounded-full transition-all duration-1000"
                                style={{ 
                                  backgroundColor: selectedProject.color,
                                  width: value.includes('%') 
                                    ? value 
                                    : `${parseInt(value) / 1000 * 100}%`
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex gap-4">
                        <button className="flex-1 py-4 rounded-xl bg-black/50 border border-gray-800 
                                         hover:border-green-500 transition-colors flex items-center 
                                         justify-center gap-3">
                          <Github className="w-5 h-5" />
                          <span className="font-semibold">VIEW SOURCE</span>
                        </button>
                        <button className="flex-1 py-4 rounded-xl border font-semibold flex items-center 
                                         justify-center gap-3"
                          style={{
                            backgroundColor: `${selectedProject.color}20`,
                            borderColor: selectedProject.color,
                            color: selectedProject.color
                          }}
                        >
                          <ExternalLink className="w-5 h-5" />
                          <span>LIVE DEMO</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Modal Glow Effect */}
              <div className="absolute inset-0 rounded-3xl pointer-events-none -z-10">
                <div 
                  className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
                  style={{ backgroundColor: selectedProject.color }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default HolographicProjects