import AboutSection from './components/AboutSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ServicesSection from './components/ServicesSection'
import WorkflowSection from './components/WorkflowSection'

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WorkflowSection />
      </main>
    </div>
  )
}

export default App
