// src/components/Home.jsx

import React from "react";
import {
  ArrowRight,
  ShoppingCart,
  Star,
  Truck,
  ShieldCheck,
  Clock3,
  Pizza,
  Beef,
  Drumstick,
  IceCreamCone,
} from "lucide-react";

const featuredItems = [
  {
    id: 1,
    name: "Chicken Burger",
    category: "Burger",
    price: "₹249",
    rating: 4.8,
    icon: Beef,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: "₹499",
    rating: 4.9,
    icon: Pizza,
  },
  {
    id: 3,
    name: "Fried Chicken",
    category: "Chicken",
    price: "₹349",
    rating: 4.7,
    icon: Drumstick,
  },
  {
    id: 4,
    name: "Chocolate Dessert",
    category: "Dessert",
    price: "₹199",
    rating: 4.9,
    icon: IceCreamCone,
  },
];

const features = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Hot & fresh food delivered to your doorstep.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Food",
    description: "Prepared with premium ingredients every day.",
  },
  {
    icon: Clock3,
    title: "Quick Service",
    description: "Fresh meals ready in just a few minutes.",
  },
];

const Home = () => {
  const handleOrderNow = () => {
    console.log("Order Now Clicked");
  };

  const handleExploreMenu = () => {
    console.log("Explore Menu Clicked");
  };

  const handleAddToCart = (item) => {
    console.log("Add To Cart:", item);
  };

  return (
    <div className="bg-gray-50">
      {/* ================= Hero ================= */}
      <section className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500">
        <div className="mx-auto flex max-w-7xl flex-col items-center px-4 py-20 text-center text-white sm:px-6 lg:px-8">
          <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
            🔥 Fresh • Hot • Delicious
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">
            Taste The Fire
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-red-100">
            Experience premium burgers, pizzas, chicken, desserts, and drinks
            crafted with fresh ingredients and delivered hot to your doorstep.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button
              onClick={handleOrderNow}
              className="flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-red-600 transition hover:bg-gray-100"
            >
              <ShoppingCart size={20} />
              Order Now
            </button>

            <button
              onClick={handleExploreMenu}
              className="flex items-center gap-2 rounded-xl border border-white px-8 py-4 font-semibold transition hover:bg-white hover:text-red-600"
            >
              Explore Menu
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* ================= Features ================= */}
      <section className="py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:grid-cols-2 lg:grid-cols-3 sm:px-6 lg:px-8">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl bg-white p-8 text-center shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                  <Icon size={32} />
                </div>

                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ================= Featured Menu ================= */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
              Featured Menu
            </span>

            <h2 className="mt-5 text-4xl font-extrabold text-gray-900">
              Customer Favorites
            </h2>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-red-100 text-red-600">
                    <Icon size={52} />
                  </div>

                  <span className="mt-6 inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                    {item.category}
                  </span>

                  <h3 className="mt-4 text-2xl font-bold text-gray-900">
                    {item.name}
                  </h3>

                  <div className="mt-3 flex items-center gap-2">
                    <Star
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />

                    <span className="font-medium">{item.rating}</span>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-3xl font-bold text-red-600">
                      {item.price}
                    </span>

                    <button
                      onClick={() => handleAddToCart(item)}
                      className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                    >
                      Add
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-red-600 p-12 text-center text-white">
            <h2 className="text-4xl font-extrabold">
              Ready To Enjoy Your Favorite Food?
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-red-100">
              Order today and experience premium taste with lightning-fast
              delivery only at Spicy Bites.
            </p>

            <button
              onClick={handleOrderNow}
              className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-red-600 transition hover:bg-gray-100"
            >
              Order Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;