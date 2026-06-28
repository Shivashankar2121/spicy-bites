// src/components/Categories.jsx

import React from "react";
import {
  Pizza,
  Beef,
  Drumstick,
  Sandwich,
  IceCreamCone,
  Coffee,
  CupSoda,
  Cookie,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Pizza",
    icon: Pizza,
    items: "24 Items",
    color: "bg-red-100 text-red-600",
  },
  {
    id: 2,
    name: "Burgers",
    icon: Beef,
    items: "18 Items",
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 3,
    name: "Chicken",
    icon: Drumstick,
    items: "20 Items",
    color: "bg-yellow-100 text-yellow-600",
  },
  {
    id: 4,
    name: "Sandwich",
    icon: Sandwich,
    items: "15 Items",
    color: "bg-green-100 text-green-600",
  },
  {
    id: 5,
    name: "Desserts",
    icon: IceCreamCone,
    items: "12 Items",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 6,
    name: "Coffee",
    icon: Coffee,
    items: "10 Items",
    color: "bg-amber-100 text-amber-700",
  },
  {
    id: 7,
    name: "Drinks",
    icon: CupSoda,
    items: "16 Items",
    color: "bg-sky-100 text-sky-600",
  },
  {
    id: 8,
    name: "Snacks",
    icon: Cookie,
    items: "14 Items",
    color: "bg-violet-100 text-violet-600",
  },
];

const Categories = () => {
  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
          <div>
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
              Food Categories
            </span>

            <h2 className="mt-4 text-4xl font-extrabold text-gray-900">
              Browse By Category
            </h2>

            <p className="mt-3 max-w-2xl text-gray-600">
              Discover delicious meals from our wide range of food categories.
              Fresh ingredients, premium taste, and quick delivery.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-xl bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700">
            View All
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.id}
                className="group cursor-pointer rounded-3xl bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div
                  className={`inline-flex rounded-2xl p-4 ${category.color}`}
                >
                  <Icon size={34} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-gray-900 transition group-hover:text-red-600">
                  {category.name}
                </h3>

                <p className="mt-2 text-gray-500">
                  {category.items}
                </p>

                <div className="mt-6 flex items-center gap-2 font-semibold text-red-600 opacity-0 transition group-hover:opacity-100">
                  Explore
                  <ArrowRight size={18} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;