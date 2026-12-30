import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MyWork from './components/MyWork';
import About from './components/About';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar />
      <main>
        <Hero />
        <MyWork />
        <About />
      </main>
      <ContactFooter />
    </div>
  );
}
