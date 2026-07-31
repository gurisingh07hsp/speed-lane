"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Our Fleet", href: "/" },
  { label: "Pricing", href: "/" },
  { label: "Services", href: "/" },
  { label: "Reviews", href: "/" },
  { label: "Contact Us", href: "/" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 lg:px-0">
      <nav className="flex items-center justify-between mt-2 py-2">
        {/* Hamburger - mobile only */}
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={26} className="text-gray-800" />
        </button>

        {/* Logo */}
        <div>
          <Link
            href={"/"}
            className="text-2xl flex gap-1 items-center font-bold"
          >
            <p className="text-[#2662FD]">Speed</p> Lane
          </Link>
        </div>

        {/* Desktop nav links */}
        <div className="hidden lg:block">
          <ul className="flex gap-2 items-center border-2 py-1 px-1 rounded-xl">
            {navLinks.map((link) => (
              <li
                key={link.label}
                className="hover:bg-[#E6E6E6] py-2 px-7 rounded-md hover:text-blue-600"
              >
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Book Now - always visible */}
        <div>
          <button className="bg-[#2662FD] md:py-3 md:px-6 py-2 px-4 rounded-[9px] text-white cursor-pointer">
            Book Now
          </button>
        </div>
      </nav>
      <hr className="mt-4" />

      {/* Mobile slide-in menu */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setIsOpen(false)}
          />

          {/* Panel */}
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-lg p-6">
            <div className="flex items-center justify-between">
              <Link
                href={"/"}
                className="flex gap-1 items-center font-bold"
                onClick={() => setIsOpen(false)}
              >
                <p className="text-[#2662FD]">Speed</p> Lane
              </Link>
              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} className="text-gray-800" />
              </button>
            </div>

            <ul className="mt-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="block py-3 px-3 rounded-md text-gray-800 hover:bg-[#E6E6E6] hover:text-blue-600"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;