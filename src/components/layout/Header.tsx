import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User, Phone, LogOut, FileText, ChevronDown, LayoutDashboard, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/use-auth-store";
import { AuthModal } from "@/components/auth/AuthModal";
import { cn } from "@/lib/utils";
const NAV_LINKS = [
  { name: "صفحه اصلی", href: "/#home" },
  { name: "خدمات ما", href: "/#services" },
  { name: "سوالات متداول", href: "/#faq" },
  { name: "ارتباط با ما", href: "/#contact" },
];
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const isLoggedIn = useAuthStore((s) => s.isLoggedIn);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const handleLogout = () => {
    logout();
    navigate("/");
  };
  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const id = href.split("#")[1];
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      const id = href.split("#")[1];
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b",
          isScrolled
            ? "bg-brand-black/90 backdrop-blur-2xl border-white/10 py-3 border-t-2 border-t-brand-red"
            : "bg-transparent border-transparent py-6"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-10">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)] group-hover:rotate-6 transition-transform">
                  <span className="text-white font-bold text-xl">M</span>
                </div>
                <span className="text-xl font-bold tracking-tight text-white">
                  مهر <span className="text-brand-red">برتر</span>
                </span>
              </Link>
              <nav className="hidden md:flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleNavClick(link.href)}
                    className="text-sm font-medium text-muted-foreground hover:text-brand-red transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </nav>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <Button variant="ghost" className="text-white gap-2 hover:bg-white/5 ltr font-mono text-sm">
                <Phone className="w-4 h-4 text-brand-red ltr" />
                ۰۲۱-۱۲۳۴۵۶
              </Button>
              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button className="bg-white/5 hover:bg-white/10 text-white gap-2 px-4 rounded-xl border border-white/10 transition-all">
                      <div className="w-6 h-6 rounded-full bg-brand-red flex items-center justify-center text-[10px] font-bold">
                        {user?.name?.slice(0, 1) || "U"}
                      </div>
                      <span className="text-sm">{user?.name || "کاربر"}</span>
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="bg-brand-dark border-white/10 text-white w-60 p-2 rounded-2xl shadow-2xl" align="end">
                    <DropdownMenuLabel className="text-right text-xs opacity-50">پنل مدیریت</DropdownMenuLabel>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem asChild>
                      <Link to="/dashboard" className="flex-row-reverse gap-2 hover:bg-brand-red/10 focus:bg-brand-red/10 cursor-pointer py-3 rounded-xl transition-colors">
                        <LayoutDashboard className="w-4 h-4" /> پنل کاربری
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="flex-row-reverse gap-2 hover:bg-brand-red/10 focus:bg-brand-red/10 cursor-pointer py-3 rounded-xl transition-colors">
                      <FileText className="w-4 h-4" /> درخواست‌های من
                    </DropdownMenuItem>
                    <DropdownMenuSeparator className="bg-white/5" />
                    <DropdownMenuItem
                      onClick={handleLogout}
                      className="flex-row-reverse gap-2 text-brand-red hover:bg-brand-red/10 focus:bg-brand-red/10 cursor-pointer py-3 rounded-xl transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> خروج از حساب
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setIsAuthModalOpen(true)}
                  className="bg-brand-red hover:bg-red-700 text-white gap-2 px-6 rounded-xl shadow-lg shadow-brand-red/20 transition-all hover:scale-105 active:scale-95"
                >
                  <User className="w-4 h-4" />
                  ورود / ثبت‌نام
                </Button>
              )}
            </div>
            <button
              className="md:hidden text-white p-2 hover:bg-white/5 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-brand-dark/95 backdrop-blur-2xl border-b border-white/10 animate-in slide-in-from-top duration-300">
            <div className="px-4 py-8 space-y-6">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.name}
                  className="block w-full text-right text-xl font-bold text-white hover:text-brand-red transition-colors"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.name}
                </button>
              ))}
              <hr className="border-white/10" />
              <div className="flex items-center gap-3 text-muted-foreground text-sm px-2">
                <MapPin className="w-5 h-5 text-brand-red" /> تهران، ولیعصر، برج ونک
              </div>
              {isLoggedIn ? (
                <div className="space-y-4">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-3 text-white font-bold text-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="w-5 h-5 text-brand-red" /> پنل مدیریت
                  </Link>
                  <Button onClick={handleLogout} variant="outline" className="w-full border-brand-red text-brand-red hover:bg-brand-red/10 h-12 rounded-xl">
                    خروج از حساب
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="w-full bg-brand-red hover:bg-red-700 text-white gap-2 py-7 text-lg rounded-2xl shadow-xl shadow-brand-red/20"
                >
                  <User className="w-5 h-5" />
                  ورود / ثبت‌نام
                </Button>
              )}
            </div>
          </div>
        )}
      </header>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </>
  );
}