"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, MessageSquareCode, Sun, Moon } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/previous", label: "Previous Work" },
  { href: "/reviews", label: "Reviews" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const pathname = usePathname();

  useEffect(() => {
    // Initialize theme state on component mount
    if (document.documentElement.classList.contains("dark")) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    setTheme(nextTheme);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dispatch global event to open chatbot widget
  const triggerChatbot = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu if open
    const event = new CustomEvent("toggle-chatbot", { detail: { open: true } });
    window.dispatchEvent(event);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass-nav py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-2xl font-black font-display tracking-wider text-gradient-gold">
            NEXORA
          </span>
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-primary-crimson border border-border-glass text-text-white">
            AGENCY
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-1 lg:gap-3">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium px-3 py-2 rounded-md transition-all duration-300 ${
                    isActive
                      ? "text-accent-gold drop-shadow-[0_0_8px_rgba(255,204,0,0.4)]"
                      : "text-text-muted hover:text-accent-gold"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              onClick={toggleTheme}
              className="flex items-center justify-center p-2 rounded-full border border-border-glass text-text-muted hover:text-accent-gold transition-all duration-300 cursor-pointer mr-2 hover:scale-105"
              aria-label="Toggle Theme"
            >
              {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4 text-accent-gold" />}
            </button>
          </li>
          <li>
            <button
              onClick={triggerChatbot}
              className="flex items-center gap-1.5 ml-2 text-xs font-semibold px-3 py-1.5 rounded-full border border-accent-gold text-accent-gold hover:bg-accent-gold hover:text-bg-darker transition-all duration-300 cursor-pointer"
            >
              <MessageSquareCode className="w-3.5 h-3.5" />
              Chat AI
            </button>
          </li>
        </ul>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-text-white focus:outline-none p-1 hover:bg-border-glass rounded transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drawer menu */}
      <div
        className={`md:hidden fixed inset-x-0 top-[65px] bg-black/95 backdrop-blur-md border-b border-border-glass transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-4 invisible"
        }`}
      >
        <div className="flex flex-col px-6 py-6 gap-4">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-base font-semibold py-2 border-b border-border-glass/30 transition-all ${
                  isActive ? "text-accent-gold pl-2" : "text-text-muted hover:text-accent-gold"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center gap-2 py-2.5 rounded-md border border-border-glass text-text-muted hover:text-accent-gold transition-all duration-300 cursor-pointer font-semibold"
          >
            {theme === "light" ? (
              <>
                <Moon className="w-4.5 h-4.5" /> Switch to Dark Mode
              </>
            ) : (
              <>
                <Sun className="w-4.5 h-4.5 text-accent-gold" /> Switch to Light Mode
              </>
            )}
          </button>
          <button
            onClick={triggerChatbot}
            className="flex items-center justify-center gap-2 mt-2 py-3 rounded-md bg-primary-crimson text-text-white font-bold hover:bg-accent-gold hover:text-bg-darker transition-all cursor-pointer"
          >
            <MessageSquareCode className="w-4 h-4" />
            AI Chatbot Assistant
          </button>
        </div>
      </div>
    </header>
  );
}
