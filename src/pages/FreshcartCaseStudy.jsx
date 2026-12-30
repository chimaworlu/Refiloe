import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const tags = ['UX/UI Design', 'E-commerce', 'Retail', 'Desktop Web App', 'Figma'];

const projectDetails = [
  { label: 'PROJECT NAME', value: 'Freshcart' },
  { label: 'MY ROLE', value: 'UX/UI Designer' },
  { label: 'INDUSTRY', value: 'Grocery & Retail' },
  { label: 'TYPE', value: 'Desktop Web App' },
  { label: 'TOOLS', value: 'Figma' },
  { label: 'FOCUS', value: 'User experience and interface design' },
  { label: 'PROJECT DURATION', value: '2 weeks (concept)' },
];

const journeySteps = [
  { step: 'STEP 01', title: 'Explore the homepage', desc: 'The customer enters the Freshcart website and sees available grocery categories and featured products.' },
  { step: 'STEP 02', title: 'Browse grocery categories', desc: 'The customer explores different food/item categories and selects preferred items such as fresh produce.' },
  { step: 'STEP 03', title: 'View product details', desc: 'The customer clicks on a product to see its image, name, price, and description.' },
  { step: 'STEP 04', title: 'Select products', desc: 'The customer chooses the item they want and adds it to their shopping basket.' },
  { step: 'STEP 05', title: 'Review shopping basket', desc: 'The customer views selected items, adjusts quantities, and checks the total.' },
  { step: 'STEP 06', title: 'Proceed to checkout', desc: 'The customer navigates to the checkout page to begin completing the purchase.' },
  { step: 'STEP 07', title: 'Enter contact and delivery information', desc: 'The customer fills in their contact details and delivery address.' },
  { step: 'STEP 08', title: 'Review payment and order details', desc: 'The customer reviews their order summary and confirms their payment method.' },
  { step: 'STEP 09', title: 'Receive order confirmation', desc: 'The customer receives a confirmation message with their order summary and delivery information.' },
];

const designProcess = [
  { title: 'Research and discovery', desc: 'Exploring common challenges in online grocery shopping and understanding what users expect when browsing and purchasing groceries.' },
  { title: 'Information architecture', desc: 'Organizing grocery categories, product details, basket, and checkout steps into a clear structure.' },
  { title: 'User journey planning', desc: 'Mapping the step-by-step flow from landing on the homepage to completing an order.' },
  { title: 'Wireframing and layout planning', desc: 'Designing clean, structured layouts that make it easy for users to browse products and complete checkout.' },
  { title: 'UI design', desc: 'Applying a fresh, modern visual style with clear typography, balanced spacing, and recognizable food imagery.' },
  { title: 'Prototyping', desc: 'Connecting key screens into an interactive prototype to simulate the full online grocery shopping experience.' },
];

const screenBreakdown = [
  { screen: 'SCREEN 1', title: 'Homepage', desc: 'The homepage introduces users to the Freshcart platform with a clean hero section, clear navigation, and quick access to grocery categories. It highlights featured products and seasonal offers to help users start shopping immediately.' },
  { screen: 'SCREEN 2', title: 'Product listing', desc: 'The product listing page displays available groceries within a selected category using a clean grid layout. Users can easily scan product images, names, prices, and add items directly to their basket.' },
  { screen: 'SCREEN 3', title: 'Product details', desc: 'The product details screen provides users with clear information about a selected item, including a large product image, description, price, and quantity selector.' },
  { screen: 'SCREEN 4', title: 'Shopping basket', desc: 'The shopping basket allows users to review all selected items before checking out. Users can adjust quantities, remove items, and see a clear breakdown of their order total.' },
  { screen: 'SCREEN 5', title: 'Checkout', desc: 'The checkout screen is designed to be simple and distraction-free, allowing users to enter their contact details, delivery address, and payment information with ease.' },
  { screen: 'SCREEN 6', title: 'Order confirmation', desc: 'The order confirmation screen reassures users that their order has been placed successfully, displaying a clear order summary and estimated delivery details.' },
];

const colorPalette = [
  { name: 'Primary Dark Green', hex: '#143D29', desc: 'Used for primary buttons, headings, and key brand accents to evoke freshness and trust.' },
  { name: 'Light Green', hex: '#DDF0E4', desc: 'Used for subtle highlights, badges, and supporting UI elements.' },
  { name: 'Off-White / Cream', hex: '#F6F4EC', desc: 'Used for soft section backgrounds to create a warm, welcoming feel.' },
  { name: 'White', hex: '#FFFFFF', desc: 'Used for main content areas and cards to keep the interface clean and breathable.' },
  { name: 'Dark Charcoal', hex: '#1F2937', desc: 'Used for body text and secondary labels to ensure strong readability.' },
];

const uiComponents = [
  'Navigation bar & search',
  'Category cards',
  'Product cards',
  'Quantity selectors',
  'Primary & secondary buttons',
  'Basket summary panel',
  'Checkout form inputs',
  'Order confirmation card',
];

