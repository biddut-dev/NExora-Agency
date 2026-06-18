"use client";

import { useEffect, useState, useRef } from "react";

interface StatItemProps {
  end: number;
  label: string;
  suffix?: string;
}

function StatItem({ end, label, suffix = "" }: StatItemProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  useEffect(() => {
    if (!hasAnimated) return;

    let start = 0;
    const duration = 1500; // 1.5 seconds animation
    const stepTime = Math.max(Math.floor(duration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasAnimated, end]);

  return (
    <div
      ref={elementRef}
      className="flex flex-col items-center justify-center p-6 glass-card text-center"
    >
      <span className="text-4xl md:text-5xl font-black font-display text-accent-gold mb-2">
        {count}
        {suffix}
      </span>
      <span className="text-xs md:text-sm font-semibold tracking-wider text-text-muted uppercase">
        {label}
      </span>
    </div>
  );
}

export default function StatsCounter() {
  const stats = [
    { end: 150, label: "Projects Completed", suffix: "+" },
    { end: 98, label: "Happy Clients", suffix: "%" },
    { end: 8, label: "Years of Experience", suffix: "+" },
    { end: 6, label: "Team Experts", suffix: "" },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto py-8">
      {stats.map((stat, idx) => (
        <StatItem key={idx} end={stat.end} label={stat.label} suffix={stat.suffix} />
      ))}
    </div>
  );
}
