export type UserRole = "USER" | "ADMIN";
export type Level = "Beginner" | "Advanced";
export type PriceType = "Free" | "Paid";
export type OrderStatus = "Pending" | "Success" | "Failed";

export interface Instructor {
  id: string;
  name: string;
  bio: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  level: Level;
  category: string;
  thumbnail: string;
  instructor: string;
  curriculum: string[];
}

export interface Order {
  id: string;
  courseId: string;
  userId: string;
  status: OrderStatus;
  amount: number;
  createdAt: string;
}
