// src/components/admin/Orders.jsx

import React, { useMemo, useState } from "react";
import {
  Search,
  Eye,
  CheckCircle2,
  Clock3,
  Truck,
  XCircle,
  ShoppingBag,
} from "lucide-react";

const initialOrders = [
  {
    id: "#SB1001",
    customer: "Rahul Sharma",
    items: 3,
    amount: 749,
    payment: "UPI",
    status: "Completed",
    date: "28 Jun 2026",
  },
  {
    id: "#SB1002",
    customer: "Priya Verma",
    items: 2,
    amount: 499,
    payment: "COD",
    status: "Preparing",
    date: "28 Jun 2026",
  },
  {
    id: "#SB1003",
    customer: "Arjun Patel",
    items: 5,
    amount: 1249,
    payment: "Card",
    status: "Delivered",
    date: "27 Jun 2026",
  },
  {
    id: "#SB1004",
    customer: "Sneha Reddy",
    items: 1,
    amount: 299,
    payment: "UPI",
    status: "Cancelled",
    date: "27 Jun 2026",
  },
  {
    id: "#SB1005",
    customer: "Kiran Kumar",
    items: 4,
    amount: 899,
    payment: "COD",
    status: "Preparing",
    date: "26 Jun 2026",
  },
];

const Orders = () => {
  const [orders] = useState(initialOrders);
  const [search, setSearch] = useState("");

  const filteredOrders = useMemo(() => {
    return orders.filter(
      (order) =>
        order.id.toLowerCase().includes(search.toLowerCase()) ||
        order.customer.toLowerCase().includes(search.toLowerCase())
    );
  }, [orders, search]);

  const handleView = (order) => {
    console.log("View Order:", order);
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-600";

      case "Delivered":
        return "bg-blue-100 text-blue-600";

      case "Preparing":
        return "bg-yellow-100 text-yellow-600";

      case "Cancelled":
        return "bg-red-100 text-red-600";

      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "Completed":
        return <CheckCircle2 size={16} />;

      case "Delivered":
        return <Truck size={16} />;

      case "Preparing":
        return <Clock3 size={16} />;

      case "Cancelled":
        return <XCircle size={16} />;

      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Orders
        </h1>

        <p className="mt-2 text-gray-600">
          Manage customer orders.
        </p>
      </div>

      {/* Search */}
      <div className="rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center rounded-xl border border-gray-300 px-4">
          <Search
            size={20}
            className="text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by Order ID or Customer..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full px-3 py-4 outline-none"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto rounded-3xl bg-white shadow-sm">
        <table className="min-w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">
                Order ID
              </th>
              <th className="px-6 py-4 text-left">
                Customer
              </th>
              <th className="px-6 py-4 text-left">
                Items
              </th>
              <th className="px-6 py-4 text-left">
                Amount
              </th>
              <th className="px-6 py-4 text-left">
                Payment
              </th>
              <th className="px-6 py-4 text-left">
                Status
              </th>
              <th className="px-6 py-4 text-left">
                Date
              </th>
              <th className="px-6 py-4 text-center">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td
                  colSpan="8"
                  className="py-16 text-center"
                >
                  <ShoppingBag
                    size={60}
                    className="mx-auto text-gray-300"
                  />

                  <p className="mt-4 text-lg text-gray-500">
                    No orders found.
                  </p>
                </td>
              </tr>
            ) : (
              filteredOrders.map((order) => (
                <tr
                  key={order.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-6 py-5 font-semibold">
                    {order.id}
                  </td>

                  <td className="px-6 py-5">
                    {order.customer}
                  </td>

                  <td className="px-6 py-5">
                    {order.items}
                  </td>

                  <td className="px-6 py-5 font-semibold text-red-600">
                    ₹{order.amount}
                  </td>

                  <td className="px-6 py-5">
                    {order.payment}
                  </td>

                  <td className="px-6 py-5">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${getStatusStyle(
                        order.status
                      )}`}
                    >
                      {getStatusIcon(order.status)}
                      {order.status}
                    </span>
                  </td>

                  <td className="px-6 py-5">
                    {order.date}
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex justify-center">
                      <button
                        onClick={() =>
                          handleView(order)
                        }
                        className="rounded-lg bg-blue-100 p-2 text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;