import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { 
  Cpu, 
  Activity, 
  Brain, 
  Zap, 
  Code, 
  Terminal,
  Clock,
  Network,
  Server,
  Cpu as CpuIcon
} from 'lucide-react'

const BioInterface = () => {
  const [cpuUsage, setCpuUsage] = useState(0)
  const [memoryUsage, setMemoryUsage] = useState(0)
  const [networkActivity, setNetworkActivity] = useState(0)
  const [codeLines, setCodeLines] = useState(0)
  const [activeProjects, setActiveProjects] = useState(0)
  const [systemStatus, setSystemStatus] = useState('OPTIMAL')
  const [bioMetrics, setBioMetrics] = useState({
    focus: 85,
    creativity: 92,
    efficiency: 88,
    learning: 95
  })
  
  const canvasRef = useRef()
  const animationRef = useRef()
  
  // Simulate live metrics
  useEffect(() => {
    const interval = setInterval(() => {
      setCpuUsage(Math.min(100, Math.max(20, cpuUsage + (Math.random() - 0.5) * 10)))
      setMemoryUsage(Math.min(100, Math.max(30, memoryUsage + (Math.random() - 0.5) * 8)))
      setNetworkActivity(Math.random() * 100)
      setCodeLines(prev => prev + Math.floor(Math.random() * 100))
      setActiveProjects(Math.floor(Math.random() * 3) + 3)
      
      // Update bio metrics slightly
      setBioMetrics(prev => ({
        focus: Math.min(100, Math.max(60, prev.focus + (Math.random() - 0.5) * 5)),
        creativity: Math.min(100, Math.max(70, prev.creativity + (Math.random() - 0.5) * 5)),
        efficiency: Math.min(100, Math.max(65, prev.efficiency + (Math.random() - 0.5) * 5)),
        learning: Math.min(100, Math.max(80, prev.learning + (Math.random() - 0.5) * 5))
      }))
    }, 2000)
    
    return () => clearInterval(interval)
  }, [cpuUsage, memoryUsage])
  
  // Brain wave visualization
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    const drawBrainWave = (time) => {
      if (!canvas) return
      
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw brain wave pattern
      const amplitude = 40
      const frequency = 0.02
      const segments = 100
      
      ctx.beginPath()
      ctx.lineWidth = 3
      ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 + Math.sin(time / 500) * 0.2})`
      
      for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * canvas.width
        const y = canvas.height / 2 + 
                  Math.sin(i * frequency + time / 1000) * amplitude +
                  Math.cos(i * frequency * 2 + time / 800) * amplitude * 0.5
        
        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      }
      
      ctx.stroke()
      
      // Draw brain activity dots
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * canvas.width
        const y = Math.random() * canvas.height
        const size = Math.random() * 3 + 1
        const alpha = Math.random() * 0.5 + 0.3
        
        ctx.beginPath()
        ctx.arc(x, y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '0, 255, 255' : '255, 0, 255'}, ${alpha})`
        ctx.fill()
      }
      
      animationRef.current = requestAnimationFrame(drawBrainWave)
    }
    
    animationRef.current = requestAnimationFrame(drawBrainWave)
    
    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [])
  
  const metrics = [
    {
      icon: <Cpu />,
      label: 'CPU USAGE',
      value: `${cpuUsage.toFixed(1)}%`,
      color: '#00ffff',
      data: cpuUsage
    },
    {
      icon: <Activity />,
      label: 'MEMORY',
      value: `${memoryUsage.toFixed(1)}%`,
      color: '#ff00ff',
      data: memoryUsage
    },
    {
      icon: <Network />,
      label: 'NETWORK',
      value: `${networkActivity.toFixed(1)}%`,
      color: '#00ffaa',
      data: networkActivity
    },
    {
      icon: <Code />,
      label: 'CODE LINES',
      value: `${codeLines.toLocaleString()}`,
      color: '#ffaa00',
      data: codeLines % 100
    }
  ]
  
  const bioSections = [
    {
      icon: <Brain />,
      label: 'FOCUS LEVEL',
      value: `${bioMetrics.focus.toFixed(0)}%`,
      color: '#00ffff',
      data: bioMetrics.focus
    },
    {
      icon: <Zap />,
      label: 'CREATIVITY',
      value: `${bioMetrics.creativity.toFixed(0)}%`,
      color: '#ff00ff',
      data: bioMetrics.creativity
    },
    {
      icon: <Terminal />,
      label: 'EFFICIENCY',
      value: `${bioMetrics.efficiency.toFixed(0)}%`,
      color: '#00ffaa',
      data: bioMetrics.efficiency
    },
    {
      icon: <CpuIcon />,
      label: 'LEARNING RATE',
      value: `${bioMetrics.learning.toFixed(0)}%`,
      color: '#aa00ff',
      data: bioMetrics.learning
    }
  ]
  
  return (
    <div className="relative py-32 px-4 bg-black overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Hexagon Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300ffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }} />
        
        {/* Glowing Orbs */}
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${200 + i * 50}px`,
              height: `${200 + i * 50}px`,
              left: `${10 + i * 15}%`,
              top: `${20 + i * 10}%`,
              background: `radial-gradient(circle, rgba(${i % 2 === 0 ? '0, 255, 255' : '255, 0, 255'}, 0.1), transparent 70%)`,
              filter: 'blur(40px)',
              animation: `pulse ${8 + i * 2}s ease-in-out infinite`,
              animationDelay: `${i}s`
            }}
          />
        ))}
      </div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
            <span className="text-cyan-300 font-mono tracking-widest text-sm">
              BIO-DEVELOPER INTERFACE
            </span>
            <div className="w-12 h-0.5 bg-gradient-to-r from-transparent via-purple-500 to-transparent" />
          </div>
          
          <h2 className="text-6xl md:text-8xl font-bold mb-6 tracking-tighter">
            <span className="text-white">NEURAL</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              SYNCHRONIZATION
            </span>
          </h2>
          
          <p className="text-gray-400 text-lg max-w-3xl mx-auto font-light">
            Real-time biometric interface showing developer-system synchronization.
            Optimized for peak performance and creative output.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - System Metrics */}
          <div className="space-y-8">
            {/* System Status */}
            <div className="relative rounded-2xl border border-gray-800/50 bg-gradient-to-br 
                          from-black/80 to-gray-900/80 backdrop-blur-sm p-8">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-2xl font-bold mb-2">SYSTEM STATUS</h3>
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-green-400 font-mono tracking-widest">
                      {systemStatus}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400 mb-1">ACTIVE PROJECTS</div>
                  <div className="text-3xl font-bold text-cyan-400">{activeProjects}</div>
                </div>
              </div>
              
              {/* Brain Wave Visualization */}
              <div className="relative h-48 rounded-xl overflow-hidden bg-black/50 mb-8">
                <canvas
                  ref={canvasRef}
                  className="absolute inset-0 w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
              
              {/* Live Metrics Grid */}
              <div className="grid grid-cols-2 gap-6">
                {metrics.map((metric, index) => (
                  <div key={index} className="relative group">
                    <div className="p-6 rounded-xl border border-gray-800/50 bg-black/30">
                      <div className="flex items-center justify-between mb-4">
                        <div className="p-3 rounded-lg" style={{ backgroundColor: `${metric.color}20` }}>
                          <div style={{ color: metric.color }}>
                            {metric.icon}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-2xl font-bold mb-1" style={{ color: metric.color }}>
                            {metric.value}
                          </div>
                          <div className="text-xs text-gray-400 font-mono">
                            {metric.label}
                          </div>
                        </div>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="relative">
                        <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: metric.color }}
                            initial={{ width: 0 }}
                            animate={{ width: `${metric.data}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                          />
                        </div>
                        
                        {/* Glow Effect */}
                        <div 
                          className="absolute top-0 h-2 rounded-full blur-sm opacity-50"
                          style={{ 
                            backgroundColor: metric.color,
                            width: `${metric.data}%`
                          }}
                        />
                      </div>
                    </div>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 rounded-xl border opacity-0 group-hover:opacity-100 
                                  transition-opacity duration-300 pointer-events-none"
                      style={{ borderColor: metric.color }} 
                    />
                  </div>
                ))}
              </div>
            </div>
            
            {/* Code Activity */}
            <div className="rounded-2xl border border-gray-800/50 bg-gradient-to-br 
                          from-black/80 to-gray-900/80 backdrop-blur-sm p-8">
              <h3 className="text-2xl font-bold mb-6">LIVE CODE ACTIVITY</h3>
              
              {/* Terminal Interface */}
              <div className="bg-black rounded-xl p-4 font-mono text-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-1">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-gray-400">terminal — zsh — 80×24</span>
                </div>
                
                <div className="space-y-2">
                  {[
                    { text: '$ npm run dev', color: 'text-green-400' },
                    { text: '⚡ Vite 5.0 | 1000ms', color: 'text-cyan-400' },
                    { text: '▲ Next.js 14 | TypeScript', color: 'text-purple-400' },
                    { text: '✓ 42 modules transformed', color: 'text-green-400' },
                    { text: '● Listening on http://localhost:3000', color: 'text-yellow-400' },
                    { text: '◉ HMR enabled', color: 'text-green-400' },
                    { text: '▶ Building quantum components...', color: 'text-cyan-400', blink: true }
                  ].map((line, i) => (
                    <div key={i} className={`flex items-center gap-2 ${line.color}`}>
                      {line.blink && (
                        <span className="animate-pulse">▶</span>
                      )}
                      <span>{line.text}</span>
                    </div>
                  ))}
                </div>
                
                {/* Cursor */}
                <div className="flex items-center mt-4">
                  <span className="text-green-400">user@quantum-dev</span>
                  <span className="text-white">:</span>
                  <span className="text-cyan-400">~/projects</span>
                  <span className="text-white">$ </span>
                  <div className="w-2 h-5 bg-white ml-1 animate-pulse" />
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column - Bio Metrics */}
          <div className="space-y-8">
            {/* Developer Bio Metrics */}
            <div className="rounded-2xl border border-gray-800/50 bg-gradient-to-br 
                          from-black/80 to-gray-900/80 backdrop-blur-sm p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">DEVELOPER BIO-METRICS</h3>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-cyan-400" />
                  <span className="text-sm text-gray-400 font-mono">
                    {new Date().toLocaleTimeString()}
                  </span>
                </div>
              </div>
              
              {/* Bio Metrics Grid */}
              <div className="grid grid-cols-2 gap-6">
                {bioSections.map((section, index) => (
                  <div key={index} className="relative group">
                    <div className="p-6 rounded-xl border border-gray-800/50 bg-black/30">
                      <div className="flex items-center gap-4 mb-6">
                        <div className="p-3 rounded-lg" style={{ backgroundColor: `${section.color}20` }}>
                          <div style={{ color: section.color }}>
                            {section.icon}
                          </div>
                        </div>
                        <div>
                          <div className="text-2xl font-bold mb-1" style={{ color: section.color }}>
                            {section.value}
                          </div>
                          <div className="text-xs text-gray-400 font-mono">
                            {section.label}
                          </div>
                        </div>
                      </div>
                      
                      {/* Radial Progress */}
                      <div className="relative w-32 h-32 mx-auto">
                        <svg className="w-full h-full" viewBox="0 0 100 100">
                          {/* Background Circle */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke="#1a1a1a"
                            strokeWidth="8"
                          />
                          
                          {/* Progress Circle */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke={section.color}
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeDasharray={`${section.data * 2.51} 251`}
                            transform="rotate(-90 50 50)"
                          >
                            <animate
                              attributeName="stroke-dasharray"
                              from="0 251"
                              to={`${section.data * 2.51} 251`}
                              dur="2s"
                              fill="freeze"
                            />
                          </circle>
                          
                          {/* Glow Effect */}
                          <circle
                            cx="50"
                            cy="50"
                            r="40"
                            fill="none"
                            stroke={section.color}
                            strokeWidth="12"
                            strokeLinecap="round"
                            strokeDasharray={`${section.data * 2.51} 251`}
                            transform="rotate(-90 50 50)"
                            opacity="0.3"
                            filter="blur(5px)"
                          />
                        </svg>
                        
                        {/* Center Value */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-3xl font-bold" style={{ color: section.color }}>
                              {section.data.toFixed(0)}
                            </div>
                            <div className="text-xs text-gray-400">SCORE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Neural Connection Lines */}
                    <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                      {[...Array(3)].map((_, i) => (
                        <div
                          key={i}
                          className="absolute h-0.5 rounded-full"
                          style={{
                            background: `linear-gradient(90deg, transparent, ${section.color}, transparent)`,
                            top: `${20 + i * 30}%`,
                            left: '-50%',
                            right: '-50%',
                            animation: `neural-flow ${2 + i}s linear infinite`,
                            animationDelay: `${i * 0.5}s`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Server Cluster */}
            <div className="rounded-2xl border border-gray-800/50 bg-gradient-to-br 
                          from-black/80 to-gray-900/80 backdrop-blur-sm p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold">SERVER CLUSTER STATUS</h3>
                <div className="flex items-center gap-2">
                  <Server className="w-5 h-5 text-green-400" />
                  <span className="text-green-400 text-sm font-mono">ALL SYSTEMS NOMINAL</span>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-6">
                {[
                  { name: 'API-GATEWAY', status: 'ACTIVE', load: 75, color: '#00ffff' },
                  { name: 'AUTH-SERVICE', status: 'STABLE', load: 45, color: '#ff00ff' },
                  { name: 'DB-CLUSTER', status: 'OPTIMAL', load: 60, color: '#00ffaa' },
                  { name: 'CACHE-LAYER', status: 'ACTIVE', load: 30, color: '#ffaa00' },
                  { name: 'CDN-EDGE', status: 'FAST', load: 85, color: '#aa00ff' },
                  { name: 'ANALYTICS', status: 'PROCESSING', load: 55, color: '#00aaff' }
                ].map((server, index) => (
                  <div key={index} className="text-center">
                    <div className="relative mb-4">
                      {/* Server Visualization */}
                      <div className="relative w-20 h-20 mx-auto">
                        {/* Server Rack */}
                        <div className="absolute inset-0 rounded-lg border-2"
                          style={{ borderColor: server.color }} />
                        
                        {/* Server Blades */}
                        {[...Array(3)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute left-2 right-2 h-4 rounded"
                            style={{
                              top: `${10 + i * 25}%`,
                              backgroundColor: server.color,
                              opacity: 0.3 + (i * 0.2)
                            }}
                          />
                        ))}
                        
                        {/* Activity Indicator */}
                        <div className="absolute -top-2 -right-2">
                          <div className="w-4 h-4 rounded-full bg-green-500 animate-pulse" />
                        </div>
                      </div>
                      
                      {/* Load Indicator */}
                      <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 
                                    w-16 h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-500"
                          style={{ 
                            backgroundColor: server.color,
                            width: `${server.load}%`
                          }}
                        />
                      </div>
                    </div>
                    
                    <div className="mt-6">
                      <div className="text-sm font-mono mb-1 text-gray-300">
                        {server.name}
                      </div>
                      <div className="text-xs font-bold mb-2" style={{ color: server.color }}>
                        {server.status}
                      </div>
                      <div className="text-2xl font-bold" style={{ color: server.color }}>
                        {server.load}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BioInterface