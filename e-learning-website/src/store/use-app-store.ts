"use client";

import { create } from "zustand";
import { Course, UserRole } from "@/lib/types";

interface AppState {
  role: UserRole;
  cart: Course[];
  setRole: (role: UserRole) => void;
  addToCart: (course: Course) => void;
}

export const useAppStore = create<AppState>((set) => ({
  role: "USER",
  cart: [],
  setRole: (role) => set({ role }),
  addToCart: (course) => set((state) => ({ cart: [...state.cart, course] }))
}));
