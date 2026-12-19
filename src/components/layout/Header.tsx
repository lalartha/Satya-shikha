import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", path: "/" },
  { name: "Our Journey", path: "/about" },
  { name: "Our Work", path: "/our-work" },
  { name: "School", path: "/school" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border shadow-sm">
      <div className="container-ngo">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group flex-shrink-0">
            <img
              src="/images/logo-transparent.png"
              alt="Satya Shikha logo"
              width={48}
              height={48}
              className="w-10 h-10 md:w-12 md:h-12 object-contain flex-shrink-0"
            />
            <div>
              <span className="block font-display text-base sm:text-lg md:text-xl font-semibold text-foreground leading-tight">
                Satya Shikha
              </span>
              <span className="hidden sm:block text-xs text-muted-foreground -mt-0.5">
                Dahya Village, Odisha
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative px-3.5 xl:px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap rounded-md",
                  isActive(item.path)
                    ? "text-primary font-semibold after:absolute after:bottom-0 after:left-3.5 after:right-3.5 after:h-0.5 after:bg-primary after:rounded-full"
                    : "text-foreground/85 hover:text-primary"
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block flex-shrink-0">
            <Button variant="accent" size="lg" asChild>
              <Link to="/contact">Get Involved</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="lg:hidden h-11 w-11"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden py-4 border-t border-border bg-background max-h-[calc(100vh-4rem)] overflow-y-auto"
          >
            <div className="flex flex-col gap-1.5">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "px-4 py-3 min-h-[44px] flex items-center rounded-lg text-base font-medium transition-colors",
                    isActive(item.path)
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-muted"
                  )}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-2">
                <Button variant="accent" size="lg" className="w-full min-h-[48px]" asChild>
                  <Link to="/contact" onClick={() => setIsMenuOpen(false)}>
                    Get Involved
                  </Link>
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
