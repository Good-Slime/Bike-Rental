// ─── Snap Rides API Client (axios) ──────────────────────────────────
// Connects to the Bike_Rental backend

import axios from "axios";

const API_BASE = "http://localhost:5000/api";

// ─── Axios instance with CORS credentials ───────────────────────────

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // send cookies for auth
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── Types matching backend response shapes ─────────────────────────

export type BikeStatus = "AVAILABLE" | "OUT" | "REPAIR" | "DECOMMISSIONED";
export type DurationType = "EIGHT_HOURS" | "DAY" | "WEEK" | "MONTH";
export type BookingStatus = "PENDING_PAYMENT" | "CONFIRMED" | "ACTIVE" | "COMPLETED" | "CANCELLED";
export type BookingSource = "ONLINE" | "OFFLINE";
export type PaymentMethod = "STRIPE" | "CASH" | "UPI";
export type StaffRole = "EMPLOYEE" | "OWNER";

export interface Bike {
  id: string;
  name: string;
  model: string;
  registrationNumber: string;
  imageUrl: string | null;
  status: BikeStatus;
  price8hrs: number;
  priceDay: number;
  priceWeek: number;
  priceMonth: number;
  cautionDeposit: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
}

export interface StaffUser {
  id: string;
  name: string;
  email: string;
  role: StaffRole;
  isActive?: boolean;
  createdAt?: string;
}

export interface BillSummary {
  id?: string;
  bookingId?: string;
  rentalAmount: number;
  helmetCharges: number;
  cautionDeposit: number;
  subtotal: number;
  lateFee: number;
  damageDeduction: number;
  damageNotes?: string;
  refundAmount: number;
  payments?: Payment[];
}

export interface Payment {
  id: string;
  type: string;
  amount: number;
  status: string;
  method: PaymentMethod;
}

export interface Booking {
  id: string;
  bookingCode: string;
  customerId?: string;
  customer?: Customer;
  bikeId: string;
  bike?: {
    id?: string;
    name: string;
    model?: string;
    registrationNumber?: string;
  };
  durationType: DurationType;
  startTime: string;
  expectedEndTime: string;
  actualEndTime: string | null;
  status: BookingStatus;
  source: BookingSource;
  helmetsRequested: number;
  bill?: BillSummary;
  createdAt?: string;
}

export interface DashboardStats {
  totalRevenue: number;
  totalBookings: number;
  activeBookings: number;
  totalBikes: number;
  todayBookings: number;
  todayRevenue: number;
}

export interface DailyAnalytics {
  date: string;
  revenue: number;
  bookings: number;
}

export interface MonthlyAnalytics {
  month: number;
  revenue: number;
  bookings: number;
}

export interface PlatformConfig {
  id: string;
  helmetPrice: number;
  lateFeePerHour: number;
  maxLateFeeCap: number;
}

// ─── Duration helpers ───────────────────────────────────────────────

export const DURATION_LABELS: Record<DurationType, string> = {
  EIGHT_HOURS: "8 Hours",
  DAY: "1 Day",
  WEEK: "1 Week",
  MONTH: "1 Month",
};

export function getPriceForDuration(bike: Bike, durationType: DurationType): number {
  switch (durationType) {
    case "EIGHT_HOURS": return bike.price8hrs;
    case "DAY": return bike.priceDay;
    case "WEEK": return bike.priceWeek;
    case "MONTH": return bike.priceMonth;
  }
}

// ─── Locations (static for now) ─────────────────────────────────────

export const LOCATIONS = [
  "Lalpur, Ranchi",
  "Kanke Road, Ranchi",
  "Ranchi Station, Ranchi",
  "Main Road, Ranchi",
  "Doranda, Ranchi",
  "Harmu, Ranchi",
];

// ─── Error helper ───────────────────────────────────────────────────

function extractError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    if (data?.details && Array.isArray(data.details)) {
      return data.details.map((d: any) => `${d.field}: ${d.message}`).join(", ");
    }
    return data?.message || err.message || "API error";
  }
  return err instanceof Error ? err.message : "Unknown error";
}

// ─── Auth API ───────────────────────────────────────────────────────

export const authApi = {
  sendOtp: async (name: string, phone: string) => {
    const { data } = await api.post("/auth/send-otp", { name, phone });
    return data as { success: true; message: string; expiresIn: number };
  },

  verifyOtp: async (phone: string, otp: string) => {
    const { data } = await api.post("/auth/verify-otp", { phone, otp });
    return data as { success: true; token: string; customer: Customer };
  },

  staffLogin: async (email: string, password: string) => {
    const { data } = await api.post("/auth/staff/login", { email, password });
    return data as { success: true; staff: StaffUser; token: string };
  },

  forgotPassword: async (email: string) => {
    const { data } = await api.post("/auth/staff/forgot-password", { email });
    return data as { success: true; message: string };
  },

  resetPassword: async (token: string, password: string) => {
    const { data } = await api.post("/auth/staff/reset-password", { token, password });
    return data as { success: true; message: string };
  },

  me: async () => {
    const { data } = await api.get("/auth/me");
    return data as {
      success: true;
      type: "staff" | "customer";
      user: (StaffUser & { phone?: string }) | Customer;
    };
  },

  logout: async () => {
    const { data } = await api.post("/auth/logout");
    return data as { success: true; message: string };
  },
};

// ─── Bikes API (public) ─────────────────────────────────────────────

