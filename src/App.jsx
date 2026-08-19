import { useEffect } from 'react';
import SkipLink from './components/SkipLink';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StackBar from './components/StackBar';
import Projects from './components/Projects';
import Experience from './components/Experience';
import OpenSource from './components/OpenSource';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

// Section order drives the numbering shown in each header.
const SECTIONS = [Projects, Experience, OpenSource, Skills, Education, Contact];

const SCAN_GLOW_MS = 800;

function useScrollGlow() {
  useEffect(() => {
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduceMotion) return undefined;
    let timeoutId;
    const handleScroll = () => {
      document.body.classList.add('scanning');
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => document.body.classList.remove('scanning'), SCAN_GLOW_MS);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);
}

export default function App() {
  useScrollGlow();

  return (
    <>
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <StackBar />
        {SECTIONS.map((Section, i) => (
          <Section key={Section.name} num={String(i + 1).padStart(2, '0')} />
        ))}
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
