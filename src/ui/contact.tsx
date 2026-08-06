import React, { useState } from "react";
import { Mail, Phone, Send, CheckCircle2 } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Button } from "../components/ui/Button";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.message) {
      alert("Please fill in required fields (Name, Email, Message).");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "e05d0638-c342-4a30-a573-84cd692465b9",
          name: formData.fullName,
          email: formData.email,
          company: formData.company,
          message: formData.message,
        }),
      });

      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || "Failed to send message");
      }

      setSubmitted(true);
      setFormData({ fullName: "", company: "", email: "", message: "" });

      // Auto reset success message
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error(err);
      alert("Error sending message.");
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
          {/* Scatter dots representing map node points */}
          <circle
            cx="150"
            cy="150"
            r="3"
            fill="#3B82F6"
            className="animate-pulse"
          />
          <circle
            cx="280"
            cy="120"
            r="3"
            fill="#7C3AED"
            className="animate-pulse"
          />
          <circle
            cx="490"
            cy="110"
            r="4"
            fill="#3B82F6"
            className="animate-pulse"
          />
          <circle
            cx="510"
            cy="280"
            r="4"
            fill="#7C3AED"
            className="animate-pulse"
          />
          <circle
            cx="820"
            cy="160"
            r="3"
            fill="#3B82F6"
            className="animate-pulse"
          />
          <circle
            cx="750"
            cy="320"
            r="3"
            fill="#7C3AED"
            className="animate-pulse"
          />

          {/* Curved connection lines */}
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
          {/* Left Column: Form Info */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            <div className="flex flex-col space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">
                Contact Engineering
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
                Let's Build Something Serious.
              </h2>
              <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-sm">
                Discussing architecture, API integrations, and scalable products
                with technical leaders. Get in touch to schedule a call.
              </p>
            </div>

            {/* Direct Connect Options */}
            <div className="flex flex-col space-y-4 text-sm text-text-secondary">
              <a
                href="mailto:hello@simputech.com"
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
                <span>WhatsApp Hotline</span>
              </a>

              {/* 
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-primary transition-colors">
                  <Linkedin className="h-4.5 w-4.5" />
                </div>
                <span>LinkedIn Workspace</span>
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 hover:text-text-primary transition-colors group"
              >
                <div className="h-9 w-9 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-text-primary transition-colors">
                  <Github className="h-4.5 w-4.5" />
                </div>
                <span>GitHub Repositories</span>
              </a>
              */}
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="lg:col-span-7 w-full">
            <Card className="p-8 border border-border-subtle bg-surface/65 backdrop-blur-sm relative overflow-hidden">
              {/* Form submit success alert */}
              {submitted && (
                <div className="absolute inset-0 bg-[#0B1020]/95 backdrop-blur-sm z-20 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
                  <CheckCircle2 className="h-14 w-14 text-success mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-text-primary mb-2">
                    Message Dispatched
                  </h3>
                  <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
                    Your request has been successfully recorded in our localized
                    database. Our engineering leads will review your schema and
                    respond in 24 hours.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="fullName"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      placeholder="e.g. Alex Carter"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                    />
                  </div>

                  {/* Company field */}
                  <div className="flex flex-col space-y-2 text-left">
                    <label
                      htmlFor="company"
                      className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                    >
                      Company
                    </label>
                    <input
                      id="company"
                      type="text"
                      placeholder="e.g. SimpuTech LLC"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                    />
                  </div>
                </div>

                {/* Email field */}
                <div className="flex flex-col space-y-2 text-left">
                  <label
                    htmlFor="email"
                    className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                  >
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all"
                  />
                </div>

                {/* Message field */}
                <div className="flex flex-col space-y-2 text-left">
                  <label
                    htmlFor="message"
                    className="text-xs font-bold text-text-secondary uppercase tracking-wider"
                  >
                    Project Message *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe your architectural needs, timelines, and stack requirements..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-lg bg-background/50 border border-border-subtle text-text-primary placeholder-text-secondary/30 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 text-sm transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={submitting}
                  className="w-full gap-2"
                >
                  <span>{submitting ? "Dispatching..." : "Send Message"}</span>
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
