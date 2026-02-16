import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { useAuthStore } from "@/store/use-auth-store";
import { Loader2, CheckCircle2, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}
export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(60);
  const [isSuccess, setIsSuccess] = useState(false);
  const login = useAuthStore((s) => s.login);
  const verifyOtp = useAuthStore((s) => s.verifyOtp);
  const isLoading = useAuthStore((s) => s.isLoading);
  const isVerifying = useAuthStore((s) => s.isVerifying);
  const error = useAuthStore((s) => s.error);
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isVerifying && timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isVerifying, timer]);
  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
      await login(phone);
      setTimer(60);
    }
  };
  const handleVerify = async (val: string) => {
    setOtp(val);
    if (val.length === 4) {
      const success = await verifyOtp(val);
      if (success) {
        setIsSuccess(true);
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 2500); // Slightly longer delay for UX
      }
    }
  };
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px] bg-brand-dark border-white/10 text-white p-0 overflow-hidden">
        <div className="bg-brand-red h-2 w-full" />
        <div className="p-6 pt-4">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center space-y-4"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-12 h-12 text-green-500" />
                </div>
                <h3 className="text-2xl font-bold">خوش آمدید!</h3>
                <p className="text-muted-foreground">ورود با موفقیت انجام شد.</p>
              </motion.div>
            ) : !isVerifying ? (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <DialogHeader className="text-right">
                  <DialogTitle className="text-2xl font-bold">ورود / ثبت‌نام</DialogTitle>
                  <DialogDescription className="text-muted-foreground mt-2">
                    برای شروع، شماره موبایل خود را وارد کنید.
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSendCode} className="space-y-4">
                  <div className="relative">
                    <Phone className="absolute right-3 top-3 w-5 h-5 text-muted-foreground" />
                    <Input
                      type="tel"
                      placeholder="۰۹********* "
                      className="pr-10 h-12 bg-white/5 border-white/10 focus-visible:ring-brand-red text-left ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                    />
                  </div>
                  {error && <p className="text-brand-red text-xs text-right">{error}</p>}
                  <Button
                    disabled={isLoading}
                    className="w-full h-12 bg-brand-red hover:bg-red-700 text-lg font-bold"
                  >
                    {isLoading ? <Loader2 className="animate-spin w-5 h-5" /> : "ارسال کد تایید"}
                  </Button>
                </form>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <DialogHeader className="text-right">
                  <DialogTitle className="text-2xl font-bold">تایید شماره</DialogTitle>
                  <DialogDescription className="text-muted-foreground mt-2">
                    کد ۴ رقمی ارسال شده به ��ماره <span className="text-white ltr inline-block">{phone}</span> را وارد کنید.
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center gap-6">
                  <InputOTP
                    maxLength={4}
                    value={otp}
                    onChange={handleVerify}
                    render={({ slots }) => (
                      <InputOTPGroup className="gap-2">
                        {slots.map((slot, index) => (
                          <InputOTPSlot
                            key={index}
                            index={index}
                            {...slot}
                            className="w-14 h-14 text-2xl border-white/10 bg-white/5 rounded-lg focus:border-brand-red"
                          />
                        ))}
                      </InputOTPGroup>
                    )}
                  />
                  <div className="text-center space-y-2">
                    {timer > 0 ? (
                      <p className="text-sm text-muted-foreground">
                        ارسال م��دد کد تا {timer} ثانیه دیگر
                      </p>
                    ) : (
                      <Button
                        variant="link"
                        onClick={handleSendCode}
                        className="text-brand-red p-0"
                      >
                        ارسال مجدد کد
                      </Button>
                    )}
                  </div>
                </div>
                {isLoading && (
                  <div className="flex justify-center">
                    <Loader2 className="animate-spin text-brand-red" />
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </DialogContent>
    </Dialog>
  );
}