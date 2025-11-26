import { useEffect, useState } from "react";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  // Dynamic Contact Info
  const [contactInfo, setContactInfo] = useState({
    phone: "",
    email: "",
    address: "",
    facebook: "",
    instagram: "",
    twitter: "",
  });

  // Fetch contact info from backend
  const fetchContactInfo = async () => {
    const res = await fetch("http://localhost:5000/api/contact-info");
    const data = await res.json();
    setContactInfo(data);
  };

  useEffect(() => {
    fetchContactInfo();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit Contact Form
  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/contact-messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    alert("Thank you for contacting us!");

    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  // Auto-generate map URL
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAP_KEY&q=${encodeURIComponent(
    contactInfo.address || ""
  )}`;

  return (
    <section className="w-full min-h-screen py-20 px-6 md:px-20 bg-[#F4FBEF]">
      {/* Heading */}
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-[#2F6C2F] mb-4">
          Contact Us
        </h1>
        <p className="text-[#4B7F4B] text-lg">
          We’d love to hear from you! Send us your queries or feedback and we’ll get back to you soon.
        </p>
      </div>

      {/* Form + Info */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-lg">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your Name"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6C2F]"
            required
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your Email"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6C2F]"
            required
          />

          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6C2F]"
          />

          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows="5"
            placeholder="Your Message"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2F6C2F]"
            required
          />

          <button
            type="submit"
            className="px-6 py-3 bg-[#2F6C2F] text-white rounded-full shadow hover:bg-[#265a26]"
          >
            Send Message
          </button>
        </form>

        {/* Dynamic Contact Info */}
        <div className="space-y-6 bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold text-[#2F6C2F] mb-4">Get in Touch</h2>

          <p className="text-[#4B7F4B]">Phone: {contactInfo.phone}</p>
          <p className="text-[#4B7F4B]">Email: {contactInfo.email}</p>
          <p className="text-[#4B7F4B]">Address: {contactInfo.address}</p>

          <div className="flex gap-4 mt-4">
            {contactInfo.facebook && (
              <a href={contactInfo.facebook} className="text-[#2F6C2F] font-bold hover:underline">
                Facebook
              </a>
            )}
            {contactInfo.instagram && (
              <a href={contactInfo.instagram} className="text-[#2F6C2F] font-bold hover:underline">
                Instagram
              </a>
            )}
            {contactInfo.twitter && (
              <a href={contactInfo.twitter} className="text-[#2F6C2F] font-bold hover:underline">
                Twitter
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Dynamic Map */}
      <div className="mt-16">
        <iframe
          className="w-full h-80 rounded-2xl shadow-lg"
          src={mapUrl}
          allowFullScreen
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
