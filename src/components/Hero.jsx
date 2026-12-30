import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown } from 'lucide-react';

const FULL_TEXT = "I\u2019m Refiloe Cherane.";

export default function Hero() {
  const [displayedText, setDisplayedText] = useState('');
  const subtitleRef = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    const state = { count: 0 };
    const tl = gsap.timeline({ delay: 0.2 });

    tl.to(state, {
      count: FULL_TEXT.length,
      duration: 1.5,
      ease: 'none',
      onUpdate: () => {
        setDisplayedText(FULL_TEXT.slice(0, Math.round(state.count)));
      },
    })
      .fromTo(
        subtitleRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo(
        scrollIndicatorRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.2'
      );

    const onScroll = () => {
      if (!scrollIndicatorRef.current) return;
      if (window.scrollY > 40) {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 0,
          y: 10,
          duration: 0.3,
          ease: 'power2.out',
          pointerEvents: 'none',
        });
      } else {
        gsap.to(scrollIndicatorRef.current, {
          opacity: 1,
          y: 0,
          duration: 0.3,
          ease: 'power2.out',
          pointerEvents: 'auto',
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      tl.kill();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center justify-center bg-[#04234B] px-6 pt-24 pb-20 text-center text-white"
    >
      <div className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          <span>{displayedText}</span>
          <span className="typing-cursor" aria-hidden="true" />
        </h1>
        <p
          ref={subtitleRef}
          className="mt-4 text-base italic tracking-wide text-white/85 sm:text-lg opacity-0"
        >
          UX/UI Designer
        </p>
      </div>

      {/* Scroll to explore */}
      <a
        ref={scrollIndicatorRef}
        href="#projects"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white opacity-0"
      >
        <span>Scroll to explore</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </a>
    </section>
  );
}

