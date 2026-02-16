import React from "react";
import { Mail, MapPin, Phone, Instagram, Send, Linkedin, ChevronUp, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <footer id="contact" className="bg-brand-black border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-brand-red rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-2xl font-bold text-white">مهر برتر</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              ارائه ��هنده راهکارهای هوشمند در زمینه‌های اداری، بانکی و مالیاتی با بهره‌گیری از تکنولوژی‌های روز دنیا برای تسهیل فرآیندهای پیچیده شما.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Instagram, href: "#" },
                { Icon: Send, href: "#" },
                { Icon: Linkedin, href: "#" }
              ].map(({ Icon, href }, idx) => (
                <a
                  key={idx}
                  href={href}
                  className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-muted-foreground hover:text-white hover:bg-brand-red hover:border-brand-red transition-all duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 border-r-4 border-brand-red pr-4">��دمات تخصصی</h4>
            <ul className="space-y-5 text-muted-foreground text-sm">
              <li><a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-2">تسهیلات بانکی و وام</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-2">مشاوره مالیاتی و اظهارنامه</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-2">ثبت شرکت و برند</a></li>
              <li><a href="#services" className="hover:text-brand-red transition-colors flex items-center gap-2">امور بیمه و تامین اجتماعی</a></li>
            </ul>
          </div>
          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-8 border-r-4 border-brand-red pr-4">لینک‌های مفید</h4>
            <ul className="space-y-5 text-muted-foreground text-sm">
              <li><a href="#faq" className="hover:text-brand-red transition-colors">سوالات متداول</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">قوانین و مقررا��</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">درباره ما</a></li>
              <li><a href="#testimonials" className="hover:text-brand-red transition-colors">نظرات مشتریان</a></li>
            </ul>
          </div>
          {/* Column 4: Contact */}
          <div className="space-y-8">
            <h4 className="text-white font-bold text-lg mb-8 border-r-4 border-brand-red pr-4">اطلاعات تماس</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 mt-1">
                  <Phone className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs">تماس مست��یم</span>
                  <span className="font-mono text-white ltr mt-1">۰۲۱-۱۲۳۴۵۶۷۸</span>
                </div>
              </div>
              <div className="flex items-start gap-4 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 mt-1">
                  <MapPin className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs">نشانی دفتر مرکزی</span>
                  <span className="text-white mt-1 leading-relaxed">تهران، ولیعصر، برج ونک�� طبقه ۱۰، واحد ۱۲</span>
                </div>
              </div>
              <div className="flex items-start gap-4 text-sm text-muted-foreground">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center shrink-0 border border-white/10 mt-1">
                  <Mail className="w-5 h-5 text-brand-red" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs">پست الکترونیک</span>
                  <span className="text-white mt-1">info@mehrbartar.ir</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xs text-muted-foreground space-y-2 text-center md:text-right">
            <p>© ۱۴۰۳ مهر برتر. تمامی حقوق محفوظ است.</p>
            <p className="opacity-60 flex items-center justify-center md:justify-start gap-1">
              <ShieldCheck className="w-3 h-3" /> دارای نماد اعتماد الکترونیک و مجوز رسمی
            </p>
          </div>
          <div className="bg-brand-red/5 px-6 py-3 rounded-2xl border border-brand-red/10 text-center">
            <p className="text-[10px] text-muted-foreground">
              <span className="text-brand-red font-bold">توجه:</span> این یک نسخه دمو ا��ت. تعداد درخواست‌ها به هوش مصنوعی محدود می‌باشد.
            </p>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollToTop}
            className="rounded-xl border-white/10 hover:bg-white/5 transition-all"
          >
            <ChevronUp className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}