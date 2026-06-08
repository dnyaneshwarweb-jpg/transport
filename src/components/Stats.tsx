import {
  Truck,
  Users,
  MapPinned,
  Clock3,
} from "lucide-react";

const stats = [
  {
    number: "15K+",
    label: "Deliveries Completed",
    icon: Truck,
  },
  {
    number: "1200+",
    label: "Happy Clients",
    icon: Users,
  },
  {
    number: "28",
    label: "States Covered",
    icon: MapPinned,
  },
  {
    number: "24/7",
    label: "Support Available",
    icon: Clock3,
  },
];

export default function Stats() {
  return (
    <section className="py-28 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            Company Statistics
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Numbers That Reflect Our Success
          </h2>

          <p className="text-slate-300 text-lg mt-6">
            Trusted by businesses across India for reliable
            logistics and transportation services.
          </p>

        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">

          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="bg-white/5 border border-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 flex items-center justify-center mx-auto">

                  <Icon
                    size={32}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="text-5xl font-black mt-6 text-blue-400">
                  {stat.number}
                </h3>

                <p className="text-slate-300 mt-4">
                  {stat.label}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}