"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Globe, ChevronRight, Award, Compass, HeartHandshake } from "lucide-react";

interface CaseStudy {
  id: string;
  clientName: string;
  projectName: string;
  industry: string;
  year: string;
  challenge: string;
  solution: string;
  results: string;
  technologies: string[];
  image: string;
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-01",
    clientName: "Elite Styles Ltd.",
    projectName: "Interactive E-Commerce Hub",
    industry: "E-Commerce",
    year: "2024",
    challenge: "The client's legacy codebase resulted in high server latency, leading to cart abandonment. Image loads were unoptimized, leading to sluggish transitions.",
    solution: "We designed and deployed a modular headless Shopify store utilizing Next.js for serverless rendering and Tailwind CSS for visual styling. Integrated Stripe payment validation.",
    results: "Checkout conversions grew by 40% and page load times were reduced by 72%, resulting in immediate sales expansion.",
    technologies: ["Next.js", "Tailwind CSS", "Shopify API", "Stripe API", "Vercel"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
  },
  {
    id: "case-02",
    clientName: "TechScale Corp",
    projectName: "Corporate Blog Optimization",
    industry: "Tech & Software",
    year: "2025",
    challenge: "Low search visibility due to structural DNS delays, slow page rendering, and broken redirect scripts. Key product articles were missing indexing permissions.",
    solution: "Performed a deep technical SEO overhaul. Restructured internal sitemaps, solved redirect loops, optimized image assets, and established correct indexing properties.",
    results: "Organic search engine traffic surged by 150% inside six months, bringing in thousands of monthly qualified leads.",
    technologies: ["SEMrush", "Ahrefs", "Google Search Console", "Google Analytics", "Technical SEO"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
  },
  {
    id: "case-03",
    clientName: "Shine Cosmetics",
    projectName: "SaaS Global Brand Campaign",
    industry: "Retail & Beauty",
    year: "2025",
    challenge: "Exorbitant Cost Per Acquisition (CPA) on standard paid channels, coupled with unoptimized landing pages that failed to convert target audiences.",
    solution: "Engineered a paid marketing acquisition pipeline. Run conversion pixel scripts, conducted detailed A/B testing on copy, and directed lookalike custom audiences.",
    results: "Reached 1.2M targeted professionals, reducing overall acquisition cost (CPA) by 28% while increasing lead volume.",
    technologies: ["Meta Ads Manager", "Google Ads", "HubSpot", "Google Tag Manager"],
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600",
  },
  {
    id: "case-04",
    clientName: "Apex FinTech",
    projectName: "Cybersecurity Compliance Audit",
    industry: "FinTech & Banking",
    year: "2026",
    challenge: "Client systems had active threat exposures, failing modern database protection standards and vulnerable to remote exploits.",
    solution: "Conducted deep penetration tests across all REST endpoints. Patched JWT authentication loopholes, implemented request rate-limiting, and configured 2048-bit AES data encryption.",
    results: "Successfully patched all vulnerabilities with zero threat disclosures in audited database logs, ensuring full compliance.",
    technologies: ["Kali Linux", "Metasploit", "AES-256", "JWT Auth", "Docker Security"],
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600",
  },
];

export default function PreviousWorkPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("All");

  const industries = ["All", ...Array.from(new Set(CASE_STUDIES.map((c) => c.industry)))];

  const filteredCases = CASE_STUDIES.filter((c) => {
    const matchesSearch =
      c.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.challenge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.solution.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesIndustry = selectedIndustry === "All" || c.industry === selectedIndustry;

    return matchesSearch && matchesIndustry;
  });

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto">
      {/* Glow */}
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Client Success Reports
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Case Studies & <span className="text-gradient-crimson">Impact</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          Explore the exact hurdles, solutions, and metrics achieved across our previous client partnerships.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 relative z-10 w-full">
        {/* Industry Filters */}
        <div className="flex gap-2 bg-black/45 border border-border-glass p-1 rounded-full overflow-x-auto max-w-full">
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              className={`py-1.5 px-4 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedIndustry === ind
                  ? "bg-primary-crimson text-text-white"
                  : "text-text-muted hover:text-accent-gold"
              }`}
            >
              {ind === "All" ? "All Industries" : ind}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:max-w-xs">
          <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by client, challenge, tech..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/50 border border-border-glass rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-accent-gold transition-colors text-text-white"
          />
        </div>
      </div>

