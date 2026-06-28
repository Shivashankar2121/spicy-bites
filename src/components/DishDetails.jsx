// src/components/DishDetails.jsx

import React, { useState } from "react";
import {
  Star,
  Flame,
  Minus,
  Plus,
  ShoppingCart,
  Heart,
  Truck,
  ShieldCheck,
  Clock3,
} from "lucide-react";

const dish = {
  id: 1,
  name: "Classic Chicken Burger",
  category: "Burger",
  price: 249,
  rating: 4.8,
  reviews: 268,
  spicyLevel: "Medium",
  description:
    "A juicy grilled chicken patty layered with fresh lettuce, tomatoes, cheddar cheese, caramelized onions, and our signature spicy sauce served in a toasted brioche bun.",
  ingredients: [
    "Grilled Chicken",
    "Cheddar Cheese",
    "Fresh Lettuce",
    "Tomato",
    "Onion",
    "Spicy Sauce",
  ],
};

const DishDetails = () => {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleAddToCart = () => {
    console.log({
      dish,
      quantity,
      total: dish.price * quantity,
    });
  };

  const handleWishlist = () => {
    console.log("Wishlist:", dish);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Image */}
          <div>
            <div className="overflow-hidden rounded-3xl bg-white shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900"
                alt={dish.name}
                className="h-[500px] w-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div>
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
              {dish.category}
            </span>

            <h1 className="mt-5 text-5xl font-extrabold text-gray-900">
              {dish.name}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2">
                <Star
                  size={20}
                  className="fill-yellow-400 text-yellow-400"
                />

                <span className="font-semibold">
                  {dish.rating}
                </span>

                <span className="text-gray-500">
                  ({dish.reviews} Reviews)
                </span>
              </div>

              <div className="flex items-center gap-2 text-orange-500">
                <Flame size={18} />
                {dish.spicyLevel}
              </div>
            </div>

            <h2 className="mt-8 text-4xl font-bold text-red-600">
              ₹{dish.price}
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              {dish.description}
            </p>

            {/* Ingredients */}
            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900">
                Ingredients
              </h3>

              <div className="mt-4 flex flex-wrap gap-3">
                {dish.ingredients.map((ingredient) => (
                  <span
                    key={ingredient}
                    className="rounded-full bg-gray-100 px-4 py-2 font-medium text-gray-700"
                  >
                    {ingredient}
                  </span>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <div className="flex items-center rounded-xl border">
                <button
                  onClick={decreaseQuantity}
                  className="p-4 hover:bg-gray-100"
                >
                  <Minus size={18} />
                </button>

                <span className="w-14 text-center text-lg font-bold">
                  {quantity}
                </span>

                <button
                  onClick={increaseQuantity}
                  className="p-4 hover:bg-gray-100"
                >
                  <Plus size={18} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700"
              >
                <ShoppingCart size={20} />
                Add To Cart
              </button>

              <button
                onClick={handleWishlist}
                className="rounded-xl border border-gray-300 p-4 transition hover:border-red-600 hover:text-red-600"
              >
                <Heart size={20} />
              </button>
            </div>

            {/* Features */}
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
                <Truck className="mx-auto text-red-600" size={28} />

                <h4 className="mt-3 font-bold">
                  Fast Delivery
                </h4>

                <p className="mt-2 text-sm text-gray-600">
                  30 Minutes
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
                <ShieldCheck
                  className="mx-auto text-red-600"
                  size={28}
                />

                <h4 className="mt-3 font-bold">
                  Premium Quality
                </h4>

                <p className="mt-2 text-sm text-gray-600">
                  Fresh Ingredients
                </p>
              </div>

              <div className="rounded-2xl bg-white p-5 text-center shadow-sm">
                <Clock3
                  className="mx-auto text-red-600"
                  size={28}
                />

                <h4 className="mt-3 font-bold">
                  Ready Fast
                </h4>

                <p className="mt-2 text-sm text-gray-600">
                  Prepared Fresh
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DishDetails;