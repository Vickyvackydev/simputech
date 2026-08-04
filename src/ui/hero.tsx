import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Layout, Code2, Cpu, Database, Cloud, Terminal as TermIcon } from "lucide-react";
import { Button } from "../components/ui/Button";

// Rotating text items
const ROTATING_TEXTS = [
  "Building AI Assistants.",
  "Engineering SaaS Platforms.",
  "Creating Business Automation.",
  "Deploying Cloud Infrastructure.",
  "Developing Enterprise Software.",
  "Designing Intelligent Systems.",
];

// Terminal steps
const TERMINAL_STEPS = [
  { text: "$ Initializing project...", type: "cmd" },
  { text: "✓ Requirements gathered", type: "success" },
  { text: "✓ Architecture designed", type: "success" },
  { text: "✓ Development started", type: "success" },
  { text: "✓ AI integrated", type: "success" },
  { text: "✓ Testing completed", type: "success" },
  { text: "✓ Deployment successful", type: "success" },
  { text: "Ready.", type: "ready" },
];

export const Hero: React.FC = () => {
  const [rotatingIndex, setRotatingIndex] = useState(0);
  const [showRotating, setShowRotating] = useState(false);
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Rotating subtitle trigger (after 2.5s)
  useEffect(() => {
    const timer = setTimeout(() => setShowRotating(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Rotate subtitles
  useEffect(() => {
    if (!showRotating) return;
    const interval = setInterval(() => {
      setRotatingIndex((prev) => (prev + 1) % ROTATING_TEXTS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [showRotating]);

  // Terminal animation loop
  useEffect(() => {
    let lineTimer: any;
    
    const animateTerminal = () => {
      if (currentStep < TERMINAL_STEPS.length) {
        lineTimer = setTimeout(() => {
          setTerminalLines((prev) => [...prev, TERMINAL_STEPS[currentStep].text]);
          setCurrentStep((prev) => prev + 1);
        }, 600 + Math.random() * 400); // realistic variance
      } else {
        // Reset and restart after a delay
        lineTimer = setTimeout(() => {
          setTerminalLines([]);
          setCurrentStep(0);
        }, 5000);
      }
    };
    
    animateTerminal();
    return () => clearTimeout(lineTimer);
  }, [currentStep]);

  // Canvas particles animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle structure
    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 60;

    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Draw grid manually for absolute control, or rely on index.css overlay
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(248, 250, 252, ${p.alpha})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        // Bounce/Wrap boundaries
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollToSection = (id: string) => {
    const elem = document.getElementById(id);
    elem?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-16 engineering-grid"
    >
      {/* Background elements */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-0" />
      <div className="absolute inset-0 radial-glow-hero pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 relative z-10 items-center">
        {/* Left Side Content */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-primary leading-[1.1] max-w-2xl">
              Engineering <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Intelligent Software</span> for Modern Businesses.
            </h1>
            <p className="text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed">
              We design and build AI-powered software, scalable web platforms, cloud infrastructure, and enterprise applications that solve real business problems.
            </p>
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => handleScrollToSection("contact")}
            >
              Start a Project
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => handleScrollToSection("projects")}
            >
              View Projects
            </Button>
          </motion.div>

          {/* Rotating sub-hero text line */}
          <div className="h-8 flex items-center mt-6">
            <AnimatePresence mode="wait">
              {showRotating && (
                <motion.div
                  key={rotatingIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  className="text-sm font-semibold tracking-wide uppercase text-primary flex items-center space-x-2"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary inline-block animate-pulse" />
                  <span>{ROTATING_TEXTS[rotatingIndex]}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side Software Visualization & Terminal */}
        <div className="lg:col-span-5 flex flex-col space-y-6 w-full max-w-lg mx-auto">
          {/* Architecture Visualization Flowchart */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative bg-surface/50 border border-border-subtle rounded-2xl p-6 backdrop-blur-sm"
          >
            <div className="flex flex-col space-y-4">
              <div className="text-[10px] font-semibold text-text-secondary/50 uppercase tracking-widest text-center border-b border-border-subtle/50 pb-2">
                Live Data Architecture Visualization
              </div>

              {/* Items flex grid */}
              <div className="grid grid-cols-6 gap-2 items-center relative py-2">
                {/* Visual connectors backdrop */}
                <svg className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full h-8 z-0 pointer-events-none" preserveAspectRatio="none">
                  <line x1="10%" y1="50%" x2="90%" y2="50%" stroke="rgba(248,250,252,0.06)" strokeWidth="2" />
                  <line x1="10%" y1="50%" x2="90%" y2="50%" className="animate-flow" stroke="#3B82F6" strokeWidth="2" />
                </svg>

                {/* Node 1: Client */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-primary/50 transition-colors">
                    <Monitor className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">Client</span>
                </div>

                {/* Node 2: Frontend */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-primary/50 transition-colors">
                    <Layout className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">Frontend</span>
                </div>

                {/* Node 3: API */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-primary/50 transition-colors">
                    <Code2 className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">API Router</span>
                </div>

                {/* Node 4: AI Services */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-secondary/50 transition-colors">
                    <Cpu className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">AI Service</span>
                </div>

                {/* Node 5: Database */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-primary/50 transition-colors">
                    <Database className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">Database</span>
                </div>

                {/* Node 6: Cloud Deployment */}
                <div className="flex flex-col items-center z-10">
                  <div className="w-10 h-10 rounded-lg bg-surface border border-border-subtle flex items-center justify-center text-text-primary shadow-sm hover:border-secondary/50 transition-colors">
                    <Cloud className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[8px] text-text-secondary mt-1 font-medium">Cloud</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Animated Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#070A12]/95 border border-border-subtle rounded-2xl p-5 font-mono text-[11px] h-48 shadow-2xl relative flex flex-col justify-between overflow-hidden"
          >
            {/* Header / Tabs */}
            <div className="flex items-center justify-between border-b border-border-subtle/50 pb-2 mb-3">
              <div className="flex items-center space-x-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="text-[9px] text-text-secondary/40 flex items-center gap-1 font-semibold uppercase">
                <TermIcon className="h-3 w-3" />
                <span>SimpuTech compiler v1.4</span>
              </div>
            </div>

            {/* Terminal Body content */}
            <div className="flex-1 space-y-1.5 overflow-y-auto leading-relaxed text-left text-text-secondary">
              {terminalLines.map((line, index) => {
                const isCmd = line.startsWith("$");
                const isSuccess = line.startsWith("✓");
                const isReady = line === "Ready.";
                return (
                  <div
                    key={index}
                    className={
                      isCmd
                        ? "text-text-primary font-semibold"
                        : isSuccess
                        ? "text-success"
                        : isReady
                        ? "text-primary font-bold animate-pulse"
                        : "text-text-secondary"
                    }
                  >
                    {line}
                  </div>
                );
              })}
              {currentStep < TERMINAL_STEPS.length && (
                <span className="inline-block h-3.5 w-1.5 bg-primary/80 ml-1 terminal-cursor align-middle" />
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
