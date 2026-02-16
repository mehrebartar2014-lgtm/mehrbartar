import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Landmark, FileText, Building2, ChevronLeft, MoreHorizontal } from "lucide-react";
import { useAuthStore, UserRequest } from "@/store/use-auth-store";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
const TYPE_ICONS = {
  Banking: Landmark,
  Tax: FileText,
  Corporate: Building2,
};
const STATUS_CONFIG = {
  Pending: { label: 'در انتظار', class: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
  Reviewing: { label: 'در حال برر��ی', class: 'bg-blue-500/10 text-blue-500 border-blue-500/20' },
  Completed: { label: 'تکمیل شده', class: 'bg-green-500/10 text-green-500 border-green-500/20' },
};
interface RecentRequestsProps {
  onViewDetails?: (request: UserRequest) => void;
}
export function RecentRequests({ onViewDetails }: RecentRequestsProps) {
  const requests = useAuthStore(s => s.requests);
  if (requests.length === 0) {
    return (
      <div className="text-center py-20 bg-brand-dark/50 rounded-[2rem] border border-white/5 border-dashed">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText className="w-10 h-10 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">هنوز ��رخواستی ندارید</h3>
        <p className="text-muted-foreground mb-8">اولین درخواست اداری خود را ثبت کنید.</p>
        <Button className="bg-brand-red hover:bg-red-700 rounded-xl">ثبت درخواست جدید</Button>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-white">آخرین فعالیت‌ها</h3>
        <Button variant="link" className="text-brand-red">مشاهده همه</Button>
      </div>
      <div className="space-y-3">
        {requests.map((request, idx) => {
          const Icon = TYPE_ICONS[request.type];
          const status = STATUS_CONFIG[request.status];
          return (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-brand-dark/40 backdrop-blur border border-white/5 rounded-2xl hover:bg-brand-dark/60 hover:border-brand-red/20 hover:shadow-xl transition-all group"
            >
              <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-brand-red" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base">{request.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-xs text-muted-foreground font-mono ltr">{request.date}</span>
                    <Badge variant="outline" className={cn("text-[10px] py-0 px-2 rounded-full", status.class)}>
                      {status.label}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button
                  onClick={() => onViewDetails?.(request)}
                  variant="ghost"
                  className="flex-1 sm:flex-none gap-2 hover:bg-brand-red/10 hover:text-brand-red text-xs h-10 rounded-xl transition-colors"
                >
                  جزئیات <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-white/5">
                  <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                </Button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}