import React from "react";
import {
  Rocket,
  Building2,
  Users,
  Handshake,
  ArrowRight,
  ShieldCheck,
  Globe2,
  FileCheck2,
  CheckCircle2,
} from "lucide-react";
import { Card } from "../components/ui/Card";

interface EngagementModel {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  inquiryType: string;
  icon: React.ComponentType<{ className?: string }>;
  glowColor: "primary" | "secondary";
}

const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    badge: "Fastest Way to Start",
    title: "2-Week Architecture & AI Prototype Sprint",
    subtitle: "Low-risk technical validation before committing to a full build",
    description:
      "Ideal for new domestic and international clients who want to validate complex requirements, system architecture, and execution speed in 14 days.",
    deliverables: [
      "System architecture blueprint, DB schema & cloud cost estimate",
      "Working API or AI/RAG proof-of-concept deployed to staging",
      "Fixed milestone roadmap — sprint fee credited toward full build",
    ],
    ctaLabel: "Book a 2-Week Sprint",
    inquiryType: "2-Week Architecture Sprint",
    icon: Rocket,
    glowColor: "primary",
  },
  {
    badge: "Turnkey Systems",
    title: "End-to-End Complex Software Delivery",
    subtitle: "Milestone-driven builds from greenfield to enterprise production",
    description:
      "We take full engineering ownership of mission-critical web platforms, FinTech/Logistics backends, enterprise ERPs, and production AI workflows.",
    deliverables: [
      "Dedicated Tech Lead, Backend (Go/Python), Frontend & DevOps",
      "Automated CI/CD, security hardening & load-tested infrastructure",
      "100% source code & IP ownership with post-launch SLA support",
    ],
    ctaLabel: "Scope a Custom Build",
    inquiryType: "Custom Software Build",
    icon: Building2,
    glowColor: "secondary",
  },
  {
    badge: "Scale Engineering Velocity",
    title: "Dedicated Engineering Pods",
    subtitle: "Embedded senior engineers integrated directly into your workflow",
    description:
      "Eliminate 4-month hiring bottlenecks. Deploy battle-tested SimpuTech engineers into your Slack, GitHub, and sprint ceremonies within days.",
    deliverables: [
      "Senior Go, TypeScript/Next.js, Python/AI & Kubernetes specialists",
      "Real-time overlap across Africa, UK, Europe & US East Coast hours",
      "Flexible monthly retainer with zero recruitment or HR overhead",
    ],
    ctaLabel: "Deploy an Engineering Pod",
    inquiryType: "Dedicated Engineering Pod",
    icon: Users,
    glowColor: "primary",
  },
  {
    badge: "B2B Partner Program",
    title: "Agency, CTO & Venture Co-Delivery Partner",
    subtitle: "Your deep-tech backend, AI & cloud execution arm",
    description:
      "We partner with UI/UX studios, digital agencies, Fractional CTOs, and startup accelerators worldwide to deliver complex engineering under white-label or co-delivery agreements.",
    deliverables: [
      "Strict white-label NDA protection or transparent co-delivery",
      "Wholesale partner pod rates & 10-15% revenue-share referral track",
      "Technical pre-sales & architecture support to help you win bigger RFPs",
    ],
    ctaLabel: "Become a Partner",
    inquiryType: "Agency / Co-Delivery Partnership",
    icon: Handshake,
    glowColor: "secondary",
  },
];

export const Partnerships: React.FC = () => {
  const handleSelectModel = (inquiryType: string) => {
    window.dispatchEvent(
      new CustomEvent("simputech:select-inquiry", {
        detail: { inquiryType },
      })
    );
    const contactElem = document.getElementById("contact");
    contactElem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="partnerships"
      className="py-24 relative z-10 border-t border-border-subtle/50 bg-gradient-to-b from-[#080B15] to-background"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="flex flex-col space-y-4 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Engagement & Partnership Models
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
              Built for Enterprises, Founders & Global Partners
            </h2>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              Whether you need a turnkey software build, an embedded senior engineering pod, or a reliable technical co-delivery partner for your agency, our engagement models are structured for clarity and long-term ROI.
            </p>
          </div>

          {/* Global Delivery Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-surface/80 border border-border-subtle text-xs text-text-secondary shrink-0 self-start lg:self-auto">
            <Globe2 className="h-4 w-4 text-primary shrink-0" />
            <span>
              <strong className="text-text-primary">Global Delivery (GMT+1):</strong> Serving Africa, UK, Europe & North America
            </span>
          </div>
        </div>

        {/* 4-Card Engagement Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {ENGAGEMENT_MODELS.map((model, idx) => {
            const Icon = model.icon;
            return (
              <Card
                key={idx}
                className="flex flex-col justify-between h-full p-7"
                glowColor={model.glowColor}
              >
                <div className="space-y-5">
                  {/* Top Badge + Icon */}
                  <div className="flex items-center justify-between gap-4">
                    <div className="h-11 w-11 rounded-xl bg-background/70 border border-border-subtle flex items-center justify-center text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                        model.glowColor === "primary"
                          ? "bg-primary/10 text-primary border-primary/25"
                          : "bg-secondary/10 text-secondary border-secondary/25"
                      }`}
                    >
                      {model.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-text-primary tracking-tight">
                      {model.title}
                    </h3>
                    <p className="text-xs font-semibold text-primary/90">
                      {model.subtitle}
                    </p>
                    <p className="text-sm text-text-secondary leading-relaxed pt-1">
                      {model.description}
                    </p>
                  </div>

                  {/* Deliverables */}
                  <ul className="space-y-2.5 pt-2 border-t border-border-subtle/50">
                    {model.deliverables.map((item, itemIdx) => (
                      <li
                        key={itemIdx}
                        className="flex items-start gap-2.5 text-xs text-text-secondary leading-relaxed"
                      >
                        <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Trigger */}
                <div className="pt-6 mt-6 border-t border-border-subtle/50">
                  <button
                    onClick={() => handleSelectModel(model.inquiryType)}
                    className="inline-flex items-center justify-between w-full text-xs font-bold uppercase tracking-wider text-text-primary hover:text-primary transition-colors group cursor-pointer"
                  >
                    <span>{model.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 text-primary group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Commercial Guarantees Strip */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-surface/40 border border-border-subtle/60 flex items-start gap-3.5">
            <ShieldCheck className="h-5 w-5 text-success shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                Mutual NDA Before Discovery
              </h4>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                Every architecture audit, codebase review, and white-label agency partnership is protected under strict confidentiality.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/40 border border-border-subtle/60 flex items-start gap-3.5">
            <FileCheck2 className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                100% IP & Code Ownership
              </h4>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                Clean repositories, IaC scripts, and full intellectual property rights transfer directly to your organization.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-surface/40 border border-border-subtle/60 flex items-start gap-3.5">
            <Globe2 className="h-5 w-5 text-secondary shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider">
                Frictionless Global Contracting
              </h4>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                Standard international MSAs, milestone-based billing, and multi-currency invoicing (USD, GBP, EUR, NGN).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partnerships;
