import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Landmark, FileText, Building2, ChevronLeft, ChevronRight, Upload, CheckCircle2 } from "lucide-react";
import { useAuthStore } from "@/store/use-auth-store";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
interface NewRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
}
const SERVICE_TYPES = [
  { id: 'Banking', title: 'بانکی و وام', icon: Landmark, color: 'text-red-500', bg: 'bg-red-500/10' },
  { id: 'Tax', title: 'امور مالیاتی', icon: FileText, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  { id: 'Corporate', title: 'ثبت شرکت', icon: Building2, color: 'text-blue-500', bg: 'bg-blue-500/10' },
] as const;
export function NewRequestModal({ isOpen, onClose }: NewRequestModalProps) {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState<typeof SERVICE_TYPES[number]['id'] | null>(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const addRequest = useAuthStore(s => s.addRequest);
  const handleNext = () => setStep(s => s + 1);
  const handleBack = () => setStep(s => s - 1);
  const handleSubmit = () => {
    if (selectedType && title) {
      addRequest(title, selectedType);
      setStep(4);
    }
  };
  const resetAndClose = () => {
    setStep(1);
    setSelectedType(null);
    setTitle("");
    setDescription("");
    onClose();
  };
  return (
    <Dialog open={isOpen} onOpenChange={resetAndClose}>
      <DialogContent className="sm:max-w-[500px] bg-brand-dark border-white/10 text-white p-0 overflow-hidden">
        <div className="bg-brand-red h-1.5 w-full" />
        <div className="p-8">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <DialogHeader className="text-right">
                  <DialogTitle className="text-2xl font-bold">انتخاب نوع خدمت</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-1 gap-4">
                  {SERVICE_TYPES.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => { setSelectedType(type.id); handleNext(); }}
                      className={cn(
                        "flex items-center gap-4 p-5 rounded-2xl border transition-all hover:scale-[1.02] active:scale-[0.98]",
                        selectedType === type.id ? "bg-brand-red/10 border-brand-red" : "bg-white/5 border-white/5 hover:bg-white/10"
                      )}
                    >
                      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", type.bg)}>
                        <type.icon className={cn("w-6 h-6", type.color)} />
                      </div>
                      <span className="text-lg font-bold">{type.title}</span>
                      <ChevronLeft className="w-5 h-5 mr-auto text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <DialogHeader className="text-right">
                  <DialogTitle className="text-2xl font-bold">جزئیات درخواست</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground mr-1">عنوان درخواست</label>
                    <Input 
                      placeholder="مثلاً: وام خرید مسکن" 
                      value={title} 
                      onChange={(e) => setTitle(e.target.value)}
                      className="bg-white/5 border-white/10 h-12 rounded-xl focus-visible:ring-brand-red"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-muted-foreground mr-1">توضیحات تکمیلی</label>
                    <Textarea 
                      placeholder="جزئیات بیشتری در مورد نیاز خود بنویسید..." 
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="bg-white/5 border-white/10 min-h-[120px] rounded-xl focus-visible:ring-brand-red"
                    />
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button onClick={handleNext} disabled={!title} className="flex-1 bg-brand-red hover:bg-red-700 h-12 rounded-xl">بعدی</Button>
                  <Button onClick={handleBack} variant="outline" className="flex-1 border-white/10 hover:bg-white/5 h-12 rounded-xl">بازگشت</Button>
                </div>
              </motion.div>
            )}
            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                <DialogHeader className="text-right">
                  <DialogTitle className="text-2xl font-bold">بارگذاری مدارک</DialogTitle>
                </DialogHeader>
                <div className="border-2 border-dashed border-white/10 rounded-3xl p-10 text-center hover:border-brand-red/50 transition-colors cursor-pointer group">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <Upload className="w-8 h-8 text-brand-red" />
                  </div>
                  <h4 className="font-bold mb-2">مدارک خود را اینجا بکشید</h4>
                  <p className="text-xs text-muted-foreground">فرمت‌های مجاز: PDF, JPG, PNG (حداکثر ۱۰ مگابایت)</p>
                </div>
                <div className="flex gap-3">
                  <Button onClick={handleSubmit} className="flex-1 bg-brand-red hover:bg-red-700 h-12 rounded-xl">ثبت نهایی درخواست</Button>
                  <Button onClick={handleBack} variant="outline" className="flex-1 border-white/10 hover:bg-white/5 h-12 rounded-xl">بازگشت</Button>
                </div>
              </motion.div>
            )}
            {step === 4 && (
              <motion.div key="step4" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-10 text-center space-y-6">
                <div className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-14 h-14 text-green-500" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-2">درخواست با موفقیت ثبت ش��</h3>
                  <p className="text-muted-foreground">کارشناسان ما ب�� زودی با شما تماس خواهند گرفت.</p>
                </div>
                <Button onClick={resetAndClose} className="w-full bg-brand-red hover:bg-red-700 h-12 rounded-xl">فهمیدم</Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}