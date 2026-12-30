import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tags = ['UX/UI Design', 'Mobile App', 'Figma', 'Concept Project'];

const projectDetails = [
  { label: 'PROJECT TYPE', value: 'Self-initiated concept' },
  { label: 'ROLE', value: 'UX/UI Designer' },
  { label: 'PLATFORM', value: 'Mobile Application' },
  { label: 'DESIGN TOOL', value: 'Figma' },
  { label: 'INDUSTRY', value: 'Transportation & Mobility' },
  { label: 'FOCUS', value: 'UX & Interface Design' },
];

const journeySteps = [
  { step: 'STEP 01', title: 'Launch CARBOOK', desc: 'User opens the application.' },
  { step: 'STEP 02', title: 'Choose a service', desc: 'User selects Ride or Rent.' },
  { step: 'STEP 03', title: 'Enter journey details', desc: 'User chooses pickup and destination locations.' },
  { step: 'STEP 04', title: 'Select a vehicle', desc: 'User explores available vehicles and pricing.' },
  { step: 'STEP 05', title: 'Review booking', desc: 'User checks vehicle, driver and ride information.' },
  { step: 'STEP 06', title: 'Complete payment', desc: 'User reviews the payment breakdown and selects a payment option.' },
  { step: 'STEP 07', title: 'Booking confirmation', desc: 'User receives confirmation and can proceed to live ride tracking.' },
];

const designProcess = [
  { title: 'Research & discovery', desc: 'Identified common transportation booking challenges and needs of regular ride-hailing and rental users.' },
  { title: 'Information architecture', desc: 'Organized the application into clear sections so users can easily access rides, rentals and account features.' },
  { title: 'Wireframing', desc: 'Explored screen layouts, navigation structures and element placement before developing final visuals.' },
  { title: 'UI design', desc: 'Developed a consistent visual identity using a green colour palette, clean typography, vehicle imagery and clear CTAs.' },
  { title: 'Prototyping', desc: 'Designed connected screens in Figma to demonstrate the core ride-booking journey end-to-end.' },
];

const screenBreakdown = [
  { num: '01', title: 'Splash screen', desc: 'Introduces the CARBOOK brand through a clean layout, vehicle imagery and green visual identity.' },
  { num: '02', title: 'Homepage', desc: 'Provides users with access to location selection, journey search and the main Ride and Rent services.' },
  { num: '03', title: 'Pickup & destination selection', desc: 'Allows users to specify their pickup and destination locations before searching for available rides.' },
  { num: '04', title: 'Vehicle selection', desc: 'Displays available vehicles alongside estimated journey duration, seating capacity and pricing.' },
  { num: '05', title: 'Ride information', desc: 'Provides complete ride information, including driver details, vehicle information and estimated pickup time.' },
  { num: '06', title: 'Payment & booking review', desc: 'Allows users to review the payment breakdown and select their preferred payment method.' },
  { num: '07', title: 'Booking confirmation', desc: 'Confirms that the booking has been completed and provides direct access to live ride tracking.' },
];

