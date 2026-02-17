import React from "react";
import { Mail, MapPin, Phone, Instagram, Send, Linkedin } from "lucide-react";
export function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/10 py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-red rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold text-white">مهر برتر</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              ارائه دهنده راهکارهای هوشمند در زمینه‌های اداری، بانکی و مالیاتی با بهره‌گیری از تکنولوژی‌های روز دنیا برای تسهیل فرآیندهای شما.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-brand-red hover:border-brand-red transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-brand-red hover:border-brand-red transition-all">
                <Send className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-foreground hover:text-brand-red hover:border-brand-red transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">خدمات اصلی</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><a href="#" className="hover:text-brand-red transition-colors">تسهیلات بانکی و وام</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">مشاوره مالیاتی و ا��هارنامه</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">ثبت شرکت و برند</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">امور بیمه و تامین ا��تماعی</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">لینک‌های سریع</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li><a href="#" className="hover:text-brand-red transition-colors">سوالات متداول</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">قوانین و مقررات</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">همکاری با ما</a></li>
              <li><a href="#" className="hover:text-brand-red transition-colors">بلاگ آموزشی</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">ارتباط با ما</h4>
            <ul className="space-y-4 text-muted-foreground text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-brand-red shrink-0" />
                <span>تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۳</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-brand-red shrink-0" />
                <span className="ltr font-mono">۰۲۱-۱۲۳۴۵۶۷۸</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-brand-red shrink-0" />
                <span>info@mehrbartar.ir</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© ۱۴۰۳ مهر برتر. تمامی حقوق محفوظ است.</p>
          <p>طراحی و توسعه ��ا ❤️ برای خدمات برتر</p>
          <div className="text-center md:text-left">
            <p>توجه: این یک نسخه دمو است. تعداد درخواست‌ها به هوش مصنوعی محد��د می‌باشد.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}