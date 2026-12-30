import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tags = ['UX/UI Design', 'Healthcare', 'Mental Wellness', 'Mobile App', 'Figma'];

const projectDetails = [
  { label: 'PROJECT NAME', value: 'MINDFUL' },
  { label: 'PROJECT TYPE', value: 'Self-initiated concept' },
  { label: 'MY ROLE', value: 'UX/UI Designer' },
  { label: 'PLATFORM', value: 'Mobile application' },
  { label: 'INDUSTRY', value: 'Healthcare & Mental Wellness' },
  { label: 'DESIGN TOOL', value: 'Figma' },
  { label: 'FOCUS', value: 'User experience and interface design' },
];

const journeySteps = [
  { step: 'STEP 01', title: 'Welcome and onboarding', desc: 'User opens the app and learns about its purpose.' },
  { step: 'STEP 02', title: 'Explore the homepage', desc: 'User sees upcoming appointments, quick actions, and mental wellness resources.' },
  { step: 'STEP 03', title: 'Find a psychologist', desc: 'User searches for a psychologist by name or specialization category.' },
  { step: 'STEP 04', title: 'View psychologist profile', desc: 'User reviews qualifications, experience, and consultation fees.' },
  { step: 'STEP 05', title: 'Choose appointment type', desc: 'User selects online or in-person therapy.' },
  { step: 'STEP 06', title: 'Schedule an appointment', desc: 'User picks a convenient date and consultation time.' },
  { step: 'STEP 07', title: 'Review booking', desc: 'User checks the selected psychologist, date, time, and payment information.' },
  { step: 'STEP 08', title: 'Manage appointments', desc: 'User views upcoming and previous appointments.' },
];

const designProcess = [
  { title: 'Research and discovery', desc: 'Explored challenges users face when searching for psychologists, comparing services, and managing appointments.' },
  { title: 'Information architecture', desc: 'Organized the application into clear sections including onboarding, psychologist discovery, appointment scheduling, and profile.' },
  { title: 'Wireframing', desc: 'Mapped out screen layouts, user flows, and key interactions before developing final visuals.' },
  { title: 'UI design', desc: 'Created a calming visual identity using a purple and lavender palette, clean cards, and clear typography.' },
  { title: 'Prototyping', desc: 'Connected key screens in Figma to demonstrate the psychologist discovery and appointment booking journey.' },
];

const screenBreakdown = [
  { screen: 'SCREEN 1', title: 'Splash screen', desc: 'Introduces the MINDFUL brand through a clean, calming layout, brain/mindfulness logo mark, and a brief statement emphasizing the importance of mental well-being.' },
  { screen: 'SCREEN 2', title: 'Onboarding', desc: 'Introduces users to the platform and communicates how they can access professional psychological support.' },
  { screen: 'SCREEN 3', title: 'Home dashboard', desc: 'Provides users with a personalized welcome, upcoming appointment information, and quick access to the application’s main features.' },
  { screen: 'SCREEN 4', title: 'Find a psychologist', desc: 'Allows users to search for psychologists and explore professionals based on categories such as anxiety, stress, and trauma.' },
  { screen: 'SCREEN 5', title: 'Psychologist profile', desc: 'Displays the selected psychologist’s profile, professional experience, specializations, consultation fees, and available session times.' },
  { screen: 'SCREEN 6', title: 'Appointment type selection', desc: 'Allows users to choose between online and in-person therapy sessions while exploring available therapy categories and pricing.' },
  { screen: 'SCREEN 7', title: 'Appointment scheduling', desc: 'Displays an interactive calendar and available time slots, making it easy for users to choose a suitable appointment.' },
  { screen: 'SCREEN 8', title: 'Booking review and payment', desc: 'Allows users to review their selected psychologist, appointment type, date, time, and payment method before confirming.' },
  { screen: 'SCREEN 9', title: 'Appointment management', desc: 'Organizes appointments into upcoming and past sessions, allowing users to keep track of their therapy bookings.' },
];

const colorPalette = [
  { name: 'Primary Purple', hex: '#7C3AED' },
  { name: 'Light Lavender', hex: '#EDE9FE' },
  { name: 'Soft Purple', hex: '#A78BFA' },
  { name: 'White', hex: '#FFFFFF' },
];

const uiComponents = [
  'Search bar and search filters',
  'Psychologist profile cards',
  'Specialization category chips',
  'Appointment cards',
  'Calendar and time selectors',
  'Payment selection cards',
  'Primary and secondary buttons',
  'Bottom navigation',
  'Booking review cards',
];

const uxConsiderations = [
  { title: 'Accessibility', desc: 'Readable text and clear navigation.' },
  { title: 'Simplicity', desc: 'Straightforward appointment booking.' },
  { title: 'User control', desc: 'Flexibility to choose online or in-person sessions.' },
  { title: 'Transparency', desc: 'Clear consultation information and exact pricing.' },
  { title: 'Consistency', desc: 'Consistent interface layouts and components.' },
  { title: 'Privacy', desc: 'Respectful and discreet mental healthcare experience.' },
  { title: 'Convenience', desc: 'Appointment scheduling and management in one platform.' },
];

