import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MyWork from './components/MyWork';
import About from './components/About';
import ContactFooter from './components/ContactFooter';
import FreshcartCaseStudy from './pages/FreshcartCaseStudy';
import CarbookCaseStudy from './pages/CarbookCaseStudy';
import MindfulCaseStudy from './pages/MindfulCaseStudy';

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  const handleNavigate = (href) => {
    if (activeProject) {
      setActiveProject(null);
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar onNavigate={handleNavigate} />
      <main>
        {activeProject === 'freshcart' ? (
          <FreshcartCaseStudy onBack={() => setActiveProject(null)} />
        ) : activeProject === 'carbook' ? (
          <CarbookCaseStudy
            onBack={() => setActiveProject(null)}
            onNext={() => setActiveProject('mindful')}
          />
        ) : activeProject === 'mindful' ? (
          <MindfulCaseStudy
            onBack={() => setActiveProject('carbook')}
            onNext={() => setActiveProject('freshcart')}
          />
        ) : (
          <>
            <Hero />
            <MyWork onSelectProject={(id) => setActiveProject(id)} />
            <About />
          </>
        )}
      </main>
      <ContactFooter />
    </div>
  );
}
