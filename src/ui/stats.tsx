import React, { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface StatItemProps {
  target: number;
  label: string;
  suffix?: string;
  duration?: number;
}

const CountUpItem: React.FC<StatItemProps> = ({ target, label, suffix = "", duration = 1500 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -100px 0px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = target;
    const totalSteps = 60;
    const increment = end / totalSteps;
    const stepTime = duration / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <div ref={ref} className="flex flex-col items-center justify-center p-6 border-r last:border-r-0 border-border-subtle/50 md:col-span-1 col-span-2">
      <span className="text-4xl md:text-5xl font-black text-text-primary tracking-tight mb-2">
        {count}
        {suffix}
      </span>
      <span className="text-xs md:text-sm font-semibold uppercase tracking-wider text-text-secondary">
        {label}
      </span>
    </div>
  );
};

export const Stats: React.FC = () => {
  return (
    <section className="bg-surface/30 border-y border-border-subtle py-8 relative z-10 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-4 gap-y-8 md:gap-y-0">
          <CountUpItem target={20} label="Projects Delivered" suffix="+" />
          <CountUpItem target={15} label="Technologies" suffix="+" />
          <CountUpItem target={10} label="AI Integrations" suffix="+" />
          <CountUpItem target={100} label="Client Commitment" suffix="%" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
