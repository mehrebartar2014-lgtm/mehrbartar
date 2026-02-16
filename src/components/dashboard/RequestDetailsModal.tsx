import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, MessageCircle, Clock, CheckCircle2, Circle } from "lucide-react";
import { UserRequest } from "@/store/use-auth-store";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
interface RequestDetailsModalProps {
  request: UserRequest | null;
  isOpen: boolean;
  onClose: () => void;
}
const TIMELINE = [
  { status: 'ثبت اولیه', desc: 'درخواست شما ��ر سیستم ثبت شد', date: '۱۴۰۳/۰۲/۱۵', completed: true },
  { status: 'در حال بررسی', desc: 'کارشناس مربوطه در حال مطالعه پرونده ��ست', date: '۱۴۰۳/۰۲/۱۶', completed: true },
  { status: 'نیاز به مدرک', desc: 'منتظر بارگذاری کپی کارت ملی', date: '-', completed: false },
  { status: 'تکمیل شده', desc: 'خدمت مورد نظر با موفقیت انجام شد', date: '-', completed: false },
];
export function RequestDetailsModal({ request, isOpen, onClose }: RequestDetailsModalProps) {
  if (!request) return null;
  const handleContact = () => {
    toast.success("درخواست تماس با کارشناس ثبت شد", {
      description: "کارشناس مربوطه تا ۱۵ دقیقه دیگر با شما تماس می‌گیرد."
    });
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[550px] bg-brand-dark border-white/10 text-white p-0 overflow-hidden">
        <div className="bg-brand-red h-1.5 w-full" />
        <div className="p-8">
          <DialogHeader className="text-right mb-8">
            <div className="flex items-center justify-between">
              <DialogTitle className="text-2xl font-bold">{request.title}</DialogTitle>
              <Badge variant="outline" className="bg-brand-red/10 text-brand-red border-brand-red/20">
                {request.id}#
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">نوع خدمت: {request.type === 'Banking' ? 'بانکی' : request.type === 'Tax' ? 'مالیاتی' : 'شرکتی'}</p>
          </DialogHeader>
          <div className="space-y-8">
            {/* Timeline */}
            <div className="relative space-y-6 before:absolute before:right-[11px] before:top-2 before:bottom-2 before:w-[2px] before:bg-white/5">
              {TIMELINE.map((item, idx) => (
                <div key={idx} className="relative pr-8 flex items-start gap-4">
                  <div className={cn(
                    "absolute right-0 top-1.5 w-6 h-6 rounded-full flex items-center justify-center z-10",
                    item.completed ? "bg-brand-red text-white" : "bg-brand-dark border-2 border-white/10 text-muted-foreground"
                  )}>
                    {item.completed ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-3 h-3" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-0.5">
                      <h4 className={cn("font-bold", item.completed ? "text-white" : "text-muted-foreground")}>{item.status}</h4>
                      <span className="text-[10px] text-muted-foreground font-mono">{item.date}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            {/* Expert Info */}
            <div className="bg-white/5 border border-white/5 rounded-2xl p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-brand-red/10 flex items-center justify-center border border-brand-red/20">
                  <User className="w-6 h-6 text-brand-red" />
                </div>
                <div>
                  <h5 className="font-bold text-sm">مهندس علوی</h5>
                  <p className="text-[10px] text-muted-foreground">کارشناس ارشد امور بانکی</p>
                </div>
              </div>
              <Button onClick={handleContact} variant="outline" className="border-brand-red/30 text-brand-red hover:bg-brand-red/10 gap-2 text-xs rounded-xl h-10">
                <MessageCircle className="w-4 h-4" /> ارتباط سریع
              </Button>
            </div>
            <Button onClick={onClose} className="w-full bg-brand-red hover:bg-red-700 h-12 rounded-xl font-bold">بستن پنجره</Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}