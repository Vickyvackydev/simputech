import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Github, Linkedin, Mail, MessageSquare } from "lucide-react";
import { Modal } from "./ui/Modal";
import { LINKEDIN_URL, GITHUB_URL } from "../utils/supabase";

type LegalDocKey = "security" | "privacy" | "terms" | null;

const LEGAL_DOCS: Record<
  Exclude<LegalDocKey, null>,
  { title: string; sections: { heading: string; body: string }[] }
> = {
  security: {
    title: "Security & Engineering Compliance Posture",
    sections: [
      {
        heading: "Zero-Trust & Encryption Standards",
        body: "All client systems architected by SimpuTech enforce TLS 1.3 in transit, AES-256 encryption at rest, parameterized query layers, and least-privilege IAM policies across AWS, GCP, and Azure.",
      },
      {
        heading: "Source Code & Access Governance",
        body: "Engineering pods operate with hardware-backed MFA, signed commits, automated dependency vulnerability scanning, and isolated staging/production environments.",
      },
      {
        heading: "Mutual NDA & White-Label Confidentiality",
        body: "We execute mutual Non-Disclosure Agreements prior to architecture discovery or codebase audits, protecting proprietary business logic and agency partner relationships.",
      },
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      {
        heading: "Information We Collect",
        body: "When you submit a project or partnership inquiry on getsimputech.com, we collect only the contact and project scoping details you provide (name, company, work email, budget tier, timeline, and message) plus anonymized analytics.",
      },
      {
        heading: "How We Use Your Data",
        body: "Inquiry records are used strictly by senior SimpuTech engineering leads to evaluate project feasibility, respond to partnership requests, and prepare technical proposals. We never sell or rent contact data to third parties.",
      },
      {
        heading: "Data Deletion & Inquiries",
        body: "You may request export or permanent deletion of your inquiry records at any time by emailing hello@getsimputech.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Engagement & IP Ownership",
    sections: [
      {
        heading: "100% Intellectual Property Transfer",
        body: "Upon milestone completion and payment under a Master Services Agreement (MSA) or Statement of Work (SOW), full ownership of custom source code, architecture documentation, and deployment scripts transfers to the client.",
      },
      {
        heading: "Engagement Structures",
        body: "Projects are governed by written SOWs covering 2-Week Architecture Sprints, fixed-milestone custom software builds, dedicated monthly engineering pods, or agency co-delivery retainers.",
      },
      {
        heading: "Service Warranties & SLAs",
        body: "Production deployments include post-launch stabilization support and optional ongoing DevOps & uptime Service Level Agreements tailored to enterprise requirements.",
      },
    ],
  },
};

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [activeDoc, setActiveDoc] = useState<LegalDocKey>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavClick = (sectionId: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        elem?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      const elem = document.getElementById(sectionId);
      elem?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#080B16] border-t border-border-subtle pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-border-subtle text-left">
        {/* Brand */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-bold text-text-primary w-fit"
          >
            <span>SimpuTech</span>
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
          </Link>
          <p className="text-text-secondary text-sm leading-relaxed max-w-md">
            Global software and AI engineering partner building high-throughput backends, enterprise applications, and resilient cloud infrastructure for companies and agencies at home and abroad.
          </p>
          <span className="text-xs text-text-secondary/70">
            Engineering HQ: Nigeria (GMT+1) • Serving Africa, UK, Europe & North America
          </span>
        </div>

        {/* Navigation */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-semibold text-text-primary uppercase tracking-widest">
            Company & Solutions
          </h4>
          <ul className="flex flex-col space-y-2.5 text-sm text-text-secondary">
            <li>
              <button
                onClick={() => handleNavClick("services")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Capabilities
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("projects")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Case Studies
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("partnerships")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Partnerships & Pods
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("about")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Philosophy
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("insights")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Engineering Logbook
              </button>
            </li>
          </ul>
        </div>

        {/* Contact/Socials */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-semibold text-text-primary uppercase tracking-widest">
            Connect
          </h4>
          <div className="flex space-x-3 text-text-secondary">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center hover:text-text-primary hover:border-primary/40 transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4.5 w-4.5" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center hover:text-primary hover:border-primary/40 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href="mailto:hello@getsimputech.com"
              className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center hover:text-primary hover:border-primary/40 transition-colors"
              aria-label="Email SimpuTech"
            >
              <Mail className="h-4.5 w-4.5" />
            </a>
            <button
              onClick={() => handleNavClick("contact")}
              className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center hover:text-primary hover:border-primary/40 transition-colors cursor-pointer"
              aria-label="Contact Form"
            >
              <MessageSquare className="h-4.5 w-4.5" />
            </button>
          </div>
          <a
            href="mailto:hello@getsimputech.com"
            className="text-xs text-text-secondary hover:text-primary transition-colors w-fit"
          >
            hello@getsimputech.com
          </a>
        </div>
      </div>

      {/* Copyright & Compliance Links */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-text-secondary/60 space-y-4 md:space-y-0">
        <span>© {currentYear} SimpuTech. All rights reserved.</span>
        <div className="flex space-x-6">
          <button
            type="button"
            onClick={() => setActiveDoc("security")}
            className="hover:text-text-primary transition-colors cursor-pointer"
          >
            Security & NDA
          </button>
          <button
            type="button"
            onClick={() => setActiveDoc("privacy")}
            className="hover:text-text-primary transition-colors cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => setActiveDoc("terms")}
            className="hover:text-text-primary transition-colors cursor-pointer"
          >
            Terms & IP Ownership
          </button>
        </div>
      </div>

      {/* Compliance & Legal Modal */}
      <Modal
        isOpen={activeDoc !== null}
        onClose={() => setActiveDoc(null)}
        title={activeDoc ? LEGAL_DOCS[activeDoc].title : ""}
      >
        {activeDoc && (
          <div className="space-y-5 text-left">
            {LEGAL_DOCS[activeDoc].sections.map((sec, idx) => (
              <div key={idx} className="space-y-1.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-primary">
                  {sec.heading}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </footer>
  );
};

export default Footer;
