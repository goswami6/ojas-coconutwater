import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import HighlightCards from '../sections/HighlightSection';
import tender from "../../assets/home/images.jpg";
import nosugar from "../../assets/home/no-sugar.png";
import story from "../../assets/home/story.jpg";
import product from "../../assets/home/Coconut-Water.jpg";
import products from "../../assets/product/product1.png";
import BackgroundSlider from "../sections/BackgroundSlider";
import BannerSlider from "../sections/BannerSlider";
import certificate1 from "../../assets/certification/cetificate1.png";
import certificate2 from "../../assets/certification/certificate2.png";
import certificate3 from "../../assets/certification/certificate3.png";
import logo from "../../assets/logo2.png";
import CoconutBenefits from "../sections/CoconutBenefits";
import Testimonials from "../sections/Testimonials";


const titles = [
  "Refresh Your Day with Pure Goodness",
  "Experience the Taste of Real Fruits",
  "Hydrate Naturally, Live Better",
  "Pure. Fresh. Delicious.",
];

const Hero = () => {
 /* ---------------------- STATE ---------------------- */
  const [hero, setHero] = useState(null);
  const [story, setStory] = useState(null);
  const [productSection, setProductSection] = useState(null);
  const [certification, setCertification] = useState(null);
  const [index, setIndex] = useState(0);

  /* ---------------------- FETCH HERO DATA ---------------------- */
  useEffect(() => {
    fetch("http://localhost:5000/api/hero")
      .then((res) => res.json())
      .then((data) => {
        setHero(data);
        setIndex(0);
      });
  }, []);

  useEffect(() => {
  fetch("http://localhost:5000/api/story")
    .then((res) => res.json())
    .then((data) => setStory(data));
}, []);

useEffect(() => {
  fetch("http://localhost:5000/api/product-section")
    .then(res => res.json())
    .then(data => {
      console.log("PRODUCT SECTION API:", data);
      setProductSection(Array.isArray(data) ? data[0] : data);
    });
}, []);

useEffect(() => {
  fetch("http://localhost:5000/api/certificate-section")
  .then((res) => res.json())
  .then((data) => setCertification(data));

}, []);


  /* ---------------------- AUTO TITLE CHANGE ---------------------- */
  useEffect(() => {
    if (!hero || !hero.titles || hero.titles.length < 2) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % hero.titles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [hero]);


  /* ---------------------- LOADING ---------------------- */
  if (!hero) {
    return (
      <section className="w-full py-32 text-center">
        <p className="text-[#2F6C2F] text-xl font-semibold">Loading...</p>
      </section>
    );
  }

  /* ---------------------- TITLE SPLIT LOGIC ---------------------- */
  const words = hero.titles[index].split(" ");
  const mainTitle = words.slice(0, -2).join(" ");
  const highlighted = words.slice(-2).join(" ");
    
  return (
    <>
    
      {/* ================= HERO SECTION ================= */}
      <section className="w-full bg-gradient-to-b from-[#E8F5E4] to-white py-32 md:py-40 px-6 md:px-20 relative overflow-hidden">

        {/* LOGO */}
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
          <img src={hero.logo} className="w-32 md:w-40 drop-shadow-lg" alt="Logo" />
        </div>

        <BackgroundSlider />

        {/* BG SHAPES */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-[#7FBF6A] opacity-20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-[#2F6C2F] opacity-20 rounded-full blur-3xl"></div>

        {/* CENTER CONTENT */}
        <div className="max-w-4xl mx-auto text-center space-y-6 relative z-10">

          {/* TAGLINE */}
          <p className="text-[#2F6C2F] font-medium tracking-wide bg-white px-4 py-1 rounded-full shadow w-fit mx-auto">
            {hero.tagline}
          </p>

          {/* TITLE WITH AUTO CHANGE */}
          <motion.h1
            key={hero.titles[index]}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold text-[#2F6C2F] leading-tight"
          >
            {mainTitle} <span className="text-[#7FBF6A]">{highlighted}</span>
          </motion.h1>

          {/* DESCRIPTION */}
          <p className="text-[#4b7f4b] text-lg md:text-xl max-w-2xl mx-auto">
            {hero.description}
          </p>

          {/* CTA BUTTONS */}
          <div className="flex justify-center gap-6 pt-4">
            <button className="px-8 py-3 bg-[#2F6C2F] text-white rounded-full shadow-lg hover:bg-[#265a26] transition">
              {hero.btn1}
            </button>
            <button className="px-8 py-3 border border-[#2F6C2F] text-[#2F6C2F] rounded-full hover:bg-[#E8F5E4] transition">
              {hero.btn2}
            </button>
          </div>
        </div>

        {/* LEFT FLOATING CARD */}
        <motion.div
          className="hidden md:block absolute left-10 top-1/2 transform -translate-y-1/2 z-10"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-4 w-48">
            <p className="text-[#2F6C2F] font-semibold">{hero.leftCard.title}</p>
            <img src={hero.leftCard.img} className="mt-2 rounded-xl" alt="" />
          </div>
        </motion.div>

        {/* RIGHT FLOATING CARD */}
        <motion.div
          className="hidden md:block absolute right-10 top-2/3 transform -translate-y-1/2 z-10"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="bg-white rounded-2xl shadow-xl p-4 w-48">
            <p className="text-[#2F6C2F] font-semibold">{hero.rightCard.title}</p>
            <img src={hero.rightCard.img} className="mt-2 rounded-xl" alt="" />
          </div>
        </motion.div>
      </section>

      {/* OUR FARMER’S STORY SECTION */}
  {/* OUR FARMER’S STORY SECTION */}
{story && (
<section className="w-full py-20 px-6 md:px-20 flex flex-col md:flex-row items-center justify-between bg-white relative">

  {/* LEFT TEXT CONTENT */}
  <div className="md:w-1/2 space-y-6">
    <h3 className="text-2xl font-semibold text-[#2F6C2F]">
      {story.headingSmall}
    </h3>

    <h1 className="text-4xl md:text-5xl font-bold text-[#2F6C2F] leading-tight">
      {story.headingLarge}
    </h1>

    <p>{story.description}</p>

    <a
      href={story.buttonLink}
      className="inline-block px-8 py-3 bg-[#2F6C2F] text-white rounded-full shadow-lg hover:bg-[#265a26] transition"
    >
      {story.buttonText}
    </a>
  </div>

  {/* RIGHT IMAGE */}
  <div className="md:w-1/2 flex justify-center mt-20 md:mt-0 relative">
    <img
      src={story.mainImage}
      className="w-full max-w-xl rounded-2xl"
      alt=""
    />

    <img
      src={story.floatingImage}
      className="absolute bottom-0 right-0 w-28 md:w-32 drop-shadow-xl"
      alt=""
    />
  </div>

</section>
)}



      {/* COCONUT WATER SECTION */}
{productSection && (
<section className="w-full py-24 px-6 md:px-20 bg-white relative flex flex-col md:flex-row items-center gap-[250px]">

    {/* -------- CENTERED TOP HEADING (Main Heading) -------- */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-[#2F6C2F] leading-snug">
        {productSection.headingTop}  
        <span className="block w-20 h-1 bg-[#7FBF6A] mx-auto mt-2 rounded-full"></span>
      </h2>
    </div>

    {/* -------- LEFT — IMAGES -------- */}
    <div className="md:w-1/2 flex justify-center relative mt-30">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative w-full flex justify-center items-center"
      >
        
        {/* Back Image */}
        <motion.img
          src={productSection.backImage}
          alt="Product Back"
          className="w-72 md:w-[450px] rounded-2xl shadow-xl opacity-90 z-10"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        />

        {/* Front Image */}
        <motion.img
          src={productSection.frontImage}
          alt="Product Front"
          className="absolute w-28 sm:w-32 md:w-[280px] top-36 md:top-[-120px] left-1/2 md:left-[340px] -translate-x-1/2 md:translate-x-0 z-20 rounded-2xl shadow-2xl"
          initial={{ y: 30, opacity: 0, scale: 0.9 }}
          whileInView={{ y: 0, opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        />
      </motion.div>
    </div>

    {/* -------- RIGHT — CONTENT -------- */}
    <div className="md:w-1/2 space-y-8">
      
      {/* Small Heading */}
      <h3 className="text-xl font-medium text-[#2F6C2F] uppercase tracking-wide">
        {productSection.headingSmall}
      </h3>

      {/* Large Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-[#2F6C2F] leading-snug">
        {productSection.headingLarge}
      </h1>

      {/* Description */}
      <p className="text-[#4b7f4b] text-base md:text-lg max-w-md">
        {productSection.description}
      </p>

      {/* Buttons */}
      <div className="flex flex-wrap gap-6">
        <a
          href={productSection.btn1Link}
          className="px-6 py-2 bg-[#2F6C2F] text-white rounded-full text-sm font-medium hover:bg-[#265a26] transition shadow"
        >
          {productSection.btn1Text}
        </a>

        <a
          href={productSection.btn2Link}
          className="px-6 py-2 border border-[#2F6C2F] text-[#2F6C2F] rounded-full text-sm font-medium hover:bg-[#E8F5E4] transition"
        >
          {productSection.btn2Text}
        </a>
      </div>
    </div>

  </section>
)}






<section className="w-full bg-white py-24 px-6 md:px-32">

  {/* Content Wrapper */}
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">

    {/* LEFT — ANIMATED PRODUCT IMAGE */}
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{
        opacity: 1,
        y: 0,
        transition: { duration: 1.2, ease: "easeOut" }
      }}
      whileHover={{
        scale: 1.03,
        rotate: -1,
        transition: { duration: 0.6, ease: "easeOut" }
      }}
      className="flex justify-center"
    >
      <motion.img
        src={products}
        alt="Coconut Water Bottle"
        className="w-[85%] md:w-[75%] object-contain drop-shadow-2xl"
        animate={{
          y: [0, -10, 0], // smooth floating animation
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </motion.div>

    {/* RIGHT — PREMIUM TEXT CONTENT */}
    <div>
      <h2 className="text-5xl md:text-6xl font-semibold text-[#275F3C] leading-tight">
        Refreshingly Pure <br /> Coconut Water
      </h2>

      <p className="mt-6 text-lg text-[#406B50] leading-relaxed">
        Experience luxury hydration — crafted from naturally sourced coconuts
        for a clean, refreshing, and premium taste made for purity lovers.
      </p>

      {/* Price */}
      <p className="mt-8 text-3xl font-semibold text-[#2F6C2F]">₹350</p>
      <p className="text-[#6A8F6F] text-sm tracking-wide">500 ml Bottle</p>

      {/* Button */}
      <button className="mt-10 px-10 py-3 bg-[#2F6C2F] text-white rounded-full text-lg tracking-wide hover:bg-[#245c26] transition-all duration-300 shadow-md hover:shadow-xl">
        Explore More
      </button>
    </div>
  </div>
</section>



<hr
  className="w-full border-0 h-[2px] bg-gradient-to-r from-[#A5D6A7]/40 via-[#7FBF6A] to-[#A5D6A7]/40 my-16 md:my-20 shadow-[0_0_12px_#7FBF6A80] rounded-full"
/>



{/* certification */}
{/* ================= CERTIFICATION SECTION ================= */}
{certification && (
  <section className="w-full bg-white py-20 px-6 md:px-20 overflow-hidden">

    {/* Heading */}
    <h2 className="text-3xl md:text-4xl font-bold text-[#2F6C2F] text-center leading-snug">
      {certification.heading}
      <span className="block w-20 h-1 bg-[#7FBF6A] mx-auto mt-2 rounded-full"></span>
    </h2>

    {/* Sub-heading */}
    <p className="text-center text-[#4B7F4B] max-w-2xl mx-auto mb-14">
      {certification.subHeading}
    </p>

    {/* Badges */}
    <div className="w-full flex justify-center py-10">
      <div className="flex items-center justify-center gap-16 flex-wrap">
        {(certification.certificates || []).map((badge, index) => (
          <div key={index} className="flex flex-col items-center">

            <img
              src={badge.image}
              alt={badge.title}
              className="w-44 h-32 object-contain"
              onError={(e) => {
                e.target.src = "http://localhost:5000" + badge.image;
              }}
            />

            <p className="text-[#2F6C2F] font-semibold text-sm mt-2">
              {badge.title}
            </p>

          </div>
        ))}
      </div>
    </div>

  </section>
)}






<Testimonials />

<CoconutBenefits />




<HighlightCards />




    </>
    
  );
};

export default Hero;
