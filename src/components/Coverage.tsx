import {
  MapPinned,
  Building2,
  Factory,
  Warehouse,
} from "lucide-react";

const regions = [
  {
    city: "Mumbai",
    description: "Major logistics and port operations hub.",
    icon: Building2,
  },
  {
    city: "Delhi NCR",
    description: "Fast-moving distribution and supply chain network.",
    icon: Warehouse,
  },
  {
    city: "Pune",
    description: "Industrial and manufacturing logistics solutions.",
    icon: Factory,
  },
  {
    city: "Bengaluru",
    description: "Technology and e-commerce transportation support.",
    icon: Building2,
  },
  {
    city: "Hyderabad",
    description: "Strategic cargo movement and warehousing services.",
    icon: Warehouse,
  },
  {
    city: "Ahmedabad",
    description: "Strong freight connectivity across western India.",
    icon: Factory,
  },
];

export default function Coverage() {
  return (
    <section
      id="coverage"
      className="py-28 bg-slate-950 text-white"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            Service Coverage
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Delivering Across India
          </h2>

          <p className="text-slate-300 text-lg mt-6">
            Our logistics network connects major industrial,
            commercial and metropolitan regions throughout India.
          </p>

        </div>

        {/* Coverage Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {regions.map((region) => {
            const Icon = region.icon;

            return (
              <div
                key={region.city}
                className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-blue-500 hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-600/20 flex items-center justify-center">

                  <Icon
                    size={32}
                    className="text-blue-400"
                  />

                </div>

                <h3 className="text-2xl font-bold mt-6">
                  {region.city}
                </h3>

                <p className="text-slate-300 mt-4">
                  {region.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* Coverage Stats */}
        <div className="grid md:grid-cols-3 gap-8 mt-20">

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

            <MapPinned
              size={40}
              className="mx-auto text-blue-400"
            />

            <h3 className="text-4xl font-black mt-4">
              28+
            </h3>

            <p className="text-slate-300 mt-2">
              States Covered
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

            <h3 className="text-4xl font-black text-blue-400">
              100+
            </h3>

            <p className="text-slate-300 mt-2">
              Service Locations
            </p>

          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center">

            <h3 className="text-4xl font-black text-blue-400">
              24/7
            </h3>

            <p className="text-slate-300 mt-2">
              Logistics Support
            </p>

          </div>

        </div>

      </div>
    </section>
  );
}