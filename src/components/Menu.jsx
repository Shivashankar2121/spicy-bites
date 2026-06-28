// src/components/Menu.jsx

import React from "react";
import {
  Star,
  Heart,
  ShoppingCart,
  Flame,
} from "lucide-react";

const menuItems = [
  {
    id: 1,
    name: "Classic Chicken Burger",
    category: "Burger",
    price: 249,
    rating: 4.8,
    spicy: "Medium",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 499,
    rating: 4.9,
    spicy: "Hot",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600",
  },
  {
    id: 3,
    name: "Fried Chicken Bucket",
    category: "Chicken",
    price: 399,
    rating: 4.7,
    spicy: "Hot",
    image:
      "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=600",
  },
  {
    id: 4,
    name: "Club Sandwich",
    category: "Sandwich",
    price: 199,
    rating: 4.6,
    spicy: "Mild",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
  },
  {
    id: 5,
    name: "Chocolate Brownie",
    category: "Dessert",
    price: 179,
    rating: 4.9,
    spicy: "Sweet",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600",
  },
  {
    id: 6,
    name: "Cold Coffee",
    category: "Drink",
    price: 149,
    rating: 4.5,
    spicy: "Cold",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600",
  },
];

const Menu = () => {
  const handleAddToCart = (item) => {
    console.log("Add To Cart:", item);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            Our Menu
          </span>

          <h1 className="mt-5 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Delicious Food, Fresh Every Day
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Choose your favorite meals from our carefully crafted menu.
          </p>
        </div>

        {/* Category Filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[
            "All",
            "Burger",
            "Pizza",
            "Chicken",
            "Sandwich",
            "Dessert",
            "Drink",
          ].map((category) => (
            <button
              key={category}
              className="rounded-full border border-gray-200 bg-white px-5 py-2 font-medium transition hover:border-red-600 hover:bg-red-600 hover:text-white"
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {menuItems.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-64 w-full object-cover"
                />

                <button className="absolute right-4 top-4 rounded-full bg-white p-2 shadow transition hover:bg-red-600 hover:text-white">
                  <Heart size={18} />
                </button>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-600">
                    {item.category}
                  </span>

                  <div className="flex items-center gap-1 text-orange-500">
                    <Flame size={16} />
                    <span className="text-sm font-medium">
                      {item.spicy}
                    </span>
                  </div>
                </div>

                <h2 className="mt-4 text-2xl font-bold text-gray-900">
                  {item.name}
                </h2>

                <div className="mt-3 flex items-center gap-2">
                  <Star
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />

                  <span className="font-medium">{item.rating}</span>
                </div>

                <div className="mt-6 flex items-center justify-between">
                  <h3 className="text-3xl font-bold text-red-600">
                    ₹{item.price}
                  </h3>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                  >
                    <ShoppingCart size={18} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;