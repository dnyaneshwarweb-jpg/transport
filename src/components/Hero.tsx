"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ShieldCheck, Truck, Clock3 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/truck-1.jpg"
          alt="Transport Logistics"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-slate-950/75" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center bg-blue-600 px-4 py-2 rounded-full text-sm text-white">
              🚚 Trusted Logistics Partner Across India
            </span>

            <h1 className="text-white text-5xl md:text-7xl font-black leading-tight mt-6">
              Fast, Safe &
              <span className="text-blue-400"> Reliable Logistics</span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl mt-6 max-w-2xl">
              Smart transportation and supply chain solutions
              helping businesses move products across India
              efficiently and securely.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold flex items-center gap-2 transition">
                Get Free Quote
                <ArrowRight size={20} />
              </button>

              <button className="border border-white text-white px-8 py-4 rounded-xl font-semibold">
                Track Shipment
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-12">

              <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl p-5">
                <h3 className="text-3xl font-bold text-white">
                  15K+
                </h3>
                <p className="text-gray-300 text-sm">
                  Deliveries
                </p>
              </div>

              <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl p-5">
                <h3 className="text-3xl font-bold text-white">
                  250+
                </h3>
                <p className="text-gray-300 text-sm">
                  Vehicles
                </p>
              </div>

              <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl p-5">
                <h3 className="text-3xl font-bold text-white">
                  1200+
                </h3>
                <p className="text-gray-300 text-sm">
                  Clients
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Side Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-3xl p-4">

              <div className="relative h-[500px] rounded-2xl overflow-hidden">
                <Image
                  src="/images/truck-2.jpg"
                  alt="Fleet"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-4 mt-4">

                <div className="text-center">
                  <Truck className="mx-auto text-blue-400" />
                  <p className="text-white text-sm mt-2">
                    Fleet
                  </p>
                </div>

                <div className="text-center">
                  <ShieldCheck className="mx-auto text-green-400" />
                  <p className="text-white text-sm mt-2">
                    Secure
                  </p>
                </div>

                <div className="text-center">
                  <Clock3 className="mx-auto text-orange-400" />
                  <p className="text-white text-sm mt-2">
                    On Time
                  </p>
                </div>

              </div>

            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}