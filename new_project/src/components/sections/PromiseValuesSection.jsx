import React, { useEffect, useState } from "react";
import axios from "axios";
import * as Icons from "react-icons/fa"; // Load all icons dynamically

export default function VisionValuesSection() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/vision-values")
      .then((res) => setData(res.data))
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <div className="py-20 text-center text-[#2F6C2F] text-xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <>
      {/* ---------- VISION SECTION ---------- */}
      <section className="relative w-full py-20 px-6 md:px-20 bg-[#86C77A] overflow-hidden">

        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
          <img
            src={data.bgImage}
            alt="Background"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-[#86C77A]/60"></div>
        </div>

        {/* Center Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#1C5D32] mb-6">
            {data.visionTitle}
          </h2>

          <p className="text-lg md:text-xl text-[#1C5D32] leading-relaxed">
            {data.visionDescription}
          </p>
        </div>

      </section>

      {/* ---------- VALUES SECTION ---------- */}
      <section className="w-full py-16 px-5 md:px-20 bg-white">
        <div className="flex flex-col md:flex-row items-center gap-10">
          
          {/* Left Image */}
          <div className="w-full md:w-1/2 h-80 md:h-[500px]">
            <img
              src={data.sideImage}
              alt="Coconut Farm"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Right Side Value Cards */}
          <div className="w-full md:w-1/2 flex flex-col gap-6">
            {data.values.map((item, index) => {
              const IconComponent = Icons[item.icon] || Icons["FaLeaf"]; // fallback
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-5 bg-white/80 backdrop-blur-md 
                             rounded-xl shadow-lg transform transition duration-300 hover:scale-105"
                >
                  <div className="mt-1">
                    <IconComponent className="text-2xl text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-xl font-semibold">{item.title}</h3>
                    <p className="text-gray-700 mt-1">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
