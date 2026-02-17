import { create } from 'zustand';
interface User {
  phone: string;
  name?: string;
}
interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  isLoading: boolean;
  isVerifying: boolean;
  tempPhone: string | null;
  error: string | null;
  login: (phone: string) => Promise<void>;
  verifyOtp: (code: string) => Promise<boolean>;
  logout: () => void;
}
export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: !!localStorage.getItem('auth_token'),
  user: JSON.parse(localStorage.getItem('user_data') || 'null'),
  isLoading: false,
  isVerifying: false,
  tempPhone: null,
  error: null,
  login: async (phone: string) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      set({ isVerifying: true, tempPhone: phone, isLoading: false });
    } catch (err) {
      set({ error: 'خطا در ارسال کد تایید', isLoading: false });
    }
  },
  verifyOtp: async (code: string) => {
    set({ isLoading: true, error: null });
    try {
      // Simulate API verification
      await new Promise((resolve) => setTimeout(resolve, 1500));
      if (code === '1234') { // Mock OTP
        const userData = { phone: '09123456789', name: 'کاربر مهمان' };
        localStorage.setItem('auth_token', 'mock_token_123');
        localStorage.setItem('user_data', JSON.stringify(userData));
        set({ 
          isLoggedIn: true, 
          user: userData, 
          isVerifying: false, 
          tempPhone: null,
          isLoading: false 
        });
        return true;
      } else {
        set({ error: 'کد تایید اشتباه است', isLoading: false });
        return false;
      }
    } catch (err) {
      set({ error: 'خطا در تایید کد', isLoading: false });
      return false;
    }
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    set({ isLoggedIn: false, user: null, isVerifying: false, tempPhone: null });
  },
}));