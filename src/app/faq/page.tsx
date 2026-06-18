"use client";

import { useEffect, useState } from "react";
import { Search, ChevronDown, HelpCircle } from "lucide-react";

interface FAQItem {
  _id?: string;
  question: string;
  answer: string;
}

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchFAQs = async () => {
      try {
        const res = await fetch("/api/faqs");
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data)) {
            setFaqs(data);
          }
        }
      } catch (err) {
        console.error("Failed to load FAQs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchFAQs();
  }, []);

  const toggleAccordion = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  const filteredFaqs = faqs.filter(
    (f) =>
      f.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="py-16 px-6 max-w-4xl mx-auto flex flex-col items-center min-h-[80vh]">
      {/* Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-primary-crimson/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Support Center
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Frequently Asked <span className="text-gradient-crimson">Questions</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base leading-relaxed">
          Clear, transparent answers about our engineering capabilities, campaign tracking, pricing, and project workflows.
        </p>
      </div>

      {/* Search Bar */}
      <div className="relative w-full max-w-md mb-12 relative z-10">
        <Search className="w-5 h-5 absolute left-4.5 top-1/2 -translate-y-1/2 text-text-muted" />
        <input
          type="text"
          placeholder="Search questions or keyword solutions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-black/60 border border-border-glass rounded-full pl-12 pr-6 py-3 text-xs md:text-sm focus:outline-none focus:border-accent-gold transition-colors text-text-white"
        />
      </div>

      {/* Accordion List */}
      <div className="w-full flex flex-col gap-4 relative z-10">
        {loading ? (
          [1, 2, 3].map((n) => (
            <div key={n} className="glass-card p-6 h-16 animate-pulse rounded-lg" />
          ))
        ) : filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={faq._id || idx}
                className={`glass-card rounded-xl overflow-hidden transition-all duration-300 ${
                  isOpen ? "border-accent-gold/45 shadow-lg" : "border-border-glass"
                }`}
              >
                {/* Header Toggle */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 md:p-6 flex justify-between items-center text-left hover:bg-primary-crimson/10 transition-colors focus:outline-none cursor-pointer"
                >
                  <span className="font-display font-bold text-sm md:text-base text-text-white flex gap-3 items-start pr-4">
                    <HelpCircle className="w-5 h-5 text-accent-gold flex-shrink-0 mt-0.5" />
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-accent-gold transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Content Panel */}
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? "max-h-[500px] border-t border-border-glass/25 bg-black/25" : "max-h-0"
                  }`}
                >
                  <p className="p-5 md:p-6 text-text-muted text-xs md:text-sm leading-relaxed pl-13 border-l-2 border-primary-crimson">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-text-muted text-sm my-6 text-center">No questions found matching your search term.</p>
        )}
      </div>

      {/* Footer Support Prompt */}
      <div className="max-w-2xl mx-auto border border-border-glass bg-bg-darker/60 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 justify-center mt-20 text-center sm:text-left relative z-10 w-full">
        <HelpCircle className="w-10 h-10 text-accent-gold flex-shrink-0" />
        <div>
          <h4 className="font-display font-bold text-sm text-text-white mb-1">Still have questions?</h4>
          <p className="text-text-muted text-xs leading-relaxed">
            Our AI chatbot is available 24/7. Click the Chat icon on the bottom right or email us directly!
          </p>
        </div>
      </div>
    </div>
  );
}
