import React from "react";
import Header from "../components/header";
import Hero from "../ui/hero";
import Stats from "../ui/stats";
import Services from "../ui/services";
import Projects from "../ui/projects";
import Partnerships from "../ui/partnerships";
import Process from "../ui/process";
import TechStack from "../ui/techstack";
import About from "../ui/about";
import Insights from "../ui/insights";
import Contact from "../ui/contact";
import Footer from "../components/footer";

export const MainPage: React.FC = () => {
  return (
    <div className="bg-background text-text-primary min-h-screen flex flex-col font-sans antialiased">
      {/* Navigation header */}
      <Header />

      {/* Main core content */}
      <main className="flex-grow">
        {/* Hero Banner Section */}
        <Hero />

        {/* Stats Numerical counters */}
        <Stats />

        {/* Bento Grid Capabilities */}
        <Services />

        {/* Project Case Studies */}
        <Projects />

        {/* Engagement & B2B Partnership Models */}
        <Partnerships />

        {/* Engineering Process Horizontal/Vertical Timeline */}
        <Process />

        {/* Tech Stack Matrix Category */}
        <TechStack />

        {/* Philosophy and Pillars of Trust */}
        <About />

        {/* Technical Logbook Insights */}
        <Insights />

        {/* SVG World Map Connect & Form */}
        <Contact />
      </main>

      {/* Corporate footer */}
      <Footer />
    </div>
  );
};

export default MainPage;
