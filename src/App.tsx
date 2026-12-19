import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ResumeSection } from './components/ResumeSection'

export function App() {
  return (
    <div id="top" className="page-shell">
      <Header />

      <main className="container main-content">
        <HeroSection />
        <ProjectsSection />
        <ResumeSection />
      </main>

      <Footer />
    </div>
  )
}

export default App
