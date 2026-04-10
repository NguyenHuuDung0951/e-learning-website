"use server";

import { revalidatePath } from "next/cache";
import { orders } from "@/lib/mock-data";
import { profileSchema, reviewSchema, updateCourseSchema } from "@/lib/validators";

export async function createOrder(courseId: string, userId: string) {
  const orderId = `o${orders.length + 1}`;
  orders.push({
    id: orderId,
    courseId,
    userId,
    status: "Pending",
    amount: 49,
    createdAt: new Date().toISOString().slice(0, 10)
  });
  revalidatePath("/dashboard");
  return { ok: true, message: "Order created", orderId };
}

export async function updateCourse(input: { id: string; title: string; price: number }) {
  const parsed = updateCourseSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input" };
  return { ok: true, message: "Course updated" };
}

export async function deleteUser(userId: string) {
  if (!userId) return { ok: false, message: "User id is required" };
  return { ok: true, message: `User ${userId} deleted` };
}

export async function submitReview(input: { courseId: string; content: string }) {
  const parsed = reviewSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid review" };
  return { ok: true, message: "Review submitted" };
}

export async function updateProfile(input: { fullName: string; avatarUrl: string }) {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid profile" };
  return { ok: true, message: "Profile updated" };
}
