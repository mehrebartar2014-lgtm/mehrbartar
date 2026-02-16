import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { DashboardStats } from "@/components/dashboard/DashboardStats";
import { RecentRequests } from "@/components/dashboard/RecentRequests";
import { NewRequestModal } from "@/components/dashboard/NewRequestModal";
import { RequestDetailsModal } from "@/components/dashboard/RequestDetailsModal";
import { Button } from "@/components/ui/button";
import { PlusCircle, LayoutDashboard, Settings, UserCircle, Bell } from "lucide-react";
import { useAuthStore, UserRequest } from "@/store/use-auth-store";
import { motion } from "framer-motion";
export function DashboardPage() {
  const userName = useAuthStore(s => s.user?.name);
  const [isNewRequestOpen, setIsNewRequestOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<UserRequest | null>(null);
  const handleOpenDetails = (request: UserRequest) => {
    setSelectedRequest(request);
  };
  return (
    <div className="min-h-screen bg-brand-black text-white selection:bg-brand-red selection:text-white">
      <Header />
      <main className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">
                  سلام، {userName || "کاربر گرامی"} 👋
                </h1>
                <p className="text-muted-foreground">خوش آمدید. و��عیت درخواست‌های اداری خود را مدیریت کنید.</p>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-3 w-full md:w-auto">
                <Button variant="outline" size="icon" className="rounded-xl border-white/5 hover:bg-white/5 h-12 w-12">
                  <Bell className="w-5 h-5" />
                </Button>
                <Button 
                  onClick={() => setIsNewRequestOpen(true)}
                  className="bg-brand-red hover:bg-red-700 text-white rounded-xl h-12 gap-2 flex-1 md:flex-none px-6 shadow-lg shadow-brand-red/20"
                >
                  <PlusCircle className="w-5 h-5" />
                  ثبت درخواست جدید
                </Button>
              </motion.div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
              <div className="lg:col-span-1 space-y-6">
                <div className="glass-card p-4 rounded-3xl space-y-2">
                  <Button variant="ghost" className="w-full justify-start gap-3 bg-brand-red/10 text-brand-red hover:bg-brand-red/20 rounded-2xl h-12">
                    <LayoutDashboard className="w-5 h-5" /> پنل مدیریت
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-2xl h-12">
                    <UserCircle className="w-5 h-5" /> پروفایل من
                  </Button>
                  <Button variant="ghost" className="w-full justify-start gap-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-2xl h-12">
                    <Settings className="w-5 h-5" /> تنظیمات
                  </Button>
                </div>
                <div className="glass-card p-6 rounded-3xl bg-gradient-to-br from-brand-red/20 to-transparent border-brand-red/10">
                  <h4 className="font-bold mb-2">نیاز به کمک دارید؟</h4>
                  <p className="text-xs text-muted-foreground mb-4 leading-relaxed">دستیار هوشمند ما ۲۴ ساعته برای پاسخ به سوالات بانکی و مالیاتی در دسترس است.</p>
                  <Button variant="outline" className="w-full border-brand-red/30 text-brand-red hover:bg-brand-red/10 rounded-xl text-xs h-10">
                    مشاوره ت��صصی
                  </Button>
                </div>
              </div>
              <div className="lg:col-span-3 space-y-12">
                <DashboardStats />
                <RecentRequests onViewDetails={handleOpenDetails} />
              </div>
            </div>
          </div>
        </div>
      </main>
      <NewRequestModal isOpen={isNewRequestOpen} onClose={() => setIsNewRequestOpen(false)} />
      <RequestDetailsModal 
        request={selectedRequest} 
        isOpen={!!selectedRequest} 
        onClose={() => setSelectedRequest(null)} 
      />
      <Footer />
      <ChatWidget />
    </div>
  );
}