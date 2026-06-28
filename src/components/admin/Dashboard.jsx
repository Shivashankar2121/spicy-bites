// src/components/admin/Dashboard.jsx

import React from "react";
import {
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    id: 1,
    title: "Total Revenue",
    value: "₹2,45,780",
    change: "+18%",
    icon: DollarSign,
    bg: "bg-green-100",
    color: "text-green-600",
  },
  {
    id: 2,
    title: "Total Orders",
    value: "1,284",
    change: "+12%",
    icon: ShoppingBag,
    bg: "bg-blue-100",
    color: "text-blue-600",
  },
  {
    id: 3,
    title: "Products",
    value: "148",
    change: "+8%",
    icon: Package,
    bg: "bg-orange-100",
    color: "text-orange-600",
  },
  {
    id: 4,
    title: "Customers",
    value: "892",
    change: "+15%",
    icon: Users,
    bg: "bg-red-100",
    color: "text-red-600",
  },
];

const recentOrders = [
  {
    id: "#SB1001",
    customer: "Rahul Sharma",
    amount: "₹749",
    status: "Completed",
  },
  {
    id: "#SB1002",
    customer: "Priya Verma",
    amount: "₹499",
    status: "Preparing",
  },
  {
    id: "#SB1003",
    customer: "Arjun Patel",
    amount: "₹899",
    status: "Delivered",
  },
  {
    id: "#SB1004",
    customer: "Sneha Reddy",
    amount: "₹299",
    status: "Pending",
  },
];

const Dashboard = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome back! Here's an overview of your store.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.id}
              className="rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg}`}
                >
                  <Icon
                    size={28}
                    className={stat.color}
                  />
                </div>

                <span className="flex items-center gap-1 text-sm font-semibold text-green-600">
                  {stat.change}
                  <ArrowUpRight size={16} />
                </span>
              </div>

              <h2 className="mt-6 text-3xl font-bold text-gray-900">
                {stat.value}
              </h2>

              <p className="mt-2 text-gray-500">
                {stat.title}
              </p>
            </div>
          );
        })}
      </div>

      {/* Overview */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-3xl bg-white p-8 shadow-sm lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-900">
            Sales Overview
          </h2>

          <div className="mt-10 flex h-72 items-center justify-center rounded-2xl border-2 border-dashed border-gray-300">
            <div className="text-center">
              <TrendingUp
                size={60}
                className="mx-auto text-red-600"
              />

              <h3 className="mt-4 text-xl font-semibold text-gray-700">
                Sales Chart
              </h3>

              <p className="mt-2 text-gray-500">
                Integrate Chart.js or Recharts here.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900">
            Quick Stats
          </h2>

          <div className="mt-8 space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="text-orange-500" />
                <span>Pending Orders</span>
              </div>

              <span className="font-bold text-orange-600">
                18
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-green-500" />
                <span>Completed Orders</span>
              </div>

              <span className="font-bold text-green-600">
                1,266
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Package className="text-blue-500" />
                <span>Products</span>
              </div>

              <span className="font-bold text-blue-600">
                148
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Users className="text-red-500" />
                <span>Customers</span>
              </div>

              <span className="font-bold text-red-600">
                892
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="rounded-3xl bg-white p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            Recent Orders
          </h2>

          <button
            onClick={() =>
              console.log("View All Orders")
            }
            className="rounded-xl bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
          >
            View All
          </button>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-4">Order ID</th>
                <th className="pb-4">Customer</th>
                <th className="pb-4">Amount</th>
                <th className="pb-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b last:border-none"
                >
                  <td className="py-5 font-semibold">
                    {order.id}
                  </td>

                  <td>{order.customer}</td>

                  <td>{order.amount}</td>

                  <td>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-semibold ${
                        order.status === "Completed"
                          ? "bg-green-100 text-green-600"
                          : order.status === "Delivered"
                          ? "bg-blue-100 text-blue-600"
                          : order.status === "Preparing"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;