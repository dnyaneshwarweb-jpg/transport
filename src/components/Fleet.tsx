import Image from "next/image";

const fleet = [
  {
    title: "Container Trucks",
    image: "/images/truck-1.jpg",
    description:
      "Ideal for long-distance cargo transportation and bulk shipments.",
  },
  {
    title: "Heavy Duty Trailers",
    image: "/images/truck-2.jpg",
    description:
      "Built for industrial equipment, machinery and oversized cargo.",
  },
  {
    title: "Express Delivery Fleet",
    image: "/images/truck-3.jpg",
    description:
      "Fast and reliable vehicles for urgent deliveries across India.",
  },
];

export default function Fleet() {
  return (
    <section id="fleet" className="py-28 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
            Our Fleet
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Modern Fleet For Every Transport Need
          </h2>

          <p className="text-slate-300 mt-6 text-lg">
            Our diverse fleet ensures safe, efficient and timely
            transportation for businesses of every size.
          </p>

        </div>

        {/* Featured Fleet */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">

          {fleet.map((item) => (
            <div
              key={item.title}
              className="group overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-blue-500 transition-all duration-300"
            >

              <div className="relative h-72 overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

              </div>

              <div className="p-8">

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-slate-300 mt-4">
                  {item.description}
                </p>

                <button className="mt-6 text-blue-400 font-semibold hover:text-blue-300">
                  View Details →
                </button>

              </div>

            </div>
          ))}

        </div>

        {/* Bottom Stats */}
        <div className="grid md:grid-cols-4 gap-6 mt-20">

          <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-4xl font-black text-blue-400">
              250+
            </h3>
            <p className="text-slate-300 mt-2">
              Vehicles
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-4xl font-black text-blue-400">
              15K+
            </h3>
            <p className="text-slate-300 mt-2">
              Deliveries
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-4xl font-black text-blue-400">
              28
            </h3>
            <p className="text-slate-300 mt-2">
              States Covered
            </p>
          </div>

          <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
            <h3 className="text-4xl font-black text-blue-400">
              24/7
            </h3>
            <p className="text-slate-300 mt-2">
              Support
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}