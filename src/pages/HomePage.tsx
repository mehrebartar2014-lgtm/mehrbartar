import React from "react";
import { 
  ArrowLeft, 
  CreditCard, 
  HandCoins, 
  FileText, 
  ShieldCheck, 
  Zap, 
  Building2,
  Users
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { motion } from "framer-motion";
const SERVICES = [
  {
    title: "تسهیلات بانکی",
    desc: "مشاوره و پیگیری انواع وام‌های مسکن، تولید و شخصی در کمترین زمان.",
    icon: HandCoins,
    color: "bg-red-500/10 text-red-500",
  },
  {
    title: "��مور مالیاتی",
    desc: "تنظیم اظهارنامه، دفاع مالیاتی و کاهش قانونی مالیات برای اشخاص و شرکت‌ها.",
    icon: FileText,
    color: "bg-orange-500/10 text-orange-500",
  },
  {
    title: "خدمات شرکتی",
    desc: "ثبت شرکت، تغییرات، ثبت برند و کد اقتصادی با استانداردهای رسمی.",
    icon: Building2,
    color: "bg-blue-500/10 text-blue-500",
  },
];
const FEATURES = [
  { title: "امنی�� کامل اطلاعات", icon: ShieldCheck },
  { title: "پشتیبانی هوشمند ۲۴/۷", icon: Zap },
  { title: "تیم متخصص با تجربه", icon: Users },
];
export function HomePage() {
  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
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
                مهر برتر با استفاده از هوش مصنوعی و تیمی متخصص، تمامی فرآیندهای پیچیده بانکی، مالیاتی و اداری شما را ساده، شفا�� و سریع می‌کند.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="bg-brand-red hover:bg-red-700 text-white px-8 py-7 text-lg w-full sm:w-auto">
                  شروع رایگان
                </Button>
                <Button size="lg" variant="outline" className="border-white/10 hover:bg-white/5 text-white px-8 py-7 text-lg w-full sm:w-auto">
                  مشاهده خدمات
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
        {/* Services Grid */}
        <section id="services" className="py-20 bg-brand-dark/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-5xl font-bold mb-4">خدمات تخصصی ما</h2>
              <p className="text-muted-foreground">انتخاب حرفه‌ای‌ها برای پیشبرد اهدا�� مالی و اداری</p>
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
                  <Card className="glass-card hover:border-brand-red/30 transition-all duration-500 group">
                    <CardHeader>
                      <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110", service.color)}>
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
        {/* Features */}
        <section className="py-20 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center gap-16">
              <div className="flex-1 space-y-8">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">چرا مهر برتر را انتخاب کنید؟</h2>
                <div className="space-y-6">
                  {FEATURES.map((feature) => (
                    <div key={feature.title} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center text-brand-red shrink-0">
                        <feature.icon className="w-6 h-6" />
                      </div>
                      <span className="text-xl font-medium">{feature.title}</span>
                    </div>
                  ))}
                </div>
                <Button className="bg-brand-red hover:bg-red-700 text-white px-10 py-6">همین حالا بپیوندید</Button>
              </div>
              <div className="flex-1 relative">
                <div className="aspect-square bg-gradient-to-br from-brand-red/20 to-transparent rounded-3xl border border-white/10 p-8 flex items-center justify-center">
                   <div className="w-full h-full bg-brand-dark rounded-2xl border border-white/5 shadow-inner flex flex-col items-center justify-center p-8 text-center gap-4">
                      <Zap className="w-20 h-20 text-brand-red animate-pulse" />
                      <p className="text-muted-foreground italic">"خدمات اداری هرگز به این سادگی نبوده است"</p>
                   </div>
                </div>
                {/* Decorative blobs */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red/20 blur-3xl -z-10" />
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-500/10 blur-3xl -z-10" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}