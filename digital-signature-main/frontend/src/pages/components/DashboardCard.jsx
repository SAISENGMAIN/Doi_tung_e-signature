// components/DashboardCard.jsx
import React from "react";

export default function DashboardCard({ title, count, icon: Icon }) {
  return (
    <div className="flex flex-col items-center justify-center w-32 h-32 bg-white rounded-xl shadow hover:shadow-md transition">
      {Icon && <Icon className="w-6 h-6 text-blue-600 mb-2" />}
      <p className="text-sm font-medium text-gray-600">{title}</p>
      <p className="text-2xl font-bold text-blue-600">{count}</p>
    </div>
  );
}
