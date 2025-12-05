import { useState, useEffect, useRef } from 'react'
import { Brain, Cpu, Database, Terminal, Zap, Code } from 'lucide-react'

const NeuralNavigation = () => {
  const [activeSection, setActiveSection] = useState('quantum')
  const [neuralActivity, setNeuralActivity] = useState(0)
  const canvasRef = useRef()
  const animationRef = useRef()
  
  const navItems = [
    { id: 'quantum', label: 'Quantum Core', icon: <Brain />, color: 'cyan' },
    { id: 'projects', label: 'Neural Projects', icon: <Cpu />, color: 'purple' },
    { id: 'bio', label: 'Bio Interface', icon: <Database />, color: 'emerald' },
    { id: 'contact', label: 'Wormhole', icon: <Terminal />, color: 'pink' },
  ]
  
  useEffect(() => {
    // Neural network animation
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight
    
    const nodes = []
    const connections = []
    
    // Create neural nodes
    for (let i = 0; i < 15; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
      })
    }
    
    // Create connections
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        if (Math.random() > 0.7) {
          connections.push({ a: i, b: j })
        }
      }
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Update neural activity
      setNeuralActivity(Math.sin(Date.now() / 1000) * 0.5 + 0.5)
      
      // Update nodes
      nodes.forEach(node => {
        node.x += node.vx
        node.y += node.vy
        
        // Bounce off walls
        if (node.x < 0 || node.x > canvas.width) node.vx *= -1
        if (node.y < 0 || node.y > canvas.height) node.vy *= -1
        
        // Draw node
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2)
        ctx.fillStyle = node.color
        ctx.fill()
        
        // Glow effect
        const gradient = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, node.radius * 3
        )
        gradient.addColorStop(0, node.color)
        gradient.addColorStop(1, 'transparent')
        
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.radius * 3, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
      })
      
      // Draw connections
      connections.forEach(conn => {
        const nodeA = nodes[conn.a]
        const nodeB = nodes[conn.b]
        const dx = nodeB.x - nodeA.x
        const dy = nodeB.y - nodeA.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < 150) {
          ctx.beginPath()
          ctx.moveTo(nodeA.x, nodeA.y)
          ctx.lineTo(nodeB.x, nodeB.y)
          ctx.strokeStyle = `rgba(0, 255, 255, ${0.3 * (1 - distance / 150)})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }
      })
      
      // Draw active path
      const activeIndex = navItems.findIndex(item => item.id === activeSection)
      if (activeIndex !== -1) {
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const radius = Math.min(canvas.width, canvas.height) * 0.4
        const angle = (activeIndex * (Math.PI * 2) / navItems.length) - Math.PI / 2
        
        const targetX = centerX + Math.cos(angle) * radius
        const targetY = centerY + Math.sin(angle) * radius
        
        // Draw energy beam
        const gradient = ctx.createLinearGradient(centerX, centerY, targetX, targetY)
        gradient.addColorStop(0, 'rgba(0, 255, 255, 0.8)')
        gradient.addColorStop(1, 'rgba(255, 0, 255, 0.8)')
        
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(targetX, targetY)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.stroke()
        
        // Draw target node
        ctx.beginPath()
        ctx.arc(targetX, targetY, 8, 0, Math.PI * 2)
        ctx.fillStyle = navItems[activeIndex].color === 'cyan' ? '#00ffff' :
                       navItems[activeIndex].color === 'purple' ? '#ff00ff' :
                       navItems[activeIndex].color === 'emerald' ? '#00ffaa' : '#ff66cc'
        ctx.fill()
        
        // Target glow
        const targetGradient = ctx.createRadialGradient(
          targetX, targetY, 0,
          targetX, targetY, 20
        )
        targetGradient.addColorStop(0, ctx.fillStyle)
        targetGradient.addColorStop(1, 'transparent')
        
        ctx.beginPath()
        ctx.arc(targetX, targetY, 20, 0, Math.PI * 2)
        ctx.fillStyle = targetGradient
        ctx.fill()
      }
      
      animationRef.current = requestAnimationFrame(animate)
    }
    
    animate()
    
    return () => {
      cancelAnimationFrame(animationRef.current)
    }
  }, [activeSection])
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between">
          {/* Neural Network Canvas */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />
          
          {/* Logo with Neural Activity */}
          <div className="relative group">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500 
                              flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                
                {/* Neural Activity Ring */}
                <div className="absolute -inset-2 border-2 border-cyan-400 rounded-2xl 
                              animate-pulse group-hover:animate-spin transition-all" 
                  style={{ borderTopColor: 'transparent' }} 
                />
              </div>
              
              <div>
                <div className="text-xl font-bold tracking-widest">
                  <span className="text-cyan-300">NEURAL</span>
                  <span className="text-purple-300">NET</span>
                </div>
                <div className="text-xs text-gray-400 font-mono flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <span>SYSTEM ONLINE</span>
                  </div>
                  <div className="text-cyan-400">
                    {Math.round(neuralActivity * 100)}% ACTIVE
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Navigation Items */}
          <div className="flex items-center gap-8 relative z-10">
            {navItems.map((item, index) => {
              const isActive = activeSection === item.id
              const colorClass = item.color === 'cyan' ? 'border-cyan-400 text-cyan-300' :
                               item.color === 'purple' ? 'border-purple-400 text-purple-300' :
                               item.color === 'emerald' ? 'border-emerald-400 text-emerald-300' :
                               'border-pink-400 text-pink-300'
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className="relative group"
                >
                  <div className={`flex flex-col items-center transition-all duration-500 
                                ${isActive ? 'scale-110' : 'scale-100 opacity-70 hover:opacity-100'}`}>
                    {/* Icon Container */}
                    <div className={`relative p-3 rounded-xl border-2 bg-black/50 backdrop-blur-sm
                                  transition-all duration-500 group-hover:scale-110
                                  ${isActive ? colorClass + ' shadow-lg shadow-current/20' : 'border-gray-700 text-gray-400'}`}>
                      {item.icon}
                      
                      {/* Active Indicator */}
                      {isActive && (
                        <>
                          <div className="absolute -inset-1 border border-current rounded-xl animate-ping opacity-20" />
                          <div className="absolute -inset-2 border border-current rounded-xl animate-pulse opacity-10" />
                        </>
                      )}
                    </div>
                    
                    {/* Label */}
                    <span className={`mt-2 text-xs font-mono tracking-widest transition-all duration-500
                                    ${isActive ? colorClass.split(' ')[1] + ' font-bold' : 'text-gray-500'}`}>
                      {item.label}
                    </span>
                  </div>
                  
                  {/* Connection Line */}
                  <div className={`absolute -bottom-6 left-1/2 transform -translate-x-1/2 h-6 w-0.5
                                transition-all duration-500
                                ${isActive ? colorClass.split(' ')[0].replace('border-', 'bg-') : 'bg-transparent'}`} />
                </button>
              )
            })}
          </div>
          
          {/* System Status */}
          <div className="relative z-10">
            <div className="flex items-center gap-4">
              {/* CPU Indicator */}
              <div className="relative">
                <div className="w-12 h-12 rounded-full border-2 border-gray-700 p-1">
                  <div className="w-full h-full rounded-full border-2 border-green-400 
                                border-t-transparent animate-spin" />
                </div>
                <Code className="absolute inset-0 m-auto w-5 h-5 text-green-400" />
              </div>
              
              {/* System Metrics */}
              <div className="text-right">
                <div className="text-sm font-mono text-gray-300">SYSTEM METRICS</div>
                <div className="flex gap-4">
                  <div className="text-xs">
                    <div className="text-cyan-400">CPU: 87%</div>
                    <div className="w-24 h-1 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-500 rounded-full" style={{ width: '87%' }} />
                    </div>
                  </div>
                  <div className="text-xs">
                    <div className="text-purple-400">RAM: 64%</div>
                    <div className="w-24 h-1 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: '64%' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6 relative">
          <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"
              style={{ 
                width: `${(navItems.findIndex(item => item.id === activeSection) + 1) * 25}%`,
                transition: 'width 1s cubic-bezier(0.34, 1.56, 0.64, 1)'
              }}
            />
          </div>
          
          {/* Progress Indicators */}
          <div className="absolute -top-2 left-0 right-0 flex justify-between">
            {navItems.map((item, index) => {
              const isPassed = index <= navItems.findIndex(i => i.id === activeSection)
              return (
                <div
                  key={item.id}
                  className={`w-2 h-2 rounded-full transition-all duration-500
                            ${isPassed ? 'bg-cyan-400 scale-150' : 'bg-gray-700'}`}
                />
              )
            })}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NeuralNavigation