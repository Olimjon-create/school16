import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Show, useClerk } from "@clerk/react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { signOut } = useClerk();
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (location !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { name: "Home", id: "hero" },
    { name: "About", id: "about" },
    { name: "Administration", id: "administration" },
    { name: "News", id: "news" },
    { name: "Gallery", id: "gallery" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white/95 backdrop-blur-sm shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50">
            <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Maktab №16 Logo" className="h-10 w-10" />
            <span className={`text-xl font-serif font-bold ${isScrolled ? "text-primary" : "text-white"}`}>
              Maktab №16
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex items-center space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-sm font-medium hover:text-primary transition-colors ${
                    isScrolled ? "text-gray-600" : "text-gray-100 hover:text-white"
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4 pl-4 border-l border-gray-200/20">
              <Show when="signed-out">
                <Link href="/sign-in">
                  <Button variant={isScrolled ? "ghost" : "link"} className={!isScrolled ? "text-white hover:text-white" : ""}>
                    Sign In
                  </Button>
                </Link>
                <Link href="/sign-up">
                  <Button variant={isScrolled ? "default" : "secondary"}>Register</Button>
                </Link>
              </Show>
              <Show when="signed-in">
                <Link href="/dashboard">
                  <Button variant={isScrolled ? "ghost" : "link"} className={!isScrolled ? "text-white hover:text-white" : ""}>
                    Dashboard
                  </Button>
                </Link>
                <Button variant={isScrolled ? "default" : "secondary"} onClick={() => signOut()}>
                  Sign Out
                </Button>
              </Show>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={`h-6 w-6 ${isScrolled || mobileMenuOpen ? "text-gray-900" : "text-white"}`} />
            ) : (
              <Menu className={`h-6 w-6 ${isScrolled ? "text-gray-900" : "text-white"}`} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`fixed inset-0 bg-white z-40 flex flex-col pt-24 px-6 md:hidden transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col space-y-6 text-lg">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.id)}
              className="text-left font-medium text-gray-800 hover:text-primary transition-colors"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-6 border-t border-gray-100 flex flex-col space-y-4">
            <Show when="signed-out">
              <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full justify-start text-lg h-auto py-3">
                  Sign In
                </Button>
              </Link>
              <Link href="/sign-up" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full justify-start text-lg h-auto py-3">Register</Button>
              </Link>
            </Show>
            <Show when="signed-in">
              <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full justify-start text-lg h-auto py-3">
                  Dashboard
                </Button>
              </Link>
              <Button onClick={() => { signOut(); setMobileMenuOpen(false); }} className="w-full justify-start text-lg h-auto py-3">
                Sign Out
              </Button>
            </Show>
          </div>
        </div>
      </div>
    </nav>
  );
}