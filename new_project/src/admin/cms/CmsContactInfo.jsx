import { useEffect, useState } from "react";
import axios from "axios";
import { FiPhone, FiMail, FiMapPin, FiGlobe, FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

export default function CmsContactInfo() {
  const [form, setForm] = useState({
    phone: "",
    email: "",
    address: "",
    facebook: "",
    instagram: "",
    twitter: "",
  });

  const [savedData, setSavedData] = useState(null);

  // Fetch Contact Info
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/contact-info");
    setForm(res.data || {});
    setSavedData(res.data || {});
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateField = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // Save Contact Info
  const saveData = async () => {
    await axios.put(
      "http://localhost:5000/api/contact-info",
      form,
      {
        headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") }
      }
    );

    alert("Contact Information Updated!");
    fetchData();
  };

  // LIVE Google Map Preview
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAP_KEY&q=${encodeURIComponent(
    form.address || ""
  )}`;

  return (
    <div className="p-8">
      <h1 className="text-4xl text-[#2F6C2F] font-extrabold mb-10">Contact Info Editor</h1>

      {/* Main Editor Card */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-[#cfeacc] space-y-6">

        {/* Phone */}
        <div>
          <label className="font-semibold text-[#2F6C2F] flex items-center gap-2">
            <FiPhone /> Phone Number
          </label>
          <input
            className="w-full p-3 border rounded-lg border-[#9bd49b] mt-2"
            placeholder="Enter phone number"
            value={form.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
        </div>

        {/* Email */}
        <div>
          <label className="font-semibold text-[#2F6C2F] flex items-center gap-2">
            <FiMail /> Email
          </label>
          <input
            className="w-full p-3 border rounded-lg border-[#9bd49b] mt-2"
            placeholder="Enter email"
            value={form.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
        </div>

        {/* Address */}
        <div>
          <label className="font-semibold text-[#2F6C2F] flex items-center gap-2">
            <FiMapPin /> Address
          </label>
          <textarea
            className="w-full p-3 border rounded-lg border-[#9bd49b] mt-2"
            placeholder="Enter address"
            rows="3"
            value={form.address}
            onChange={(e) => updateField("address", e.target.value)}
          ></textarea>
        </div>

        {/* Social Links */}
        <div>
          <label className="font-semibold text-[#2F6C2F] flex items-center gap-2 mb-3">
            <FiGlobe /> Social Links
          </label>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <FiFacebook className="inline mr-2 text-blue-600" />
              <input
                className="w-full p-2 border rounded-md"
                placeholder="Facebook URL"
                value={form.facebook}
                onChange={(e) => updateField("facebook", e.target.value)}
              />
            </div>

            <div>
              <FiInstagram className="inline mr-2 text-pink-600" />
              <input
                className="w-full p-2 border rounded-md"
                placeholder="Instagram URL"
                value={form.instagram}
                onChange={(e) => updateField("instagram", e.target.value)}
              />
            </div>

            <div>
              <FiTwitter className="inline mr-2 text-sky-500" />
              <input
                className="w-full p-2 border rounded-md"
                placeholder="Twitter URL"
                value={form.twitter}
                onChange={(e) => updateField("twitter", e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={saveData}
          className="bg-[#2F6C2F] text-white px-8 py-3 rounded-xl shadow-lg hover:bg-[#245c26]"
        >
          Save Contact Info
        </button>
      </div>

      {/* ===================== LIVE PREVIEW SECTION ===================== */}
      {savedData && (
        <div className="mt-12 bg-white p-6 rounded-xl shadow-xl border border-[#d7f0d5]">
          <h2 className="text-3xl font-bold text-[#2F6C2F] mb-6">Live Preview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            {/* Contact Preview */}
            <div>
              <p><strong>📞 Phone:</strong> {savedData.phone}</p>
              <p><strong>📧 Email:</strong> {savedData.email}</p>
              <p><strong>📍 Address:</strong> {savedData.address}</p>

              <div className="mt-4">
                <p><strong>🌐 Social Links:</strong></p>
                <ul className="list-disc ml-6 mt-2">
                  {savedData.facebook && <li>Facebook: {savedData.facebook}</li>}
                  {savedData.instagram && <li>Instagram: {savedData.instagram}</li>}
                  {savedData.twitter && <li>Twitter: {savedData.twitter}</li>}
                </ul>
              </div>
            </div>

            {/* Live Map */}
            <div>
              <h3 className="text-xl font-bold text-[#2F6C2F] mb-3">Live Map</h3>
              <iframe
                className="w-full h-64 rounded-xl shadow border"
                src={mapUrl}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
