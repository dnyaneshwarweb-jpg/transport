"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-20">

            <Link href="/" className="text-3xl font-extrabold">
              <span className="text-blue-600">Trans</span>
              <span className="text-orange-500">Go</span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8 font-medium">
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#fleet">Fleet</a>
              <a href="#coverage">Coverage</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="hidden lg:flex items-center gap-4">
              <button className="flex items-center gap-2 border px-4 py-2 rounded-xl">
                <Phone size={18} />
                Call Now
              </button>

              <button className="bg-blue-600 text-white px-5 py-3 rounded-xl font-semibold">
                Get Quote
              </button>
            </div>

            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden"
            >
              <Menu size={30} />
            </button>

          </div>
        </div>
      </header>

      {isOpen && (
        <div className="fixed inset-0 z-[60] bg-black/50">
          <div className="absolute right-0 top-0 h-full w-72 bg-white shadow-2xl p-6">

            <div className="flex justify-between items-center">
              <h3 className="font-bold text-xl">Menu</h3>

              <button onClick={() => setIsOpen(false)}>
                <X />
              </button>
            </div>

            <div className="flex flex-col gap-6 mt-10">
              <a href="#about" onClick={() => setIsOpen(false)}>About</a>
              <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
              <a href="#fleet" onClick={() => setIsOpen(false)}>Fleet</a>
              <a href="#coverage" onClick={() => setIsOpen(false)}>Coverage</a>
              <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>

              <button className="bg-blue-600 text-white py-3 rounded-xl">
                Get Quote
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}