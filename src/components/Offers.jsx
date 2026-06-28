// src/components/Offers.jsx

import React from "react";
import {
  BadgePercent,
  ShoppingBag,
  ArrowRight,
  Clock,
} from "lucide-react";

const offers = [
  {
    id: 1,
    title: "50% OFF",
    subtitle: "On All Burgers",
    description:
      "Enjoy our juicy premium burgers at half price for a limited time.",
    coupon: "BURGER50",
    valid: "Today Only",
    bg: "from-red-600 to-orange-500",
  },
  {
    id: 2,
    title: "Buy 1 Get 1",
    subtitle: "Large Pizza",
    description:
      "Order one large pizza and get another absolutely free.",
    coupon: "PIZZA1GET1",
    valid: "Weekend Special",
    bg: "from-orange-500 to-yellow-500",
  },
  {
    id: 3,
    title: "Free Delivery",
    subtitle: "Orders Above ₹499",
    description:
      "Get free doorstep delivery on qualifying orders.",
    coupon: "FREEDEL",
    valid: "Everyday",
    bg: "from-red-700 to-red-500",
  },
  {
    id: 4,
    title: "30% OFF",
    subtitle: "Chicken Bucket",
    description:
      "Perfect family meal with crispy chicken at a discounted price.",
    coupon: "CHICK30",
    valid: "Limited Time",
    bg: "from-yellow-500 to-orange-500",
  },
];

const Offers = () => {
  const handleClaimOffer = (offer) => {
    console.log("Offer Claimed:", offer);
  };

  return (
    <section className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center">
          <span className="rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-600">
            Special Offers
          </span>

          <h1 className="mt-5 text-4xl font-extrabold text-gray-900 md:text-5xl">
            Delicious Deals Just For You
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Save more on your favorite meals with our exclusive limited-time
            offers.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className={`rounded-3xl bg-gradient-to-r ${offer.bg} p-8 text-white shadow-xl`}
            >
              <div className="flex items-center justify-between">
                <BadgePercent size={42} />

                <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold backdrop-blur">
                  {offer.valid}
                </span>
              </div>

              <h2 className="mt-8 text-5xl font-extrabold">
                {offer.title}
              </h2>

              <h3 className="mt-2 text-2xl font-semibold">
                {offer.subtitle}
              </h3>

              <p className="mt-4 max-w-md text-white/90">
                {offer.description}
              </p>

              <div className="mt-6 flex items-center gap-2">
                <Clock size={18} />
                <span>{offer.valid}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-wider">
                    Coupon Code
                  </p>

                  <div className="mt-2 rounded-xl border border-dashed border-white bg-white/10 px-5 py-3 text-xl font-bold tracking-widest">
                    {offer.coupon}
                  </div>
                </div>

                <button
                  onClick={() => handleClaimOffer(offer)}
                  className="flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-red-600 transition hover:scale-105"
                >
                  <ShoppingBag size={18} />
                  Claim Offer
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 rounded-3xl bg-red-600 p-10 text-center text-white shadow-xl">
          <h2 className="text-4xl font-bold">
            Hungry? Order Now & Save More!
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-red-100">
            Discover amazing food deals every day only at Spicy Bites.
          </p>

          <button
            onClick={() => console.log("Browse Menu")}
            className="mt-8 rounded-xl bg-white px-8 py-4 font-semibold text-red-600 transition hover:bg-gray-100"
          >
            Browse Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default Offers;