import React from "react";
import FAQSection from "../../sections/FAQSection";
import ScrollReveal from "../../../components/ScrollReveal";

export default function KnowMore() {
  return (
    <>
      {/* ---------------- HERO SECTION ---------------- */}
      <section
        className="w-full px-6 md:px-20 py-32 relative overflow-hidden"
        style={{
          backgroundImage:
            "url('https://png.pngtree.com/thumb_back/fh260/background/20240408/pngtree-coconut-water-or-coconut-juice-image_15651394.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#F4FBEF]/90 via-[#F4FBEF]/70 to-[#2F6C2F]/30"></div>

        <ScrollReveal>
          <div className="relative max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-[#2F6C2F] tracking-tight mb-6 drop-shadow-lg">
              Know More About Us
            </h1>

            <p className="text-lg md:text-xl text-[#4B7F4B] max-w-2xl mx-auto leading-relaxed drop-shadow">
              Discover our journey, our mission, and how we support local farmers
              with purity and sustainability.
            </p>
          </div>
        </ScrollReveal>

        {/* Glow Shapes */}
        <div className="absolute top-10 right-10 w-40 h-40 bg-[#C7E3C2] rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-10 left-10 w-48 h-48 bg-[#A3D7A4] rounded-full blur-3xl opacity-40"></div>
      </section>

      {/* ---------------- BRAND STORY ---------------- */}
      <section className="px-6 md:px-24 py-24 bg-[#F4FBEF]">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-center">
            <img
              src="https://img.freepik.com/premium-photo/coconut-water-concept-tasty-natural-coconut-drink_185193-146711.jpg"
              className="w-full rounded-3xl shadow-xl object-cover"
            />

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#2F6C2F]">Our Story</h2>
              <p className="text-[#4B7F4B] text-lg leading-relaxed">
                B Natural started with a passion to deliver pure, fresh, and natural
                coconut water directly from local farms. Our mission is rooted in
                quality, sustainability, and transparency.
              </p>
              <p className="text-[#4B7F4B] text-lg leading-relaxed">
                Every sip reflects our commitment to purity and the love of the farmers
                who help us make it possible.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ---------------- NEWS SECTION ---------------- */}
      <section className="px-6 md:px-24 py-24 bg-white">
        <ScrollReveal>
          <h2 className="text-4xl font-bold text-[#2F6C2F] text-center mb-16">
            Latest News & Updates
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              img: "https://img.freepik.com/free-vector/news-background_23-2148893195.jpg",
              title: "Fresh Coconut Water Launched",
              text: "100% natural tender coconut water sourced from local farms.",
            },
            {
              img: "https://img.freepik.com/free-vector/farmers-market_1308-38245.jpg",
              title: "Supporting Local Farmers",
              text: "We empower farmers and practice sustainable harvesting.",
            },
            {
              img: "https://img.freepik.com/free-vector/organic-food-delivery-concept_23-2148886932.jpg",
              title: "Seasonal Offers",
              text: "Grab our exclusive seasonal offers and stay naturally refreshed!",
            },
          ].map((item, index) => (
            <ScrollReveal delay={index * 0.2} key={index}>
              <div className="bg-[#F4FBEF] rounded-3xl shadow-md hover:shadow-xl p-6 transition">
                <img
                  src={item.img}
                  className="w-full h-52 object-cover rounded-2xl mb-6"
                />
                <h3 className="text-xl font-semibold text-[#2F6C2F] mb-2">
                  {item.title}
                </h3>
                <p className="text-[#4B7F4B] text-sm leading-relaxed">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ---------------- SUPPORTING FARMERS ---------------- */}
      <section className="px-6 md:px-24 py-24 bg-[#F4FBEF]">
        <ScrollReveal>
          <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-[#2F6C2F]">
                Supporting Farmers
              </h2>
              <p className="text-[#4B7F4B] text-lg leading-relaxed">
                We ensure fair pricing, sustainable farming, and a long-term commitment
                to improving farmers' lives. Your support helps hundreds of farmers grow.
              </p>
            </div>

            <img
              src="https://thumbs.dreamstime.com/b/indian-farmer-coconut-garden-man-farming-planting-tree-vector-illustration-176108910.jpg"
              className="w-full rounded-3xl shadow-xl object-cover"
            />
          </div>
        </ScrollReveal>
      </section>

      {/* ---------------- FAQ SECTION ---------------- */}
      <ScrollReveal>
        <FAQSection />
      </ScrollReveal>

      {/* ---------------- BLOG SECTION ---------------- */}
      <section className="w-full py-24 px-6 md:px-24 bg-white">
        <ScrollReveal>
          <h2 className="text-4xl font-bold text-[#2F6C2F] text-center mb-16">
            From Our Blog
          </h2>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              img: "https://thumbs.dreamstime.com/b/fresh-coconut-water-glass-bottle-331783930.jpg",
              title: "Benefits of Coconut Water",
              text: "Nature’s perfect hydration drink with endless benefits.",
            },
            {
              img: "https://thumbs.dreamstime.com/b/farmer-carrying-basket-harvesting-coconuts-tropical-coconut-plantation-farmer-harvesting-coconuts-wicker-basket-349333367.jpg",
              title: "Empowering Farmers",
              text: "How we uplift the farming community for a brighter future.",
            },
            {
              img: "https://png.pngtree.com/png-clipart/20230414/original/pngtree-summer-iced-coconut-water-png-image_9054322.png",
              title: "Seasonal Promotions",
              text: "Stay updated with offers, new products, and natural freshness!",
            },
          ].map((item, index) => (
            <ScrollReveal delay={index * 0.2} key={index}>
              <div className="bg-[#F4FBEF] rounded-3xl shadow-md overflow-hidden hover:shadow-xl transition">
                <img src={item.img} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#2F6C2F] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[#4B7F4B] text-sm">{item.text}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ---------------- NEWSLETTER ---------------- */}
      <section className="px-6 md:px-24 py-24 bg-[#F4FBEF] relative overflow-hidden">
        <ScrollReveal>
          <div className="max-w-xl mx-auto text-center relative z-10">
            <h2 className="text-4xl font-bold text-[#2F6C2F] mb-4">
              Stay Updated!
            </h2>
            <p className="text-[#4B7F4B] mb-10 text-lg">
              Subscribe for offers, updates, and product releases.
            </p>

            <div className="flex items-center justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 w-64 md:w-80 rounded-l-xl border border-gray-300 shadow-sm focus:ring-2 focus:ring-[#2F6C2F]"
              />
              <button className="px-6 py-3 bg-[#2F6C2F] text-white rounded-r-xl hover:bg-[#265A26] transition shadow-lg">
                Subscribe
              </button>
            </div>
          </div>
        </ScrollReveal>

        {/* Glow shapes */}
        <div className="absolute top-20 left-20 w-40 h-40 bg-[#C7E3C2] rounded-full blur-3xl opacity-40"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-[#A3D7A4] rounded-full blur-3xl opacity-40"></div>
      </section>
    </>
  );
}
