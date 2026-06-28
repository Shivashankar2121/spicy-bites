// src/components/Checkout.jsx

import React, { useMemo, useState } from "react";
import {
  User,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Banknote,
  Wallet,
  ShoppingBag,
  CheckCircle2,
} from "lucide-react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  paymentMethod: "cod",
};

const cartItems = [
  {
    id: 1,
    name: "Classic Chicken Burger",
    quantity: 2,
    price: 249,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    quantity: 1,
    price: 499,
  },
];

const Checkout = () => {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const orderSummary = useMemo(() => {
    const subtotal = cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

    const deliveryFee = 49;
    const tax = Math.round(subtotal * 0.05);

    return {
      subtotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax,
    };
  }, []);

  const handleChange = ({ target }) => {
    const { name, value } = target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = "Pincode is required.";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode.";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      return;
    }

    console.log({
      customer: formData,
      cart: cartItems,
      orderSummary,
    });

    setFormData(initialForm);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            Checkout
          </span>

          <h1 className="mt-5 text-4xl font-extrabold text-gray-900">
            Complete Your Order
          </h1>

          <p className="mt-3 text-gray-600">
            Fill in your details and place your order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-10 lg:grid-cols-3"
        >
          {/* Customer Details */}
          <div className="space-y-6 lg:col-span-2 rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold">Delivery Details</h2>

            <div className="grid gap-5 md:grid-cols-2">
              <Input
                icon={User}
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                error={errors.fullName}
              />

              <Input
                icon={Mail}
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
              />

              <Input
                icon={Phone}
                label="Phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                error={errors.phone}
              />

              <Input
                icon={MapPin}
                label="City"
                name="city"
                value={formData.city}
                onChange={handleChange}
                error={errors.city}
              />

              <div className="md:col-span-2">
                <Input
                  icon={MapPin}
                  label="Address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  error={errors.address}
                />
              </div>

              <Input
                icon={MapPin}
                label="Pincode"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                error={errors.pincode}
              />
            </div>

            <div>
              <h3 className="mb-4 text-xl font-bold">
                Payment Method
              </h3>

              <div className="grid gap-4 md:grid-cols-3">
                <PaymentOption
                  icon={Banknote}
                  title="Cash on Delivery"
                  value="cod"
                  formData={formData}
                  onChange={handleChange}
                />

                <PaymentOption
                  icon={CreditCard}
                  title="Card"
                  value="card"
                  formData={formData}
                  onChange={handleChange}
                />

                <PaymentOption
                  icon={Wallet}
                  title="UPI"
                  value="upi"
                  formData={formData}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between"
                >
                  <div>
                    <p className="font-semibold">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 border-t pt-6">
              <Summary label="Subtotal" value={orderSummary.subtotal} />
              <Summary
                label="Delivery"
                value={orderSummary.deliveryFee}
              />
              <Summary label="Tax" value={orderSummary.tax} />

              <div className="flex justify-between border-t pt-4 text-xl font-bold">
                <span>Total</span>
                <span className="text-red-600">
                  ₹{orderSummary.total}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-4 font-semibold text-white transition hover:bg-red-700"
            >
              <ShoppingBag size={20} />
              Place Order
            </button>

            <div className="mt-6 flex items-center justify-center gap-2 text-green-600">
              <CheckCircle2 size={18} />
              Secure Checkout
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};

const Input = ({
  icon: Icon,
  label,
  name,
  value,
  onChange,
  error,
}) => (
  <div>
    <label className="mb-2 block font-medium">{label}</label>

    <div className="flex items-center rounded-xl border border-gray-300 px-4 focus-within:border-red-600">
      <Icon size={18} className="text-gray-400" />

      <input
        name={name}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-3 outline-none"
      />
    </div>

    {error && (
      <p className="mt-1 text-sm text-red-600">
        {error}
      </p>
    )}
  </div>
);

const PaymentOption = ({
  icon: Icon,
  title,
  value,
  formData,
  onChange,
}) => (
  <label
    className={`cursor-pointer rounded-2xl border p-5 transition ${
      formData.paymentMethod === value
        ? "border-red-600 bg-red-50"
        : "border-gray-200"
    }`}
  >
    <input
      type="radio"
      name="paymentMethod"
      value={value}
      checked={formData.paymentMethod === value}
      onChange={onChange}
      className="hidden"
    />

    <Icon className="text-red-600" />

    <p className="mt-3 font-semibold">{title}</p>
  </label>
);

const Summary = ({ label, value }) => (
  <div className="flex justify-between">
    <span className="text-gray-600">{label}</span>
    <span className="font-semibold">₹{value}</span>
  </div>
);

export default Checkout;