import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";

export default function Testimonials() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/testimonial-section")
      .then(res => res.json())
      .then(data => setData(data));
  }, []);

  if (!data) return null;

  return (
    <section className="relative w-full py-28 px-6 md:px-20 bg-gradient-to-b from-[#EAF6E4] to-white">
      
      {/* Heading */}
      <div className="text-center mb-20">
        <h2 className="text-3xl md:text-5xl font-extrabold text-[#2F6C2F]">
          {data.heading}
        </h2>
        <div className="flex justify-center gap-3 mt-4">
          <p className="text-3xl text-yellow-500">
            {"★".repeat(data.stars)}
          </p>
          <span className="text-[#4B7F4B] font-medium text-lg">
            {data.reviewCountText}
          </span>
        </div>
      </div>

      {/* Slider */}
      <Swiper
        slidesPerView={1}
        spaceBetween={40}
        autoplay={{ delay: 2500 }}
        pagination={{ clickable: true }}
        modules={[Autoplay, Pagination]}
        breakpoints={{
          768: { slidesPerView: 2 },
          1200: { slidesPerView: 2 },
        }}
      >
        {(data.reviews || []).map((review, index) => (
          <SwiperSlide key={index}>
            <div className="border bg-white p-8 rounded-2xl shadow-xl">
              <p className="text-[#4B7F4B] mb-6">“{review.text}”</p>

              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">{review.name}</h3>
                  <p className="text-yellow-500">★".repeat(review.rating)</p>
                </div>

                <img
                  src={review.img}
                  className="w-16 h-16 rounded-xl border-2 border-[#7FBF6A]"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

    </section>
  );
}
