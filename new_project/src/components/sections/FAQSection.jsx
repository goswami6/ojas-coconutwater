import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const faqs = [
    {
      question: "Is your coconut water 100% natural?",
      answer:
        "Yes! Our coconut water is completely natural with no added sugar, preservatives, or artificial flavors."
    },
    {
      question: "Where do you source your coconuts?",
      answer:
        "We source fresh tender coconuts directly from farmers in Kerala — ensuring purity and supporting local communities."
    },
    {
      question: "Does the coconut water contain any added sugar?",
      answer:
        "No. Our coconut water contains only naturally occurring sugars from real coconuts."
    },
    {
      question: "Is the packaging eco-friendly?",
      answer:
        "Yes, our bottles are recyclable and made with minimal environmental impact."
    },
    {
      question: "How long does the coconut water stay fresh?",
      answer:
        "Once opened, consume within 24 hours. Unopened bottles stay fresh until the printed expiry date."
    },
    {
      question: "Is it safe for kids and elderly people?",
      answer:
        "Absolutely! Coconut water is one of the safest and healthiest natural drinks for all age groups."
    }
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="w-full py-20 px-6 md:px-20">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* LEFT — IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <img
            src="https://static.vecteezy.com/system/resources/previews/002/779/384/non_2x/faq-frequently-asked-questions-concept-people-ask-questions-and-receive-answers-support-center-illustration-flat-vector.jpg" // replace with your image
            alt="Coconut Water Bottle"
            className="w-[100%] md:w-[100%] object-contain drop-shadow-2xl"
          />
        </motion.div>

        {/* RIGHT — FAQ LIST */}
        <div>
          <h2 className="text-3xl font-semibold text-[#2F6C2F] mb-10">
            FAQs
          </h2>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow cursor-pointer border border-[#e8f5e4]"
                onClick={() => toggleFAQ(index)}
              >
                {/* Question */}
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-[#2F6C2F] text-lg">
                    {faq.question}
                  </h3>

                  <span className="text-[#2F6C2F] text-xl font-bold">
                    {openIndex === index ? "−" : "+"}
                  </span>
                </div>

                {/* Answer */}
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-[#4B7F4B] mt-2 overflow-hidden"
                    >
                      {faq.answer}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
