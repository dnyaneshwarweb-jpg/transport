import {
  ShieldCheck,
  Clock3,
  Headphones,
  MapPinned,
  Truck,
  BadgeCheck,
} from "lucide-react";

const features = [
  {
    title: "Safe Transportation",
    description:
      "Every shipment is handled with maximum safety standards.",
    icon: ShieldCheck,
  },
  {
    title: "On-Time Delivery",
    description:
      "Reliable logistics operations that keep schedules on track.",
    icon: Clock3,
  },
  {
    title: "24/7 Customer Support",
    description:
      "Dedicated assistance available whenever you need help.",
    icon: Headphones,
  },
  {
    title: "Nationwide Coverage",
    description:
      "Strong transportation network across major cities and regions.",
    icon: MapPinned,
  },
  {
    title: "Modern Fleet",
    description:
      "Well-maintained vehicles equipped for efficient transport.",
    icon: Truck,
  },
  {
    title: "Trusted Service",
    description:
      "Preferred logistics partner for hundreds of businesses.",
    icon: BadgeCheck,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Why Choose TransGo
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Logistics Built On Trust & Reliability
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            We combine technology, experienced professionals
            and a nationwide network to deliver exceptional
            logistics services.
          </p>

        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group bg-white border rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                  <Icon
                    size={32}
                    className="text-blue-600"
                  />

                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {feature.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Trust Banner */}
        <div className="mt-20 bg-slate-950 rounded-3xl p-10 md:p-14 text-white">

          <div className="grid md:grid-cols-3 gap-8 text-center">

            <div>
              <h3 className="text-4xl font-black text-blue-400">
                15K+
              </h3>

              <p className="text-slate-300 mt-2">
                Successful Deliveries
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-blue-400">
                1200+
              </h3>

              <p className="text-slate-300 mt-2">
                Business Clients
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-blue-400">
                99%
              </h3>

              <p className="text-slate-300 mt-2">
                Customer Satisfaction
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}