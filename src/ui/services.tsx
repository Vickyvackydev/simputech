import React from "react";
import { Cpu, Building2, Wrench, Cloud, Network, Smartphone, RefreshCw, Infinity } from "lucide-react";
import { Card } from "../components/ui/Card";

interface ServiceItem {
  title: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
  colSpan: string;
  glowColor: "primary" | "secondary";
}

const SERVICES_DATA: ServiceItem[] = [
  {
    title: "AI Solutions",
    description: "Design and implement custom AI assistants, LLM fine-tuning, retrieval-augmented generation (RAG), and intelligent agents that automate complex cognitive workflows.",
    tags: ["OpenAI", "Anthropic", "LangChain", "Vector DBs", "PyTorch"],
    icon: Cpu,
    colSpan: "lg:col-span-2",
    glowColor: "primary",
  },
  {
    title: "Enterprise Software",
    description: "Build robust backend architectures, distributed database clusters, and secure microservices prepared for scale.",
    tags: ["Go", "Next.js", "Microservices", "gRPC", "Redis"],
    icon: Building2,
    colSpan: "lg:col-span-1",
    glowColor: "secondary",
  },
  {
    title: "Custom Software",
    description: "Tailor-made software solutions mapped precisely to your business processes, integrations, and logic constraints.",
    tags: ["TypeScript", "Golang", "PostgreSQL", "Node.js"],
    icon: Wrench,
    colSpan: "lg:col-span-1",
    glowColor: "secondary",
  },
  {
    title: "Cloud Deployment",
    description: "High-availability architectures on AWS, GCP, or Azure with auto-scaling capabilities and disaster recovery protocols.",
    tags: ["Terraform", "Kubernetes", "AWS ECS", "Multi-AZ"],
    icon: Cloud,
    colSpan: "lg:col-span-2",
    glowColor: "primary",
  },
  {
    title: "API Development",
    description: "Performant, self-documenting REST and gRPC API layers structured with clean architecture for integration.",
    tags: ["FastAPI", "Go-Echo", "Swagger", "JWT Auth"],
    icon: Network,
    colSpan: "lg:col-span-1",
    glowColor: "primary",
  },
  {
    title: "Mobile Apps",
    description: "Native-performance iOS and Android applications written with unified codebases for faster feature deliveries.",
    tags: ["React Native", "Flutter", "Tailwind CSS"],
    icon: Smartphone,
    colSpan: "lg:col-span-1",
    glowColor: "secondary",
  },
  {
    title: "Business Automation",
    description: "Optimize operations by chaining scheduled scripts, automated report generation, and third-party integrations.",
    tags: ["Python", "Cron", "Workflows", "Zapier"],
    icon: RefreshCw,
    colSpan: "lg:col-span-1",
    glowColor: "secondary",
  },
  {
    title: "DevOps",
    description: "Automate build and release pipelines, monitor service degradation, and enforce immutable infrastructure practices.",
    tags: ["GitHub Actions", "Docker", "Prometheus", "ArgoCD"],
    icon: Infinity,
    colSpan: "lg:col-span-1",
    glowColor: "primary",
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Our Capabilities
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
            High-Performance Engineering Services
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            We design, develop, and deploy solutions that drive efficiency, increase technical throughput, and build long-term value.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Card
                key={idx}
                className={`${service.colSpan} flex flex-col justify-between h-full min-h-[220px]`}
                glowColor={service.glowColor}
              >
                <div className="flex flex-col space-y-4">
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-3.5">
                    <div className="h-10 w-10 rounded-xl bg-background/60 border border-border-subtle flex items-center justify-center text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-lg font-bold text-text-primary tracking-tight">
                      {service.title}
                    </h3>
                  </div>
                  {/* Description */}
                  <p className="text-text-secondary text-xs md:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-6 border-t border-border-subtle/50 pt-4">
                  {service.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="px-2 py-0.5 rounded bg-background/80 text-[10px] text-text-secondary/80 border border-border-subtle/30"
                    >
                      {tag}
                    </span>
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

export default Services;
