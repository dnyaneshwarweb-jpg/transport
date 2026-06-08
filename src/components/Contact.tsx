import {
  Phone,
  Mail,
  MapPin,
  Clock3,
} from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 bg-slate-50"
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Contact Us
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Get Your Free Logistics Quote
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            Tell us about your transportation requirements and our
            team will get back to you with the best solution.
          </p>

        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-bold">
              Let's Discuss Your Logistics Needs
            </h3>

            <p className="text-gray-600 mt-4">
              Whether you need full truck load, part load,
              warehousing or express delivery services,
              we are ready to help.
            </p>

            <div className="space-y-6 mt-10">

              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Phone className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold">
                    Phone
                  </h4>

                  <p className="text-gray-600">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Mail className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold">
                    Email
                  </h4>

                  <p className="text-gray-600">
                    info@transgo.com
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                  <MapPin className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold">
                    Office Location
                  </h4>

                  <p className="text-gray-600">
                    Mumbai, Maharashtra, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Clock3 className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold">
                    Working Hours
                  </h4>

                  <p className="text-gray-600">
                    Monday - Saturday, 9:00 AM - 8:00 PM
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Right Side Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-xl px-4 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-xl px-4 py-4 outline-none focus:border-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-xl px-4 py-4 outline-none focus:border-blue-500"
              />

              <select
                className="w-full border rounded-xl px-4 py-4 outline-none focus:border-blue-500"
              >
                <option>Select Service</option>
                <option>Full Truck Load</option>
                <option>Part Load</option>
                <option>Warehousing</option>
                <option>Express Delivery</option>
              </select>

              <textarea
                rows={5}
                placeholder="Tell us about your shipment..."
                className="w-full border rounded-xl px-4 py-4 outline-none focus:border-blue-500"
              />

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition"
              >
                Request Free Quote
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}