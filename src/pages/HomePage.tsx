import React, { useState } from "react";
import {
  ArrowLeft,
  HandCoins,
  FileText,
  ShieldCheck,
  Zap,
  Building2,
  Users,
  MessageSquare,
  HelpCircle,
  Star,
  Quote,
  CheckCircle2,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { AuthModal } from "@/components/auth/AuthModal";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
const SERVICES = [
  {
    title: "تسهیلات بانکی",
    desc: "مشاوره و پیگیری انواع وام‌های مسکن، تولید و شخصی در کمترین زمان ممکن.",
    icon: HandCoins,
    color: "bg-red-500/10 text-red-500",
    id: "banking"
  },
  {
    title: "امور مالیاتی",
    desc: "تنظیم اظهارنامه، دفاع مالیاتی و کاهش قانونی مالیات برای اشخاص و شرکت‌ها.",
    icon: FileText,
    color: "bg-orange-500/10 text-orange-500",
    id: "tax"
  },
  {
    title: "خدمات شرکتی",
    desc: "ثبت شرکت، تغییرات، ثبت ��رند و کد اقتصادی با استانداردهای رسمی.",
    icon: Building2,
    color: "bg-blue-500/10 text-blue-500",
    id: "corporate"
  },
];
const TESTIMONIALS = [
  {
    name: "رضا محمدی",
    role: "مدیرعامل شرکت نوین تک",
    text: "خدمات مالیاتی مهر برتر واقعاً بی‌نظیر بود. تخصص و سرعت عمل تیم آن‌ها باعث شد در هزینه‌های مالیاتی صرفه‌جویی بزرگی داشته باشیم.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    name: "سارا احمدی",
    role: "کارآفرین",
    text: "دریافت وام مسکن با ��اهنمایی‌های مهر برتر بسیار سریع‌تر از آنچه فکر می‌کردم انجام شد. پشتیبانی ۲۴ ساعته آن‌ها فوق‌العاده است.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100"
  },
  {
    name: "محسن کریمی",
    role: "توسعه‌دهنده مستقل",
    text: "هوش مصنوعی مهر برتر در هر لحظه پاسخگوی سوا��ات پیچیده بانکی من بود. آینده خدمات اداری واقعاً همین‌جاست.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100"
  }
];
const FAQS = [
  {
    q: "مدارک مورد نیاز برای درخواست وام چیست؟",
    a: "مدارک پایه شامل کارت ملی�� شناسنامه، فیش حقوقی یا جواز کسب و پرینت حساب بانکی ۶ ماهه است. بسته به نوع وام، مدارک تکمیلی توسط کارشناس اعلام می‌شود."
  },
  {
    q: "زمان تقریبی تایید تسهیلات چقدر است؟",
    a: "در پلتفرم مهر برتر، فرآیند ارزیابی اولیه ظرف ۲۴ ساعت انجام شده و در صورت تکمیل مدارک، زمان تایید نهایی بین ۱۰ تا ۱۵ روز کاری متغیر است."
  },
  {
    q: "آیا استعلام رتبه اعتباری رایگان انجام می‌شود؟",
    a: "بله، کاربران ثبت‌نام شده ��ی‌توانند یک بار در ماه رتبه اعتباری خود را به صورت رایگان از طریق پنل کاربری استعلام بگیرند."
  },
  {
    q: "نحوه ثبت‌نام با شماره موبایل چگونه است؟",
    a: "بسیار ساده! کافیست روی دکمه ورود/ثبت‌نام کلیک کرده، شماره خود را وارد کنید و کد تایید ارسالی (OTP) را در کادر مربوطه بنویسید."
  }
];
export function HomePage() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-ai-chat'));
  };
  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white scroll-smooth">
      <Header />
      <main>
        {/* Hero Section */}
        <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-brand-red/10 blur-[120px] rounded-full -z-10" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block py-1 px-4 rounded-full bg-brand-red/10 border border-brand-red/20 text-brand-red text-sm font-medium mb-6">
                هوشمندترین پلتفرم خدمات اداری ایران
              </span>
              <h1 className="text-4xl md:text-7xl font-bold leading-tight mb-8">
                آینده خدمات اداری و <br />
                <span className="text-gradient-red">بانکی در دستان شماست</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-10 leading-relaxed">
                مهر برتر با استفاده ا�� هوش مصنوعی و تیمی متخصص، تمامی فرآیندهای پیچیده بانکی، مالیاتی و اداری شما را ��اده، شفاف و سریع می‌کند.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button 
                  size="lg" 
                  onClick={() => setIsAuthOpen(true)}
                  className="bg-brand-red hover:bg-red-700 text-white px-8 py-7 text-lg w-full sm:w-auto shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                >
                  شروع رایگان
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white/10 hover:bg-white/5 text-white px-8 py-7 text-lg w-full sm:w-auto" 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  مشاهده خدمات
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Services Grid */}
        <section id="services" className="py-24 bg-brand-dark/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold">خدمات تخصصی ما</h2>
              <p className="text-muted-foreground text-lg">انتخاب حرفه‌ای‌ها برای پیشبرد اهداف مالی و اداری</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {SERVICES.map((service, idx) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="glass-card hover:border-brand-red/30 transition-all duration-500 group h-full">
                    <CardHeader>
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110 shadow-lg", service.color)}>
                        <service.icon className="w-7 h-7" />
                      </div>
                      <CardTitle className="text-2xl font-bold text-white mb-2">{service.title}</CardTitle>
                      <CardDescription className="text-muted-foreground leading-relaxed text-base">
                        {service.desc}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button variant="link" className="text-brand-red p-0 gap-2 text-base group/btn">
                        بیشتر بدانید <ArrowLeft className="w-4 h-4 transition-transform group-hover/btn:-translate-x-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* Testimonials */}
        <section id="testimonials" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-16">
              <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">صدای مشتریان</h2>
                <p className="text-muted-foreground">آنچه کاربران درباره تجربه با مهر برتر می‌گویند</p>
              </div>
              <div className="hidden md:flex gap-2">
                 {[...Array(5)].map((_, i) => (
                   <Star key={i} className="text-brand-red fill-brand-red w-5 h-5" />
                 ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-card p-8 rounded-3xl relative"
                >
                  <Quote className="absolute top-6 left-6 w-10 h-10 text-white/5" />
                  <p className="text-muted-foreground mb-8 relative z-10 italic leading-relaxed">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-4">
                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover border-2 border-brand-red/20" />
                    <div>
                      <h4 className="font-bold text-white">{t.name}</h4>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        {/* FAQ */}
        <section id="faq" className="py-24 bg-brand-dark/30">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="w-16 h-16 bg-brand-red/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <HelpCircle className="w-8 h-8 text-brand-red" />
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">سوالات متداول</h2>
              <p className="text-muted-foreground">پاسخ به رایج‌ترین پرسش‌های شما درباره خدمات مهر برتر</p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {FAQS.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border border-white/5 rounded-2xl px-6 bg-brand-dark overflow-hidden">
                  <AccordionTrigger className="text-right hover:no-underline py-6 font-bold text-lg hover:text-brand-red transition-colors">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-loose text-base pb-6">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        {/* CTA Section */}
        <section id="cta" className="py-24 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-[3rem] p-12 md:p-20 text-center overflow-hidden border border-white/10 bg-gradient-to-br from-brand-red via-brand-black to-brand-black shadow-2xl">
               <div className="absolute top-0 right-0 w-96 h-96 bg-brand-red/20 blur-[100px] -z-10" />
               <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-red/10 blur-[100px] -z-10" />
               <h2 className="text-4xl md:text-6xl font-bold mb-8 text-white">همین حالا شروع کنید</h2>
               <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
                 تیم متخصص ما و هوش مصنوعی مهر برتر آماده‌اند تا فرآیندهای اداری شما را به ساده‌ترین شکل ممکن مدیریت کنند.
               </p>
               <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                 <Button 
                   size="lg" 
                   onClick={() => setIsAuthOpen(true)}
                   className="bg-white text-brand-red hover:bg-white/90 px-12 py-8 text-xl font-bold rounded-2xl shadow-2xl w-full sm:w-auto"
                 >
                   شروع ثبت‌نام رایگان
                 </Button>
                 <Button 
                   size="lg" 
                   variant="outline"
                   onClick={openChat}
                   className="border-white/20 text-white hover:bg-white/5 px-12 py-8 text-xl font-bold rounded-2xl w-full sm:w-auto backdrop-blur-md"
                 >
                   مشاوره تخصصی
                 </Button>
               </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </div>
  );
}