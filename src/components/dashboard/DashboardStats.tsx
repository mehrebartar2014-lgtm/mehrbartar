import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Activity, Wallet, Bell, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
const STATS = [
  {
    title: "درخواست‌های فعال",
    value: "۳",
    icon: Activity,
    trend: "+�� جدید",
    color: "text-brand-red",
    bg: "bg-brand-red/10",
  },
  {
    title: "مجموع امتیاز مالی",
    value: "۸۵۰",
    icon: Wallet,
    trend: "ممتاز",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    title: "اعلان‌های بررسی",
    value: "۱۲",
    icon: Bell,
    trend: "خوانده نشده",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
];
export function DashboardStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {STATS.map((stat, idx) => (
        <Card key={idx} className="bg-brand-dark/50 backdrop-blur-xl border-white/5 hover:border-brand-red/30 transition-all group overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={cn("p-2 rounded-xl transition-transform group-hover:scale-110", stat.bg)}>
              <stat.icon className={cn("w-5 h-5", stat.color)} />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
            <div className="flex items-center gap-1 text-[10px]">
              <TrendingUp className="w-3 h-3 text-brand-red" />
              <span className="text-muted-foreground">{stat.trend}</span>
            </div>
          </CardContent>
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-red/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </Card>
      ))}
    </div>
  );
}