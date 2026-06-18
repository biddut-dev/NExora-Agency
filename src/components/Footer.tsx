"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Send } from "lucide-react";

interface AgencyInfo {
  name: string;
  phone: string;
  email: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
}

const DEFAULT_AGENCY: AgencyInfo = {
  name: "Nexora Agency",
  phone: "+8801778627380",
  email: "official.nexora.agency@gmail.com",
  facebook: "https://www.facebook.com/share/18pD6XXvQk/",
  instagram: "https://www.instagram.com/nexora_agency_bd?igsh=MWRhM3oxbXluYnpzNw==",
  linkedin: "https://www.linkedin.com/",
};

export default function Footer() {
  const [agency, setAgency] = useState<AgencyInfo>(DEFAULT_AGENCY);

  useEffect(() => {
    const fetchAgency = async () => {
      try {
        const res = await fetch("/api/team"); // Wait, agency info is at /api/team? No, let's see.
        // Wait, the user had an agency endpoint in Express routes: /api/agency
        // Let's implement /api/agency as well! That is an important detail.
        // But for now, let's fetch /api/agency in Footer.
        const resAgency = await fetch("/api/agency");
        if (resAgency.ok) {
          const data = await resAgency.json();
          if (data && data.name) {
            setAgency(data);
          }
        }
      } catch (err) {
        console.warn("Footer info load failed, using fallbacks:", err);
      }
    };
    fetchAgency();
  }, []);

  const waNumber = agency.phone ? agency.phone.replace(/[^0-9]/g, "") : "";

  return (
    <footer className="bg-bg-darker border-t border-border-glass py-16 px-6 relative mt-auto z-10">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Bio Section */}
        <div className="flex flex-col gap-5">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl font-black font-display tracking-wider text-gradient-gold">
              NEXORA
            </span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-crimson text-text-white">
              AGENCY
            </span>
          </Link>
          <p className="text-text-muted text-sm leading-relaxed">
            Empowering modern businesses with custom web applications, advanced cybersecurity, and strategic digital marketing solutions.
          </p>
          {/* Social Icons */}
          <div className="flex gap-4 mt-2">
            {agency.facebook && (
              <a
                href={agency.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4.5 h-4.5" />
              </a>
            )}
            {agency.instagram && (
              <a
                href={agency.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4.5 h-4.5" />
              </a>
            )}
            {agency.linkedin && (
              <a
                href={agency.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors duration-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4.5 h-4.5" />
              </a>
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col gap-4">
          <h3 className="text-accent-gold font-display font-bold uppercase tracking-wider text-sm">
            Quick Links
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li>
              <Link href="/" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/services" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/portfolio" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                Portfolio Gallery
              </Link>
            </li>
            <li>
              <Link href="/previous" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                Case Studies
              </Link>
            </li>
            <li>
              <Link href="/reviews" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                Client Reviews
              </Link>
            </li>
            <li>
              <Link href="/faq" className="text-text-muted hover:text-accent-gold text-sm transition-colors">
                FAQ & Support
              </Link>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="flex flex-col gap-4">
          <h3 className="text-accent-gold font-display font-bold uppercase tracking-wider text-sm">
            Services
          </h3>
          <ul className="flex flex-col gap-2.5">
            <li className="text-text-muted text-sm">Web Development & Custom Apps</li>
            <li className="text-text-muted text-sm">Cybersecurity Scans & Pen Testing</li>
            <li className="text-text-muted text-sm">Strategic Search Engine Optimization</li>
            <li className="text-text-muted text-sm">Social Media Growth & Marketing</li>
            <li className="text-text-muted text-sm">Corporate Branding & Identity</li>
            <li className="text-text-muted text-sm">B2B Paid Acquisitions</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h3 className="text-accent-gold font-display font-bold uppercase tracking-wider text-sm">
            Contact Us
          </h3>
          <ul className="flex flex-col gap-3">
            <li className="flex gap-3 items-start text-sm text-text-muted">
              <MapPin className="w-5 h-5 text-accent-gold flex-shrink-0" />
              <span>Dhaka, Bangladesh</span>
            </li>
            <li className="flex gap-3 items-start text-sm text-text-muted">
              <Mail className="w-5 h-5 text-accent-gold flex-shrink-0" />
              <a href={`mailto:${agency.email}`} className="hover:text-accent-gold transition-colors">
                {agency.email}
              </a>
            </li>
            <li className="flex gap-3 items-start text-sm text-text-muted">
              <Phone className="w-5 h-5 text-accent-gold flex-shrink-0" />
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-gold transition-colors"
              >
                {agency.phone}
              </a>
            </li>
          </ul>
          {/* Newsletter / CTA */}
          <div className="mt-4 flex flex-col gap-2">
            <span className="text-xs text-text-muted font-medium">Subscribe to our news:</span>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="bg-black border border-border-glass rounded-l-md px-3 py-1.5 text-xs text-text-white focus:outline-none focus:border-accent-gold w-full"
              />
              <button className="bg-primary-crimson text-text-white hover:bg-accent-gold hover:text-bg-darker px-3 py-1.5 rounded-r-md transition-colors flex items-center justify-center cursor-pointer">
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-border-glass/30 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-text-muted/60">
        <p>© {new Date().getFullYear()} NEXORA Agency. All Rights Reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy" className="hover:text-accent-gold transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-accent-gold transition-colors">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
