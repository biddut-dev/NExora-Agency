"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, BookOpen, Award, CheckCircle2, Mail, Phone, Facebook, Instagram, Linkedin, Search, X } from "lucide-react";

interface Project {
  title: string;
  category: "Web Development" | "Digital Marketing" | "Cyber Security";
  description: string;
  image: string;
  technologies: string[];
  liveDemo: string;
  caseStudy: string;
}

interface TeamMember {
  memberId: string;
  name: string;
  role: string;
  phone?: string;
  email?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  bio: string;
  certifications: string[];
  projects: string[];
}

const SAMPLE_PROJECTS: Project[] = [
  {
    title: "Interactive E-Commerce Hub",
    category: "Web Development",
    description: "Custom responsive storefront built with headless Shopify integration, micro-interactions, and instant payment validation. Checkout conversion increased by 40%.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
    technologies: ["Next.js", "Tailwind CSS", "Shopify API", "Stripe"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
  {
    title: "SaaS Global Brand Campaign",
    category: "Digital Marketing",
    description: "Scaled paid advertising campaign pipelines reaching over 1.2M targeted professionals. Reduced CPA (Cost Per Acquisition) by 28% within three months.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=600",
    technologies: ["Meta Ads", "Google Ads", "HubSpot", "Google Analytics"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
  {
    title: "Fintech Database Pen-Test",
    category: "Cyber Security",
    description: "Full-scale database threat analysis and penetration audit for a regional financial services firm, integrating end-to-end data encryption protocols.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600",
    technologies: ["Kali Linux", "AES-256", "MongoDB Security", "Penetration Testing"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
  {
    title: "Corporate Web Portal & Dashboard",
    category: "Web Development",
    description: "A secure, lightning-fast internal administration portal featuring dynamic analytics charts and real-time database syncing pipelines.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600",
    technologies: ["React.js", "Node.js", "Express", "MongoDB"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
  {
    title: "Tech Blog Organic Scaling",
    category: "Digital Marketing",
    description: "Deep technical SEO restructure resolving structural bottlenecks and index delays. Boosted organic search traffic by 150% in six months.",
    image: "https://images.unsplash.com/photo-1434626881859-1a44503b11db?w=600",
    technologies: ["SEMrush", "Google Search Console", "Technical SEO", "Ahrefs"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
  {
    title: "API Threat Penetration Audit",
    category: "Cyber Security",
    description: "Security penetration audit of JWT headers and backend endpoints to guard against OWASP Top 10 vulnerabilities, implementing rate-limits.",
    image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600",
    technologies: ["OWASP Top 10", "JWT Auth", "Express Rate Limit", "Docker"],
    liveDemo: "https://example.com",
    caseStudy: "/previous",
  },
];

export default function PortfolioPage() {
  const [activeTab, setActiveTab] = useState<"projects" | "team">("projects");
  
  // Projects filtering states
  const [projectFilter, setProjectFilter] = useState<string>("All");
  const [projectSearch, setProjectSearch] = useState<string>("");

  // Team states
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [teamSearch, setTeamSearch] = useState<string>("");

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const res = await fetch("/api/team");
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data)) {
            setTeam(data);
          }
        }
      } catch (err) {
        console.error("Failed to load team API:", err);
      }
    };
    fetchTeam();
  }, []);

  // Filter projects
  const filteredProjects = SAMPLE_PROJECTS.filter((proj) => {
    const matchesFilter = projectFilter === "All" || proj.category === projectFilter;
    const matchesSearch =
      proj.title.toLowerCase().includes(projectSearch.toLowerCase()) ||
      proj.description.toLowerCase().includes(projectSearch.toLowerCase()) ||
      proj.technologies.some((t) => t.toLowerCase().includes(projectSearch.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  // Filter team
  const filteredTeam = team.filter((member) => {
    const matchesSearch =
      member.name.toLowerCase().includes(teamSearch.toLowerCase()) ||
      member.role.toLowerCase().includes(teamSearch.toLowerCase()) ||
      member.bio.toLowerCase().includes(teamSearch.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto flex flex-col items-center">
      {/* 1. HERO SECTION */}
      <div className="text-center max-w-2xl mx-auto mb-12 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Nexora Showcase
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Portfolio & <span className="text-gradient-crimson">Experts</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          Browse our completed projects across Web Development, Marketing, and Cybersecurity, or meet the engineering team leaders behind our success.
        </p>
      </div>

      {/* 2. TAB TOGGLER (Projects vs Team) */}
      <div className="flex bg-bg-darker border border-border-glass rounded-full p-1 mb-12 relative z-10 w-full max-w-[320px]">
        <button
          onClick={() => setActiveTab("projects")}
          className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            activeTab === "projects"
              ? "bg-primary-crimson text-text-white"
              : "text-text-muted hover:text-accent-gold"
          }`}
        >
          Projects
        </button>
        <button
          onClick={() => setActiveTab("team")}
          className={`flex-1 py-2 px-4 rounded-full text-xs font-bold font-display uppercase tracking-wider transition-all duration-300 cursor-pointer ${
            activeTab === "team"
              ? "bg-primary-crimson text-text-white"
              : "text-text-muted hover:text-accent-gold"
          }`}
        >
          Our Experts
        </button>
      </div>

      {/* 3. PROJECTS CONTENT */}
      {activeTab === "projects" && (
        <div className="w-full flex flex-col items-center relative z-10">
          {/* Filtering Bar */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center w-full mb-10">
            {/* Categories */}
            <div className="flex gap-2 bg-black/45 border border-border-glass p-1 rounded-full overflow-x-auto max-w-full">
              {["All", "Web Development", "Digital Marketing", "Cyber Security"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setProjectFilter(cat)}
                  className={`py-1.5 px-4 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    projectFilter === cat
                      ? "bg-primary-crimson text-text-white"
                      : "text-text-muted hover:text-accent-gold"
                  }`}
                >
                  {cat === "All" ? "All Projects" : cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:max-w-xs">
              <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Search projects by tech..."
                value={projectSearch}
                onChange={(e) => setProjectSearch(e.target.value)}
                className="w-full bg-black/50 border border-border-glass rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-accent-gold transition-colors text-text-white"
              />
            </div>
          </div>

          {/* Grid display */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
              {filteredProjects.map((project, idx) => (
                <div key={idx} className="glass-card overflow-hidden flex flex-col group h-full hover:border-accent-gold/45 duration-300">
                  {/* Image Header */}
                  <div className="h-48 relative overflow-hidden bg-bg-darker">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 text-[9px] px-2 py-0.5 rounded bg-primary-crimson border border-border-glass text-text-white font-bold uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="p-6 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-bold font-display text-text-white group-hover:text-accent-gold transition-colors mb-2">
                        {project.title}
                      </h3>
                      <p className="text-text-muted text-xs leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div>
                      {/* Tech Stack tags */}
                      <div className="flex gap-2 flex-wrap mb-6">
                        {project.technologies.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[9px] bg-border-glass text-text-muted border border-border-glass/30 px-2 py-0.5 rounded-full"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-3 border-t border-border-glass/25 pt-4">
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 btn-premium px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Live Demo
                        </a>
                        <Link
                          href={project.caseStudy}
                          className="flex-1 btn-premium-outline px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer text-center"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          Case Study
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-text-muted text-sm my-12 text-center">No projects match your search criteria.</p>
          )}
        </div>
      )}

      {/* 4. TEAM EXPERTS CONTENT */}
      {activeTab === "team" && (
        <div className="w-full flex flex-col items-center relative z-10">
          {/* Search Bar */}
          <div className="flex justify-end items-center w-full mb-10">
            <div className="relative w-full md:max-w-xs">
              <Search className="w-4.5 h-4.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
              <input
                type="text"
                placeholder="Search experts by role..."
                value={teamSearch}
                onChange={(e) => setTeamSearch(e.target.value)}
                className="w-full bg-black/50 border border-border-glass rounded-full pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-accent-gold transition-colors text-text-white"
              />
            </div>
          </div>

          {/* Zig Zag list of experts */}
          {filteredTeam.length > 0 ? (
            <div className="flex flex-col gap-16 md:gap-20 w-full max-w-5xl mx-auto">
              {filteredTeam.map((member, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={member.memberId}
                    className={`flex flex-col ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    } gap-8 md:gap-12 items-center justify-between p-6 md:p-8 glass-card group hover:border-accent-gold/40 duration-300 w-full`}
                  >
                    {/* Picture Column */}
                    <div className="w-full md:w-[35%] flex items-center justify-center flex-shrink-0">
                      <div 
                        onClick={() => setSelectedMember(member)}
                        className="w-56 h-56 md:w-64 md:h-64 rounded-2xl border-2 border-primary-crimson overflow-hidden p-1.5 shadow-lg group-hover:border-accent-gold group-hover:scale-[1.03] transition-all duration-300 flex-shrink-0 cursor-pointer relative bg-bg-darker"
                      >
                        <img
                          src={`images/team/${member.memberId}.png`}
                          alt={member.name}
                          className="w-full h-full rounded-xl object-cover bg-bg-darker"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            if (target.src.endsWith(".png")) {
                              target.src = `images/team/${member.memberId}.jpg`;
                            } else if (target.src.endsWith(".jpg")) {
                              target.src = `images/team/${member.memberId}.jpeg`;
                            } else {
                              target.src = "https://www.w3schools.com/howto/img_avatar.png";
                            }
                          }}
                        />
                      </div>
                    </div>

                    {/* Details Column */}
                    <div className="w-full md:w-[65%] flex flex-col justify-center text-center md:text-left gap-4 md:px-6">
                      <div>
                        <span className="inline-flex text-[10px] text-accent-gold font-bold uppercase tracking-wider bg-primary-crimson/10 border border-accent-gold/25 px-2.5 py-1 rounded-full mb-2">
                          {member.role}
                        </span>
                        <h3 className="text-xl md:text-2xl font-black font-display text-text-white group-hover:text-accent-gold transition-colors duration-300">
                          {member.name}
                        </h3>
                      </div>
                      
                      <p className="text-text-muted text-xs md:text-sm leading-relaxed">
                        {member.bio}
                      </p>

                      {/* Certifications (Show top 3) */}
                      {member.certifications && member.certifications.length > 0 && (
                        <div className="flex gap-2 flex-wrap justify-center md:justify-start">
                          {member.certifications.slice(0, 3).map((cert, certIdx) => (
                            <span
                              key={certIdx}
                              className="text-[9px] md:text-[10px] bg-border-glass text-text-white border border-border-glass/45 px-2.5 py-0.5 rounded-full inline-flex items-center gap-1"
                            >
                              <Award className="w-3 h-3 text-accent-gold" />
                              {cert}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Call-to-actions */}
                      <div className="flex flex-col sm:flex-row gap-3 items-center justify-center md:justify-start mt-2">
                        <button
                          onClick={() => setSelectedMember(member)}
                          className="btn-premium px-5 py-2.5 rounded-lg text-xs font-bold font-display cursor-pointer"
                        >
                          View Full Profile
                        </button>
                        <div className="flex gap-2">
                          {member.email && (
                            <a
                              href={`mailto:${member.email}`}
                              className="p-2 rounded-lg bg-bg-darker hover:bg-accent-gold/15 text-text-muted hover:text-accent-gold border border-border-glass transition-all cursor-pointer"
                              title="Email Expert"
                            >
                              <Mail className="w-4 h-4" />
                            </a>
                          )}
                          {member.phone && (
                            <a
                              href={`tel:${member.phone}`}
                              className="p-2 rounded-lg bg-bg-darker hover:bg-accent-gold/15 text-text-muted hover:text-accent-gold border border-border-glass transition-all cursor-pointer"
                              title="Call Expert"
                            >
                              <Phone className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-text-muted text-sm my-12 text-center">No experts match your search criteria.</p>
          )}
        </div>
      )}

      {/* 5. TEAM PROFILE POPUP MODAL */}
      {selectedMember && (
        <div className="fixed inset-0 z-[1000] bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-bg-dark border border-border-glass rounded-2xl overflow-hidden shadow-2xl relative flex flex-col animate-[modalIn_0.35s_cubic-bezier(0.16,1,0.3,1)]">
            {/* Close button */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-text-muted hover:text-text-white transition-colors z-10 cursor-pointer p-1"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Header */}
            <div className="p-8 bg-gradient-to-r from-primary-crimson/30 via-bg-dark to-bg-dark border-b border-border-glass/40 flex flex-col sm:flex-row gap-6 items-center">
              <div className="w-24 h-24 rounded-full border-2 border-accent-gold overflow-hidden p-1 shadow-lg">
                <img
                  src={`images/team/${selectedMember.memberId}.png`}
                  alt={selectedMember.name}
                  className="w-full h-full rounded-full object-cover bg-bg-darker"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (target.src.endsWith(".png")) {
                      target.src = `images/team/${selectedMember.memberId}.jpg`;
                    } else if (target.src.endsWith(".jpg")) {
                      target.src = `images/team/${selectedMember.memberId}.jpeg`;
                    } else {
                      target.src = "https://www.w3schools.com/howto/img_avatar.png";
                    }
                  }}
                />
              </div>
              <div className="text-center sm:text-left">
                <span className="text-xs text-accent-gold font-bold uppercase tracking-wider">
                  {selectedMember.role}
                </span>
                <h2 className="text-2xl font-black font-display text-text-white mt-1">
                  {selectedMember.name}
                </h2>
                <div className="flex gap-4 mt-3 justify-center sm:justify-start">
                  {selectedMember.email && (
                    <a
                      href={`mailto:${selectedMember.email}`}
                      className="text-text-muted hover:text-accent-gold transition-colors text-xs inline-flex items-center gap-1"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Email
                    </a>
                  )}
                  {selectedMember.phone && (
                    <a
                      href={`tel:${selectedMember.phone}`}
                      className="text-text-muted hover:text-accent-gold transition-colors text-xs inline-flex items-center gap-1"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-8 flex flex-col gap-6 overflow-y-auto max-h-[60vh] scrollbar-thin">
              {/* Bio */}
              <div>
                <h4 className="text-xs font-bold text-accent-gold uppercase tracking-wider border-l-2 border-primary-crimson pl-3 mb-2">
                  Biography
                </h4>
                <p className="text-text-muted text-xs md:text-sm leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>

              {/* Certifications */}
              <div>
                <h4 className="text-xs font-bold text-accent-gold uppercase tracking-wider border-l-2 border-primary-crimson pl-3 mb-3">
                  Certifications & Credentials
                </h4>
                <div className="flex gap-2 flex-wrap">
                  {selectedMember.certifications.length > 0 ? (
                    selectedMember.certifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-border-glass text-text-white border border-border-glass/45 px-3 py-1 rounded-full inline-flex items-center gap-1.5"
                      >
                        <Award className="w-3.5 h-3.5 text-accent-gold" />
                        {cert}
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-text-muted italic">No certifications listed yet.</span>
                  )}
                </div>
              </div>

              {/* Led Projects */}
              <div>
                <h4 className="text-xs font-bold text-accent-gold uppercase tracking-wider border-l-2 border-primary-crimson pl-3 mb-3">
                  Led / Contributed Projects
                </h4>
                <div className="flex flex-col gap-2.5">
                  {selectedMember.projects.length > 0 ? (
                    selectedMember.projects.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded bg-black/40 border border-border-glass/20 flex gap-2.5 items-center text-xs text-text-white"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary-crimson flex-shrink-0" />
                        <span>{proj}</span>
                      </div>
                    ))
                  ) : (
                    <span className="text-xs text-text-muted italic">No projects listed yet.</span>
                  )}
                </div>
              </div>

              {/* Social links */}
              <div className="flex gap-4 border-t border-border-glass/30 pt-6">
                {selectedMember.facebook && (
                  <a
                    href={selectedMember.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent-gold transition-colors text-xs inline-flex items-center gap-1"
                  >
                    <Facebook className="w-4 h-4" /> Facebook
                  </a>
                )}
                {selectedMember.instagram && (
                  <a
                    href={selectedMember.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent-gold transition-colors text-xs inline-flex items-center gap-1"
                  >
                    <Instagram className="w-4 h-4" /> Instagram
                  </a>
                )}
                {selectedMember.linkedin && (
                  <a
                    href={selectedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-muted hover:text-accent-gold transition-colors text-xs inline-flex items-center gap-1"
                  >
                    <Linkedin className="w-4 h-4" /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
