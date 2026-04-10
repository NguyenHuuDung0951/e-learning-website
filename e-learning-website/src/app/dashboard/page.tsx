"use client";

import { orders } from "@/lib/mock-data";
import { AdminChart } from "@/features/dashboard/components/admin-chart";

export default function DashboardPage() {
  return (
    <main className="container grid">
      <h1>Admin Dashboard</h1>
      <div className="card">Total Orders: {orders.length}</div>
      <AdminChart />
    </main>
  );
}
