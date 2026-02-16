import { create } from 'zustand';
export interface UserRequest {
  id: string;
  title: string;
  type: 'Banking' | 'Tax' | 'Corporate';
  status: 'Pending' | 'Reviewing' | 'Completed';
  date: string;
}
interface User {
  phone: string;
  name?: string;
}
interface AuthState {
  isLoggedIn: boolean;
  user: User | null;
  requests: UserRequest[];
  isLoading: boolean;
  isVerifying: boolean;
  tempPhone: string | null;
  error: string | null;
  login: (phone: string) => Promise<void>;
  verifyOtp: (code: string) => Promise<boolean>;
  addRequest: (title: string, type: UserRequest['type']) => void;
  updateRequestStatus: (id: string, status: UserRequest['status']) => void;
  logout: () => void;
}
const MOCK_REQUESTS: UserRequest[] = [
  { id: '1', title: 'درخواست وام مسکن طرح ملی', type: 'Banking', status: 'Reviewing', date: '۱۴۰۳/۰۲/۱۵' },
  { id: '2', title: 'اظهارنامه مالیاتی عملکرد سال ۱۴۰۲', type: 'Tax', status: 'Completed', date: '۱۴۰۳/۰۱/۱۰' },
  { id: '3', title: 'ثبت تغییرات شرکت - افزایش سرمای��', type: 'Corporate', status: 'Pending', date: '۱۴۰۳/۰۲/۲۸' },
];
export const useAuthStore = create<AuthState>((set) => ({
  isLoggedIn: !!localStorage.getItem('auth_token'),
  user: JSON.parse(localStorage.getItem('user_data') || 'null'),
  requests: localStorage.getItem('auth_token') ? MOCK_REQUESTS : [],
  isLoading: false,
  isVerifying: false,
  tempPhone: null,
  error: null,
  login: async (phone: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      set({ isVerifying: true, tempPhone: phone, isLoading: false });
    } catch (err) {
      set({ error: 'خطا در ارسال کد تایی��', isLoading: false });
    }
  },
  verifyOtp: async (code: string) => {
    set({ isLoading: true, error: null });
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      if (code === '1234') {
        const userData = { phone: '09123456789', name: 'رضا محمد��' };
        localStorage.setItem('auth_token', 'mock_token_123');
        localStorage.setItem('user_data', JSON.stringify(userData));
        set({
          isLoggedIn: true,
          user: userData,
          requests: MOCK_REQUESTS,
          isVerifying: false,
          tempPhone: null,
          isLoading: false
        });
        return true;
      } else {
        set({ error: 'کد تایید ا��تباه است', isLoading: false });
        return false;
      }
    } catch (err) {
      set({ error: 'خطا در تایید کد', isLoading: false });
      return false;
    }
  },
  addRequest: (title, type) => {
    const newRequest: UserRequest = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      type,
      status: 'Pending',
      date: new Intl.DateTimeFormat('fa-IR').format(new Date()),
    };
    set((state) => ({
      requests: [newRequest, ...state.requests],
    }));
  },
  updateRequestStatus: (id, status) => {
    set((state) => ({
      requests: state.requests.map((r) => (r.id === id ? { ...r, status } : r)),
    }));
  },
  logout: () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user_data');
    set({ isLoggedIn: false, user: null, requests: [], isVerifying: false, tempPhone: null });
  },
}));