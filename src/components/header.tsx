import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    
    if (location.pathname !== "/") {
      navigate("/");
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const elem = document.getElementById(sectionId);
        elem?.scrollIntoView({ behavior: "smooth" });
      }, 300);
    } else {
      const elem = document.getElementById(sectionId);
      elem?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navItems = [
    { label: "Services", id: "services" },
    { label: "Projects", id: "projects" },
    { label: "About", id: "about" },
    { label: "Insights", id: "insights" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-border-subtle py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center space-x-2 text-xl font-bold tracking-tight text-text-primary group"
        >
          <span>SimpuTech</span>
          <span className="h-2 w-2 rounded-full bg-gradient-to-r from-primary to-secondary group-hover:animate-ping" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          {/* Admin link for easy testing */}
          <Link
            to="/admin"
            className="text-xs text-text-secondary/40 hover:text-primary transition-colors uppercase tracking-wider"
          >
            Admin
          </Link>
        </nav>

        {/* Action CTA */}
        <div className="hidden md:block">
          <Button
            variant="primary"
            size="sm"
            onClick={() => handleNavClick("contact")}
          >
            Start a Project
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-lg border-b border-border-subtle py-6 px-8 flex flex-col space-y-5 animate-fade-in shadow-2xl">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className="text-left text-base font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className="text-left text-sm text-text-secondary/60 hover:text-primary transition-colors"
          >
            Admin Dashboard
          </Link>
          <div className="pt-4 border-t border-border-subtle">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => handleNavClick("contact")}
            >
              Start a Project
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;
