import React, { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { Card } from "../components/ui/Card";

export interface Article {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  slug: string;
  content?: string;
}

export const ARTICLES_DATA: Article[] = [
  {
    title: "Scaling Connection Pools in High-Throughput Go Services",
    excerpt:
      "An in-depth analysis of database connection pool configurations under peak concurrency, profiling heap allocations and optimizing GORM thread locks.",
    category: "Engineering",
    date: "Oct 18, 2026",
    readTime: "8 min read",
    slug: "scaling-connection-pools-go",
    content:
      "<p>When dealing with high-throughput microservices in Go, database connection pooling becomes a critical bottleneck. If your <code>maxOpenConns</code> is too high, the database can run out of memory or thrash CPU context switches. If it is too low, you will observe tail-latency spikes as goroutines block waiting for free connections.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>Profiling Heap Allocations Under 10k RPS</h3><p>We recently profiled a core transaction matching engine processing over 10,000 requests per second. Using <code>pprof</code>, we observed significant goroutine contention around <code>database/sql</code> internal connection locks. By tuning idle connection lifetimes and aligning <code>maxIdleConns</code> closely to <code>maxOpenConns</code> behind PgBouncer, we virtually eliminated connection thrashing.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>Optimizing GORM on the Hot Path</h3><p>ORMs add convenience that can hide allocation overhead on critical endpoints. By enabling prepared statement caching, removing implicit eager loading, and dropping down to raw <code>sqlx</code> batch queries on settlement paths, we cut p99 query latency by 42%.</p>",
  },
  {
    title: "Architecting Self-Correcting LLM Agents for Enterprise Document Pipelines",
    excerpt:
      "How to design deterministic parsing loops that validate LLM outputs against strict schemas, automatically retrying failures without human bottlenecks.",
    category: "AI Systems",
    date: "Sep 24, 2026",
    readTime: "12 min read",
    slug: "self-correcting-llm-agents",
    content:
      "<p>Deploying AI into enterprise finance, logistics, or healthcare workflows requires taming the non-determinism of LLMs. Production document extraction pipelines cannot afford silent hallucinations or malformed JSON payloads breaking downstream ERPs.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>The Deterministic Validation Loop</h3><p>Our architecture wraps every model invocation in a strict validation loop. Outputs are immediately parsed against a typed schema and domain business rules (such as invoice line-item sum verification). When validation fails, the exact schema diff is fed back into a bounded repair prompt.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>99.8% Autonomous Completion</h3><p>With a maximum of three bounded retries and confidence-scored routing to human review for ambiguous edge cases, pipeline completion jumped from 89% to 99.8% while cutting manual back-office processing hours by over 75%.</p>",
  },
  {
    title: "Zero-Downtime Blue-Green Deployments on Multi-Region Cloud Clusters",
    excerpt:
      "Implementing weighted traffic shifts using Ingress controllers, readiness gates, and automated rollbacks in GitOps pipelines.",
    category: "Infrastructure",
    date: "Aug 14, 2026",
    readTime: "6 min read",
    slug: "zero-downtime-deployments",
    content:
      "<p>For B2B platforms serving clients across multiple timezones, maintenance windows directly erode trust and SLA guarantees. Every production release should be a zero-downtime non-event.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>Traffic Shifting & Synthetic Readiness Gates</h3><p>When a new Green release deploys on Kubernetes, it receives zero external user traffic initially. Our CI/CD pipeline runs synthetic smoke and contract suites against internal service endpoints before shifting weighted Ingress traffic from 5% to 100%.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>Automated Telemetry Rollbacks</h3><p>By pairing ArgoCD with Prometheus error-rate thresholds during the first five minutes of cutover, any p95 latency regression or HTTP 5xx anomaly triggers an instant automated rollback to the Blue revision in seconds.</p>",
  },
  {
    title: "How Global Agencies & CTOs Scale Delivery With Embedded Engineering Pods",
    excerpt:
      "A practical blueprint for structuring white-label and co-delivery software partnerships across timezones without sacrificing code quality or IP security.",
    category: "Partnerships",
    date: "Nov 12, 2026",
    readTime: "7 min read",
    slug: "scaling-delivery-with-embedded-engineering-pods",
    content:
      "<p>Design agencies, Fractional CTOs, and venture-backed startups in the UK, Europe, and North America frequently hit an execution ceiling: client demand outpaces the 4-to-6-month local hiring cycle for senior backend, AI, and DevOps engineers.</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>Why Traditional Outsourcing Fails</h3><p>Ticket-taker outsourcing fails when external developers lack architectural context or timezone overlap. High-performing partnerships operate as embedded pods—sharing the same GitHub PR standards, CI checks, Slack channels, and sprint demos in real time (GMT+1 overlaps 100% of UK/EU hours and US East Coast mornings).</p><h3 class='text-xl font-bold text-white mt-8 mb-3'>De-Risking With a 2-Week Architecture Sprint</h3><p>Before committing to a multi-quarter roadmap, top partners validate velocity through a 14-day architecture and prototype sprint under mutual NDA and 100% IP assignment—turning technical delivery into a repeatable competitive advantage.</p>",
  },
];

export const Insights: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleArticles = showAll ? ARTICLES_DATA : ARTICLES_DATA.slice(0, 3);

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
              In-depth architectural teardowns covering high-throughput systems, production AI, cloud reliability, and global engineering partnerships.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center text-xs font-bold text-primary hover:text-blue-400 transition-colors uppercase tracking-wider group cursor-pointer"
          >
            <span>
              {showAll
                ? "Show Featured (3)"
                : `View All Articles (${ARTICLES_DATA.length})`}
            </span>
            <ArrowRight
              className={`ml-2 h-4 w-4 transition-transform ${
                showAll ? "rotate-90" : "group-hover:translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Articles List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {visibleArticles.map((article) => (
            <Card
              key={article.slug}
              className="flex flex-col justify-between h-full group"
              glowColor="primary"
            >
              <div className="space-y-4">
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

                <div className="space-y-2">
                  <Link to={`/insights/${article.slug}`}>
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-primary transition-colors leading-snug tracking-tight">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border-subtle/50">
                <Link
                  to={`/insights/${article.slug}`}
                  className="flex items-center justify-between text-xs font-bold text-text-primary/70 group-hover:text-text-primary transition-colors cursor-pointer w-full"
                >
                  <span className="flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    Read Full Article
                  </span>
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all duration-300 text-primary" />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Insights;
