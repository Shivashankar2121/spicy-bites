// src/App.jsx

import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

// User Components
import Layout from "./components/Layout";
import Home from "./components/Home";
import Menu from "./components/Menu";
import Categories from "./components/Categories";
import Offers from "./components/Offers";
import Contact from "./components/Contact";
import Cart from "./components/cart/Cart";
import DishDetails from "./components/DishDetails";
import Checkout from "./components/cart/Checkout";
import Login from "./components/Login";
import Signup from "./components/Signup";
import OrderTracking from "./components/OrderTracking";

// Admin Components
import AdminLayout from "./components/admin/AdminLayout";
import Dashboard from "./components/admin/Dashboard";
import Products from "./components/admin/Products";
import Orders from "./components/admin/Orders";
import Users from "./components/admin/Users";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= Public Routes ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ================= Website Routes ================= */}
        <Route
          path="/"
          element={
            <Layout>
              <Home />
            </Layout>
          }
        />

        <Route
          path="/menu"
          element={
            <Layout>
              <Menu />
            </Layout>
          }
        />

        <Route
          path="/menu/id"
          element={
            <Layout>
              <DishDetails />
            </Layout>
          }
        />

        <Route
          path="/categories"
          element={
            <Layout>
              <Categories />
            </Layout>
          }
        />

        <Route
          path="/offers"
          element={
            <Layout>
              <Offers />
            </Layout>
          }
        />

        <Route
          path="/contact"
          element={
            <Layout>
              <Contact />
            </Layout>
          }
        />

        <Route
          path="/cart"
          element={
            <Layout>
              <Cart />
            </Layout>
          }
        />

        <Route
          path="/cart/checkout"
          element={
            <Layout>
              <Checkout />
            </Layout>
          }
        />

        {/* ================= Admin Routes ================= */}

        <Route
          path="/admin"
          element={
            <AdminLayout>
              <Dashboard />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/products"
          element={
            <AdminLayout>
              <Products />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/orders"
          element={
            <AdminLayout>
              <Orders />
            </AdminLayout>
          }
        />

        <Route
          path="/admin/users"
          element={
            <AdminLayout>
              <Users />
            </AdminLayout>
          }
        />
        <Route
            path="/order-tracking"
            element={
              <Layout>
                <OrderTracking />
              </Layout>
            }
          />
      </Routes>
    </BrowserRouter>
  );
};

export default App;