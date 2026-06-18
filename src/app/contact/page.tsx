"use client";

import React, { useState, useEffect } from "react";
import { Mail, Phone, MapPin, CheckCircle2, MessageSquareIcon, Facebook, Instagram, Linkedin, Send } from "lucide-react";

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

export default function ContactPage() {
  const [agency, setAgency] = useState<AgencyInfo>(DEFAULT_AGENCY);

  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Web Development");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<{ type: "success" | "error" | "loading" | null; message: string }>({
    type: null,
    message: ""
  });

  useEffect(() => {
    const fetchAgency = async () => {
      try {
        const res = await fetch("/api/agency");
        if (res.ok) {
          const data = await res.json();
          if (data && data.name) {
            setAgency(data);
          }
        }
      } catch (err) {
        console.warn("Contact details API load failed, using defaults:", err);
      }
    };
    fetchAgency();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setStatus({ type: "loading", message: "Submitting your message..." });

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, service, message }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({ type: "success", message: data.message });
        setName("");
        setEmail("");
        setPhone("");
        setService("Web Development");
        setMessage("");
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message." });
      }
    } catch (err) {
      console.error("Submit contact error:", err);
      setStatus({ type: "error", message: "Failed to connect to the database. Try again." });
    }
  };

  const waNumber = agency.phone ? agency.phone.replace(/[^0-9]/g, "") : "";

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto">
      {/* Glow */}
      <div className="absolute top-1/4 left-1/3 w-[300px] h-[300px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Get In Touch
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Start a <span className="text-gradient-crimson">Partnership</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base">
          Send us a message detailing your project scope, and our specialist leaders will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch relative z-10">
        {/* Contact Form: 7 columns */}
        <div className="lg:col-span-7 glass-card p-8 md:p-10 border border-border-glass shadow-2xl relative flex flex-col justify-center">
          <h3 className="text-lg font-bold font-display text-accent-gold mb-6 border-b border-border-glass/30 pb-4">
            Send us a message
          </h3>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactName" className="text-xs font-semibold text-text-white/80">
                  Name <span className="text-primary-crimson">*</span>
                </label>
                <input
                  id="contactName"
                  type="text"
                  required
                  placeholder="e.g. Nazmus Sharif"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactEmail" className="text-xs font-semibold text-text-white/80">
                  Email <span className="text-primary-crimson">*</span>
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  required
                  placeholder="e.g. nazmus@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactPhone" className="text-xs font-semibold text-text-white/80">
                  Phone Number
                </label>
                <input
                  id="contactPhone"
                  type="tel"
                  placeholder="e.g. +88017..."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
                />
              </div>

              {/* Service required */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="contactService" className="text-xs font-semibold text-text-white/80">
                  Service Required <span className="text-primary-crimson">*</span>
                </label>
                <select
                  id="contactService"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-black/60 border border-border-glass rounded-lg px-3 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors cursor-pointer"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="SEO Optimization">SEO Optimization</option>
                  <option value="Digital Marketing">Digital Marketing</option>
                  <option value="Cyber Security">Cyber Security</option>
                  <option value="Custom Project">Other / Custom Blueprint</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="contactMsg" className="text-xs font-semibold text-text-white/80">
                Project Scope Details <span className="text-primary-crimson">*</span>
              </label>
              <textarea
                id="contactMsg"
                required
                rows={5}
                placeholder="Detail your goals, pricing estimates, and requirements..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={status.type === "loading"}
              className="btn-premium py-3 rounded-lg text-xs font-bold font-display uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {status.type === "loading" ? "Submitting..." : "Send Message"}
              <Send className="w-3.5 h-3.5" />
            </button>

            {/* Status Alert */}
            {status.type && (
              <div
                className={`p-3 rounded-lg text-xs font-semibold text-center border mt-2 flex items-center justify-center gap-2 ${
                  status.type === "success"
                    ? "bg-green-500/20 text-green-400 border-green-500/40"
                    : status.type === "error"
                    ? "bg-primary-crimson/20 text-red-400 border-primary-crimson/40"
                    : "bg-accent-gold/15 text-accent-gold border-accent-gold/30 animate-pulse"
                }`}
              >
                {status.type === "success" && <CheckCircle2 className="w-4 h-4" />}
                <span>{status.message}</span>
              </div>
            )}
          </form>
        </div>

        {/* Agency Information & Map: 5 columns */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          {/* Info Card */}
          <div className="glass-card p-8 border border-border-glass flex flex-col gap-6 shadow-xl">
            <h3 className="text-lg font-bold font-display text-text-white border-b border-border-glass/30 pb-4">
              Direct Contact
            </h3>
            
            <ul className="flex flex-col gap-5">
              <li className="flex gap-4 items-start text-xs md:text-sm text-text-white">
                <div className="p-2.5 rounded bg-primary-crimson/15 border border-border-glass flex-shrink-0 text-accent-gold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-text-muted mb-0.5">Office Address</h4>
                  <p className="text-xs font-medium">Dhaka, Bangladesh</p>
                </div>
              </li>
              <li className="flex gap-4 items-start text-xs md:text-sm text-text-white">
                <div className="p-2.5 rounded bg-primary-crimson/15 border border-border-glass flex-shrink-0 text-accent-gold">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-text-muted mb-0.5">Email Support</h4>
                  <a href={`mailto:${agency.email}`} className="text-xs font-medium hover:text-accent-gold transition-colors block">
                    {agency.email}
                  </a>
                </div>
              </li>
              <li className="flex gap-4 items-start text-xs md:text-sm text-text-white">
                <div className="p-2.5 rounded bg-primary-crimson/15 border border-border-glass flex-shrink-0 text-accent-gold">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs text-text-muted mb-0.5">WhatsApp / Call</h4>
                  <a
                    href={`https://wa.me/${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium hover:text-accent-gold transition-colors flex items-center gap-1.5"
                  >
                    {agency.phone}
                    <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 font-bold uppercase">
                      Online
                    </span>
                  </a>
                </div>
              </li>
            </ul>

            {/* Social Channels */}
            <div className="flex gap-4 border-t border-border-glass/25 pt-6 justify-center">
              {agency.facebook && (
                <a
                  href={agency.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors"
                  title="Facebook"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
              )}
              {agency.instagram && (
                <a
                  href={agency.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors"
                  title="Instagram"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>
              )}
              {agency.linkedin && (
                <a
                  href={agency.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
              )}
              <a
                href={`https://wa.me/${waNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-border-glass hover:bg-accent-gold/20 flex items-center justify-center text-text-muted hover:text-accent-gold transition-colors"
                title="Direct WhatsApp chat"
              >
                <MessageSquareIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>

          {/* Map Embed Card */}
          <div className="glass-card overflow-hidden border border-border-glass h-64 md:h-80 shadow-xl relative">
            <iframe
              title="Nexora Agency Dhaka Office Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d233668.38703692607!2d90.27923991057865!3d23.78088745672535!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8b087026b81%3A0x8fa563bbd1c5c960!2sDhaka!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd"
              className="w-full h-full border-0 grayscale opacity-75 contrast-125 focus:outline-none"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
