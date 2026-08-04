import React from "react";
import { motion } from "framer-motion";
import { Search, Compass, Palette, Code, CheckSquare, Rocket, ShieldCheck } from "lucide-react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Thorough requirements analysis and feasibility mapping to define scope constraints.",
    icon: Search,
  },
  {
    number: "02",
    title: "Architecture",
    description: "Designing database structures, microservice boundaries, and system topologies.",
    icon: Compass,
  },
  {
    number: "03",
    title: "Design",
    description: "Drafting high-fidelity mockups, API specifications, and modular interactions.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Development",
    description: "Writing clean, performance-profiled code under continuous integration pipelines.",
    icon: Code,
  },
  {
    number: "05",
    title: "Testing",
    description: "Executing integration suites, regression tests, and strict security compliance audits.",
    icon: CheckSquare,
  },
  {
    number: "06",
    title: "Deployment",
    description: "Deploying build containers to self-healing cloud clusters with DNS switches.",
    icon: Rocket,
  },
  {
    number: "07",
    title: "Support",
    description: "Active system health check telemetry, alerts, database backups, and patches.",
    icon: ShieldCheck,
  },
];

export const Process: React.FC = () => {
  // Anim options for staggered scroll
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="process" className="py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-20 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Engineering Lifecycle
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
            Our Development Process
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            How we translate complex requirements into robust, high-performance software systems.
          </p>
        </div>

        {/* Horizontal Timeline (Desktop Only) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="hidden lg:grid grid-cols-7 gap-6 relative"
        >
          {/* Timeline connecting line background */}
          <div className="absolute top-12 left-[5%] right-[5%] h-[1px] bg-border-subtle/50 z-0" />

          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="flex flex-col items-center text-center space-y-4 relative z-10"
              >
                {/* Step Circle Indicator */}
                <div className="h-12 w-12 rounded-full bg-surface border border-border-subtle hover:border-primary/50 text-text-primary flex items-center justify-center font-bold text-sm shadow-md transition-colors group cursor-default">
                  <Icon className="h-5 w-5 text-text-secondary group-hover:text-primary transition-colors" />
                </div>

                <div className="flex flex-col space-y-2 mt-4">
                  <span className="text-[10px] font-bold text-primary tracking-widest uppercase">
                    Step {step.number}
                  </span>
                  <h3 className="text-base font-bold text-text-primary">
                    {step.title}
                  </h3>
                  <p className="text-text-secondary text-xs leading-relaxed max-w-[150px]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Vertical Timeline (Mobile/Tablet Only) */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="lg:hidden flex flex-col space-y-10 pl-6 border-l border-border-subtle/50 relative"
        >
          {PROCESS_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative flex items-start space-x-6 text-left"
              >
                {/* Visual Circle positioned on the border line */}
                <div className="absolute -left-[45px] top-1.5 h-9 w-9 rounded-full bg-surface border border-border-subtle flex items-center justify-center text-primary z-10">
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="flex flex-col space-y-1">
                  <span className="text-[9px] font-bold text-primary tracking-widest uppercase">
                    Step {step.number} — {step.title}
                  </span>
                  <p className="text-text-secondary text-sm leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
