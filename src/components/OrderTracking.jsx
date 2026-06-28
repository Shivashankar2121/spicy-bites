// src/components/OrderTracking.jsx

import React, { useState } from "react";
import "animate.css";
import {
  CheckCircle2,
  ChefHat,
  Bike,
  Home,
  MapPin,
  Receipt,
  CreditCard,
  XCircle,
  AlertTriangle,
} from "lucide-react";

const orderData = {
  id: "#SB100245",
  status: "Out for Delivery",
  estimatedTime: "20-25 mins",
  payment: "UPI",
  address: "123 MG Road, Bangalore, Karnataka",
  total: 947,
  items: [
    { id: 1, name: "Classic Chicken Burger", qty: 2, price: 249 },
    { id: 2, name: "French Fries",           qty: 1, price: 149 },
    { id: 3, name: "Cold Coffee",            qty: 2, price: 150 },
  ],
};

const trackingSteps = [
  { title: "Order Placed",    icon: CheckCircle2 },
  { title: "Preparing Food",  icon: ChefHat      },
  { title: "Out for Delivery",icon: Bike         },
  { title: "Delivered",       icon: Home         },
];

// Which step index is "active" based on status
const STATUS_STEP_MAP = {
  "Order Placed":     0,
  "Preparing Food":   1,
  "Out for Delivery": 2,
  "Delivered":        3,
};