const futureImprovements = [
  'Secure in-app video consultations',
  'Private messaging between patients and psychologists',
  'Appointment reminders and notifications',
  'Psychologist ratings and reviews',
  'Appointment cancellation and rescheduling',
  'Secure patient profiles and records',
  'Mental wellness articles and educational resources',
  'Mood tracking and personal wellness journaling',
  'Emergency mental health support information',
  'Additional accessibility features',
];

export default function MindfulCaseStudy({ onBack, onNext }) {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.mindful-hero-fade', {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.mindful-section').forEach((section) => {
        gsap.from(section, {
          opacity: 0,
          y: 40,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-white text-[#111827]">
      {/* Dark Navy Top Strip for Navbar */}
      <div className="h-20 bg-[#04234B]" />

      {/* Hero Header */}
      <section className="mx-auto max-w-5xl px-6 pt-12 pb-16 md:px-10">
        <div className="mindful-hero-fade">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            MINDFUL
          </h1>
          <p className="mt-2 text-sm font-medium text-[#4B5563] sm:text-base">
            Your mental well-being is our priority.
          </p>
          <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
            Find support. Find balance. Find yourself.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-1 text-[11px] font-medium text-[#374151]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mindful-hero-fade mt-8 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/Mindful Hero Image.png"
            alt="Mindful hero showcase"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* 1. Project overview */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          1. Project overview
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7 space-y-4 text-sm leading-relaxed text-[#4B5563]">
            <h3 className="text-base font-bold text-[#111827]">
              MINDFUL – Mental Wellness &amp; Psychology Booking App
            </h3>
            <p>
              MINDFUL is a conceptual mobile application designed to make accessing
              mental health support easier, more convenient, and more accessible.
            </p>
            <p>
              The application connects individuals with professional psychologists, allowing
              users to explore available specialists, learn about their services, and book
              therapy appointments through a simple digital platform.
            </p>
            <p>
              Users can choose between online and in-person consultations, select their
              preferred therapy type, schedule appointments, and manage their bookings.
            </p>
            <p>
              The application also incorporates mental wellness resources and communication
              features to encourage individuals to prioritize their mental well-being.
            </p>
            <p>
              My goal was to create a welcoming, intuitive, and user-friendly experience
              that simplifies the process of finding professional psychological support.
            </p>
          </div>

          <div className="md:col-span-5">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                Project details
              </h4>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {projectDetails.map((item) => (
                  <div key={item.label}>
                    <dt className="text-[10px] font-semibold uppercase tracking-wider text-[#9CA3AF]">
                      {item.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold text-[#111827]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The problem statement & 3. The solution */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              2. The problem statement
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                Mental health is an important part of overall well-being, yet finding and
                booking professional support can sometimes be challenging.
              </p>
              <p>
                Individuals may struggle to find suitable psychologists, understand
                available therapy services, compare consultation fees, or arrange
                appointments that fit their schedules.
              </p>
              <p>
                Additionally, some individuals may feel overwhelmed by the process of
                seeking professional support because they are unsure where to begin.
              </p>
              <p>
                The design challenge was to create a simple and supportive digital
                experience that helps users discover suitable mental health professionals
                and conveniently book psychological consultations.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              3. The solution
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                MINDFUL provides a centralized digital platform where users can discover
                psychologists and manage their mental wellness appointments.
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1 text-xs">
                {[
                  'Search for qualified psychologists.',
                  'View consultation fees.',
                  'Explore different mental health categories.',
                  'Schedule appointments at convenient times.',
                  'View professional profiles and specializations.',
                  'Review booking and payment information.',
                  'Choose between online and in-person sessions.',
                  'Manage upcoming and past bookings.',
                  'Select different therapy categories.',
                  'Explore mental wellness resources.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#6B7280]">
                The overall design focuses on simplicity, convenience, accessibility, and
                creating a welcoming digital experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Target audience */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          4. Target audience
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          MINDFUL is designed for individuals who want convenient access to professional
          psychological support and mental wellness services.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">Primary target audience</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Young adults experiencing stress, anxiety, or emotional challenges.</li>
              <li>Working professionals seeking psychological support.</li>
              <li>Students dealing with academic pressure and personal responsibilities.</li>
              <li>Individuals interested in therapy and personal well-being.</li>
              <li>People who prefer online psychological consultations.</li>
              <li>Individuals looking for convenient in-person therapy services.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">User needs</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Easy access to qualified psychologists.</li>
              <li>Convenient appointment booking.</li>
              <li>Clear information about therapy services.</li>
              <li>Transparent consultation fees.</li>
              <li>Flexible consultation options.</li>
              <li>Simple appointment management.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. User persona */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          5. User persona
        </h2>
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#111827]">Lerato Lek</h3>
              <p className="text-xs text-[#6B7280]">
                Illustrative user persona • 26 years old • Young professional
              </p>
            </div>
            <span className="self-start rounded-full bg-[#7C3AED]/10 px-3 py-1 text-[11px] font-semibold text-[#7C3AED]">
              Conceptual persona
            </span>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Lerato is a young professional balancing work responsibilities and personal
            commitments. She wants to access professional mental health support but finds
            it difficult to identify suitable psychologists and arrange appointments
            around her schedule.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Goals</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Find a qualified psychologist</li>
                <li>Book therapy conveniently</li>
                <li>Access online consultations</li>
                <li>Manage appointments with simple booking</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Pain points</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Difficulty finding mental health specialists</li>
                <li>Unclear consultation fees and availability</li>
                <li>Limited information about therapy options</li>
                <li>Difficulty scheduling around work</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Design opportunity</h4>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                Design an intuitive mobile application that simplifies psychologist
                discovery and appointment scheduling while offering transparent pricing
                and flexible consultation options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. User journey */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          6. User journey
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The MINDFUL user journey was designed to guide individuals through the process
          of finding a psychologist and booking a consultation.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {journeySteps.map((item) => (
            <div
              key={item.step}
              className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {item.step}
              </span>
              <h3 className="mt-1.5 text-sm font-bold text-[#111827]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Design process */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          7. Design process
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          My design process focused on understanding the user journey and creating an
          interface that makes accessing psychological support easier.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {designProcess.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
            >
              <h3 className="text-sm font-bold text-[#111827]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5E7EB] shadow-sm">
          <img
            src="/images/mindful wireframe.png"
            alt="Mindful wireframes"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* 8. Final UI designs */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          8. Final UI designs
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The final design consists of nine mobile application screens demonstrating the
          MINDFUL user experience.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/mindful UI.png"
            alt="Mindful final UI screens"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {screenBreakdown.map((item) => (
            <div
              key={item.screen}
              className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {item.screen}
              </span>
              <h3 className="mt-1 text-sm font-bold text-[#111827]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Visual design and design system */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          9. Visual design and design system
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The MINDFUL interface uses a calming purple and white colour palette to create a
          welcoming, modern, and consistent visual experience.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <h3 className="text-sm font-bold text-[#111827] mb-3">Colour palette</h3>
            <div className="grid grid-cols-2 gap-3">
              {colorPalette.map((color) => (
                <div
                  key={color.name}
                  className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5"
                >
                  <div
                    className="h-9 w-9 shrink-0 rounded-lg border border-black/10"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <p className="text-xs font-bold text-[#111827]">{color.name}</p>
                    <p className="text-[11px] text-[#6B7280]">{color.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="md:col-span-6 space-y-5">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
              <h3 className="text-sm font-bold text-[#111827]">Typography</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                A clean sans-serif typography style was selected to support readability
                and create a modern interface.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
              <h3 className="text-sm font-bold text-[#111827]">UI components</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {uiComponents.map((comp) => (
                  <span
                    key={comp}
                    className="rounded-full border border-[#E5E7EB] bg-white px-3 py-1 text-[11px] font-medium text-[#374151]"
                  >
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Key UX considerations */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          10. Key UX considerations
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Throughout the design process, I focused on the following principles:
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {uxConsiderations.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
            >
              <h3 className="text-sm font-bold text-[#111827]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11. Future improvements */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          11. Future improvements
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Although the current concept covers the main psychologist discovery and
          appointment booking journey, there are opportunities to expand the platform.
        </p>
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
          <h3 className="text-sm font-bold text-[#111827]">Future improvements include:</h3>
          <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs text-[#4B5563]">
            {futureImprovements.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7C3AED]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Explore MINDFUL CTA */}
      <section className="mindful-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
              12. PROJECT PROTOTYPE
            </span>
            <h3 className="mt-1.5 text-2xl font-bold text-[#111827]">
              Explore MINDFUL
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              Designed in Figma. Explore the complete interface designs and interactive
              prototype.
            </p>
            <div className="mt-5">
              <a
                href="https://www.figma.com/design/o1G7ZsqZt53dxP6zHTZqmL/Mindful?node-id=0-1&t=QYbit6k3WMsqGrCa-1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#04234B] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#07346d]"
              >
                <span>Figma prototype</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl bg-white p-5 border border-[#E5E7EB]">
            <h4 className="text-xs font-bold text-[#111827]">Project credits</h4>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">DESIGNED BY</dt>
                <dd className="font-semibold text-[#111827]">Refiloe Cherane</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">ROLE</dt>
                <dd className="font-semibold text-[#111827]">UX/UI Designer</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">PROJECT</dt>
                <dd className="font-semibold text-[#111827]">MINDFUL App</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">TOOL</dt>
                <dd className="font-semibold text-[#111827]">Figma</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Prev / Next */}
        <div className="mt-10 flex items-center justify-between border-t border-[#E5E7EB] pt-6">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#4B5563] transition-colors hover:text-[#111827] cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 rounded-full bg-[#04234B] px-5 py-2 text-xs font-semibold text-white transition-all hover:bg-[#07346d] cursor-pointer"
          >
            <span>Next project</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

