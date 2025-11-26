import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { useEffect, useState } from "react";

export default function CoconutBenefits() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/benefits-section")
      .then((res) => res.json())
      .then((d) => setData(d));
  }, []);

  if (!data) return null;

  return (
    <section className="w-full py-16 px-6 md:px-20">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#2A2A2A] leading-tight">
            {data.headingBig}{" "}
            <span className="text-[#4CAF50]">{data.headingHighlight}</span>
          </h1>

          <p className="mt-4 text-gray-600 text-lg">{data.description}</p>

          <div className="mt-8 space-y-6">
            {data.benefits.map((b, i) => {
              const Icon = Icons[b.icon] || Icons.Heart;

              return (
                <div key={i} className="flex items-center gap-4">
                  <div className="bg-white shadow p-3 rounded-xl">
                    <Icon size={28} className="text-[#4CAF50]" />
                  </div>

                  <div>
                    <h3 className="font-semibold text-xl">{b.title}</h3>
                    <p className="text-gray-500 text-sm">{b.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2 relative flex justify-center items-center"
        >
          <motion.img
            src={data.imageMain}
            className="w-64 sm:w-72 md:w-[450px] rounded-2xl shadow-xl opacity-90"
          />

          <motion.img
            src={data.imageSmall}
            className="absolute rounded-2xl shadow-2xl w-28 sm:w-36 md:w-[260px] lg:w-[280px]
            top-36 sm:top-40 md:top-[200px] 
            left-1/2 md:left-0 
            -translate-x-1/2 md:translate-x-0"
          />
        </motion.div>

      </div>
    </section>
  );
}
