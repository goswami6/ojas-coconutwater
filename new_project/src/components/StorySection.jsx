import { motion } from "framer-motion";

export default function StorySection({ title, description, image, smallImage, reverse }) {
  return (
    <div
      className={`w-full py-16 px-5 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10 ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* CONTENT AREA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="md:w-1/2"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-[#76b34f] leading-tight">
          {title}
        </h2>

        <p className="mt-4 text-gray-600 text-lg leading-relaxed">
          {description}
        </p>
      </motion.div>

      {/* IMAGE AREA */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative md:w-1/2"
      >
        <img
          src={image}   // <-- 🔥 using dynamic image
          alt="Main"
          className="rounded-xl shadow-lg w-full"
        />

        {/* Floating small image */}
        <motion.div
          className="absolute -bottom-6 -right-6 w-28 h-28"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <img
            src={smallImage}
            alt="Fruit"
            className="rounded-full w-full h-full object-cover"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
