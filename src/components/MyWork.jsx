import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'carbook',
    title: 'Carbook',
    description:
      'CARBOOK is a conceptual mobile transportation app designed to make booking rides and renting cars simpler, more convenient and more accessible.',
    image: '/images/Carbook.png',
    reverse: false,
  },
  {
    id: 'mindful',
    title: 'Mindful',
    description:
      'MINDFUL is a conceptual mobile app designed to make finding professional psychologists and booking therapy sessions easier and more accessible.',
    image: '/images/Mindful.png',
    reverse: true,
  },
  {
    id: 'freshcart',
    title: 'Freshcart',
    description:
      'Freshcart is a conceptual online grocery shopping platform designed to make purchasing fresh produce and everyday grocery essentials more convenient, accessible and enjoyable.',
    image: '/images/Freshcart.png',
    reverse: false,
  },
];

export default function MyWork({ onSelectProject }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.work-heading', {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.work-heading',
          start: 'top 85%',
          once: true,
        },
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.from(card, {
          opacity: 0,
          y: 45,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 82%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="bg-white py-20 sm:py-24 px-6 md:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="work-heading text-center text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
          My Work
        </h2>

        <div className="mt-14 space-y-16 sm:space-y-24">
          {projects.map((project) => (
            <article
              key={project.id}
              className={`project-card grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12`}
            >
              {/* Image Column */}
              <div
                className={`md:col-span-7 ${
                  project.reverse ? 'md:order-2' : 'md:order-1'
                }`}
              >
                <div className="overflow-hidden rounded-2xl shadow-sm transition-transform duration-500 hover:scale-[1.015]">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    className="h-auto w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              {/* Text Column */}
              <div
                className={`md:col-span-5 ${
                  project.reverse ? 'md:order-1' : 'md:order-2'
                }`}
              >
                <h3 className="text-2xl font-bold text-[#111827] sm:text-[26px]">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                  {project.description}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => {
                      if (onSelectProject) {
                        onSelectProject(project.id);
                      }
                    }}
                    className="inline-flex items-center justify-center rounded-full bg-[#04234B] px-6 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#07346d] hover:shadow-md active:scale-95 cursor-pointer"
                  >
                    View Project
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

