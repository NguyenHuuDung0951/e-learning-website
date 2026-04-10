import { Category, Course, Instructor, Order } from "@/lib/types";

export const categories: Category[] = [
  { id: "web", name: "Web" },
  { id: "mobile", name: "Mobile" },
  { id: "ai", name: "AI" }
];

export const instructors: Instructor[] = [
  { id: "i1", name: "Nguyen Minh", bio: "Senior Frontend Engineer" },
  { id: "i2", name: "Tran Hoa", bio: "AI Product Engineer" }
];

export const courses: Course[] = [
  {
    id: "c1",
    slug: "reactjs-fundamentals",
    title: "ReactJS Fundamentals",
    description: "Learn modern React from component basics to app architecture.",
    price: 0,
    level: "Beginner",
    category: "Web",
    thumbnail: "https://picsum.photos/seed/react/900/600",
    instructor: "Nguyen Minh",
    curriculum: ["JSX and Components", "State and Props", "Hooks", "Project"]
  },
  {
    id: "c2",
    slug: "nextjs-from-zero-to-hero",
    title: "Next.js Zero to Hero",
    description: "Master SSR, SSG, ISR, metadata and App Router with production patterns.",
    price: 59,
    level: "Advanced",
    category: "Web",
    thumbnail: "https://picsum.photos/seed/next/900/600",
    instructor: "Nguyen Minh",
    curriculum: ["Routing", "Server Components", "Server Actions", "Deployment"]
  },
  {
    id: "c3",
    slug: "ai-app-builder",
    title: "AI App Builder",
    description: "Build practical AI features for web products and automate workflows.",
    price: 79,
    level: "Advanced",
    category: "AI",
    thumbnail: "https://picsum.photos/seed/ai/900/600",
    instructor: "Tran Hoa",
    curriculum: ["Prompt Design", "RAG Basics", "Evaluation", "Optimization"]
  }
];

export const orders: Order[] = [
  { id: "o1", courseId: "c2", userId: "u1", status: "Success", amount: 59, createdAt: "2026-01-10" },
  { id: "o2", courseId: "c3", userId: "u1", status: "Pending", amount: 79, createdAt: "2026-02-12" },
  { id: "o3", courseId: "c2", userId: "u2", status: "Success", amount: 59, createdAt: "2026-03-01" }
];
