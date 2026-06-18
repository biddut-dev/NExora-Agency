"use client";

import { useEffect, useState } from "react";
import { Star, MessageSquarePlus, MessageSquareQuote, CheckCircle2, UserCircle } from "lucide-react";
import TestimonialSlider from "@/components/TestimonialSlider";

interface ReviewItem {
  _id?: string;
  clientName: string;
  rating: number;
  review: string;
  companyName?: string;
  clientImage?: string;
  createdAt?: string;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [stars, setStars] = useState("5");
  const [comment, setComment] = useState("");
  
  const [submitStatus, setSubmitStatus] = useState<{ type: "success" | "error" | "loading" | null; message: string }>({
    type: null,
    message: ""
  });

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data)) {
          setReviews(data);
        }
      }
    } catch (err) {
      console.error("Failed to load reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !stars || !comment) {
      setSubmitStatus({ type: "error", message: "Please fill in all required fields." });
      return;
    }

    setSubmitStatus({ type: "loading", message: "Posting your testimonial..." });

    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, stars, comment, companyName }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSubmitStatus({ type: "success", message: "Thank you! Your review has been added." });
        setName("");
        setCompanyName("");
        setComment("");
        setStars("5");
        // Reload list
        fetchReviews();
      } else {
        setSubmitStatus({ type: "error", message: data.error || "Failed to post review." });
      }
    } catch (err) {
      console.error("Submit review error:", err);
      setSubmitStatus({ type: "error", message: "Network connection failed. Please try again." });
    }
  };

  return (
    <div className="py-16 px-6 max-w-7xl mx-auto flex flex-col items-center">
      {/* 1. HERO HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10">
        <span className="text-accent-gold font-display font-semibold tracking-wider text-xs uppercase mb-3 block">
          Client Feedback
        </span>
        <h1 className="text-4xl md:text-6xl font-black font-display text-gradient-gold mb-6">
          Reviews & <span className="text-gradient-crimson">Partner Voices</span>
        </h1>
        <p className="text-text-muted text-sm md:text-base leading-relaxed">
          At Nexora Agency, client satisfaction is our primary benchmark. Read stories of our global partners, or write about your own experience.
        </p>
      </div>

      {/* 2. CAROUSEL TESTIMONIALS SLIDER */}
      <div className="w-full mb-20 relative z-10">
        <TestimonialSlider />
      </div>

      {/* 3. REVIEWS GRID & INPUT FORM ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 w-full items-start relative z-10">
        {/* Reviews Grid List (Left & Middle Columns) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <h2 className="text-2xl font-bold font-display text-text-white mb-2 flex items-center gap-2">
            <MessageSquareQuote className="w-6 h-6 text-accent-gold" />
            All Testimonials ({reviews.length})
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="glass-card p-6 h-40 animate-pulse flex flex-col gap-3">
                  <div className="h-4 bg-border-glass w-1/3 rounded" />
                  <div className="h-3 bg-border-glass w-1/4 rounded" />
                  <div className="h-3 bg-border-glass w-full rounded mt-3" />
                  <div className="h-3 bg-border-glass w-5/6 rounded" />
                </div>
              ))}
            </div>
          ) : reviews.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {reviews.map((rev, idx) => (
                <div
                  key={rev._id || idx}
                  className="glass-card p-6 flex flex-col justify-between hover:border-accent-gold/45 duration-300"
                >
                  <div>
                    {/* Star Rating */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: 5 }).map((_, sIdx) => (
                        <Star
                          key={sIdx}
                          className={`w-4 h-4 ${
                            sIdx < rev.rating ? "text-accent-gold fill-accent-gold" : "text-text-muted/40"
                          }`}
                        />
                      ))}
                    </div>
                    {/* Comment */}
                    <p className="text-text-muted text-xs md:text-sm italic leading-relaxed mb-6">
                      "{rev.review}"
                    </p>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center gap-3 border-t border-border-glass/25 pt-4">
                    {rev.clientImage ? (
                      <img
                        src={rev.clientImage}
                        alt={rev.clientName}
                        className="w-10 h-10 rounded-full object-cover border border-accent-gold"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = "none";
                          // show default icon instead
                        }}
                      />
                    ) : (
                      <UserCircle className="w-10 h-10 text-text-muted/60" />
                    )}
                    <div>
                      <h4 className="font-bold text-xs text-text-white">{rev.clientName}</h4>
                      <span className="text-[10px] text-accent-gold font-medium uppercase">
                        {rev.companyName || "Partner"}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-text-muted text-sm my-6">No testimonials available. Be the first to leave one!</p>
          )}
        </div>

        {/* Input Form Column (Right Column) */}
        <div className="glass-card p-8 border border-border-glass shadow-2xl relative">
          <div className="flex items-center gap-2 mb-6 border-b border-border-glass/30 pb-4">
            <MessageSquarePlus className="w-5 h-5 text-accent-gold" />
            <h3 className="text-lg font-bold font-display text-text-white">Leave a Review</h3>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="revName" className="text-xs font-semibold text-text-white/80">
                Your Name <span className="text-primary-crimson">*</span>
              </label>
              <input
                id="revName"
                type="text"
                required
                placeholder="e.g. John Doe"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
              />
            </div>

            {/* Company Name */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="revCompany" className="text-xs font-semibold text-text-white/80">
                Company / Industry
              </label>
              <input
                id="revCompany"
                type="text"
                placeholder="e.g. Acme SaaS Ltd."
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
              />
            </div>

            {/* Star Rating Select */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="revStars" className="text-xs font-semibold text-text-white/80">
                Rating Stars <span className="text-primary-crimson">*</span>
              </label>
              <select
                id="revStars"
                value={stars}
                onChange={(e) => setStars(e.target.value)}
                className="w-full bg-black/60 border border-border-glass rounded-lg px-3 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors cursor-pointer"
              >
                <option value="5">★★★★★ (5 Stars)</option>
                <option value="4">★★★★☆ (4 Stars)</option>
                <option value="3">★★★☆☆ (3 Stars)</option>
                <option value="2">★★☆☆☆ (2 Stars)</option>
                <option value="1">★☆☆☆☆ (1 Star)</option>
              </select>
            </div>

            {/* Comment */}
            <div className="flex flex-col gap-1.5">
              <label htmlFor="revComment" className="text-xs font-semibold text-text-white/80">
                Your Review <span className="text-primary-crimson">*</span>
              </label>
              <textarea
                id="revComment"
                required
                rows={4}
                placeholder="Tell others about your experience scaling with Nexora..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-black/60 border border-border-glass rounded-lg px-3.5 py-2.5 text-xs text-text-white focus:outline-none focus:border-accent-gold transition-colors"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitStatus.type === "loading"}
              className="btn-premium py-3 rounded-lg text-xs font-bold font-display uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
            >
              {submitStatus.type === "loading" ? "Posting review..." : "Submit Testimonial"}
            </button>

            {/* Submit Status Alert */}
            {submitStatus.type && (
              <div
                className={`p-3 rounded-lg text-xs font-semibold text-center border mt-2 flex items-center justify-center gap-2 ${
                  submitStatus.type === "success"
                    ? "bg-green-500/20 text-green-400 border-green-500/40"
                    : submitStatus.type === "error"
                    ? "bg-primary-crimson/20 text-red-400 border-primary-crimson/40"
                    : "bg-accent-gold/15 text-accent-gold border-accent-gold/30 animate-pulse"
                }`}
              >
                {submitStatus.type === "success" && <CheckCircle2 className="w-4 h-4" />}
                <span>{submitStatus.message}</span>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
