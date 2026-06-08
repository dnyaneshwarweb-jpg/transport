export default function CTA() {
  return (
    <section className="py-28 bg-slate-950 text-white relative overflow-hidden">

      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-500 blur-3xl -top-40 -left-40" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-orange-500 blur-3xl -bottom-40 -right-40" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 text-center">

        <span className="bg-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
          Ready To Ship Smarter?
        </span>

        <h2 className="text-5xl md:text-6xl font-black mt-8 leading-tight">
          Power Your Business With
          <span className="text-blue-400"> Reliable Logistics</span>
        </h2>

        <p className="text-slate-300 text-lg mt-6 max-w-2xl mx-auto">
          From transportation and warehousing to nationwide freight
          solutions, TransGo Logistics keeps your business moving forward.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-10">

          <button className="bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-xl font-bold transition">
            Request Free Quote
          </button>

          <button className="border border-white px-8 py-4 rounded-xl font-bold">
            Contact Our Team
          </button>

        </div>

      </div>

    </section>
  );
}