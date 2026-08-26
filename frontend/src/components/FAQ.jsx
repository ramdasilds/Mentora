import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    q: "How do I book a mentor?",
    a: "Create your account and choose your preferred mentor."
  },
  {
    q: "Can I change my mentor?",
    a: "Yes, anytime from your dashboard."
  },
  {
    q: "Do you provide placement support?",
    a: "Yes, Pro and Premium plans include placement guidance."
  }
];

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-white">

      <div className="max-w-5xl mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="text-center">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            Frequently Asked Questions
          </h2>

          

          
          <p className="text-gray-500 mt-4 text-sm sm:text-base">
            Find answers to common questions about Mentorazone.
          </p>

        </div>

        {/* FAQ List */}
        <div className="mt-10 sm:mt-14 md:mt-16 space-y-4 sm:space-y-5">

          {faqs.map((faq, index) => (

            <div
              key={faq.q}
              className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition"
            >

              {/* Question */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between gap-4 text-left p-4 sm:p-5 md:p-6"
              >

                <span className="font-bold text-base sm:text-lg md:text-xl text-gray-800">
                  {faq.q}
                </span>

                <FaChevronDown
                  className={`flex-shrink-0 text-blue-600 transition-transform duration-300 ${
                    openIndex === index
                      ? "rotate-180"
                      : ""
                  }`}
                />

              </button>

              {/* Answer */}
              {openIndex === index && (

                <div className="px-4 sm:px-5 md:px-6 pb-5">

                  <p className="text-gray-600 text-sm sm:text-base leading-7">
                    {faq.a}
                  </p>

                </div>

              )}

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default FAQ;