      {/* Case Studies Timeline/List */}
      {filteredCases.length > 0 ? (
        <div className="flex flex-col gap-12 relative z-10">
          {filteredCases.map((caseStudy, idx) => (
            <div
              key={caseStudy.id}
              className="glass-card overflow-hidden flex flex-col lg:flex-row shadow-xl hover:border-accent-gold/40 transition-all duration-300"
            >
              {/* Image Section */}
              <div className="lg:w-2/5 h-64 lg:h-auto relative bg-bg-darker">
                <img
                  src={caseStudy.image}
                  alt={caseStudy.projectName}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-black/20 lg:to-black/50" />
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <span className="text-[10px] bg-primary-crimson border border-border-glass px-2.5 py-0.5 rounded text-text-white uppercase font-bold tracking-wider">
                    {caseStudy.industry}
                  </span>
                  <span className="text-[9px] bg-black/85 text-accent-gold font-bold px-2 py-0.5 rounded uppercase self-start">
                    {caseStudy.year}
                  </span>
                </div>
              </div>

              {/* Text Section */}
              <div className="lg:w-3/5 p-8 md:p-10 flex flex-col justify-between">
                <div>
                  <span className="text-xs text-accent-gold font-bold uppercase tracking-wider block mb-1">
                    Client: {caseStudy.clientName}
                  </span>
                  <h2 className="text-2xl font-bold font-display text-text-white mb-6">
                    {caseStudy.projectName}
                  </h2>

                  {/* Challenge, Solution, Results */}
                  <div className="flex flex-col gap-5 mb-8">
                    <div className="flex gap-3 items-start">
                      <Compass className="w-5 h-5 text-primary-crimson flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-xs text-text-white uppercase tracking-wider mb-1">Challenge:</h4>
                        <p className="text-text-muted text-xs leading-relaxed">{caseStudy.challenge}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <Globe className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-xs text-text-white uppercase tracking-wider mb-1">Solution:</h4>
                        <p className="text-text-muted text-xs leading-relaxed">{caseStudy.solution}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 items-start">
                      <Award className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-bold text-xs text-text-white uppercase tracking-wider mb-1">Results achieved:</h4>
                        <p className="text-accent-gold text-xs leading-relaxed font-semibold">{caseStudy.results}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tech & Footer */}
                <div className="border-t border-border-glass/30 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="flex gap-2 flex-wrap justify-center sm:justify-start">
                    {caseStudy.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[9px] bg-border-glass text-text-muted border border-border-glass/30 px-2 py-0.5 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/contact"
                    className="text-xs font-bold text-accent-gold hover:text-text-white flex items-center gap-1.5 whitespace-nowrap"
                  >
                    Discuss Similar Project <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-text-muted text-sm my-16 text-center">No case studies match your search criteria.</p>
      )}

      {/* Trust Badge CTA */}
      <div className="max-w-3xl mx-auto border border-border-glass bg-bg-darker/60 rounded-2xl p-8 flex flex-col sm:flex-row items-center gap-6 justify-center mt-20 text-center sm:text-left relative z-10">
        <HeartHandshake className="w-12 h-12 text-accent-gold flex-shrink-0" />
        <div>
          <h4 className="font-display font-bold text-sm text-text-white mb-1">Guaranteed Service SLA Contract</h4>
          <p className="text-text-muted text-xs leading-relaxed">
            All our previous work is verified. We provide binding Service Level Agreements (SLAs) with fixed-milestone pricing models.
          </p>
        </div>
      </div>
    </div>
  );
}
