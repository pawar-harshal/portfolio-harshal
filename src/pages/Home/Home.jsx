import Header from "../../components/Header/Header";
import HeroSection from "../../components/HeroSection/HeroSection";
import TechMarquee from "../../components/TechMarquee/TechMarquee";
import AboutSection from "../../components/AboutSection/AboutSection";
import WorkSection from "../../components/WorkSection/WorkSection";
import ProjectsSection from "../../components/ProjectsSection/ProjectsSection";
import StackSection from "../../components/StackSection/StackSection";
import ContactSection from "../../components/ContactSection/ContactSection";
import Footer from "../../components/Footer/Footer";
import useScrollSpy from "../../hooks/useScrollSpy";

/**
 * Single-page portfolio — every section lives here and "navigation"
 * is really scrolling to an anchor (data/config.js -> sections).
 * useScrollSpy keeps Header's active-link highlight in sync.
 */
function Home({ theme, toggleTheme, preloaderDone }) {
  const activeSection = useScrollSpy();

  return (
    <>
      <Header theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />
      <main id="main">
        <HeroSection preloaderDone={preloaderDone} />
        <TechMarquee />
        <AboutSection />
        <WorkSection />
        <ProjectsSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

export default Home;
