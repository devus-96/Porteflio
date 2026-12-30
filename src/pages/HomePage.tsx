import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import FeaturedProjects from '../components/FeaturedProjects';
import ProcessSection from '../components/ProcessSection';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';
import { InteractiveGrid } from '../components/interactive-grid';
import SkillsSection from '../components/SkillsSection';

const HomePage = () => (
  <div className="flex flex-col max-w-7xl mx-auto min-h-screen">
    <InteractiveGrid className="min-h-[800px] bg-[#111111]">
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
            Je réunis le développement de l’interface, du serveur et la mise en ligne
            pour transformer vos idées en applications utiles.
          </p>
        </div>
      </section>
      <FeaturedProjects />
      <SkillsSection />
      <ProcessSection />
      <InteractiveGrid className="page-section bg-[#111111]">
        <AboutSection />
        <Footer />
      </InteractiveGrid>
    </main>
  </div>
);

export default HomePage;