const colorPalette = [
  { name: 'Primary Green', hex: '#49B675' },
  { name: 'Light Green', hex: '#DDF5E5' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Dark Charcoal', hex: '#1F2937' },
];

const uiComponents = [
  'Navigation bar',
  'Search fields',
  'Vehicle selection cards',
  'Primary & secondary buttons',
  'Payment selection cards',
  'Booking confirmation modal',
  'Map interface elements',
];

const uxConsiderations = [
  { title: 'Simplicity', desc: 'Reducing unnecessary complexity in the booking journey.' },
  { title: 'Consistency', desc: 'Maintaining consistent interface elements across screens.' },
  { title: 'Visual hierarchy', desc: 'Making important information easy to identify.' },
  { title: 'Accessibility', desc: 'Considering readable text, contrast and clearly identifiable buttons.' },
  { title: 'User convenience', desc: 'Keeping the main transportation services easily accessible.' },
  { title: 'Transparency', desc: 'Displaying clear pricing and booking information before confirmation.' },
];

export default function CarbookCaseStudy({ onBack, onNext }) {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.carbook-hero-fade', {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.carbook-section').forEach((section) => {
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
        <div className="carbook-hero-fade">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            CARBOOK
          </h1>
          <p className="mt-2 text-sm font-medium text-[#4B5563] sm:text-base">
            Your journey, simplified.
          </p>
          <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
            A smarter way to book rides and rent vehicles.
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

        <div className="carbook-hero-fade mt-8 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/Cardbook Hero Image.png"
            alt="Carbook hero showcase"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* 01. Project overview */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          01. Project overview
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-7 space-y-4 text-sm leading-relaxed text-[#4B5563]">
            <h3 className="text-base font-bold text-[#111827]">
              CARBOOK – Ride Booking &amp; Car Rental Application
            </h3>
            <p>
              CARBOOK is a conceptual mobile transportation application designed to make
              everyday travel convenient, accessible and user-friendly. The platform allows
              users to book rides, select pickup and drop-off points, explore available
              vehicles, compare prices and complete bookings through a simplified digital
              experience.
            </p>
            <p>
              The application also incorporates a car rental service, providing users with
              the flexibility to either book a ride with a driver or rent a vehicle. My goal
              was to design an intuitive transportation experience that simplifies the
              booking process while prioritising convenience, clarity and ease of use.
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

      {/* 02. The problem & 03. The solution */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              02. The problem
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                Accessing convenient transportation can sometimes be challenging. Users
                may experience difficulties finding available rides, determining
                transportation costs, selecting suitable vehicles and arranging journeys
                without unnecessary complications.
              </p>
              <p>
                Additionally, people looking for car rentals often have to navigate
                separate platforms to find suitable vehicles and manage bookings. The
                challenge was to create a centralised transportation platform that makes
                booking rides and renting vehicles easier, faster and more convenient.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              03. The solution
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                CARBOOK provides users with a simplified platform for accessing
                transportation services in one place, introducing an easy-to-follow
                booking process where users can:
              </p>
              <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 pt-1 text-xs">
                {[
                  'Select between ride booking and car rental services.',
                  'Enter pickup and destination locations.',
                  'Explore available vehicles.',
                  'Compare rates and estimated travel times.',
                  'Review driver and vehicle information.',
                  'Select a payment method.',
                  'Confirm bookings and access ride tracking.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#49B675]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-[#6B7280]">
                The design focuses on reducing unnecessary steps and making important
                booking information easy to understand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Target audience */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          04. Target audience
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The application is designed for individuals who need convenient and flexible
          transportation.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">Primary users</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Working professionals travelling to and from work.</li>
              <li>Students needing convenient everyday transportation.</li>
              <li>Everyday commuters.</li>
              <li>Tourists and visitors exploring unfamiliar locations.</li>
              <li>Individuals who occasionally require rental vehicles.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">User needs</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Convenient ride booking.</li>
              <li>Transparent transportation pricing.</li>
              <li>Easy navigation.</li>
              <li>Reliable transportation information.</li>
              <li>Simple payment and booking management.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 05. User persona */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          05. User persona
        </h2>
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#111827]">Mpho Mokoena</h3>
              <p className="text-xs text-[#6B7280]">
                Illustrative persona • 27 years old • Working professional
              </p>
            </div>
            <span className="self-start rounded-full bg-[#49B675]/15 px-3 py-1 text-[11px] font-semibold text-[#143D29]">
              Conceptual persona
            </span>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Mpho works in Johannesburg and regularly requires transportation for work,
            shopping and social activities.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Goals</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Find convenient transportation</li>
                <li>Know trip costs before confirming</li>
                <li>Access reliable ride information</li>
                <li>Save time when arranging journeys</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Pain points</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Unclear transportation pricing</li>
                <li>Difficulty finding available rides</li>
                <li>Complicated booking processes</li>
                <li>Concerns about transportation safety</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Design opportunity</h4>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4B5563]">
                Create a straightforward booking experience that provides clear pricing,
                accessible vehicle information and a convenient way to arrange
                transportation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 06. User journey */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          06. User journey
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The CARBOOK booking journey was designed to guide users through a simple
          sequence of interactions.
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

      {/* 07. Design process */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          07. Design process
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          I approached this project by focusing on the overall user journey and how each
          screen contributes to the booking experience.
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
            src="/images/Carbook wireframe.png"
            alt="Carbook wireframes"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* 08. Final UI designs */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          08. Final UI designs
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The final design consists of seven main screens that demonstrate the CARBOOK
          ride-booking experience.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/Carbook UI.png"
            alt="Carbook final UI screens"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {screenBreakdown.map((item) => (
            <div
              key={item.num}
              className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5"
            >
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {item.num}
              </span>
              <h3 className="mt-1 text-sm font-bold text-[#111827]">{item.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 09. Visual design and design system */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          09. Visual design and design system
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The CARBOOK interface uses a minimal and modern visual approach, with green as
          its primary brand colour.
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
                A clean, modern sans-serif typography style was selected to support
                readability and create a clear visual hierarchy.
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
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          10. Key UX considerations
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          Throughout the design process, I focused on six core usability principles.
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

      {/* Explore CARBOOK CTA */}
      <section className="carbook-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
              11. PROJECT GALLERY AND PROTOTYPE
            </span>
            <h3 className="mt-1.5 text-2xl font-bold text-[#111827]">
              Explore the CARBOOK design
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              Designed in Figma. View the complete interface designs and interactive
              prototype.
            </p>
            <div className="mt-5">
              <a
                href="https://www.figma.com/design/duhtqDNbkUHfFPVdO2Wdjc/carbook?node-id=82-866&t=hxVQX1IaOzLwL25y-1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#04234B] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#07346d]"
              >
                <span>Open Figma Prototype</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl bg-white p-5 border border-[#E5E7EB]">
            <dl className="space-y-2.5 text-xs">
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
                <dd className="font-semibold text-[#111827]">CARBOOK App</dd>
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

