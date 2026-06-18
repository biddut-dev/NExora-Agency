import { Metadata } from "next";
import Link from "next/link";
import { Code, ShieldCheck, TrendingUp, Zap, ArrowRight, MessageSquareCode, BadgeAlert } from "lucide-react";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";

export const metadata: Metadata = {
  title: "Services | NEXORA Agency",
  description: "Explore our web development, search engine optimization, digital marketing, and cybersecurity auditing services.",
};

const FALLBACK_SERVICES = [
  {
    title: "Web Development",
    description: "Custom responsive websites and scalable software built with modern stack technologies (React, Next.js, Node.js, MongoDB). We ensure high performance, SEO optimization, and clean source code.",
    price: 500,
    duration: "2-6 Weeks",
    features: ["Bespoke User Interface", "Database Integrations", "Vercel / Cloud Setup", "Mobile-First Responsiveness", "Speed & Core Web Vitals Audits"],
    icon: Code,
  },
  {
    title: "SEO Optimization",
    description: "Deep structural search engine audits to help your brand rank higher on Google search results. We solve indexing, optimize metadata, speed up load times, and configure search console accounts.",
    price: 300,
    duration: "1-3 Months",
    features: ["Keyword Strategy", "Structural SEO Audit", "DNS Bottleneck Resolution", "Sitemap & Index Setup", "Competitor Analytics Logs"],
    icon: Zap,
  },
  {
    title: "Digital Marketing",
    description: "Scale your customer acquisition with custom paid marketing funnels and regular brand messaging. We manage corporate social media accounts, outline content calendars, and reduce customer acquisition costs.",
    price: 400,
    duration: "Monthly",
    features: ["Social Content Curation", "Paid Ad Optimization", "Audience Growth Metrics", "Conversion Strategy", "Regular CPA Reductions"],
    icon: TrendingUp,
  },
  {
    title: "Cybersecurity Solutions",
    description: "Military-grade data protection parameters and penetration testing. We safeguard databases, perform API threat checks, identify security loopholes, and set up end-to-end data encryption protocols.",
    price: 700,
    duration: "1-4 Weeks",
    features: ["Full Vulnerability Pen-Test", "Database SQL Injection Audits", "2048-Bit AES Encryption", "Secure API Gateway Configurations", "Access Control Management"],
    icon: ShieldCheck,
  },
];

async function getServices() {
  try {
    await connectDB();
    const dbServices = await Service.find({ active: true });
    return dbServices.length > 0 ? dbServices : null;
  } catch (err) {
    console.warn("Direct DB connection failed on Services Page, using fallbacks:", err);
    return null;
  }
}

export default async function ServicesPage() {
  const dbServices = await getServices();
  
  const servicesList = dbServices
    ? dbServices.map((s) => {
        let Icon = Code;
        let features = ["Custom Features", "24/7 Dedicated Support", "Agile Progress Milestones", "Premium Design Aesthetics"];
        
        const titleL = s.title.toLowerCase();
        if (titleL.includes("web") || titleL.includes("develop")) {
          Icon = Code;
          features = FALLBACK_SERVICES[0].features;
        } else if (titleL.includes("seo") || titleL.includes("search")) {
          Icon = Zap;
          features = FALLBACK_SERVICES[1].features;
        } else if (titleL.includes("marketing") || titleL.includes("digital")) {
          Icon = TrendingUp;
          features = FALLBACK_SERVICES[2].features;
        } else if (titleL.includes("cyber") || titleL.includes("security")) {
          Icon = ShieldCheck;
          features = FALLBACK_SERVICES[3].features;
        }
        
        return {
          title: s.title,
          description: s.description,
          price: s.price,
          duration: s.duration,
          features,
          icon: Icon,
        };
      })
    : FALLBACK_SERVICES;

  return (
    <div className="py-16 md:py-24 px-6 flex flex-col items-center">
      {/* Glow */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Hero Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Our Services
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Premium Digital <br />
          <span className="text-gradient-crimson">Blueprints</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base leading-relaxed">
          We combine cutting-edge tech stacks, modern visuals, and secure backend servers to construct high-performance environments that grow with your company.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 w-full relative z-10">
        {servicesList.map((service, index) => {
          const Icon = service.icon;
          return (
            <div
              key={index}
              className="glass-card p-8 md:p-10 flex flex-col justify-between group h-full hover:border-accent-gold/40 duration-300"
            >
              <div>
                {/* Header info */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary-crimson/20 border border-border-glass flex items-center justify-center group-hover:bg-accent-gold/25 group-hover:border-accent-gold/40 transition-colors">
                    <Icon className="w-7 h-7 text-accent-gold" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-text-muted font-bold uppercase tracking-wider">
                      Starting At
                    </span>
                    <span className="text-2xl font-black font-display text-accent-gold">
                      ${service.price}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold font-display text-text-white group-hover:text-accent-gold mb-4 transition-colors">
                  {service.title}
                </h2>
                
                {/* Description */}
                <p className="text-text-muted text-sm leading-relaxed mb-8">
                  {service.description}
                </p>

                {/* Core Features */}
                <div className="mb-8">
                  <h4 className="text-xs font-bold font-display text-accent-gold uppercase tracking-wider mb-4">
                    Key Features Included:
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex gap-2.5 items-center text-xs text-text-white/90">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-crimson flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer info */}
              <div className="border-t border-border-glass/30 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 mt-auto">
                <span className="text-xs text-text-muted">
                  Estimated Delivery: <strong className="text-text-white">{service.duration}</strong>
                </span>
                <Link
                  href="/contact"
                  className="btn-premium px-6 py-2.5 rounded-full text-xs font-bold font-display flex items-center gap-2 cursor-pointer"
                >
                  Order Service <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Support / Quick chatbot prompt CTA */}
      <div className="max-w-4xl mx-auto rounded-2xl border border-border-glass bg-bg-darker/60 p-8 flex flex-col sm:flex-row items-center justify-between mt-20 gap-6 w-full text-center sm:text-left relative z-10">
        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <BadgeAlert className="w-10 h-10 text-accent-gold flex-shrink-0" />
          <div>
            <h4 className="font-display font-bold text-sm text-text-white mb-1">Need a custom feature blueprint?</h4>
            <p className="text-text-muted text-xs leading-relaxed">
              We offer bespoke scaling agreements. Ask our AI Assistant or write us directly.
            </p>
          </div>
        </div>
        <Link
          href="/contact"
          className="btn-premium-outline px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider flex-shrink-0 cursor-pointer"
        >
          Request Custom Estimate
        </Link>
      </div>
    </div>
  );
}
