import React, { createContext, useContext, useState } from "react";
import type { DurationType } from "@/lib/api";

interface BookingData {
  location: string;
  startDate: string;
  startTime: string;
  endDate: string;
  endTime: string;
  durationType: DurationType;
  bikeId?: string;
  bikeName?: string;
  bikePrice?: number;
  addons: { helmet: boolean; helmetsRequested: number; lateFeeAcknowledged: boolean };
  bookingCode?: string;
}

interface BookingContextType {
  booking: BookingData;
  updateBooking: (data: Partial<BookingData>) => void;
  resetBooking: () => void;
}

const defaultBooking: BookingData = {
  location: "Lalpur, Ranchi",
  startDate: "",
  startTime: "10:00",
  endDate: "",
  endTime: "10:00",
  durationType: "DAY",
  addons: { helmet: false, helmetsRequested: 0, lateFeeAcknowledged: false },
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [booking, setBooking] = useState<BookingData>(defaultBooking);

  const updateBooking = (data: Partial<BookingData>) => {
    setBooking((prev) => ({ ...prev, ...data }));
  };

  const resetBooking = () => setBooking(defaultBooking);

  return (
    <BookingContext.Provider value={{ booking, updateBooking, resetBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
};
