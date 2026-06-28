// src/components/Layout.jsx

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingCart,
  User,
  Phone,
  Package,
  Truck,
  LogOut,
} from "lucide-react";
import Logo from "./Logo";

const navigation = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Menu",
    path: "/menu",
  },
  {
    name: "Categories",
    path: "/categories",
  },
  {
    name: "Offers",
    path: "/offers",
  },
  {
    name: "Contact",
    path: "/contact",
  },
];

const Layout = ({ children }) => {
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [showUserMenu, setShowUserMenu] = useState(false);

const location = useLocation();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= Navbar ================= */}
      <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link to="/">
            <Logo />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`font-semibold transition ${
                  location.pathname === item.path
                    ? "text-red-600"
                    : "text-gray-700 hover:text-red-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              to="/login"
              className="rounded-xl border border-red-600 px-5 py-2 font-semibold text-red-600 transition hover:bg-red-600 hover:text-white"
            >
              Login
            </Link>

            <Link
              to="/signup"
              className="rounded-xl bg-red-600 px-5 py-2 font-semibold text-white transition hover:bg-red-700"
            >
              Sign Up
            </Link>

            <Link
              to="/cart"
              className="relative rounded-xl bg-red-100 p-3 text-red-600 transition hover:bg-red-600 hover:text-white"
            >
              <ShoppingCart size={22} />

              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                2
              </span>
            </Link>
{/* updated */}
           <div className="relative">
  <button
    onClick={() => setShowUserMenu(!showUserMenu)}
    className="rounded-xl bg-gray-900 p-3 text-white transition hover:bg-black"
  >
    <User size={22} />
  </button>

  {showUserMenu && (
    <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

      {/* User Info */}
      <div className="border-b bg-red-50 px-5 py-4">
        <h3 className="text-lg font-bold text-gray-900">
          Shivashankar
        </h3>

        <p className="text-sm text-gray-500">
          shivashankar@gmail.com
        </p>
      </div>

      {/* My Profile */}
      <Link
        to="/profile"
        onClick={() => setShowUserMenu(false)}
        className="flex items-center gap-3 px-5 py-4 transition hover:bg-red-50 hover:text-red-600"
      >
        <User size={20} />
        <span>My Profile</span>
      </Link>

      {/* Orders */}
      <Link
        to="/orders"
        onClick={() => setShowUserMenu(false)}
        className="flex items-center gap-3 px-5 py-4 transition hover:bg-red-50 hover:text-red-600"
      >
        <Package size={20} />
        <span>Your Orders</span>
      </Link>

      {/* Track Order */}
      <Link
        to="/order-tracking"
        onClick={() => setShowUserMenu(false)}
        className="flex items-center gap-3 px-5 py-4 transition hover:bg-red-50 hover:text-red-600"
      >
        <Truck size={20} />
        <span>Track Order</span>
      </Link>

      {/* Logout */}
      <button
        onClick={() => {
          console.log("Logout");
          setShowUserMenu(false);
        }}
       className="flex w-full items-center gap-3 px-5 py-4 text-left text-red-600 transition hover:bg-red-600 hover:text-white"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>

    </div>
  )}
</div>
 {/*  */}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg p-2 lg:hidden"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t bg-white lg:hidden">
            <div className="space-y-2 p-4">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block rounded-xl px-4 py-3 font-semibold ${
                    location.pathname === item.path
                      ? "bg-red-600 text-white"
                      : "hover:bg-red-50 hover:text-red-600"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            {/*  */}
              <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mb-3 block rounded-xl border border-red-600 px-4 py-3 text-center font-semibold text-red-600"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-xl bg-red-600 px-4 py-3 text-center font-semibold text-white"
                >
                  Sign Up
                </Link>
            {/*  */}
              <div className="border-t pt-4">
                <Link
                  to="/cart"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mb-3 flex items-center gap-3 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600"
                >
                  <ShoppingCart size={20} />
                  Cart
                </Link>
{/*  */}
   {/* User Section */}
<div className="mt-4 border-t pt-4">

  <div className="mb-4 rounded-xl bg-red-50 p-4">
    <h3 className="font-bold text-gray-900">
      Shivashankar
    </h3>

    <p className="text-sm text-gray-500">
      shivashankar@gmail.com
    </p>
  </div>

  <Link
    to="/profile"
    onClick={() => setMobileMenuOpen(false)}
    className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-50 hover:text-red-600"
  >
    <User size={20} />
    My Profile
  </Link>

  <Link
    to="/orders"
    onClick={() => setMobileMenuOpen(false)}
    className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-50 hover:text-red-600"
  >
    <Package size={20} />
    Your Orders
  </Link>

  <Link
    to="/order-tracking"
    onClick={() => setMobileMenuOpen(false)}
    className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-50 hover:text-red-600"
  >
    <Truck size={20} />
    Track Order
  </Link>

  <button
    onClick={() => {
      console.log("Logout");
      setMobileMenuOpen(false);
    }}
    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-red-600 transition hover:bg-red-600 hover:text-white"
  >
    <LogOut size={20} />
    Logout
  </button>

</div>
{/*  */}
              
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ================= Main Content ================= */}
      <main>{children}</main>

      {/* ================= Footer ================= */}
      <footer className="mt-16 bg-gray-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <Logo />

              <p className="mt-5 text-gray-400">
                Spicy Bites serves delicious food made with premium ingredients
                and delivers it fresh to your doorstep.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-5 text-xl font-bold">
                Quick Links
              </h3>

              <div className="space-y-3">
                {navigation.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="block text-gray-400 transition hover:text-red-500"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Account */}
            <div>
              <h3 className="mb-5 text-xl font-bold">
                Account
              </h3>

              <div className="space-y-3">
                <Link
                  to="/login"
                  className="block text-gray-400 hover:text-red-500"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="block text-gray-400 hover:text-red-500"
                >
                  Sign Up
                </Link>

                <Link
                  to="/cart"
                  className="block text-gray-400 hover:text-red-500"
                >
                  Cart
                </Link>

                <Link
                  to="/cart/checkout"
                  className="block text-gray-400 hover:text-red-500"
                >
                  Checkout
                </Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className="mb-5 text-xl font-bold">
                Contact
              </h3>

              <div className="space-y-4 text-gray-400">
                <p>Bengaluru, Karnataka</p>

                <p>hello@spicybites.com</p>

                <div className="flex items-center gap-2">
                  <Phone size={18} />
                  +91 98765 43210
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-800 pt-6 text-center text-gray-500">
            © {new Date().getFullYear()} Spicy Bites. All Rights Reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;