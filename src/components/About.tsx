import Image from "next/image";
import { ShieldCheck, Truck, Warehouse, MapPinned } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Side Image */}
          <div className="relative">

            <div className="relative h-[550px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/warehouse.jpg"
                alt="Warehouse"
                fill
                className="object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -right-4 bg-white shadow-xl rounded-2xl p-6 border">

              <h3 className="text-4xl font-black text-blue-600">
                10+
              </h3>

              <p className="text-gray-600 font-medium">
                Years Experience
              </p>

            </div>

          </div>

          {/* Right Side Content */}
          <div>

            <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              About TransGo Logistics
            </span>

            <h2 className="text-4xl md:text-5xl font-black mt-6 leading-tight">
              Delivering Excellence In Logistics & Transportation
            </h2>

            <p className="text-gray-600 text-lg mt-6 leading-relaxed">
              TransGo Logistics provides end-to-end transportation,
              warehousing and freight management solutions across India.
              Our mission is to help businesses move goods faster,
              safer and more efficiently.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-5 mt-10">

              <div className="p-5 rounded-2xl border hover:shadow-lg transition">
                <Truck className="text-blue-600 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Modern Fleet
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  Well-maintained vehicles for every transport need.
                </p>
              </div>

              <div className="p-5 rounded-2xl border hover:shadow-lg transition">
                <Warehouse className="text-blue-600 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Warehousing
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  Secure storage and inventory management solutions.
                </p>
              </div>

              <div className="p-5 rounded-2xl border hover:shadow-lg transition">
                <ShieldCheck className="text-blue-600 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Safe Delivery
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  Cargo protection and secure transportation process.
                </p>
              </div>

              <div className="p-5 rounded-2xl border hover:shadow-lg transition">
                <MapPinned className="text-blue-600 mb-3" size={32} />
                <h3 className="font-bold text-lg">
                  Nationwide Reach
                </h3>
                <p className="text-gray-600 text-sm mt-2">
                  Coverage across major cities and industrial zones.
                </p>
              </div>

            </div>

            {/* Achievement Row */}
            <div className="grid grid-cols-3 gap-4 mt-10">

              <div className="text-center">
                <h3 className="text-3xl font-black text-blue-600">
                  15K+
                </h3>
                <p className="text-sm text-gray-600">
                  Deliveries
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-black text-blue-600">
                  250+
                </h3>
                <p className="text-sm text-gray-600">
                  Vehicles
                </p>
              </div>

              <div className="text-center">
                <h3 className="text-3xl font-black text-blue-600">
                  1200+
                </h3>
                <p className="text-sm text-gray-600">
                  Clients
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}