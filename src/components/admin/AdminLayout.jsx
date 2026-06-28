// src/components/admin/AdminLayout.jsx

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Menu,
  X,
  Bell,
  Search,
  LogOut,
} from "lucide-react";
import Logo from "../Logo";

const menus = [
  {
    name: "Dashboard",
    path: "/admin",
    icon: LayoutDashboard,
  },
  {
    name: "Products",
    path: "/admin/products",
    icon: Package,
  },
  {
    name: "Orders",
    path: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    name: "Users",
    path: "/admin/users",
    icon: Users,
  },
];

const AdminLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* ================= Mobile Overlay ================= */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      {/* ================= Sidebar ================= */}
      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-72 flex-col bg-gray-900 text-white transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-gray-800 px-6">
          <Logo />

          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden"
          >
            <X size={24} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 p-5">
          {menus.map((menu) => {
            const Icon = menu.icon;

            const active = location.pathname === menu.path;

            return (
              <Link
                key={menu.path}
                to={menu.path}
                className={`flex items-center gap-4 rounded-xl px-4 py-3 font-medium transition ${
                  active
                    ? "bg-red-600 text-white"
                    : "text-gray-300 hover:bg-gray-800 hover:text-white"
                }`}
              >
                <Icon size={20} />

                {menu.name}
              </Link>
            );
          })}
        </nav>

        {/* Logout */}
        <div className="border-t border-gray-800 p-5">
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold transition hover:bg-red-700">
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* ================= Content ================= */}
      <div className="flex flex-1 flex-col lg:ml-72">
        {/* Topbar */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b bg-white px-6 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-gray-100 lg:hidden"
            >
              <Menu size={24} />
            </button>

            <h1 className="text-2xl font-bold text-gray-900">
              Admin Dashboard
            </h1>
          </div>

          <div className="hidden w-96 items-center rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 md:flex">
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search..."
              className="ml-3 w-full bg-transparent outline-none"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative rounded-xl bg-gray-100 p-3 transition hover:bg-gray-200">
              <Bell size={20} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-600" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-lg font-bold text-white">
                A
              </div>

              <div className="hidden md:block">
                <h3 className="font-semibold text-gray-900">
                  Admin
                </h3>

                <p className="text-sm text-gray-500">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Section */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;