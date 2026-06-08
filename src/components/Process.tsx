import {
  FileText,
  PackageCheck,
  Truck,
  CircleCheckBig,
} from "lucide-react";

const steps = [
  {
    title: "Request Quote",
    description:
      "Share shipment details and receive a customized logistics plan.",
    icon: FileText,
  },
  {
    title: "Pickup & Packaging",
    description:
      "Our team collects and prepares your goods for safe transport.",
    icon: PackageCheck,
  },
  {
    title: "Transportation",
    description:
      "Real-time monitored transportation through our logistics network.",
    icon: Truck,
  },
  {
    title: "Successful Delivery",
    description:
      "Secure and timely delivery to the final destination.",
    icon: CircleCheckBig,
  },
];

export default function Process() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Logistics Process
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            How We Move Your Shipment
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            A streamlined process designed for speed,
            transparency and reliability.
          </p>

        </div>

        {/* Timeline */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                key={step.title}
                className="relative"
              >
                {/* Connector Line */}
                {index !== steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[70%] w-full h-[2px] bg-slate-200" />
                )}

                <div className="relative z-10 bg-white border rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center">

                    <Icon
                      size={30}
                      className="text-blue-600"
                    />

                  </div>

                  <div className="mt-6">

                    <span className="text-blue-600 font-bold">
                      Step {index + 1}
                    </span>

                    <h3 className="text-2xl font-bold mt-2">
                      {step.title}
                    </h3>

                    <p className="text-gray-600 mt-4">
                      {step.description}
                    </p>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}