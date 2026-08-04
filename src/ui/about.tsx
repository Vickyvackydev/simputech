import React from "react";
import { ShieldCheck, Cpu, Code2, Users } from "lucide-react";
import { Card } from "../components/ui/Card";

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative z-10 border-t border-border-subtle/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side Content */}
          <div className="lg:col-span-7 text-left space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-tight">
              We Build Technology That Moves Businesses Forward.
            </h2>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-xl">
              Software shouldn't just run; it should act as an engine for operations. We collaborate with CTOs, founders, and engineering teams to deploy software systems built for performance, security, and scalability.
            </p>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed max-w-xl">
              Our engagement model is designed for longevity. We don't just write code and hand it off—we align as your software engineering partner, taking shared ownership of system uptime and architecture longevity.
            </p>
          </div>

          {/* Right Side - Core Pillars of Trust */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-4">
            <Card className="p-5 flex items-start space-x-4 border border-border-subtle/50" glow={false}>
              <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Code2 className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-1">
                  Pragmatic Architecture
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  We balance immediate launch velocity with architectural foresight, avoiding technical debt while scaling.
                </p>
              </div>
            </Card>

            <Card className="p-5 flex items-start space-x-4 border border-border-subtle/50" glow={false}>
              <div className="h-9 w-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-1">
                  Production Security
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Encryption at rest, strict TLS policies, secure DB locks, and docker vulnerability scans standard.
                </p>
              </div>
            </Card>

            <Card className="p-5 flex items-start space-x-4 border border-border-subtle/50" glow={false}>
              <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <Cpu className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-1">
                  Intelligent Engineering
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Integrating machine learning workflows, vector models, and intelligent automation into web platforms.
                </p>
              </div>
            </Card>

            <Card className="p-5 flex items-start space-x-4 border border-border-subtle/50" glow={false}>
              <div className="h-9 w-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0 mt-0.5">
                <Users className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-1">
                  Long-Term Partnerships
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Taking shared responsibility for maintenance, uptime reliability, and continuous system expansion.
                </p>
              </div>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
