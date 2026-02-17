import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
const NAV_LINKS = [
  { name: "صفحه اصلی", href: "/" },
  { name: "بانکی و تسهیلات", href: "#services" },
  { name: "خدمات مالیاتی", href: "#tax" },
  { name: "درباره ما", href: "#about" },
];
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
        isScrolled
          ? "bg-brand-black/80 backdrop-blur-lg border-white/10 py-3"
          : "bg-transparent border-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)] group-hover:scale-110 transition-transform">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                مهر <span className="text-brand-red text-2xl">برتر</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-muted-foreground hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className="text-white gap-2">
              <Phone className="w-4 h-4 text-brand-red" />
              <span className="ltr font-mono">۰۲۱-۱۲۳۴۵۶</span>
            </Button>
            <Button className="bg-brand-red hover:bg-red-700 text-white gap-2 px-6">
              <User className="w-4 h-4" />
              ورود / ثبت‌نام
            </Button>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-brand-dark border-b border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-4 py-6 space-y-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-lg font-medium text-white"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <hr className="border-white/10" />
            <Button className="w-full bg-brand-red hover:bg-red-700 text-white gap-2 py-6 text-lg">
              <User className="w-5 h-5" />
              ورود / ثبت‌نام
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}