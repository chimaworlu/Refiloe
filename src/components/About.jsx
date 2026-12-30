import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-fade', {
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#F3F4F6] py-20 sm:py-24 px-6 md:px-10"
    >
      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-14">
        {/* Portrait */}
        <div className="about-fade md:col-span-5">
          <div className="overflow-hidden rounded-2xl shadow-sm">
            <img
              src="/images/Refiloe Cherane.png"
              alt="Refiloe Cherane portrait"
              className="h-auto w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="about-fade md:col-span-7">
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            About Me.
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
            <p>
              I&rsquo;m a UX/UI Designer with a background in Software Development and a
              passion for creating intuitive, engaging, and user-centered digital
              experiences. I enjoy transforming ideas and real-world problems into
              meaningful design solutions that balance creativity, functionality,
              and usability.
            </p>
            <p>
              With an understanding of both design and development, I bring a
              unique perspective to the design process, from researching user needs
              and creating wire-frames to developing interactive prototypes and
              high-fidelity interfaces in Figma.
            </p>
            <p>
              I&rsquo;m constantly exploring new design trends, technologies, and
              innovative ways to improve digital experiences. My goal is to create
              designs that not only look good but make people&rsquo;s lives easier.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

