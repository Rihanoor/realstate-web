import { useState, useEffect } from "react";
import { Link } from "react-router";
import { Menu, X, Phone, Mail } from "lucide-react";

/**
 * Main Header/Navigation component for Atlas Group
 * Features top bar, logo, main navigation, and mobile menu
 */
export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "News", href: "#news" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="relative z-50">
      {/* Top Bar */}
      <div className="bg-charcoal text-off-white py-2 hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex justify-end items-center gap-6 text-sm">
            <a
              href="tel:+08466624068"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone size={14} />
              <span>+(084) 666-240 68</span>
            </a>
            <a
              href="mailto:info@atlasgroup.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail size={14} />
              <span>info@atlasgroup.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-md shadow-md sticky top-0"
            : "bg-background"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-xl">
                  A
                </span>
              </div>
              <span className="font-display font-bold text-2xl text-foreground">
                Atlas<span className="text-primary">Group</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-foreground hover:text-primary transition-colors font-medium"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link
                to="#contact"
                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-all hover:shadow-lg hover:-translate-y-0.5"
              >
                Get In Touch
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-accent transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-background border-t border-border">
            <div className="container mx-auto px-4 py-6">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="text-foreground hover:text-primary transition-colors font-medium py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="#contact"
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors mt-4"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Get In Touch
                </Link>
              </nav>
              {/* Contact Info in Mobile Menu */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex flex-col gap-3 text-sm">
                  <a
                    href="tel:+08466624068"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Phone size={16} />
                    <span>+(084) 666-240 68</span>
                  </a>
                  <a
                    href="mailto:info@atlasgroup.com"
                    className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Mail size={16} />
                    <span>info@atlasgroup.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
