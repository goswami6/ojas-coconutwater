import { motion } from "framer-motion";

export default function EnhancedStorySection({
  title,
  description,
  image,
  smallImage,
  reverse,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }}
      className={`flex flex-col md:flex-row items-center justify-between gap-16 mb-24 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* IMAGE BLOCK */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        viewport={{ once: true }}
        className="relative w-full md:w-1/2 group"
      >
        {/* MAIN IMAGE */}
        <img
          src={image}
          alt={title}
          className="w-full h-[260px] md:h-[330px] object-cover rounded-3xl shadow-xl 
                     transform group-hover:scale-[1.03] transition-all duration-700"
        />

        {/* SMALL FLOATING IMAGE */}
        <img
          src={smallImage}
          alt="small"
          className="absolute -bottom-10 right-5 w-28 h-28 md:w-32 md:h-32 object-cover rounded-2xl 
                     shadow-2xl transform transition-all duration-500
                     group-hover:scale-110 group-hover:-translate-y-3 group-hover:rotate-3"
        />
      </motion.div>

      {/* CONTENT BLOCK */}
      <motion.div
        initial={{ opacity: 0, x: reverse ? -80 : 80 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.85, ease: "easeOut" }}
        viewport={{ once: true }}
        className="w-full md:w-1/2 space-y-5 p-8 md:p-10 rounded-3xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#1C7C54]">
          {title}
        </h2>

        <p className="text-[#345e47] text-lg leading-relaxed whitespace-pre-line">
          {description}
        </p>

        {/* Decorative Line */}
        <div className="w-20 h-[3px] bg-[#76b34f] rounded-full mt-3"></div>
      </motion.div>
    </motion.div>
  );
}
