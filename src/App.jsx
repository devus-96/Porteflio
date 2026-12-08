import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import ProcessSection from './components/ProcessSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import {InteractiveGrid} from './components/interactive-grid';
import SkillsSection from './components/SkillsSection';
import './index.css';

function App() {
  return (
    <div className="flex flex-col">
      <InteractiveGrid className="page-section bg-[#111111]">
        <Navbar />
        <Hero />
      </InteractiveGrid>

      <main className="flex-grow">
        <section
          aria-label="Introduction"
          className="page-section flex items-center px-6 py-12"
        >
          <div className="w-full max-w-7xl mx-auto">
            <p className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#c8c8c8] leading-[1.05]">
              I combine years of expertise in web design and mobile and web development
              to transform your ideas into user experiences.
            </p>
          </div>
        </section>
        <ProjectSection />
        <SkillsSection />
        <ProcessSection />
        <InteractiveGrid className="page-section bg-[#111111]">
          <AboutSection />
          <Footer />
        </InteractiveGrid>
      </main>
    </div>
  );
}

export default App;