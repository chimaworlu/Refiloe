import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onNavigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOverlayRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen || !menuOverlayRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        menuOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.mobile-nav-item',
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          delay: 0.08,
          ease: 'power2.out',
        }
      );
    }, menuOverlayRef);

    return () => ctx.revert();
  }, [menuOpen]);

  const closeMenu = () => {
    if (!menuOverlayRef.current) {
      setMenuOpen(false);
      return;
    }
    gsap.to(menuOverlayRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.inOut',
      onComplete: () => setMenuOpen(false),
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#04234B]/75 backdrop-blur-md py-4 shadow-[0_8px_32px_rgba(0,0,0,0.18)]'
            : 'bg-transparent py-6'
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 md:px-10">
          <a
            href="#home"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('#home');
              }
            }}
            className="flex items-center transition-opacity hover:opacity-85"
            aria-label="Refiloe Cherane Home"
          >
            <img
              src="/images/LOGO.svg"
              alt="Refiloe Cherane Logo"
              className="h-7 w-auto"
            />
          </a>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    if (onNavigate) {
                      e.preventDefault();
                      onNavigate(link.href);
                    }
                  }}
                  className="text-sm font-medium text-white/85 transition-colors duration-200 hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-white p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      {/* Full-Screen Mobile Menu */}
      {menuOpen && (
        <div
          ref={menuOverlayRef}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[#04234B] px-6 py-6 text-white md:hidden"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <a
              href="#home"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('#home');
                }
                closeMenu();
              }}
              className="flex items-center transition-opacity hover:opacity-85"
              aria-label="Refiloe Cherane Home"
            >
              <img
                src="/images/LOGO.svg"
                alt="Refiloe Cherane Logo"
                className="h-7 w-auto"
              />
            </a>
            <button
              type="button"
              onClick={closeMenu}
              className="p-1.5 text-white rounded-md hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Center Links */}
          <ul className="flex flex-col items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href} className="mobile-nav-item">
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="text-2xl font-bold tracking-tight text-white/90 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Bottom LinkedIn */}
          <div className="mobile-nav-item flex justify-center pb-4">
            <a
              href="https://www.linkedin.com/in/refiloe-rhenolda-cherane-580295226/?lipi=urn%3Ali%3Apage%3Ad_flagship3_messaging_conversation_detail%3BJ8mdejnrQKaD45MOnHm1sQ%3D%3D"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-sm bg-white text-xs font-extrabold text-[#04234B]">
                in
              </span>
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4 text-white/80" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
