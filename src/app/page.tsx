import Link from "next/link";
import { ArrowRight, Code, ShieldCheck, TrendingUp, Zap, Sparkles, Award, Users, Timer, Smile } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import FAQ from "@/models/FAQ";
import StatsCounter from "@/components/StatsCounter";
import TestimonialSlider from "@/components/TestimonialSlider";

// Fallbacks if database is not populated yet
const MOCK_SERVICES = [
  { title: "Web Development", description: "Bespoke responsive websites built with modern environments (Next.js, React, Node.js, MongoDB) that guarantee speed and scaling.", icon: Code },
  { title: "SEO Optimization", description: "Improve keyword ranks, solve structural bottlenecks, resolve indexing delays, and boost organic conversions.", icon: Zap },
  { title: "Digital Marketing", description: "Paid acquisitions pipelines, content calendar automations, and viral brand messaging across major channels.", icon: TrendingUp },
  { title: "Cybersecurity Solutions", description: "Rock-solid protection setups, full vulnerability testing, compliance audits, and data encryption protocols.", icon: ShieldCheck }
];

const MOCK_FAQS = [
  { question: "How long does a website take?", answer: "Project timelines vary depending on complexity, but most projects are completed within 2 to 6 weeks." },
  { question: "What are your pricing plans?", answer: "We provide tailored estimates. Standard SEO campaigns start at $300, Web Dev at $500, and Security Audits at $700." },
  { question: "Do you offer support?", answer: "Yes, we provide 24/7 technical assistance and continuous server maintenance packages." }
];

async function getHomeData() {
  try {
    await connectDB();
    const dbServices = await Service.find({ active: true }).limit(4);
    const dbFaqs = await FAQ.find().limit(3);

    return {
      services: dbServices.length > 0 ? dbServices : null,
      faqs: dbFaqs.length > 0 ? dbFaqs : null,
    };
  } catch (err) {
    console.warn("Direct DB connection failed on Home Page, utilizing mocks:", err);
    return { services: null, faqs: null };
  }
}

