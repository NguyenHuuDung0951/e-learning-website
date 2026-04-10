"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const revenueByMonth = [
  { month: "Jan", revenue: 1200 },
  { month: "Feb", revenue: 1800 },
  { month: "Mar", revenue: 2400 },
  { month: "Apr", revenue: 1600 }
];

export function AdminChart() {
  return (
    <div className="card" style={{ height: 320 }}>
      <h3>Monthly Revenue</h3>
      <ResponsiveContainer width="100%" height="85%">
        <BarChart data={revenueByMonth}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="revenue" fill="#4f7cff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
