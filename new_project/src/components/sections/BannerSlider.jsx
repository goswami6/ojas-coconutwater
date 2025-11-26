import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Local banner images
import banner1 from "../../assets/about/banner1.png";
import banner2 from "../../assets/about/banner2.png";
import banner3 from "../../assets/about/banner3.png";

const banners = [banner1, banner2, banner3];

const BannerSlider = () => {
  const [current, setCurrent] = useState(0);

  // Auto-slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Handle next/prev manually
  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % banners.length);
  };

  return (
    <section className="w-full mt-10 mb-10 h-[80vh] md:h-[90vh] relative overflow-hidden">
      <AnimatePresence>
        {banners.map((banner, idx) =>
          idx === current ? (
            <motion.div
              key={idx}
              className="absolute inset-0 flex justify-center items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
            >
              <img
                src={banner}
                alt={`Banner ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : null
        )}
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-3 z-10">
        {banners.map((_, idx) => (
          <button
            key={idx}
            className={`w-3 h-3 rounded-full transition ${
              idx === current ? "bg-[#2F6C2F]" : "bg-[#7FBF6A]/50"
            }`}
            onClick={() => setCurrent(idx)}
          />
        ))}
      </div>

      {/* Prev Button */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 transform -translate-y-1/2 z-20 bg-[#1C5D32] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#2F6C2F] transition"
      >
        &#10094;
      </button>

      {/* Next Button */}
      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 transform -translate-y-1/2 z-20 bg-[#1C5D32] text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-[#2F6C2F] transition"
      >
        &#10095;
      </button>
    </section>
  );
};

export default BannerSlider;