// ── Confirmation Dialog ───────────────────────────────────────────────────────
const ConfirmDialog = ({ onConfirm, onCancel }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div className="animate__animated animate__zoomIn w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
      <div className="flex flex-col items-center text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-red-100">
          <AlertTriangle size={32} className="text-red-600" />
        </div>
        <h2 className="mt-5 text-xl font-bold text-gray-900">Cancel Order?</h2>
        <p className="mt-2 text-gray-500">
          Are you sure you want to cancel this order? This action cannot be undone.
        </p>
      </div>
      <div className="mt-8 flex gap-3">
        <button
          onClick={onCancel}
          className="flex-1 rounded-xl border border-gray-300 py-3 font-semibold text-gray-700 transition hover:bg-gray-100"
        >
          Keep Order
        </button>
        <button
          onClick={onConfirm}
          className="flex-1 rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Yes, Cancel
        </button>
      </div>
    </div>
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────
const OrderTracking = () => {
  const activeStep   = STATUS_STEP_MAP[orderData.status] ?? 0;
  const [cancelled,  setCancelled]  = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  const handleCancelConfirm = () => {
    setShowDialog(false);
    setCancelled(true);
    console.log("[OrderTracking] Order cancelled:", orderData.id);
  };

  // Determine step state
  const getStepState = (index) => {
    if (cancelled) return index === 0 ? "completed" : "cancelled";
    if (index < activeStep)  return "completed";
    if (index === activeStep) return "active";
    return "pending";
  };

  // Circle styles per state
  const circleClass = (state) => {
    switch (state) {
      case "completed": return "bg-green-500 text-white";
      case "active":    return "bg-red-600 text-white ring-4 ring-red-100";
      case "cancelled": return "bg-gray-200 text-gray-400";
      case "pending":   return "bg-gray-200 text-gray-400";
    }
  };

  // Connector line color between step[i] and step[i+1]
  const lineClass = (index) => {
    if (cancelled) return "bg-gray-200";
    if (index < activeStep) return "bg-green-500";
    return "bg-gray-200";
  };

  const canCancel = !cancelled && activeStep < 3;

  return (
    <section className="min-h-screen bg-gray-50 py-10">
      {showDialog && (
        <ConfirmDialog
          onConfirm={handleCancelConfirm}
          onCancel={() => setShowDialog(false)}
        />
      )}

      <div className="mx-auto max-w-6xl px-5">
        <div className="animate__animated animate__fadeIn rounded-3xl bg-white p-8 shadow-lg">

          {/* ── Header ── */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold">Track Order</h1>
              <p className="mt-2 text-gray-500">Order ID : {orderData.id}</p>
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              {/* Status badge */}
              <div
                className={`rounded-2xl px-6 py-4 ${
                  cancelled ? "bg-gray-100" : "bg-red-100"
                }`}
              >
                <h2
                  className={`font-semibold ${
                    cancelled ? "text-gray-500" : "text-red-600"
                  }`}
                >
                  {cancelled ? "Order Cancelled" : orderData.status}
                </h2>
                {!cancelled && (
                  <p className="mt-1 text-sm text-gray-600">
                    ETA : {orderData.estimatedTime}
                  </p>
                )}
              </div>

              {/* Cancel button */}
              {canCancel && (
                <button
                  onClick={() => setShowDialog(true)}
                  className="flex items-center gap-2 rounded-2xl border border-red-300 px-5 py-4 font-semibold text-red-600 transition hover:bg-red-50"
                >
                  <XCircle size={18} />
                  Cancel Order
                </button>
              )}
            </div>
          </div>

          {/* ── Timeline ── */}
          <div className="mt-12">
            <div className="flex items-start">
              {trackingSteps.map((step, index) => {
                const Icon  = step.icon;
                const state = getStepState(index);
                const isLast = index === trackingSteps.length - 1;

                return (
                  <React.Fragment key={index}>
                    {/* Step */}
                    <div className="flex flex-1 flex-col items-center">
                      <div
                        className={`flex h-16 w-16 items-center justify-center rounded-full transition-all duration-500 ${circleClass(state)}`}
                      >
                        {state === "cancelled" && index > 0 ? (
                          <XCircle size={28} />
                        ) : (
                          <Icon size={28} />
                        )}
                      </div>
                      <h3
                        className={`mt-4 text-center text-sm font-semibold ${
                          state === "cancelled" && index > 0
                            ? "text-gray-400 line-through"
                            : state === "completed" || state === "active"
                            ? "text-gray-900"
                            : "text-gray-400"
                        }`}
                      >
                        {step.title}
                      </h3>
                      {/* Status label under active step */}
                      {state === "active" && !cancelled && (
                        <span className="mt-1 rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                          In Progress
                        </span>
                      )}
                      {state === "completed" && !cancelled && (
                        <span className="mt-1 text-xs font-medium text-green-500">Done</span>
                      )}
                    </div>

                    {/* Connector line */}
                    {!isLast && (
                      <div className="mt-7 h-1 flex-1 self-start rounded-full transition-all duration-500">
                        <div className={`h-full w-full rounded-full transition-all duration-500 ${lineClass(index)}`} />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* ── Cancelled Banner ── */}
          {cancelled && (
            <div className="animate__animated animate__fadeIn mt-8 flex items-center gap-4 rounded-2xl border border-red-200 bg-red-50 p-5">
              <XCircle size={28} className="shrink-0 text-red-500" />
              <div>
                <h3 className="font-bold text-red-700">Order Cancelled</h3>
                <p className="text-sm text-red-500">
                  Your order {orderData.id} has been cancelled. Refund (if any) will be processed in 3-5 business days.
                </p>
              </div>
            </div>
          )}

          {/* ── Content ── */}
          <div className="mt-12 grid gap-8 lg:grid-cols-2">

            {/* Ordered Items */}
            <div className="rounded-2xl border p-6">
              <div className="mb-5 flex items-center gap-3">
                <Receipt className="text-red-600" />
                <h2 className="text-xl font-bold">Ordered Items</h2>
              </div>
              <div className="space-y-5">
                {orderData.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-4"
                  >
                    <div>
                      <h3 className={`font-semibold ${cancelled ? "text-gray-400 line-through" : ""}`}>
                        {item.name}
                      </h3>
                      <p className="text-gray-500">Qty : {item.qty}</p>
                    </div>
                    <p className={`font-bold ${cancelled ? "text-gray-400" : "text-red-600"}`}>
                      ₹{item.price}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery & Payment */}
            <div className="space-y-6">
              <div className="rounded-2xl border p-6">
                <div className="mb-4 flex items-center gap-3">
                  <MapPin className="text-red-600" />
                  <h2 className="text-xl font-bold">Delivery Address</h2>
                </div>
                <p className="text-gray-600">{orderData.address}</p>
              </div>

              <div className="rounded-2xl border p-6">
                <div className="mb-4 flex items-center gap-3">
                  <CreditCard className="text-red-600" />
                  <h2 className="text-xl font-bold">Payment</h2>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Method</span>
                  <span className="font-semibold">{orderData.payment}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-gray-600">Total Paid</span>
                  <span className={`text-2xl font-bold ${cancelled ? "text-gray-400 line-through" : "text-red-600"}`}>
                    ₹{orderData.total}
                  </span>
                </div>
                {cancelled && (
                  <p className="mt-3 text-sm font-medium text-green-600">
                    ✓ Refund of ₹{orderData.total} initiated
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderTracking;
