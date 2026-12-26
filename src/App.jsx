import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Background from './components/layout/Background';
import Hero from './sections/Hero';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import Toast from './components/ui/Toast';
import useToast from './hooks/useToast';
import useTheme from './hooks/useTheme';

export default function App() {
  const { toggleTheme } = useTheme();
  const { toast, showToast } = useToast();
  return (
    <>
      <Background />
      <Header onToggleTheme={toggleTheme} />
      <main className="pt-20 sm:pt-24">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact onNotify={showToast} />
      </main>
      <Footer />
      <Toast toast={toast} />
    </>
  );
}
