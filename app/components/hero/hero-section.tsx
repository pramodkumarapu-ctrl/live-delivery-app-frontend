
"use client";

import Image from "next/image";
import Link from "next/link";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
  <section className="relative w-full h-[100vh] overflow-hidden">
  {/* Background Image */}
  <Image
    src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2400"
    alt="Food Delivery"
    fill
    priority
    className="object-cover"
  />

  {/* Dark Gradient Overlay */}
  <div
    className="
      absolute inset-0
      bg-black/55
      backdrop-blur-[1px]
    "
  />

  {/* Extra Gradient */}
  <div
    className="
      absolute inset-0
      bg-gradient-to-r
      from-black/70
      via-black/40
      to-transparent
    "
  />

  {/* Content */}
  <div
    className="
      absolute inset-0
      flex items-center
      px-6 md:px-24
    "
  >
    <div className="max-w-3xl">
      {/* Badge */}

      <div
        className="
          inline-flex
          items-center
          px-5
          py-2
          rounded-full
          border
          border-white/30
          bg-white/10
          backdrop-blur-md
          text-white
          text-sm
          mb-6
        "
      >
        Since 2023 • Premium Food Delivery
      </div>

      {/* Heading */}

      <h1
        className="
          text-white
          font-light
          leading-tight
          text-5xl
          md:text-7xl
        "
      >
        Fresh Food
        <br />
        Delivered To
        <br />
        <span className="italic font-serif">
          Your Doorstep
        </span>
      </h1>

      {/* Description */}

      <p
        className="
          mt-6
          text-white/80
          text-lg
          md:text-xl
          max-w-2xl
        "
      >
        Discover restaurants, groceries,
        medicines and daily essentials
        delivered fast across your city.
      </p>

      {/* Buttons */}

      <div className="flex gap-4 mt-10 flex-wrap">
        <Link
          href="/stores"
          className="
            px-8 py-4
            bg-lime-500
            text-black
            rounded-xl
            font-semibold
            hover:scale-105
            transition
          "
        >
          Order Now
        </Link>

        <Link
          href="/offers"
          className="
            px-8 py-4
            border
            border-white/30
            bg-white/10
            backdrop-blur-md
            text-white
            rounded-xl
            hover:bg-white
            hover:text-black
            transition
          "
        >
          View Offers
        </Link>
      </div>
    </div>
  </div>

  {/* Brand Logos */}
  <div
    className="
      absolute
      bottom-10
      left-1/2
      -translate-x-1/2
      text-white/60
      text-center
      hidden md:block
    "
  >
    <p className="mb-4">
      Trusted by leading restaurants
    </p>

    <div className="flex gap-12 text-xl font-semibold">
      <span>Domino's</span>
      <span>KFC</span>
      <span>Burger King</span>
      <span>Pizza Hut</span>
      <span>Subway</span>
    </div>
  </div>
</section>
  );
}