export const bikesApi = {
  getAvailable: async (startTime: string, durationType?: DurationType, endTime?: string) => {
    const params: Record<string, string> = { startTime };
    if (durationType) params.durationType = durationType;
    if (endTime) params.endTime = endTime;
    const { data } = await api.get("/bikes/available", { params });
    return data as { success: true; bikes: Bike[]; count: number };
  },
};

// ─── Bookings API (customer) ────────────────────────────────────────

export const bookingsApi = {
  create: async (body: {
    bikeId: string;
    durationType: DurationType;
    startTime: string;
    helmetsRequested: number;
  }) => {
    const { data } = await api.post("/bookings", body);
    return data as { success: true; booking: Booking; checkoutUrl: string };
  },

  getMine: async () => {
    const { data } = await api.get("/bookings/mine");
    return data as { success: true; bookings: Booking[] };
  },

  getById: async (id: string) => {
    const { data } = await api.get(`/bookings/${id}`);
    return data as { success: true; booking: Booking };
  },
};

// ─── Employee API ───────────────────────────────────────────────────

export const employeeApi = {
  getBookings: async (params?: { status?: string; date?: string; page?: number; limit?: number }) => {
    const { data } = await api.get("/employee/bookings", { params });
    return data as { success: true; bookings: Booking[]; total: number; page: number; limit: number };
  },

  getBooking: async (id: string) => {
    const { data } = await api.get(`/employee/bookings/${id}`);
    return data as { success: true; booking: Booking };
  },

  createOfflineBooking: async (body: {
    customerName: string;
    customerPhone: string;
    bikeId: string;
    durationType: DurationType;
    startTime: string;
    helmetsRequested: number;
    paymentMethod: PaymentMethod;
  }) => {
    const { data } = await api.post("/employee/bookings/offline", body);
    return data as { success: true; booking: Booking };
  },

  markPickup: async (id: string) => {
    const { data } = await api.patch(`/employee/bookings/${id}/pickup`);
    return data as { success: true; booking: Booking };
  },

  processReturn: async (id: string, body: { damageDeduction?: number; damageNotes?: string; refundApproved: boolean }) => {
    const { data } = await api.patch(`/employee/bookings/${id}/return`, body);
    return data as { success: true; booking: Booking; bill: BillSummary };
  },

  cancelBooking: async (id: string, reason: string) => {
    const { data } = await api.patch(`/employee/bookings/${id}/cancel`, { reason });
    return data as { success: true; booking: Booking; message: string };
  },

  getBill: async (bookingId: string) => {
    const { data } = await api.get(`/employee/bookings/${bookingId}/bill`);
    return data as { success: true; bill: BillSummary };
  },

  getBikes: async () => {
    const { data } = await api.get("/employee/bikes");
    return data as { success: true; bikes: (Bike & { bookings?: Booking[] })[] };
  },

  markRepair: async (bikeId: string) => {
    const { data } = await api.patch(`/employee/bikes/${bikeId}/repair`);
    return data as { success: true; bike: Bike };
  },

  markAvailable: async (bikeId: string) => {
    const { data } = await api.patch(`/employee/bikes/${bikeId}/available`);
    return data as { success: true; bike: Bike };
  },
};

// ─── Owner API ──────────────────────────────────────────────────────

export const ownerApi = {
  getDashboard: async () => {
    const { data } = await api.get("/owner/dashboard");
    return data as { success: true; stats: DashboardStats };
  },

  getDailyAnalytics: async (startDate?: string, endDate?: string) => {
    const params: Record<string, string> = {};
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    const { data } = await api.get("/owner/analytics/daily", { params });
    return data as { success: true; data: DailyAnalytics[] };
  },

  getMonthlyAnalytics: async (year?: number) => {
    const params: Record<string, number> = {};
    if (year) params.year = year;
    const { data } = await api.get("/owner/analytics/monthly", { params });
    return data as { success: true; data: MonthlyAnalytics[] };
  },

  createStaff: async (body: { name: string; email: string; password: string }) => {
    const { data } = await api.post("/owner/staff", body);
    return data as { success: true; staff: StaffUser };
  },

  getStaff: async () => {
    const { data } = await api.get("/owner/staff");
    return data as { success: true; staff: StaffUser[] };
  },

  deleteStaff: async (id: string) => {
    const { data } = await api.delete(`/owner/staff/${id}`);
    return data as { success: true; message: string };
  },

  createBike: async (body: Omit<Bike, "id" | "status">) => {
    const { data } = await api.post("/owner/bikes", body);
    return data as { success: true; bike: Bike };
  },

  getBikes: async () => {
    const { data } = await api.get("/owner/bikes");
    return data as { success: true; bikes: Bike[] };
  },

  updateBike: async (id: string, body: Partial<Omit<Bike, "id" | "status">>) => {
    const { data } = await api.put(`/owner/bikes/${id}`, body);
    return data as { success: true; bike: Bike };
  },

  deleteBike: async (id: string) => {
    const { data } = await api.delete(`/owner/bikes/${id}`);
    return data as { success: true; message: string };
  },

  getConfig: async () => {
    const { data } = await api.get("/owner/config");
    return data as { success: true; config: PlatformConfig };
  },

  updateConfig: async (body: { helmetPrice?: number; lateFeePerHour?: number; maxLateFeeCap?: number }) => {
    const { data } = await api.put("/owner/config", body);
    return data as { success: true; config: PlatformConfig };
  },
};

// Export the axios instance and error helper for use in components
export { api as axiosInstance, extractError };
