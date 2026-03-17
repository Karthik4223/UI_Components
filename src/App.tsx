import { ThreeDMarqueeDemo } from './components/ThreeDMarqueeDemo'
import { WorldMapDemo } from './components/WorldMapDemo'

function App() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4 gap-20">
      <ThreeDMarqueeDemo />
      <WorldMapDemo />
    </div>
  )
}

export default App