export default async function HomePage() {
  const { services, faqs } = await getHomeData();

  const servicesList = services
    ? services.map((s) => {
        let Icon = Code;
        if (s.title.toLowerCase().includes("seo") || s.title.toLowerCase().includes("search")) Icon = Zap;
        if (s.title.toLowerCase().includes("marketing") || s.title.toLowerCase().includes("digital")) Icon = TrendingUp;
        if (s.title.toLowerCase().includes("cyber") || s.title.toLowerCase().includes("security")) Icon = ShieldCheck;
        return { title: s.title, description: s.description, icon: Icon };
      })
    : MOCK_SERVICES;

  const faqsList = faqs || MOCK_FAQS;

  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden pt-20 pb-28 md:py-40 px-6 flex items-center justify-center text-center">
        {/* Glow Effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary-crimson/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
        
        <div className="max-w-4xl mx-auto flex flex-col items-center relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-border-glass text-accent-gold text-xs font-semibold tracking-wider uppercase mb-6 border border-accent-gold/20">
            <Sparkles className="w-3.5 h-3.5" />
            Top-Tier Digital Agency
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black font-display tracking-tight mb-6 leading-[1.1] text-gradient-gold">
            Empowering Brands with <br />
            <span className="text-gradient-crimson">Digital Excellence</span>
          </h1>

          {/* Subtitle */}
          <p className="text-text-muted text-base sm:text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-sans">
            We merge high-end visual engineering, secure custom databases, and scaling growth funnels to launch stunning websites and secure systems.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center w-full sm:w-auto">
            <Link
              href="/contact"
              className="btn-premium px-8 py-4 rounded-full font-display font-bold text-sm tracking-wide text-text-white transition-all flex items-center justify-center gap-2"
            >
              Get Free Consultation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/portfolio"
              className="btn-premium-outline px-8 py-4 rounded-full font-display font-bold text-sm tracking-wide transition-all flex items-center justify-center"
            >
              View Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="py-24 px-6 bg-black/30 relative">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center max-w-xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
              Our Core <span className="text-accent-gold">Expertise</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base">
              Explore bespoke engineering and marketing blueprints designed to accelerate your corporate visibility and safeguard databases.
            </p>
          </div>

          {/* Grid list */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {servicesList.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="glass-card p-8 group flex flex-col h-full hover:-translate-y-2 duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary-crimson/20 border border-border-glass flex items-center justify-center mb-6 group-hover:bg-accent-gold/20 group-hover:border-accent-gold/40 transition-colors">
                    <Icon className="w-6 h-6 text-accent-gold" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-text-white group-hover:text-accent-gold mb-3 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                    {service.description}
                  </p>
                  <Link
                    href="/services"
                    className="text-xs font-semibold text-accent-gold group-hover:translate-x-2 transition-transform duration-300 inline-flex items-center gap-1 self-start"
                  >
                    Learn More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE US */}
      <section className="py-24 px-6 relative">
        {/* Glow */}
        <div className="absolute top-1/2 left-0 w-[300px] h-[300px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Column Text */}
            <div>
              <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
                Why Choose Nexora
              </span>
              <h2 className="text-3xl md:text-5xl font-black font-display mb-6 leading-tight">
                Architecting Premium <br />
                <span className="text-gradient-crimson">Digital Ecosystems</span>
              </h2>
              <p className="text-text-muted text-sm md:text-base leading-relaxed mb-8">
                We are more than just service providers. We act as your engineering and digital growth partners, bringing robust, high-performance web products and military-grade security parameters to safeguard transactions.
              </p>

              {/* Bullet details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded bg-border-glass border border-border-glass-glow flex-shrink-0">
                    <Award className="w-5 h-5 text-accent-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-white mb-1">Experienced Team</h4>
                    <p className="text-text-muted text-xs leading-relaxed">
                      Handpicked engineers & growth hackers with verified credentials.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded bg-border-glass border border-border-glass-glow flex-shrink-0">
                    <Timer className="w-5 h-5 text-accent-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-white mb-1">Fast Delivery</h4>
                    <p className="text-text-muted text-xs leading-relaxed">
                      Agile sprint milestones ensuring projects land on schedule.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded bg-border-glass border border-border-glass-glow flex-shrink-0">
                    <Users className="w-5 h-5 text-accent-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-white mb-1">24/7 Support</h4>
                    <p className="text-text-muted text-xs leading-relaxed">
                      Continuous monitoring and rapid support ticketing queues.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-2 rounded bg-border-glass border border-border-glass-glow flex-shrink-0">
                    <ShieldCheck className="w-5 h-5 text-accent-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-text-white mb-1">Secure Solutions</h4>
                    <p className="text-text-muted text-xs leading-relaxed">
                      Built-in encryption layers protecting client databases.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column Layout mock */}
            <div className="relative">
              <div className="absolute inset-0 bg-primary-crimson/10 rounded-3xl filter blur-2xl pointer-events-none" />
              <div className="relative rounded-2xl border border-border-glass bg-bg-darker/90 p-8 shadow-2xl glass-card">
                <div className="flex justify-between items-center pb-6 border-b border-border-glass/30 mb-6">
                  <span className="font-display font-bold text-base text-text-white">Nexora Secure Hub</span>
                  <span className="text-[10px] px-2 py-1 rounded bg-green-500/20 text-green-400 font-semibold uppercase tracking-wider">
                    Operational
                  </span>
                </div>
                {/* Simulated UI details */}
                <div className="flex flex-col gap-4">
                  <div className="p-4 rounded-lg bg-black/60 border border-border-glass/40 flex justify-between items-center">
                    <div className="flex gap-3 items-center">
                      <div className="w-2 h-2 rounded-full bg-accent-gold" />
                      <span className="text-xs font-semibold text-text-white">API Response Latency</span>
                    </div>
                    <span className="text-xs text-accent-gold font-mono">14ms (Optimal)</span>
                  </div>
                  <div className="p-4 rounded-lg bg-black/60 border border-border-glass/40 flex justify-between items-center">
                    <div className="flex gap-3 items-center">
                      <div className="w-2 h-2 rounded-full bg-accent-gold" />
                      <span className="text-xs font-semibold text-text-white">SSL Encrypted Handshake</span>
                    </div>
                    <span className="text-xs text-accent-gold font-mono">2048-Bit AES</span>
                  </div>
                  <div className="p-4 rounded-lg bg-black/60 border border-border-glass/40 flex justify-between items-center">
                    <div className="flex gap-3 items-center">
                      <div className="w-2 h-2 rounded-full bg-accent-gold" />
                      <span className="text-xs font-semibold text-text-white">Database Protection Index</span>
                    </div>
                    <span className="text-xs text-accent-gold font-mono">99.98% Safe</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. STATISTICS COUNTER SECTION */}
      <section className="py-16 bg-black/40 border-y border-border-glass px-6">
        <StatsCounter />
      </section>

      {/* 5. FEATURED PROJECTS PREVIEW */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-16 gap-4">
            <div>
              <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
                Portfolio Showcase
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold font-display">
                Featured <span className="text-accent-gold">Case Studies</span>
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-sm font-semibold text-accent-gold hover:underline inline-flex items-center gap-1.5 self-start"
            >
              See All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Carousel Preview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="glass-card overflow-hidden group flex flex-col">
              <div className="h-64 relative bg-gradient-to-br from-primary-crimson/40 to-bg-dark flex items-center justify-center p-8 overflow-hidden">
                {/* Design element */}
                <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 duration-700 pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600')" }} />
                <span className="font-display font-black text-2xl md:text-4xl tracking-wider text-accent-gold drop-shadow-lg relative z-10 select-none">
                  E-COMMERCE HUB
                </span>
                <span className="absolute top-4 left-4 text-[10px] px-2 py-0.5 rounded bg-primary-crimson text-text-white border border-border-glass uppercase tracking-wider font-semibold">
                  Web Development
                </span>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-bold font-display text-text-white mb-3 group-hover:text-accent-gold transition-colors">
                  Interactive E-Commerce Store
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  A custom headless Shopify store built with micro-interactions and high-performance serverless routes. Increased client checkout conversions by 40%.
                </p>
                <div className="flex gap-2.5 flex-wrap">
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">Next.js</span>
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">Shopify API</span>
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">Tailwind CSS</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="glass-card overflow-hidden group flex flex-col">
              <div className="h-64 relative bg-gradient-to-br from-primary-crimson/40 to-bg-dark flex items-center justify-center p-8 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:scale-105 duration-700 pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600')" }} />
                <span className="font-display font-black text-2xl md:text-4xl tracking-wider text-accent-gold drop-shadow-lg relative z-10 select-none">
                  CYBER SECURITY
                </span>
                <span className="absolute top-4 left-4 text-[10px] px-2 py-0.5 rounded bg-primary-crimson text-text-white border border-border-glass uppercase tracking-wider font-semibold">
                  Network Security
                </span>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-xl font-bold font-display text-text-white mb-3 group-hover:text-accent-gold transition-colors">
                  Fintech Audit & Encryption
                </h3>
                <p className="text-text-muted text-sm leading-relaxed mb-6 flex-grow">
                  Conducted a thorough database vulnerability pen-test, auditing schemas and integrating end-to-end data encryption for a regional digital services firm.
                </p>
                <div className="flex gap-2.5 flex-wrap">
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">Pen Testing</span>
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">AES-256</span>
                  <span className="text-[10px] bg-border-glass text-text-muted border border-border-glass/40 px-2.5 py-1 rounded-full">MongoDB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER SECTION */}
      <section className="py-24 bg-black/35 px-6 border-y border-border-glass">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
              Success Reviews
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display">
              Client <span className="text-accent-gold">Testimonials</span>
            </h2>
          </div>
          <TestimonialSlider />
        </div>
      </section>

      {/* 7. FAQ PREVIEW */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
              Support Centre
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-display mb-4">
              Got <span className="text-accent-gold">Questions?</span>
            </h2>
            <p className="text-text-muted text-sm max-w-md mx-auto">
              Find answers to commonly asked questions about our process, pricing models, and timelines.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {faqsList.map((faq, idx) => (
              <div
                key={idx}
                className="p-6 rounded-lg bg-bg-darker/60 border border-border-glass flex flex-col gap-3 shadow-md"
              >
                <h4 className="font-display font-bold text-base text-text-white flex gap-2.5 items-start">
                  <span className="text-accent-gold font-black">Q:</span>
                  {faq.question}
                </h4>
                <p className="text-text-muted text-sm leading-relaxed pl-5 border-l-2 border-primary-crimson">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="btn-premium-outline px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5"
            >
              See All FAQs <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CONTACT CTA BANNER */}
      <section className="py-16 px-6 bg-gradient-to-br from-black to-bg-dark relative">
        <div className="absolute inset-0 bg-primary-crimson/5 blur-[80px] pointer-events-none" />
        <div className="max-w-6xl mx-auto rounded-3xl border border-border-glass bg-gradient-to-r from-primary-crimson/20 via-black/40 to-primary-crimson/10 p-12 md:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl relative overflow-hidden glass-card">
          <div className="max-w-xl text-center lg:text-left relative z-10">
            <h2 className="text-3xl md:text-5xl font-black font-display text-text-white mb-4 leading-tight">
              Ready to Launch Your <br />
              <span className="text-accent-gold">Next Success?</span>
            </h2>
            <p className="text-text-muted text-sm md:text-base leading-relaxed">
              Schedule a free consultation call with our tech and design specialists. We will review your goals and draft an actionable roadmap.
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-premium px-8 py-4 rounded-full font-display font-bold text-sm tracking-wide text-text-white transition-all flex items-center justify-center gap-2 relative z-10 flex-shrink-0 cursor-pointer"
          >
            Get Free Consultation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
