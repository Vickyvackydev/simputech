import React, { useEffect, useState } from "react";
import { Lock, ExternalLink, ArrowRight, Layers, Award, ShieldCheck } from "lucide-react";
import { Card } from "../components/ui/Card";
import { Modal } from "../components/ui/Modal";
import { Button } from "../components/ui/Button";
import { getProjects, Project } from "../utils/supabase";

export const Projects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Fetch projects once on mount (no aggressive 5s polling)
  useEffect(() => {
    let isMounted = true;
    const loadProjects = async () => {
      try {
        const data = await getProjects();
        if (isMounted) setProjects(data);
      } catch (err) {
        console.error("Error loading case studies:", err);
      }
    };

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleDiscussSimilar = () => {
    setSelectedProject(null);
    const elem = document.getElementById("contact");
    elem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-24 relative z-10 bg-gradient-to-b from-transparent to-[#080B15]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 text-left">
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-16 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Featured Case Studies
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-text-primary tracking-tight">
            Engineered to Solve Hard Problems
          </h2>
          <p className="text-text-secondary text-sm md:text-base leading-relaxed">
            Production systems and platforms architected for technical throughput, high availability, and measurable business ROI across domestic and international clients.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="flex flex-col justify-between h-full group"
              glowColor={project.isConfidential ? "secondary" : "primary"}
            >
              <div className="space-y-6">
                {/* Visual Header (Screenshot vs NDA Architecture Header) */}
                {project.isConfidential ? (
                  <div className="h-48 rounded-xl bg-background border border-border-subtle/50 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                    <div className="h-11 w-11 rounded-full bg-secondary/10 border border-secondary/25 flex items-center justify-center mb-3">
                      <Lock className="h-5 w-5 text-secondary" />
                    </div>
                    <span className="text-sm font-bold text-text-primary mb-1">
                      NDA-Protected Enterprise Deployment
                    </span>
                    <p className="text-xs text-text-secondary max-w-xs leading-relaxed">
                      Client identity and UI screenshots are protected under NDA. Sanitized system architecture and benchmark outcomes are available below.
                    </p>
                  </div>
                ) : (
                  <div className="h-48 rounded-xl overflow-hidden bg-background border border-border-subtle/50 relative group-hover:border-primary/20 transition-all duration-300">
                    <img
                      src={
                        project.imageUrl ||
                        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80"
                      }
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-full object-cover opacity-65 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60" />
                  </div>
                )}

                {/* Text Content */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                      {project.client}
                    </span>
                    {project.isConfidential && (
                      <span className="px-2 py-0.5 rounded bg-secondary/15 text-[9px] text-secondary font-semibold border border-secondary/20">
                        NDA Protected
                      </span>
                    )}
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Action and Tech Tags */}
              <div className="mt-8 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded bg-background/80 text-[10px] text-text-secondary border border-border-subtle/30"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 5 && (
                    <span className="px-2 py-0.5 rounded bg-background/40 text-[10px] text-text-secondary/70">
                      +{project.technologies.length - 5} more
                    </span>
                  )}
                </div>

                <div className="pt-4 border-t border-border-subtle/50 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className={`inline-flex items-center text-xs font-bold group/btn cursor-pointer ${
                      project.isConfidential ? "text-secondary hover:text-violet-400" : "text-primary"
                    }`}
                  >
                    <span>
                      {project.isConfidential
                        ? "View Sanitized Architecture"
                        : "Explore Case Study"}
                    </span>
                    <ArrowRight className="ml-1.5 h-3.5 w-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  {!project.isConfidential && project.publicUrl ? (
                    <a
                      href={project.publicUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-text-secondary hover:text-text-primary transition-colors"
                      aria-label={`Open ${project.title} public link`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    project.isConfidential && (
                      <span className="text-[10px] font-semibold text-text-secondary/50 uppercase tracking-wider flex items-center gap-1">
                        <ShieldCheck className="h-3.5 w-3.5 text-secondary" />
                        NDA Verified
                      </span>
                    )
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Details Modal for Case Studies */}
      <Modal
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title}
      >
        {selectedProject && (
          <div className="space-y-6 text-left">
            {/* Context Subbar */}
            <div className="flex flex-wrap items-center gap-4 text-xs border-b border-border-subtle pb-4 text-text-secondary">
              <div>
                <span className="font-semibold text-text-primary">Client:</span>{" "}
                {selectedProject.client}
              </div>
              <div>
                <span className="font-semibold text-text-primary">Status:</span> Production Verified
              </div>
              {selectedProject.isConfidential && (
                <span className="px-2 py-0.5 rounded bg-secondary/15 text-[10px] text-secondary font-semibold border border-secondary/25">
                  Sanitized NDA Overview
                </span>
              )}
            </div>

            {/* Content blocks */}
            <div className="space-y-4">
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  The Challenge
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedProject.challenge}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-1.5">
                  <Layers className="h-3.5 w-3.5" />
                  Our Architecture & Solution
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {selectedProject.solution}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-success flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5" />
                  Proven Result
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed font-medium">
                  {selectedProject.result}
                </p>
              </div>
            </div>

            {/* Complete Stack */}
            <div className="space-y-2.5 pt-4 border-t border-border-subtle">
              <h4 className="text-xs font-bold uppercase tracking-widest text-text-primary">
                Technical Stack & Capabilities
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-background text-xs text-text-secondary border border-border-subtle/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer CTAs */}
            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
              <Button variant="outline" size="md" onClick={handleDiscussSimilar}>
                Build a Similar System
              </Button>

              {!selectedProject.isConfidential && selectedProject.publicUrl && (
                <a
                  href={selectedProject.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block"
                >
                  <Button variant="primary" size="md" className="gap-2">
                    <span>Visit Live Site</span>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};

export default Projects;
