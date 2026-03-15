import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackBar from './components/StackBar';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';

export default function App() {
  useEffect(() => {
    let timeoutId;
    const handleScroll = () => {
      document.body.classList.add('scanning');
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        document.body.classList.remove('scanning');
      }, 800);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StackBar />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <footer>
      </footer>
    </>
  );
}
