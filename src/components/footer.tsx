import React from "react";
import { Link } from "react-router-dom";
// import { Twitter, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (sectionId: string) => {
    const elem = document.getElementById(sectionId);
    elem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080B16] border-t border-border-subtle pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 pb-12 border-b border-border-subtle">
        {/* Brand */}
        <div className="md:col-span-2 flex flex-col space-y-4">
          <Link
            to="/"
            className="flex items-center space-x-2 text-xl font-bold text-text-primary"
          >
            <span>SimpuTech</span>
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary" />
          </Link>
          <p className="text-text-secondary text-sm leading-relaxed max-w-sm">
            Engineering high-performance, intelligent software applications,
            secure cloud architectures, and scalable enterprise products. Built
            for longevity.
          </p>
        </div>

        {/* Navigation */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-semibold text-text-primary uppercase tracking-widest">
            Company
          </h4>
          <ul className="flex flex-col space-y-2 text-sm text-text-secondary">
            <li>
              <button
                onClick={() => handleNavClick("about")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("services")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Services
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("projects")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Projects
              </button>
            </li>
            <li>
              <button
                onClick={() => handleNavClick("insights")}
                className="hover:text-text-primary transition-colors cursor-pointer"
              >
                Technical Insights
              </button>
            </li>
          </ul>
        </div>

        {/* Contact/Socials */}
        <div className="flex flex-col space-y-4">
          <h4 className="text-xs font-semibold text-text-primary uppercase tracking-widest">
            Connect
          </h4>
          <div className="flex space-x-4 text-text-secondary">
            {/* 
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-text-primary transition-colors"
              aria-label="Twitter"
            >
              <Twitter className="h-5 w-5" />
            </a>
            <button
              onClick={() => handleNavClick("contact")}
              className="hover:text-text-primary transition-colors cursor-pointer"
              aria-label="Contact"
            >
              <MessageSquare className="h-5 w-5" />
            </button>
            */}
          </div>
          <span className="text-xs text-text-secondary/60">
            hello@getsimputech.com
          </span>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-text-secondary/60 space-y-4 md:space-y-0">
        <span>© {currentYear} SimpuTech. All rights reserved.</span>
        <div className="flex space-x-6">
          <span className="cursor-default">Security</span>
          <span className="cursor-default">Privacy Policy</span>
          <span className="cursor-default">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
