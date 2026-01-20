"use client";
import React, { useEffect, useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LineChart, Line, PieChart, Pie, Cell
} from "recharts";

const DashboardHome = () => {
  const [summary, setSummary] = useState({});
  const [monthlyData, setMonthlyData] = useState([]);
  const [orderStatus, setOrderStatus] = useState([]);

  const COLORS = ["#4ade80", "#facc15", "#f87171", "#60a5fa", "#a78bfa"];

  // Fetch summary cards
  useEffect(() => {
    fetch("https://pawmartserver-9xt3hde30-rising-star1.vercel.app/dashboard/summary")
      .then(res => res.json())
      .then(data => setSummary(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch monthly chart data
  useEffect(() => {
    fetch("https://pawmartserver-9xt3hde30-rising-star1.vercel.app/dashboard/monthly")
      .then(res => res.json())
      .then(data => setMonthlyData(data))
      .catch(err => console.error(err));
  }, []);

  // Fetch order status
  useEffect(() => {
    fetch("https://pawmartserver-9xt3hde30-rising-star1.vercel.app/dashboard/status")
      .then(res => res.json())
      .then(data => setOrderStatus(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <h1 className="text-4xl font-extrabold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600">
        Dashboard Charts
      </h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Pets" value={summary.totalPets || 0} color="from-pink-500 to-rose-500" icon="🐶" />
        <StatCard title="Orders" value={summary.orders || 0} color="from-blue-500 to-indigo-500" icon="📦" />
        <StatCard title="Products" value={summary.products || 0} color="from-green-500 to-emerald-500" icon="🛒" />
        <StatCard title="Users" value={summary.users || 0} color="from-purple-500 to-fuchsia-500" icon="👤" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Status</h2>
          <PieChart width={400} height={300}>
            <Pie
              data={orderStatus}
              cx="50%"
              cy="50%"
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {orderStatus.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>


    </div>
  );
};

// Gradient Card
const StatCard = ({ title, value, color, icon }) => (
  <div className={`bg-gradient-to-r ${color} text-white p-6 rounded-2xl shadow-lg transform transition hover:scale-105`}>
    <div className="flex items-center justify-between mb-2">
      <span className="text-3xl">{icon}</span>
      <p className="text-3xl font-bold">{value}</p>
    </div>
    <h3 className="text-lg font-medium">{title}</h3>
  </div>
);

export default DashboardHome;
