import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, ChevronUp, Copy } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function ContactFooter() {
  const footerRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-fade', {
        opacity: 0,
        y: 35,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('refiloerhenolda97@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const scrollToTop = () => {
    const state = { y: window.scrollY };
    gsap.to(state, {
      y: 0,
      duration: 1.05,
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo(0, state.y),
    });
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-[#04234B] pt-20 pb-10 text-white px-6 md:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          {/* Left Column */}
          <div className="contact-fade md:col-span-5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/75">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-white" />
              <span>CONTACT</span>
            </div>

            <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
              Get in
              <br />
              Touch
            </h2>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/75 sm:text-sm">
              Have a project in mind or a question? I&rsquo;d love to hear from you.
            </p>

            <div className="mt-6">
              <a
                href="https://www.linkedin.com/in/refiloe-rhenolda-cherane-580295226/?lipi=urn%3Ali%3Apage%3Ad_flagship3_messaging_conversation_detail%3BJ8mdejnrQKaD45MOnHm1sQ%3D%3D"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                <span className="flex h-4 w-4 items-center justify-center rounded-sm bg-white text-[10px] font-extrabold text-[#04234B]">
                  in
                </span>
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-white/80" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="contact-fade md:col-span-7 md:pt-6">
            <div className="divide-y divide-white/15 border-b border-white/15">
              <div className="flex flex-col items-start gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  ADDRESS
                </span>
                <span className="text-xs font-semibold text-white sm:text-sm">
                  Centurion, Pretoria
                </span>
              </div>

              <div className="flex flex-col items-start gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  PHONE
                </span>
                <a
                  href="tel:+27818657287"
                  className="text-xs font-semibold text-white transition-opacity hover:opacity-80 sm:text-sm"
                >
                  +27 81 865 7287
                </a>
              </div>

              <div className="flex flex-col items-start gap-1 py-4 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
                  EMAIL
                </span>
                <div className="flex items-center gap-2.5">
                  <a
                    href="mailto:refiloerhenolda97@gmail.com"
                    className="break-all text-xs font-semibold text-white transition-opacity hover:opacity-80 sm:text-sm"
                  >
                    refiloerhenolda97@gmail.com
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title={copied ? 'Copied!' : 'Copy email'}
                    className="text-white/65 transition-colors hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-white/80">
          <span>Thank You!</span>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 rounded-full bg-white/10 px-4 py-1.5 text-xs font-medium text-white transition-all duration-200 hover:bg-white/20 active:scale-95 cursor-pointer"
          >
            <span>Back to top</span>
            <ChevronUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

