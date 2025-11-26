import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const BackgroundSlider = () => {
  const [images, setImages] = useState([]);  
  const [index, setIndex] = useState(0);

  // FETCH SLIDER IMAGES FROM BACKEND
  const fetchSliderImages = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/slider");
      const data = await res.json();

      if (data?.images?.length > 0) {
        setImages(data.images);
      }
    } catch (err) {
      console.log("Slider fetch error:", err);
    }
  };

  useEffect(() => {
    fetchSliderImages();
  }, []);

  // Auto slider
  useEffect(() => {
    if (images.length < 2) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [images]);

  // If no images yet → return nothing
  if (images.length === 0) return null;

  return (
    <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
      <AnimatePresence initial={false}>
        {images.map((img, i) =>
          i === index ? (
            <motion.img
              key={i}
              src={img}
              alt="Background"
              className="absolute top-0 left-0 w-full h-full object-cover"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          ) : null
        )}
      </AnimatePresence>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#E8F5E4]/60 to-white/80 z-10"></div>
    </div>
  );
};

export default BackgroundSlider;
