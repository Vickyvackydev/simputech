import React from "react";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Card } from "../components/ui/Card";

interface Article {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
}

const ARTICLES_DATA: Article[] = [
  {
    title: "Scaling Connection Pools in High-Throughput Go Services",
    excerpt: "An in-depth analysis of database connection pool configurations under peak concurrency, profiling heap allocations and optimizing GORM thread locks.",
    category: "Engineering",
    date: "Jun 28, 2026",
    readTime: "8 min read",
    slug: "scaling-connection-pools-go",
  },
  {
    title: "Architecting Self-Correcting LLM Agents for Document Queries",
    excerpt: "How to design deterministic parsing loops that evaluate LLM outputs against strict schemas, automatically retrying failures without manual intervention.",
    category: "AI Systems",
    date: "Jun 15, 2026",
    readTime: "12 min read",
    slug: "self-correcting-llm-agents",
  },
  {
    title: "Zero-Downtime Blue-Green Deployments on Cloud Infrastructure",
    excerpt: "Implementing traffic routing shifts using Nginx Ingress controllers, configuring readiness probes, and setting up automated rollbacks in ArgoCD pipelines.",
    category: "Infrastructure",
    date: "May 30, 2026",
    readTime: "6 min read",
    slug: "zero-downtime-deployments",
  },
];

export const Insights: React.FC = () => {
  return (
    <section id="insights" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="flex flex-col space-y-4 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">
              Technical Insights
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
              Engineering Logbook
            </h2>
            <p className="text-text-secondary text-sm md:text-base leading-relaxed">
              In-depth articles covering systems architecture, AI deployment, and scaling challenges.
            </p>
          </div>

          <button className="inline-flex items-center text-xs font-bold text-primary hover:text-blue-400 transition-colors uppercase tracking-wider group cursor-pointer">
            <span>Read All Articles</span>
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ARTICLES_DATA.map((article, idx) => (
            <Card
              key={idx}
              className="flex flex-col justify-between h-full group"
              glowColor="primary"
            >
              <div className="space-y-4">
                {/* Meta details */}
                <div className="flex items-center justify-between text-xs text-text-secondary/60">
                  <span className="px-2.5 py-0.5 rounded bg-primary/10 text-primary font-semibold border border-primary/20 text-[10px]">
                    {article.category}
                  </span>
                  <div className="flex items-center space-x-3.5">
                    <span>{article.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors leading-snug tracking-tight">
                    {article.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              {/* Action trigger */}
              <div className="pt-6 mt-6 border-t border-border-subtle/50 flex items-center justify-between text-xs font-bold text-text-primary/70 group-hover:text-text-primary transition-colors">
                <span className="flex items-center gap-1.5 cursor-pointer">
                  <BookOpen className="h-4 w-4" />
                  Read Full Article
                </span>
                <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
