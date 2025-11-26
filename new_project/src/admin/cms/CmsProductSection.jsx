import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud } from "react-icons/fi";

export default function CmsProductSection() {
  const [form, setForm] = useState({
    headingTop: "",
    headingSmall: "",
    headingLarge: "",
    description: "",
    btn1Text: "",
    btn1Link: "",
    btn2Text: "",
    btn2Link: "",
    backImage: "",
    frontImage: "",
  });

  /* ---------------- FETCH DATA ---------------- */
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/product-section");
    setForm(res.data || {});
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ---------------- UPLOAD IMAGE TO BACKEND ---------------- */
  const uploadImage = async (file, key) => {
    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await axios.post("http://localhost:5000/api/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setForm({ ...form, [key]: res.data.imageUrl }); // /uploads/file.png
    } catch (err) {
      console.error("Upload Error:", err);
      alert("Image upload failed!");
    }
  };

  /* ---------------- SAVE SECTION ---------------- */
  const saveData = async () => {
    await axios.put("http://localhost:5000/api/product-section", form, {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
    });

    alert("Product Section Updated Successfully!");
  };

  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-4xl font-extrabold text-[#2F6C2F] mb-10">
        Product Section Editor
      </h1>

      {/* Form Wrapper */}
      <div className="bg-white rounded-xl shadow-xl border-2 border-[#C8EFC4] p-8 space-y-10">

        {/* Top Heading */}
        <div className="space-y-2">
          <label className="font-semibold text-[#2F6C2F]">Main Heading (Top)</label>
          <input
            className="w-full px-4 py-3 border border-[#7FBF6A] rounded-lg"
            value={form.headingTop}
            onChange={(e) => setForm({ ...form, headingTop: e.target.value })}
            placeholder="Enter top center heading"
          />
        </div>

        {/* Small + Large Headings */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="font-semibold text-[#2F6C2F]">Small Heading</label>
            <input
              className="w-full px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.headingSmall}
              onChange={(e) => setForm({ ...form, headingSmall: e.target.value })}
              placeholder="Small Heading"
            />
          </div>

          <div>
            <label className="font-semibold text-[#2F6C2F]">Large Heading</label>
            <input
              className="w-full px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.headingLarge}
              onChange={(e) => setForm({ ...form, headingLarge: e.target.value })}
              placeholder="Large Heading"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="font-semibold text-[#2F6C2F]">Description</label>
          <textarea
            className="w-full px-4 py-3 min-h-[120px] border border-[#7FBF6A] rounded-lg"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Write product description..."
          />
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-6 bg-[#F4FFF3] p-4 border border-[#C8EFC4] rounded-lg">

          <div>
            <label className="font-semibold text-[#2F6C2F]">Button 1 Text</label>
            <input
              className="w-full mt-1 px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.btn1Text}
              onChange={(e) => setForm({ ...form, btn1Text: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-[#2F6C2F]">Button 1 Link</label>
            <input
              className="w-full mt-1 px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.btn1Link}
              onChange={(e) => setForm({ ...form, btn1Link: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-[#2F6C2F]">Button 2 Text</label>
            <input
              className="w-full mt-1 px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.btn2Text}
              onChange={(e) => setForm({ ...form, btn2Text: e.target.value })}
            />
          </div>

          <div>
            <label className="font-semibold text-[#2F6C2F]">Button 2 Link</label>
            <input
              className="w-full mt-1 px-4 py-3 border border-[#7FBF6A] rounded-lg"
              value={form.btn2Link}
              onChange={(e) => setForm({ ...form, btn2Link: e.target.value })}
            />
          </div>

        </div>

        {/* Image Uploads */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* BACK IMAGE */}
          <div className="space-y-3">
            <p className="font-semibold text-[#2F6C2F]">Background Image</p>

            <input
              className="px-4 py-3 w-full border border-[#7FBF6A] rounded-lg"
              value={form.backImage}
              onChange={(e) => setForm({ ...form, backImage: e.target.value })}
              placeholder="Back Image URL"
            />

            <label className="cursor-pointer bg-[#7FBF6A] text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input
                type="file"
                className="hidden"
                onChange={(e) => uploadImage(e.target.files[0], "backImage")}
              />
            </label>

            {form.backImage && (
              <img src={form.backImage} className="w-40 rounded-lg shadow" />
            )}
          </div>

          {/* FRONT IMAGE */}
          <div className="space-y-3">
            <p className="font-semibold text-[#2F6C2F]">Front Image</p>

            <input
              className="px-4 py-3 w-full border border-[#7FBF6A] rounded-lg"
              value={form.frontImage}
              onChange={(e) => setForm({ ...form, frontImage: e.target.value })}
              placeholder="Front Image URL"
            />

            <label className="cursor-pointer bg-[#2F6C2F] text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input
                type="file"
                className="hidden"
                onChange={(e) => uploadImage(e.target.files[0], "frontImage")}
              />
            </label>

            {form.frontImage && (
              <img src={form.frontImage} className="w-40 rounded-lg shadow" />
            )}
          </div>

        </div>

        {/* Save Button */}
        <button
          onClick={saveData}
          className="bg-[#2F6C2F] text-white px-8 py-3 rounded-lg shadow hover:bg-[#245c26]"
        >
          Save Changes
        </button>
      </div>

      <div className="mt-12 bg-white rounded-xl shadow-xl border-2 border-[#C8EFC4] p-6">
        <h3 className="text-3xl font-bold text-[#2F6C2F] mb-6">Preview</h3>

        <table className="w-full border border-[#C8EFC4] rounded-lg">
          <tbody>

            <tr className="border-b border-[#C8EFC4]">
              <td className="p-3 font-semibold text-[#2F6C2F]">Top Heading</td>
              <td className="p-3">{form.headingTop}</td>
            </tr>

            <tr className="border-b border-[#C8EFC4]">
              <td className="p-3 font-semibold text-[#2F6C2F]">Small Heading</td>
              <td className="p-3">{form.headingSmall}</td>
            </tr>

            <tr className="border-b border-[#C8EFC4]">
              <td className="p-3 font-semibold text-[#2F6C2F]">Large Heading</td>
              <td className="p-3">{form.headingLarge}</td>
            </tr>

            <tr className="border-b border-[#C8EFC4]">
              <td className="p-3 font-semibold text-[#2F6C2F]">Description</td>
              <td className="p-3">{form.description}</td>
            </tr>

            <tr className="border-b border-[#C8EFC4]">
              <td className="p-3 font-semibold text-[#2F6C2F]">Back Image</td>
              <td className="p-3"><img src={form.backImage} className="w-28 rounded shadow" /></td>
            </tr>

            <tr>
              <td className="p-3 font-semibold text-[#2F6C2F]">Front Image</td>
              <td className="p-3"><img src={form.frontImage} className="w-28 rounded shadow" /></td>
            </tr>

          </tbody>
        </table>
      </div>

    </div>
  );
}







