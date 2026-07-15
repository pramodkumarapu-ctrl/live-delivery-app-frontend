
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
  Bell,
  ChevronDown,
  ChevronUp,
  MapPin,
  Heart,
  LogIn,
  UserPlus,
  LayoutDashboard,
  Settings,
  LogOut,
} from "lucide-react";

import { AnimatePresence, motion } from "framer-motion";

const homeMenu = [
  {
    title: "Food Delivery",
    href: "/food",
  },
  {
    title: "Groceries",
    href: "/groceries",
  },
  {
    title: "Medicines",
    href: "/medicines",
  },
  {
    title: "Stores",
    href: "/stores",
  },
  {
    title: "Offers",
    href: "/offers",
  },
];

const navLinks = [
  {
    title: "Home",
    href: "/",
    dropdown: true,
  },
  {
    title: "Restaurants",
    href: "/restaurants",
  },
  {
    title: "Stores",
    href: "/stores",
  },
  {
    title: "Orders",
    href: "/orders",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const [homeOpen, setHomeOpen] = useState(false);

  const [authOpen, setAuthOpen] = useState(false);

  const [cartCount] = useState(2);

  const [notificationCount] = useState(4);

  return (
    <>
      {/* ====================== */}
      {/* Desktop Navbar */}
      {/* ====================== */}

      <header className="hidden md:block sticky top-0 z-50 bg-white border-b shadow-sm">

        {/* Top */}

        <div className="max-w-7xl mx-auto px-6">

          <div className="h-20 flex items-center justify-between">

            {/* Logo */}

            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <motion.div
                animate={{
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 2,
                }}
                className="text-4xl"
              >
                🚴
              </motion.div>

              <div>
                <h1 className="text-3xl font-black text-cyan-600">
                  FOODIE
                </h1>

                <p className="text-xs text-gray-500">
                  Fast Delivery
                </p>
              </div>
            </Link>

            {/* Search */}

            <div className="relative w-[420px]">

              <input
                placeholder="Search food, grocery..."
                className="
                w-full
                h-12
                rounded-full
                border
                border-gray-300
                pl-5
                pr-12
                outline-none
                focus:border-cyan-500
              "
              />

              <Search
                className="
                absolute
                right-5
                top-1/2
                -translate-y-1/2
                text-gray-400
              "
                size={20}
              />
            </div>

            {/* Right Icons */}

            <div className="flex items-center gap-5">

              {/* Location */}

              <button className="flex items-center gap-2 hover:text-cyan-600">

                <MapPin size={18} />

                <span className="text-sm">
                  Hyderabad
                </span>

              </button>

              {/* Notifications */}

              <button className="relative">

                <Bell size={22} />

                <span
                  className="
                  absolute
                  -top-2
                  -right-2
                  w-5
                  h-5
                  rounded-full
                  bg-red-500
                  text-white
                  flex
                  items-center
                  justify-center
                  text-[10px]
                "
                >
                  {notificationCount}
                </span>

              </button>

              {/* Wishlist */}

              <Link href="/wishlist">

                <Heart size={22} />

              </Link>

              {/* Cart */}

              <Link
                href="/cart"
                className="relative"
              >

                <ShoppingBag size={22} />

                <span
                  className="
                  absolute
                  -top-2
                  -right-2
                  w-5
                  h-5
                  rounded-full
                  bg-cyan-600
                  text-white
                  text-[10px]
                  flex
                  items-center
                  justify-center
                "
                >
                  {cartCount}
                </span>

              </Link>

              {/* User */}

              <div className="relative">

                <button
                  onClick={() =>
                    setAuthOpen(!authOpen)
                  }
                  className="
                  flex
                  items-center
                  gap-2
                  hover:text-cyan-600
                "
                >

                  <User size={22} />

                  <ChevronDown size={16} />

                </button>

                <AnimatePresence>

                  {authOpen && (

                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 10,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      exit={{
                        opacity: 0,
                        y: 10,
                      }}
                      className="
                      absolute
                      right-0
                      mt-4
                      w-64
                      rounded-xl
                      bg-white
                      border
                      shadow-xl
                      overflow-hidden
                    "
                    >
                      <Link
                        href="/auth/login"
                        className="flex items-center gap-3 px-5 py-4 hover:bg-gray-100"
                      >
                        <LogIn size={18} />
                        Login
                      </Link>

                      <Link
                        href="/auth/register"
                        className="flex items-center gap-3 px-5 py-4 hover:bg-gray-100"
                      >
                        <UserPlus size={18} />
                        Register
                      </Link>

                      <Link
                        href="/dashboard"
                        className="flex items-center gap-3 px-5 py-4 hover:bg-gray-100"
                      >
                        <LayoutDashboard size={18} />
                        Dashboard
                      </Link>

                      <Link
                        href="/profile"
                        className="flex items-center gap-3 px-5 py-4 hover:bg-gray-100"
                      >
                        <User size={18} />
                        Profile
                      </Link>

                      <Link
                        href="/settings"
                        className="flex items-center gap-3 px-5 py-4 hover:bg-gray-100"
                      >
                        <Settings size={18} />
                        Settings
                      </Link>

                      <button
                        className="
                        w-full
                        flex
                        items-center
                        gap-3
                        px-5
                        py-4
                        text-red-600
                        hover:bg-red-50
                      "
                      >
                        <LogOut size={18} />
                        Logout
                      </button>

                    </motion.div>

                  )}

                </AnimatePresence>

              </div>

            </div>

          </div>

          {/* Bottom Navigation */}

          <nav className="h-16 flex items-center gap-10">

            {navLinks.map((item) => (

              <div
                key={item.title}
                className="relative"
              >

                {item.dropdown ? (

                  <button
                    onClick={() =>
                      setHomeOpen(!homeOpen)
                    }
                    className="flex items-center gap-2 font-medium"
                  >
                    {item.title}

                    {homeOpen ? (
                      <ChevronUp size={16} />
                    ) : (
                      <ChevronDown size={16} />
                    )}
                  </button>

                ) : (

                  <Link
                    href={item.href}
                    className="font-medium hover:text-cyan-600"
                  >
                    {item.title}
                  </Link>

                )}

              </div>

            ))}

          </nav>

                    {/* ============================= */}
          {/* HOME DROPDOWN */}
          {/* ============================= */}

          <AnimatePresence>
            {homeOpen && (
              <motion.div
                initial={{
                  opacity: 0,
                  y: 15,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: 15,
                }}
                transition={{
                  duration: 0.25,
                }}
                className="
                  absolute
                  left-0
                  top-full
                  mt-3
                  w-[900px]
                  rounded-2xl
                  bg-white
                  shadow-2xl
                  border
                  p-8
                  grid
                  grid-cols-3
                  gap-6
                  z-50
                "
              >
                {homeMenu.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="
                      rounded-xl
                      border
                      p-5
                      hover:bg-cyan-50
                      hover:border-cyan-400
                      transition
                    "
                  >
                    <h3 className="font-semibold text-lg">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Explore {item.title.toLowerCase()} near you.
                    </p>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </header>

      {/* ===================================== */}
      {/* MOBILE NAVBAR */}
      {/* ===================================== */}

      <header
        className="
          md:hidden
          fixed
          top-0
          left-0
          right-0
          z-50
          bg-white
          border-b
        "
      >
        <div
          className="
            h-16
            px-4
            flex
            items-center
            justify-between
          "
        >
          <Link
            href="/"
            className="flex items-center gap-2"
          >
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="text-3xl"
            >
              🚴
            </motion.div>

            <h1 className="text-2xl font-black text-cyan-600">
              FOODIE
            </h1>
          </Link>

          <div className="flex items-center gap-4">

            <Link href="/search">
              <Search size={22} />
            </Link>

            <Link
              href="/cart"
              className="relative"
            >
              <ShoppingBag size={22} />

              <span
                className="
                  absolute
                  -top-2
                  -right-2
                  bg-cyan-600
                  text-white
                  rounded-full
                  w-5
                  h-5
                  flex
                  items-center
                  justify-center
                  text-[10px]
                "
              >
                {cartCount}
              </span>
            </Link>

            <button
              onClick={() =>
                setMobileOpen(true)
              }
            >
              <Menu size={28} />
            </button>

          </div>
        </div>
      </header>

      {/* ===================================== */}
      {/* MOBILE DRAWER */}
      {/* ===================================== */}

      <AnimatePresence>

        {mobileOpen && (
          <>
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              onClick={() =>
                setMobileOpen(false)
              }
              className="
                fixed
                inset-0
                bg-black/40
                z-[90]
              "
            />

            <motion.div
              initial={{
                x: -400,
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: -400,
              }}
              transition={{
                duration: .3,
              }}
              className="
                fixed
                left-0
                top-0
                bottom-0
                w-[85%]
                bg-white
                z-[100]
                overflow-y-auto
              "
            >

              <div
                className="
                  h-16
                  border-b
                  px-5
                  flex
                  items-center
                  justify-between
                "
              >
                <h2 className="text-2xl font-black">
                  FOODIE
                </h2>

                <button
                  onClick={() =>
                    setMobileOpen(false)
                  }
                >
                  <X size={26} />
                </button>
              </div>

              <div className="p-6 space-y-3">

                <Link
                  href="/"
                  className="block py-3"
                >
                  Home
                </Link>

                <button
                  onClick={() =>
                    setHomeOpen(!homeOpen)
                  }
                  className="
                    flex
                    items-center
                    justify-between
                    w-full
                    py-3
                  "
                >
                  Categories

                  {homeOpen ? (
                    <ChevronUp />
                  ) : (
                    <ChevronDown />
                  )}
                </button>

                <AnimatePresence>

                  {homeOpen && (
                    <motion.div
                      initial={{
                        height: 0,
                      }}
                      animate={{
                        height: "auto",
                      }}
                      exit={{
                        height: 0,
                      }}
                      className="overflow-hidden"
                    >
                      {homeMenu.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="
                            block
                            py-3
                            pl-5
                            text-gray-600
                          "
                        >
                          {item.title}
                        </Link>
                      ))}
                    </motion.div>
                  )}

                </AnimatePresence>

                <Link href="/restaurants" className="block py-3">
                  Restaurants
                </Link>

                <Link href="/stores" className="block py-3">
                  Stores
                </Link>

                <Link href="/orders" className="block py-3">
                  Orders
                </Link>

                <Link href="/offers" className="block py-3">
                  Offers
                </Link>

                <hr className="my-4" />

                <Link
                href="/auth/login"
                  className="flex items-center gap-3 py-3"
                >
                  <LogIn size={18} />
                  Login
                </Link>

                <Link
              href="/auth/register"
                  className="flex items-center gap-3 py-3"
                >
                  <UserPlus size={18} />
                  Register
                </Link>

                <Link
                  href="/profile"
                  className="flex items-center gap-3 py-3"
                >
                  <User size={18} />
                  Profile
                </Link>

                                <Link
                  href="/dashboard"
                  className="flex items-center gap-3 py-3"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  href="/wishlist"
                  className="flex items-center gap-3 py-3"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>

                <Link
                  href="/notifications"
                  className="flex items-center gap-3 py-3"
                >
                  <Bell size={18} />
                  Notifications
                </Link>

                <Link
                  href="/settings"
                  className="flex items-center gap-3 py-3"
                >
                  <Settings size={18} />
                  Settings
                </Link>

                <button
                  className="
                    w-full
                    flex
                    items-center
                    gap-3
                    py-3
                    text-red-600
                  "
                >
                  <LogOut size={18} />
                  Logout
                </button>

                <hr className="my-5" />

                <div className="space-y-3">

                  <h3 className="font-semibold text-lg">
                    Contact Us
                  </h3>

                  <p className="text-sm text-gray-500">
                    📍 Hyderabad, Telangana
                  </p>

                  <p className="text-sm text-gray-500">
                    📧 support@foodie.com
                  </p>

                  <p className="text-sm text-gray-500">
                    📞 +91 9876543210
                  </p>

                </div>

                <div className="mt-10 text-center">

                  <p className="text-xs text-gray-400">
                    © 2026 FOODIE
                  </p>

                  <p className="text-xs text-gray-400 mt-2">
                    Fast Delivery • Groceries • Medicines • Stores
                  </p>

                </div>

              </div>

            </motion.div>

          </>

        )}

      </AnimatePresence>

    </>

  );

}