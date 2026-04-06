import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider } from "@/context/AuthContext";
import { BookingProvider } from "@/context/BookingContext";
import { ThemeProvider } from "@/context/ThemeContext";
import ProtectedRoute from "@/components/ProtectedRoute";

import Index from "./pages/Index";
import BrowseBikes from "./pages/BrowseBikes";
import Checkout from "./pages/Checkout";
import BookingStatus from "./pages/BookingStatus";
import Account from "./pages/Account";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { AdminDashboard, AdminBookings, AdminFleet, AdminSettings, AdminLogin, AdminOfflineBooking } from "./pages/AdminPages";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <AuthProvider>
        <BookingProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <BrowserRouter>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Index />} />
                <Route path="/bikes" element={<BrowseBikes />} />
                <Route path="/checkout/:bikeId" element={<Checkout />} />
                <Route path="/booking-status" element={<BookingStatus />} />
                <Route path="/login" element={<Account />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />

                {/* Customer Portal */}
                <Route path="/account" element={<Account />} />

                {/* Admin Login */}
                <Route path="/admin/login" element={<AdminLogin />} />

                {/* Protected Admin Routes */}
                <Route path="/admin" element={<ProtectedRoute allowedRoles={["staff", "owner"]}><AdminDashboard /></ProtectedRoute>} />
                <Route path="/admin/bookings" element={<ProtectedRoute allowedRoles={["staff", "owner"]}><AdminBookings /></ProtectedRoute>} />
                <Route path="/admin/fleet" element={<ProtectedRoute allowedRoles={["staff", "owner"]}><AdminFleet /></ProtectedRoute>} />
                <Route path="/admin/offline-booking" element={<ProtectedRoute allowedRoles={["staff", "owner"]}><AdminOfflineBooking /></ProtectedRoute>} />
                <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={["owner"]}><AdminSettings /></ProtectedRoute>} />

                {/* Catch-all */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </BrowserRouter>
          </TooltipProvider>
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
