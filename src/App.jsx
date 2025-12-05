import { Suspense } from 'react'
import QuantumHero from './components/QuantumHero'
import NeuralNavigation from './components/NeuralNavigation'
import HolographicProjects from './components/HolographicProjects'
import BioInterface from './components/BioInterface'
import WormholeContact from './components/WormholeContact'
import CosmicFooter from './components/CosmicFooter'

function App() {
  return (
    <div className="bg-black text-white overflow-hidden">
      <Suspense fallback={
        <div className="h-screen flex items-center justify-center bg-black">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-cyan-500 border-t-transparent 
                          rounded-full animate-spin mx-auto mb-4" />
            <div className="text-cyan-400 font-mono tracking-widest">
              INITIALIZING QUANTUM INTERFACE...
            </div>
          </div>
        </div>
      }>
        <NeuralNavigation />
        <QuantumHero />
        <HolographicProjects />
        <BioInterface />
        <WormholeContact />
        <CosmicFooter />
      </Suspense>
    </div>
  )
}

export default App