"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "What transportation services do you provide?",
    answer:
      "We offer Full Truck Load (FTL), Part Load (PTL), express delivery, warehousing and supply chain solutions across India.",
  },
  {
    question: "Do you provide nationwide coverage?",
    answer:
      "Yes, our logistics network covers major cities, industrial hubs and transportation routes across India.",
  },
  {
    question: "Can I track my shipment?",
    answer:
      "Yes, shipment tracking and delivery updates can be integrated into the logistics management system.",
  },
  {
    question: "Do you offer warehousing services?",
    answer:
      "Absolutely. We provide secure warehousing and inventory management solutions for businesses.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "Simply fill out the contact form and our team will provide a customized quote based on your logistics requirements.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-28 bg-white">
      <div className="max-w-4xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center">

          <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            Frequently Asked Questions
          </span>

          <h2 className="text-4xl md:text-5xl font-black mt-6">
            Got Questions? We've Got Answers
          </h2>

          <p className="text-gray-600 text-lg mt-6">
            Find answers to the most common questions about
            our logistics and transportation services.
          </p>

        </div>

        {/* Accordion */}
        <div className="mt-16 space-y-4">

          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="border rounded-2xl overflow-hidden"
            >

              <button
                onClick={() =>
                  setOpenIndex(
                    openIndex === index ? null : index
                  )
                }
                className="w-full flex justify-between items-center p-6 text-left bg-white hover:bg-slate-50 transition"
              >

                <span className="font-bold text-lg">
                  {faq.question}
                </span>

                <ChevronDown
                  className={`transition-transform ${
                    openIndex === index
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {openIndex === index && (
                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              )}

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}