import React, { useEffect, useState } from "react";
import axios from "axios";
import StorySection from "../StorySection";
import { motion } from "framer-motion";
import CoconutBenefits from "../sections/CoconutBenefits";
import HighlightSection from "../sections/HighlightSection";
import PromiseValuesSection from "../sections/PromiseValuesSection";
import bg1 from "../../assets/home/backgroung.jpeg";
import Testimonials from "../sections/Testimonials";
import EnhancedStorySection from "../sections/EnhancedStorySection";
// import StorySection from "@/components/StorySection";

export default function About() {
   const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/api/about-story")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return null;

  return (
    <>
 <section className="relative w-full bg-gradient-to-b from-[#F8FFF7] to-[#E9F7EF] py-20 px-6 md:px-20 overflow-hidden">

      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {data.backgroundImage && (
          <img
            src={data.backgroundImage}
            alt="Story Background"
            className="w-full h-full object-cover opacity-100"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-[#F8FFF7]/70 to-[#E9F7EF]/90"></div>
      </div>

      {/* Center Content */}
      <div className="relative z-10 text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#1C5D32]">
          {data.headingMain}
        </h1>

        <div className="w-24 h-1 bg-[#86C77A] mx-auto mt-3 rounded-full"></div>

        <h3 className="text-xl md:text-3xl text-[#4E9F56] mt-6">
          {data.subHeading1}
        </h3>

        <h4 className="text-lg md:text-2xl font-semibold text-[#1C7C54]">
          {data.subHeading2}
        </h4>
      </div>

      {/* Description / Paragraph */}
      <p className="relative z-10 text-center text-[#3E6B4A] mx-auto leading-relaxed text-base md:text-lg max-w-3xl"
         dangerouslySetInnerHTML={{
           __html: data.paragraph.replace(/\n/g, "<br/>")
         }}
      ></p>

    </section>


      <HighlightSection />
      <section className="w-full bg-gradient-to-b from-[#f2ffe8] to-[#e8f7de] py-20 px-4 md:px-10">

  {/* MAIN HEADING */}
  <div className="text-center mb-20">
    <h1 className="text-4xl md:text-5xl font-extrabold text-[#1C7C54] tracking-wide">
      What Makes Our Coconut Water Special
    </h1>
    <div className="w-28 h-1 bg-[#76b34f] mx-auto mt-4 rounded-full"></div>
    <p className="text-[#286849] mt-4 text-lg max-w-2xl mx-auto">
      Pure, fresh, clean and straight from nature — exactly how coconut water should be.
    </p>
  </div>

  {/* STORY BLOCKS */}
  <EnhancedStorySection
    title="100% Natural"
    description={`Our coconut water is 100% natural, with no additives, no preservatives, and absolutely no artificial processing.
Fresh tender coconuts sourced directly from trusted farms ensure the purest and most refreshing taste.`}
    image="https://parachutekalpavriksha.org/cdn/shop/articles/Benefits_of_growing_coconuts_in_India.jpg?v=1711442043&width=1500"
    smallImage="/images/small/main.png"
  />

  <EnhancedStorySection
    reverse
    title="No Added Sugar"
    description={`We never use added sugar or artificial sweeteners.
The natural sweetness of tender coconuts gives the authentic taste — nothing more, nothing less.`}
    image="https://assets.clevelandclinic.org/m/646feb3ffdd47f1d/webimage-CoconutWater-637330250-770x533-1_jpg.png"
    smallImage="/images/small/main2.avif"
  />

  <EnhancedStorySection
    title="No Preservatives"
    description={`Zero preservatives. Zero chemicals. Zero stabilizers.
Every bottle carries untouched coconut goodness — just the way nature intended.`}
    image="https://images.pexels.com/photos/2005824/pexels-photo-2005824.jpeg"
    smallImage="/images/small/main3.avif"
  />
</section>

     
 <CoconutBenefits />
 <PromiseValuesSection/>
 <Testimonials/>


     

    </>
  );
}
