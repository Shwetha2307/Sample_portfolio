import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { AmbientBackground } from './components/AmbientBackground';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LabSection } from './components/LabSection';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#09090B] text-[#FAFAFA]">
        <AmbientBackground />

        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />

          <main className="flex-1">
            <Hero />
            <ProjectsSection />
            <CapabilitiesSection />
            <LabSection />
            <AboutSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
