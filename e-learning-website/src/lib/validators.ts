import { z } from "zod";

export const profileSchema = z.object({
  fullName: z.string().min(2, "Name must have at least 2 characters"),
  avatarUrl: z.string().url("Avatar URL is invalid")
});

export const reviewSchema = z.object({
  courseId: z.string().min(1),
  content: z.string().min(10, "Review must be at least 10 characters")
});

export const updateCourseSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(3),
  price: z.number().min(0)
});
