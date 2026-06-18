"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

interface Testimonial {
  clientName: string;
  rating: number;
  review: string;
  companyName: string;
  clientImage: string;
}

const DEFAULT_REVIEWS: Testimonial[] = [
  { clientName: "Sarah K.", rating: 5, review: "NEXORA built our e‑commerce site flawlessly. Sales increased by 40% and our checkout load times are under a second now!", companyName: "Elite Styles Ltd.", clientImage: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150" },
  { clientName: "David R.", rating: 4, review: "The SEO campaign boosted our blog traffic massively. Organic search traffic surged by 150% in the first six months itself.", companyName: "TechScale Corp", clientImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" },
  { clientName: "Ayesha M.", rating: 5, review: "Their digital marketing strategy was extremely creative and data-driven. The CPA fell by 28% while overall reach spiked.", companyName: "Shine Cosmetics", clientImage: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150" },
  { clientName: "James L.", rating: 5, review: "Cybersecurity solutions gave us total peace of mind. Full penetration audits and encryption setup was done smoothly.", companyName: "Apex FinTech", clientImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150" }
];

export default function TestimonialSlider() {
  const [reviews, setReviews] = useState<Testimonial[]>(DEFAULT_REVIEWS);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        if (res.ok) {
          const data = await res.json();
          if (data && Array.isArray(data) && data.length > 0) {
            setReviews(data);
          }
        }
      } catch (err) {
        console.warn("Could not load database reviews, using defaults:", err);
      }
    };
    fetchReviews();
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000); // Autoplay slide every 6 seconds
    return () => clearInterval(interval);
  }, [reviews]);

  if (reviews.length === 0) return null;

  const current = reviews[currentIndex];

  return (
    <div className="relative max-w-4xl mx-auto px-6 py-12 glass-card border border-border-glass shadow-2xl">
      {/* Background Quote Icon */}
      <Quote className="absolute top-6 left-6 w-24 h-24 text-primary-crimson/10 pointer-events-none" />

      {/* Slide Container */}
      <div className="flex flex-col items-center text-center relative z-10">
        {/* Rating Stars */}
        <div className="flex gap-1.5 mb-6">
          {Array.from({ length: 5 }).map((_, idx) => (
            <Star
              key={idx}
              className={`w-5 h-5 ${
                idx < current.rating ? "text-accent-gold fill-accent-gold" : "text-text-muted"
              }`}
            />
          ))}
        </div>

        {/* Testimonial Text */}
        <blockquote className="text-lg md:text-xl font-medium italic text-text-white/90 leading-relaxed mb-8 max-w-2xl">
          "{current.review}"
        </blockquote>

        {/* Client Metadata */}
        <div className="flex items-center gap-4">
          <img
            src={current.clientImage || "https://www.w3schools.com/howto/img_avatar.png"}
            alt={current.clientName}
            className="w-14 h-14 rounded-full object-cover border-2 border-accent-gold shadow-md"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://www.w3schools.com/howto/img_avatar.png";
            }}
          />
          <div className="text-left">
            <h5 className="font-display font-bold text-base text-text-white">{current.clientName}</h5>
            <span className="text-xs text-accent-gold font-medium uppercase tracking-wider">
              {current.companyName || "Partner"}
            </span>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex justify-center gap-6 mt-8">
        <button
          onClick={handlePrev}
          className="w-10 h-10 rounded-full border border-border-glass bg-black/40 hover:bg-accent-gold hover:text-bg-darker hover:border-accent-gold flex items-center justify-center text-text-muted transition-all duration-300 cursor-pointer shadow-md"
          aria-label="Previous Review"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 rounded-full border border-border-glass bg-black/40 hover:bg-accent-gold hover:text-bg-darker hover:border-accent-gold flex items-center justify-center text-text-muted transition-all duration-300 cursor-pointer shadow-md"
          aria-label="Next Review"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
              idx === currentIndex ? "bg-accent-gold w-6" : "bg-text-muted/30 hover:bg-text-muted/60"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
