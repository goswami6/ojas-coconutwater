// src/components/HighlightCards.jsx
import React, { useEffect, useState } from "react";
import * as FaIcons from "react-icons/fa";

export default function HighlightCards() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/highlight-section")
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch((e) => console.error(e));
  }, []);

  if (!data) return null;

  return (
    <section style={{ padding: "50px 20px", textAlign: "center", backgroundColor: "#f9f9f9" }}>
      <h2 className="text-4xl md:text-5xl font-extrabold text-[#1C5D32] mb-12">
        {data.heading}
      </h2>
      {data.subHeading && <p className="text-[#4B7F4B] mb-8">{data.subHeading}</p>}

      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 25 }}>
        {(data.cards || []).map((card, index) => {
          const Icon = FaIcons[card.icon] || FaIcons.FaTint;
          return (
            <div
              key={index}
              style={{
                flex: "1 1 200px",
                maxWidth: "240px",
                padding: "30px 20px",
                borderRadius: "20px",
                background: card.bg || "linear-gradient(135deg, #a8e6cf, #dcedc1)",
                boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                transition: "transform 0.4s, box-shadow 0.4s",
                cursor: "pointer"
              }}
              className="hover:translate-y-[-8px]"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-10px)";
                e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.25)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
              }}
            >
              <div style={{ marginBottom: "20px", width: "60px", height: "60px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.2)", marginLeft: "auto", marginRight: "auto" }}>
                <Icon size={35} color="#ffffff" />
              </div>
              <h3 style={{ fontSize: "1.3rem", fontWeight: "700", marginBottom: "12px", color: "#333" }}>
                {card.title}
              </h3>
              <p style={{ fontSize: "0.95rem", color: "#333" }}>{card.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
