import {
  Truck,
  Package,
  Warehouse,
  ShieldCheck,
  Clock3,
  MapPinned,
} from "lucide-react";

const services = [
  {
    title: "Full Truck Load",
    description:
      "Dedicated trucks for large shipments with faster delivery.",
    icon: Truck,
  },
  {
    title: "Part Load Transport",
    description:
      "Cost-effective transportation for smaller shipments.",
    icon: Package,
  },
  {
    title: "Warehousing",
    description:
      "Secure storage facilities with inventory management.",
    icon: Warehouse,
  },
  {
    title: "Cargo Insurance",
    description:
      "Extra protection for valuable shipments and goods.",
    icon: ShieldCheck,
  },
  {
    title: "Express Delivery",
    description:
      "Time-sensitive logistics solutions across India.",
    icon: Clock3,
  },
  {
    title: "Pan India Coverage",
    description:
      "Strong logistics network connecting major cities.",
    icon: MapPinned,
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="py-28 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Our Services
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Complete Logistics Solutions
          </h2>

          <p className="text-gray-600 mt-6 text-lg">
            We provide transportation, warehousing and supply chain
            services designed to keep your business moving efficiently.
          </p>

        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="group bg-white border rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                  <Icon
                    size={32}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {service.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  {service.description}
                </p>

                <div className="mt-6 text-blue-600 font-semibold group-hover:translate-x-2 transition">
                  Learn More →
                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}