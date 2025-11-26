import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";

export default function CmsStory() {
  const [form, setForm] = useState({
    headingSmall: "",
    headingLarge: "",
    description: "",
    buttonText: "",
    buttonLink: "",
    mainImage: "",
    floatingImage: "",
  });

  const [savedData, setSavedData] = useState(null);

  /* ---------------- FETCH STORY DATA ---------------- */
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/story");

    if (res.data) {
      setForm(res.data);
      setSavedData(res.data);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ---------------- UPLOAD IMAGE TO BACKEND ---------------- */
  const uploadImage = async (file, key) => {
    try {
      const formData = new FormData();
      formData.append("image", file);

      const res = await axios.post(
        "http://localhost:5000/api/upload",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      // Backend returns -> /uploads/filename.png
      const imageUrl = res.data.imageUrl;

      setForm({ ...form, [key]: imageUrl });
    } catch (error) {
      console.error("Upload error:", error);
      alert("Image upload failed!");
    }
  };

  /* ---------------- SAVE STORY DATA ---------------- */
  const saveStory = async () => {
    await axios.put("http://localhost:5000/api/story", form, {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
    });

    alert("Story Section Updated!");
    setSavedData(form);
  };

  return (
    <div className="p-8">
      <h2 className="text-4xl text-[#2F6C2F] font-extrabold mb-10">
        Story Section Editor
      </h2>

      <div className="bg-white shadow-xl rounded-xl p-8 border-2 border-[#b7dfb7] space-y-10">

        {/* HEADINGS */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Story Headings
          </label>

          <input
            className="input w-full border border-[#9bd49b] rounded-lg mb-3"
            placeholder="Small Heading"
            value={form.headingSmall}
            onChange={(e) => setForm({ ...form, headingSmall: e.target.value })}
          />

          <input
            className="input w-full border border-[#9bd49b] rounded-lg"
            placeholder="Large Heading"
            value={form.headingLarge}
            onChange={(e) => setForm({ ...form, headingLarge: e.target.value })}
          />
        </div>

        {/* DESCRIPTION */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Description
          </label>

          <textarea
            className="input w-full min-h-[120px] border border-[#9bd49b] rounded-lg"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
        </div>

        {/* BUTTON SETTINGS */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Button Settings
          </label>

          <div className="grid grid-cols-2 gap-4">
            <input
              className="input border border-[#9bd49b] rounded-lg"
              placeholder="Button Text"
              value={form.buttonText}
              onChange={(e) => setForm({ ...form, buttonText: e.target.value })}
            />
            <input
              className="input border border-[#9bd49b] rounded-lg"
              placeholder="Button Link"
              value={form.buttonLink}
              onChange={(e) => setForm({ ...form, buttonLink: e.target.value })}
            />
          </div>
        </div>

        {/* MAIN IMAGE */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Main Image
          </label>

          <div className="flex items-center gap-4 mb-3">
            <input
              className="input flex-1 border border-[#9bd49b] rounded-lg"
              placeholder="Main Image URL"
              value={form.mainImage}
              onChange={(e) => setForm({ ...form, mainImage: e.target.value })}
            />

            <label className="cursor-pointer bg-[#2F6C2F] text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input
                type="file"
                className="hidden"
                onChange={(e) => uploadImage(e.target.files[0], "mainImage")}
              />
            </label>
          </div>

          {form.mainImage && (
            <img src={form.mainImage} className="w-44 rounded-xl shadow" />
          )}
        </div>

        {/* FLOATING IMAGE */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Floating Image
          </label>

          <div className="flex items-center gap-4 mb-3">
            <input
              className="input flex-1 border border-[#9bd49b] rounded-lg"
              placeholder="Floating Image URL"
              value={form.floatingImage}
              onChange={(e) => setForm({ ...form, floatingImage: e.target.value })}
            />

            <label className="cursor-pointer bg-[#7FBF6A] text-white px-4 py-2 rounded-lg flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input
                type="file"
                className="hidden"
                onChange={(e) => uploadImage(e.target.files[0], "floatingImage")}
              />
            </label>
          </div>

          {form.floatingImage && (
            <img src={form.floatingImage} className="w-32 rounded-xl shadow" />
          )}
        </div>

        <button
          onClick={saveStory}
          className="bg-[#2F6C2F] text-white px-8 py-3 rounded-xl shadow-lg hover:bg-[#245c26]"
        >
          Save Story Section
        </button>
      </div>

      {/* PREVIEW */}
      {savedData && (
        <div className="mt-12 bg-white p-6 rounded-xl shadow-lg border">
          <h3 className="text-3xl font-bold text-[#2F6C2F] mb-6">
            Live Preview
          </h3>

          <img src={savedData.mainImage} className="w-40 mb-4 rounded shadow" />
          <img src={savedData.floatingImage} className="w-32 rounded shadow" />
        </div>
      )}
    </div>
  );
}
