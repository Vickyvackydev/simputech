import React, { useState, useEffect, useRef } from "react";
import {
  Mail,
  Phone,
  Send,
  CheckCircle2,
  Calendar,
  Globe2,
  Linkedin,
  Github,
  AlertCircle,
} from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";
import {
  createInquiry,
  BOOKING_URL,
  LINKEDIN_URL,
  GITHUB_URL,
} from "../utils/supabase";

const INQUIRY_TYPES = [
  "Custom Software Build",
  "2-Week Architecture Sprint",
  "Dedicated Engineering Pod",
  "Agency / Co-Delivery Partnership",
  "30-Min Discovery Call",
];

const BUDGET_OPTIONS = [
  "$2,000 - $5,000 (2-Week Sprint / Audit)",
  "$10,000 - $25,000",
  "$25,000 - $50,000",
  "$50,000+ (Enterprise / Multi-Quarter)",
  "Agency / Revenue-Share Partnership",
];

const TIMELINE_OPTIONS = [
  "Immediate (Within 2 Weeks)",
  "1 - 2 Months",
  "3 - 6 Months",
  "Ongoing Partnership / Pod",
];

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    inquiryType: INQUIRY_TYPES[0],
    budget: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[0],
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  // Listen for pre-selected inquiry tracks from Hero, Partnerships, or Articles
  useEffect(() => {
    const handleSelectInquiry = (event: Event) => {
      const customEvent = event as CustomEvent<{ inquiryType?: string }>;
      const selected = customEvent.detail?.inquiryType;
      if (selected) {
        setFormData((prev) => ({
          ...prev,
          inquiryType: selected,
          budget:
            selected === "2-Week Architecture Sprint"
              ? BUDGET_OPTIONS[0]
              : selected === "Agency / Co-Delivery Partnership"
              ? BUDGET_OPTIONS[4]
              : prev.budget,
        }));
        setTimeout(() => nameInputRef.current?.focus(), 450);
      }
    };

    window.addEventListener("simputech:select-inquiry", handleSelectInquiry);
    return () =>
      window.removeEventListener("simputech:select-inquiry", handleSelectInquiry);
  }, []);

  const handleBookCall = () => {
    if (BOOKING_URL) {
      window.open(BOOKING_URL, "_blank", "noopener,noreferrer");
    } else {
      setFormData((prev) => ({ ...prev, inquiryType: "30-Min Discovery Call" }));
      nameInputRef.current?.focus();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg("Please fill in your name, work email, and project or partnership details.");
      return;
    }

    setSubmitting(true);
    try {
      // 1. Persist inquiry directly in Supabase / Local Admin Database
      const dbPromise = createInquiry({
        fullName: formData.fullName.trim(),
        company: formData.company.trim() || undefined,
        email: formData.email.trim(),
        inquiryType: formData.inquiryType,
        budget: formData.budget,
        timeline: formData.timeline,
        message: formData.message.trim(),
      });

      // 2. Dispatch instant email notification via Web3Forms
      const emailPromise = fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e05d0638-c342-4a30-a573-84cd692465b9",
          subject: `[SimpuTech] ${formData.inquiryType} — ${formData.company || formData.fullName}`,
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          company: formData.company.trim() || "Unspecified",
          inquiry_type: formData.inquiryType,
          budget: formData.budget,
          timeline: formData.timeline,
          message: formData.message.trim(),
        }),
      }).then((res) => res.json());

      const [dbSaved, emailResult] = await Promise.allSettled([dbPromise, emailPromise]);

      const dbOk = dbSaved.status === "fulfilled" && dbSaved.value === true;
      const emailOk =
        emailResult.status === "fulfilled" && Boolean(emailResult.value?.success);

      if (!dbOk && !emailOk) {
        throw new Error("Could not dispatch inquiry. Please email hello@getsimputech.com directly.");
      }

      setSubmitted(true);
      setFormData({
        fullName: "",
        company: "",
        email: "",
        inquiryType: INQUIRY_TYPES[0],
        budget: BUDGET_OPTIONS[1],
        timeline: TIMELINE_OPTIONS[0],
        message: "",
      });

      setTimeout(() => setSubmitted(false), 6000);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Unable to send your message right now. Please email hello@getsimputech.com."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 overflow-hidden">
      {/* Background SVG Connection Map */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <svg
          className="w-full h-full min-h-[600px]"
          viewBox="0 0 1000 500"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="150" cy="150" r="3" fill="#3B82F6" className="animate-pulse" />
          <circle cx="280" cy="120" r="3" fill="#7C3AED" className="animate-pulse" />
          <circle cx="490" cy="110" r="4" fill="#3B82F6" className="animate-pulse" />
          <circle cx="510" cy="280" r="4" fill="#7C3AED" className="animate-pulse" />
          <circle cx="820" cy="160" r="3" fill="#3B82F6" className="animate-pulse" />
          <circle cx="750" cy="320" r="3" fill="#7C3AED" className="animate-pulse" />

          <path
            d="M 150 150 Q 215 110 280 120"
            stroke="rgba(59, 130, 246, 0.2)"
            strokeWidth="1"
            strokeDasharray="5,5"
          />
          <path
            d="M 280 120 Q 385 100 490 110"
            stroke="rgba(124, 58, 237, 0.2)"
            strokeWidth="1"
          />
          <path
            d="M 490 110 Q 500 195 510 280"
            stroke="rgba(59, 130, 246, 0.3)"
            strokeWidth="1.5"
            className="animate-flow"
          />
          <path
            d="M 510 280 Q 665 240 820 160"
            stroke="rgba(124, 58, 237, 0.2)"
            strokeWidth="1"
            strokeDasharray="4,4"
          />
          <path
            d="M 490 110 Q 655 135 820 160"
            stroke="rgba(59, 130, 246, 0.2)"
            strokeWidth="1"
          />
          <path
            d="M 510 280 Q 630 300 750 320"
            stroke="rgba(124, 58, 237, 0.2)"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Channels & Global Presence */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Start a Project or Partnership
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
                Let's Build Something Serious.
              </h2>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-md">
                Collaborating with CTOs, enterprise leaders, founders, and agency partners across Africa, the UK, Europe, and North America. Expect a senior engineering response within 24 hours.
              </p>
            </div>

            {/* Instant Discovery Call Box */}
            <div className="p-5 rounded-xl bg-surface/70 border border-primary/25 space-y-3">
              <div className="flex items-center space-x-2.5 text-primary">
                <Calendar className="h-4.5 w-4.5" />
                <span className="text-xs font-bold uppercase tracking-wider">
                  Prefer a Live Technical Discussion?
                </span>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                Schedule a 30-minute Architecture & Partnership Discovery Call aligned to your timezone (GMT/BST, CET, EST, or WAT).
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleBookCall}
                className="w-full sm:w-auto border-primary/40 text-text-primary hover:border-primary"
              >
                {BOOKING_URL ? "Book 30-Min Discovery Call" : "Request Discovery Call Slot"}
              </Button>
            </div>

            {/* Direct Connect Options */}
            <div className="flex flex-col space-y-3.5 text-sm text-text-secondary">
              <a
                href="mailto:hello@getsimputech.com"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-primary transition-colors">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <span>hello@getsimputech.com</span>
              </a>

              <a
                href="https://wa.me/2348127378079"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-success transition-colors">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <span>Direct WhatsApp Engineering Desk (+234)</span>
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-primary transition-colors">
                  <Linkedin className="h-4.5 w-4.5" />
                </div>
                <span>SimpuTech on LinkedIn</span>
              </a>

              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-text-primary transition-colors">
                  <Github className="h-4.5 w-4.5" />
                </div>
                <span>Engineering Repositories on GitHub</span>
              </a>

              <div className="flex items-center space-x-3 pt-2 text-xs text-text-secondary/80">
                <div className="h-9 w-9 rounded-lg bg-surface/50 border border-border-subtle flex items-center justify-center text-secondary">
                  <Globe2 className="h-4.5 w-4.5" />
                </div>
                <span>Engineering HQ: Nigeria (GMT+1) • Global Remote Delivery</span>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Lead & Partnership Form */}
          <div className="lg:col-span-7 w-full">
            <Card className="p-7 md:p-8 border border-border-subtle bg-surface/65 backdrop-blur-sm relative overflow-hidden">
              {submitted && (
                <div className="absolute inset-0 bg-[#0B1020]/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                  <CheckCircle2 className="h-14 w-14 text-success mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    Brief Received & Logged
                  </h3>
                  <p className="text-sm text-text-secondary max-w-md leading-relaxed">
                    Your inquiry has been securely stored and routed to our senior engineering leads. We will review your scope and reply within 24 hours (NDA available upon request).
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Inquiry Type Selector Pills */}
                <div className="flex flex-col space-y-2 text-left">
                  <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                    Engagement or Partnership Track
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const active = formData.inquiryType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData({ ...formData, inquiryType: type })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-primary/20 border-primary text-text-primary shadow-sm"
                              : "bg-background/40 border-border-subtle text-text-secondary hover:text-text-primary hover:border-text-secondary/30"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="fullName"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Full Name *
                    </label>
                    <input
                      ref={nameInputRef}
                      id="fullName"
                      type="text"
                      required
                      placeholder="e.g. Alex Carter"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="company"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Company / Agency
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="e.g. Apex Logistics Ltd"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div className="flex flex-col space-y-2 text-left md:col-span-1">
                    <label
                      htmlFor="email"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Work Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                    />
                  </div>

                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="budget"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Estimated Scope
                    </label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-lg bg-[#0B1020] border border-border-subtle text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs transition-all"
                    >
                      {BUDGET_OPTIONS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="timeline"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Target Timeline
                    </label>
                    <select
                      id="timeline"
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full px-3.5 py-3 rounded-lg bg-[#0B1020] border border-border-subtle text-text-primary focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-xs transition-all"
                    >
                      {TIMELINE_OPTIONS.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col space-y-2 text-left">
                  <label
                    htmlFor="message"
                    className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                  >
                    Project Goals or Partnership Details *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Share your system requirements, current bottlenecks, target tech stack, or how your company/agency wants to partner with SimpuTech..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all resize-none"
                  />
                </div>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="w-full gap-2"
                >
                  <span>{submitting ? "Dispatching Brief..." : "Submit Project / Partnership Brief"}</span>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
