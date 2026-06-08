import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Sharma",
    company: "Sharma Industries",
    review:
      "TransGo Logistics has completely transformed our supply chain operations. Deliveries are always on time and professionally managed.",
  },
  {
    name: "Priya Mehta",
    company: "Mehta Retail Group",
    review:
      "Excellent logistics partner. Their nationwide network and customer support make transportation stress-free.",
  },
  {
    name: "Amit Verma",
    company: "Verma Manufacturing",
    review:
      "Reliable, transparent and efficient. We trust TransGo for all our freight and transportation needs.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Client Testimonials
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            What Our Clients Say
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            Businesses across India trust us for reliable,
            secure and efficient logistics solutions.
          </p>

        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white border rounded-3xl p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Stars */}
              <div className="flex gap-1">

                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}

              </div>

              <p className="text-gray-600 mt-6 leading-relaxed">
                "{testimonial.review}"
              </p>

              <div className="mt-8">

                <h3 className="font-bold text-xl">
                  {testimonial.name}
                </h3>

                <p className="text-gray-500">
                  {testimonial.company}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}