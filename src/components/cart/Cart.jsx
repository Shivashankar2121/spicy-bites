// src/components/Cart.jsx
import { Link } from "react-router-dom";
import React, { useMemo, useState } from "react";
import {
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";

const initialCart = [
  {
    id: 1,
    name: "Classic Chicken Burger",
    category: "Burger",
    price: 249,
    quantity: 2,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 499,
    quantity: 1,
  },
  {
    id: 3,
    name: "Cold Coffee",
    category: "Drink",
    price: 149,
    quantity: 2,
  },
];

const Cart = () => {
  const [cartItems, setCartItems] = useState(initialCart);

  const increaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    setCartItems(updatedCart);

    console.log("Cart:", updatedCart);
  };

  const decreaseQuantity = (id) => {
    const updatedCart = cartItems.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );

    setCartItems(updatedCart);

    console.log("Cart:", updatedCart);
  };

  const removeItem = (id) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);

    setCartItems(updatedCart);

    console.log("Cart:", updatedCart);
  };

  const { subtotal, deliveryFee, tax, total } = useMemo(() => {
    const subtotal = cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const deliveryFee = subtotal === 0 ? 0 : 49;

    const tax = Math.round(subtotal * 0.05);

    return {
      subtotal,
      deliveryFee,
      tax,
      total: subtotal + deliveryFee + tax,
    };
  }, [cartItems]);

  const handleCheckout = () => {
    console.log("Checkout:", cartItems);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            Shopping Cart
          </span>

          <h1 className="mt-5 text-4xl font-extrabold text-gray-900">
            Your Cart
          </h1>

          <p className="mt-3 text-gray-600">
            Review your selected meals before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white p-16 text-center shadow">
            <ShoppingBag
              size={70}
              className="mx-auto text-red-600"
            />

            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Your Cart is Empty
            </h2>

            <p className="mt-3 text-gray-600">
              Add your favorite food items to get started.
            </p>

            <button
              onClick={() => console.log("Browse Menu")}
              className="mt-8 rounded-xl bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Cart Items */}
            <div className="space-y-6 lg:col-span-2">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                    <div>
                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                        {item.category}
                      </span>

                      <h2 className="mt-3 text-2xl font-bold text-gray-900">
                        {item.name}
                      </h2>

                      <p className="mt-2 text-lg font-semibold text-red-600">
                        ₹{item.price}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-xl border">
                        <button
                          onClick={() =>
                            decreaseQuantity(item.id)
                          }
                          className="p-3 transition hover:bg-gray-100"
                        >
                          <Minus size={18} />
                        </button>

                        <span className="w-12 text-center font-bold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            increaseQuantity(item.id)
                          }
                          className="p-3 transition hover:bg-gray-100"
                        >
                          <Plus size={18} />
                        </button>
                      </div>

                      <button
                        onClick={() => removeItem(item.id)}
                        className="rounded-xl bg-red-100 p-3 text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="rounded-3xl bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="mt-8 space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>

                  <span className="font-semibold">
                    ₹{subtotal}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">
                    Delivery Fee
                  </span>

                  <span className="font-semibold">
                    ₹{deliveryFee}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>

                  <span className="font-semibold">₹{tax}</span>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold">
                    <span>Total</span>

                    <span className="text-red-600">
                      ₹{total}
                    </span>
                  </div>
                </div>
              </div>

           <Link
  to="/cart/checkout"
  onClick={handleCheckout}
  className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 py-4 font-semibold text-white transition hover:bg-red-700"
>
  <ShoppingCart size={20} />
  Proceed to Checkout
  <ArrowRight size={18} />
</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Cart;