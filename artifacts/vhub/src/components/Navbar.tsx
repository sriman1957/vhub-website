import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#whyvhub" },
    { name: "Services", href: "#services" },
    { name: "Internships", href: "#internships" },
    { name: "Events & Hackathons", href: "#events" },
    { name: "AI Products", href: "#services" },
    { name: "Recruitment & Placements", href: "#services" },
    { name: "Training Programs", href: "#services" },
    { name: "Careers", href: "#" },
    { name: "Contact Us", href: "#" },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0F172A]/80 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl font-black tracking-tight text-white leading-none">
                V-HUB
              </span>
              <span className="text-[0.65rem] text-blue-400 font-medium tracking-wider uppercase hidden sm:block">
                Building Careers, Software & AI Solutions
              </span>
            </Link>
          </div>

          <div className="hidden xl:flex items-center gap-6">
            {navLinks.slice(0, 5).map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full px-6"
              data-testid="button-join-internship-nav"
            >
              Join Internship
            </Button>
          </div>

          <div className="xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2"
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0F172A] border-b border-white/10">
          <div className="px-4 py-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-white transition-colors py-2 border-b border-white/5"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold mt-4 w-full"
              onClick={() => setMobileMenuOpen(false)}
            >
              Join Internship
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
