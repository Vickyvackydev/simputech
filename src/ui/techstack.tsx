import React from "react";
import { Layout, Server, Cloud, Cpu, ServerCrash, Database, Settings } from "lucide-react";
import { Card } from "../components/ui/Card";

interface TechCategory {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  items: string[];
}

const TECH_STACK_DATA: TechCategory[] = [
  {
    title: "Frontend Development",
    icon: Layout,
    items: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Redux Toolkit", "Framer Motion"],
  },
  {
    title: "Backend Services",
    icon: Server,
    items: ["Go (Golang)", "Echo Routing", "Node.js", "Express", "Python FastAPI", "REST & gRPC"],
  },
  {
    title: "AI Integration",
    icon: Cpu,
    items: ["OpenAI API", "Anthropic Claude", "LangChain", "Vector Databases", "HuggingFace", "PyTorch"],
  },
  {
    title: "Cloud Services",
    icon: Cloud,
    items: ["AWS Cluster", "Google Cloud (GCP)", "Microsoft Azure", "Cloudflare DNS & Edge Network"],
  },
  {
    title: "Infrastructure",
    icon: ServerCrash,
    items: ["Kubernetes (EKS)", "Nginx Reverse Proxy", "Linux Server Admin", "DNS Bind Configuration"],
  },
  {
    title: "Database Engines",
    icon: Database,
    items: ["PostgreSQL Replicas", "Redis Cache Clusters", "MongoDB Engine", "Elasticsearch Indexes"],
  },
  {
    title: "DevOps & Pipelines",
    icon: Settings,
    items: ["Docker Containers", "Terraform IaC", "GitHub Actions CI/CD", "Prometheus & Grafana Alerting"],
  },
];

export const TechStack: React.FC = () => {
  return (
    <section id="tech-stack" className="py-24 relative z-10 bg-surface/10 border-t border-border-subtle/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our Tooling Matrix
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
            The Technology Stack
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            We build with standard, mature, and production-tested tools that provide performance guarantees.
          </p>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TECH_STACK_DATA.map((category, idx) => {
            const Icon = category.icon;
            return (
              <Card
                key={idx}
                className="flex flex-col space-y-5"
                glow={true}
                glowColor="secondary"
              >
                {/* Header */}
                <div className="flex items-center space-x-3 text-text-primary">
                  <div className="h-9 w-9 rounded-lg bg-background/50 border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-secondary transition-colors">
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="text-sm font-bold tracking-tight uppercase">
                    {category.title}
                  </h3>
                </div>

                {/* Items Badge list */}
                <div className="flex flex-wrap gap-2">
                  {category.items.map((tech, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="px-3 py-1.5 rounded-lg bg-background/40 border border-border-subtle/40 text-xs text-text-secondary font-medium select-none hover:text-text-primary hover:border-text-secondary/20 transition-colors cursor-default"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
