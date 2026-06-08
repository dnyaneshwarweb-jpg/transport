export default function TrustedBy() {
  const companies = [
    "ABC Industries",
    "Global Traders",
    "Prime Manufacturing",
    "Metro Supply",
    "Swift Exports",
    "National Cargo",
  ];

  return (
    <section className="py-16 border-b">
      <div className="max-w-7xl mx-auto px-6">

        <p className="text-center text-gray-500 uppercase tracking-wider">
          Trusted By 500+ Businesses
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-8">

          {companies.map((company) => (
            <div
              key={company}
              className="border rounded-xl py-4 text-center font-semibold text-gray-600"
            >
              {company}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}