const uxConsiderations = [
  { title: 'Accessibility', desc: 'Clear contrast, readable typography, and intuitive navigation ensure the platform is easy to use for everyone.' },
  { title: 'Simplicity', desc: 'Minimalist layouts and uncluttered screens help users focus on finding and buying groceries.' },
  { title: 'User control', desc: 'Users can easily adjust quantities, remove items, or navigate back at any point in the flow.' },
  { title: 'Transparency', desc: 'Clear pricing, item counts, and order summaries prevent surprises at checkout.' },
  { title: 'Consistency', desc: 'Uniform card styles, button treatments, and spacing create a predictable experience.' },
  { title: 'Visual hierarchy', desc: 'Important actions like "Add to basket" and "Checkout" stand out clearly.' },
  { title: 'Convenience', desc: 'Quick category access and streamlined checkout reduce the time needed to complete an order.' },
  { title: 'Feedback', desc: 'Clear visual states and order confirmation reassure users throughout their journey.' },
  { title: 'Clarity', desc: 'Concise labels and structured product information make decision-making effortless.' },
];

export default function FreshcartCaseStudy({ onBack }) {
  const pageRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    const ctx = gsap.context(() => {
      gsap.from('.case-hero-fade', {
        opacity: 0,
        y: 28,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.case-section').forEach((section) => {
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
        <div className="case-hero-fade">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            FRESHCART
          </h1>
          <p className="mt-2 text-sm font-medium text-[#4B5563] sm:text-base">
            Fresh groceries. Smarter shopping.
          </p>
          <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
            Making online grocery shopping simpler, faster and more convenient.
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

        <div className="case-hero-fade mt-8 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/freshcart Hero Image.png"
            alt="Freshcart hero showcase"
            className="h-auto w-full object-cover"
          />
        </div>
      </section>

      {/* 1. Project overview */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          1. Project overview
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-8 space-y-4 text-sm leading-relaxed text-[#4B5563]">
            <h3 className="text-base font-bold text-[#111827]">
              FRESHCART - Online Grocery Shopping Experience
            </h3>
            <p>
              Freshcart is a conceptual online grocery e-commerce website designed to
              simplify the way people shop for fresh produce and everyday grocery
              essentials.
            </p>
            <p>
              The platform provides customers with a convenient digital shopping
              experience where they can browse grocery categories, explore available
              fresh products, view product information and add items from the comfort
              of their homes.
            </p>
            <p>
              The website allows users to browse grocery categories, search for products,
              view detailed product descriptions, select quantities, and manage their
              shopping basket. Customers can add and review items through an organized
              checkout process, enter delivery preferences and receive confirmation of
              their purchases.
            </p>
            <p>
              The main objective of this project was to design a modern, visually appealing,
              and intuitive e-commerce experience that makes the online grocery shopping
              journey straightforward and enjoyable.
            </p>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#111827]">
                Project details
              </h4>
              <dl className="mt-4 space-y-3.5">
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

      {/* 2. Problem & 3. Solution */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              2. The problem statement
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                Grocery shopping is an essential part of everyday life, yet traditional
                in-store shopping can be time-consuming and challenging for individuals with
                busy schedules.
              </p>
              <p>
                Although online grocery shopping provides an alternative, many existing
                platforms are cluttered, making it difficult to find products, understand
                pricing, or navigate smoothly from browsing to completing a purchase.
              </p>
              <p>
                Users often experience frustration with unclear product information,
                complex navigation, and lengthy checkout processes.
              </p>
              <p>
                The design challenge was to create a simple, organized and visually
                intuitive online grocery platform that addresses these common pain points
                by providing a convenient shopping experience from product discovery to
                order confirmation.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
              3. The solution
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#4B5563]">
              <p>
                The solution was to design Freshcart, a user-friendly online grocery
                shopping platform that allows customers to purchase fresh produce and
                everyday essentials quickly and conveniently.
              </p>
              <p>
                The platform brings together the essential stages of online grocery
                shopping, allowing customers to move smoothly from discovering products to
                completing their purchase through a clear and structured user journey.
              </p>
              <ul className="space-y-2 pt-1">
                {[
                  'Browse by organized grocery categories',
                  'View clear product details and pricing',
                  'Manage items easily in the shopping basket',
                  'Complete orders through a streamlined checkout',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#143D29]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Target audience */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          4. Target audience
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The platform is designed for individuals seeking a convenient and accessible way
          to purchase groceries and everyday essentials online.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">Primary target audience</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Busy working professionals who have limited time for traditional grocery shopping.</li>
              <li>Young adults and students comfortable with digital shopping experiences.</li>
              <li>Families and households purchasing groceries regularly.</li>
              <li>Individuals who prefer shopping from the comfort of their homes.</li>
              <li>Customers who value convenience, accessibility, and clear product information.</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-6">
            <h3 className="text-sm font-bold text-[#111827]">User needs</h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#4B5563] list-disc pl-4">
              <li>Easy access to grocery products and departments.</li>
              <li>Convenient product discovery and browsing.</li>
              <li>Clear product images, descriptions, and pricing.</li>
              <li>Simple product selection and quantity management.</li>
              <li>An organized shopping basket and transparent checkout.</li>
              <li>Confirmation and reliability after completing a purchase.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. User persona */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          5. User persona
        </h2>
        <div className="mt-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#111827]">Thato</h3>
              <p className="text-xs text-[#6B7280]">
                Multimedia specialist • 28 years old • Centurion, South Africa
              </p>
            </div>
            <span className="self-start rounded-full bg-[#143D29]/10 px-3 py-1 text-[11px] font-semibold text-[#143D29]">
              Primary Persona
            </span>
          </div>

          <p className="mt-5 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
            Thato is a young working professional with a demanding schedule and
            numerous responsibilities. Due to his busy lifestyle, he often struggles to
            find time to visit physical grocery stores. He prefers convenient digital
            solutions that allow him to complete everyday tasks without spending
            unnecessary time commuting.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Goals</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Order fresh groceries quickly online</li>
                <li>Find products easily without clutter</li>
                <li>Complete checkout in just a few steps</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Pain points</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Limited time for in-store shopping</li>
                <li>Cluttered e-commerce interfaces</li>
                <li>Unclear pricing and hidden fees</li>
              </ul>
            </div>
            <div className="rounded-xl bg-white p-4 border border-[#E5E7EB]">
              <h4 className="text-xs font-bold text-[#111827]">Design opportunity</h4>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#4B5563] list-disc pl-4">
                <li>Clean category-based browsing</li>
                <li>Clear product cards with quick add</li>
                <li>Streamlined, transparent checkout</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 6. User journey */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          6. User journey
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          A structured user journey was mapped to guide customers through the different
          stages of online grocery shopping, from discovering products to successfully
          completing a purchase.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          7. Design process
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The design process focused on understanding the online grocery shopping
          experience and translating it into a clear, intuitive interface.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
            src="/images/freshcart wireframe.png"
            alt="Freshcart wireframes"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* 8. Final UI designs */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          8. Final UI designs
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The final design consists of six desktop website screens demonstrating the
          Freshcart online grocery shopping experience.
        </p>

        <div className="mt-6 overflow-hidden rounded-2xl shadow-sm">
          <img
            src="/images/Freshcart UI.png"
            alt="Freshcart final UI screens"
            className="h-auto w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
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
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <h2 className="text-xl font-bold text-[#111827] sm:text-2xl">
          9. Visual design and design system
        </h2>
        <p className="mt-2 text-sm text-[#4B5563]">
          The Freshcart interface uses a fresh, organic colour palette and clean
          typography to create a welcoming, trustworthy experience.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-6 space-y-3">
            <h3 className="text-sm font-bold text-[#111827]">Colour palette</h3>
            {colorPalette.map((color) => (
              <div
                key={color.name}
                className="flex items-center gap-4 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3.5"
              >
                <div
                  className="h-10 w-10 shrink-0 rounded-lg border border-black/10"
                  style={{ backgroundColor: color.hex }}
                />
                <div>
                  <p className="text-xs font-bold text-[#111827]">{color.name}</p>
                  <p className="text-[11px] text-[#4B5563]">{color.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="md:col-span-6 space-y-6">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
              <h3 className="text-sm font-bold text-[#111827]">Typography</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                A clean, modern sans-serif typography scale was selected to ensure high
                readability and scannability across all screen sizes.
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-5">
              <h3 className="text-sm font-bold text-[#111827]">Imagery</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
                Vibrant, high-quality product photography highlights the freshness of
                produce and makes browsing more engaging.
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
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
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

      {/* Explore Freshcart CTA */}
      <section className="case-section mx-auto max-w-5xl px-6 py-12 md:px-10">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-7">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
              DESIGN PROTOTYPE
            </span>
            <h3 className="mt-1.5 text-2xl font-bold text-[#111827]">
              Explore Freshcart
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563] sm:text-sm">
              Explore the complete website interface and interactive shopping journey in
              the Figma prototype.
            </p>
            <div className="mt-5">
              <a
                href="https://www.figma.com/file/omEO0YeNyapyEJUsAM6mxo/FRESHCART"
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
                <dt className="text-[#9CA3AF]">DESIGNER</dt>
                <dd className="font-semibold text-[#111827]">Refiloe Cherane</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">ROLE</dt>
                <dd className="font-semibold text-[#111827]">UX/UI Designer</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#9CA3AF]">PROJECT</dt>
                <dd className="font-semibold text-[#111827]">Freshcart</dd>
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
            <span>Back to projects</span>
          </button>

          <button
            type="button"
            onClick={onBack}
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

