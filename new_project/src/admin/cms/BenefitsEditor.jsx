import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";
import * as Icons from "lucide-react";

export default function AdminBenefitsEditor() {
  const [form, setForm] = useState({
    headingBig: "",
    headingHighlight: "",
    description: "",
    imageMain: "",
    imageSmall: "",
    benefits: [],
  });

  const [savedData, setSavedData] = useState(null);

  /* --------------------------------------------------
     LOAD DATA
  -------------------------------------------------- */
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/benefits-section");
    const d = res.data || {};

    setForm({
      headingBig: d.headingBig || "",
      headingHighlight: d.headingHighlight || "",
      description: d.description || "",
      imageMain: d.imageMain || "",
      imageSmall: d.imageSmall || "",
      benefits: Array.isArray(d.benefits) ? d.benefits : [],
    });

    setSavedData(d);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateField = (key, value) => setForm({ ...form, [key]: value });

  const updateBenefit = (i, key, value) => {
    const updated = [...form.benefits];
    updated[i][key] = value;
    setForm({ ...form, benefits: updated });
  };

  const addBenefit = () => {
    setForm({
      ...form,
      benefits: [
        ...form.benefits,
        { icon: "Heart", title: "", description: "" },
      ],
    });
  };

  const deleteBenefit = (index) => {
    setForm({
      ...form,
      benefits: form.benefits.filter((_, i) => i !== index),
    });
  };

  /* --------------------------------------------------
     REAL IMAGE UPLOAD FUNCTION
  -------------------------------------------------- */
  const uploadImage = async (file, key) => {
    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await axios.post("http://localhost:5000/api/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      // Save actual uploaded URL to DB
      updateField(key, res.data.imageUrl);
    } catch (err) {
      console.error(err);
      alert("Image upload failed!");
    }
  };

  const handleFile = (e, key) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadImage(file, key);
  };

  /* --------------------------------------------------
     SAVE BENEFITS SECTION
  -------------------------------------------------- */
  const saveSection = async () => {
    await axios.put("http://localhost:5000/api/benefits-section", form, {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
    });

    alert("Benefits Section Updated Successfully!");
    setSavedData(form);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl text-[#2F6C2F] font-extrabold mb-10 tracking-wide">
        Coconut Benefits Editor
      </h1>

      <div className="bg-white p-8 rounded-2xl shadow-xl border border-[#cfeacc] space-y-12">

        {/* ---------------- HEADINGS ---------------- */}
        <div className="p-6 bg-[#F7FFF6] rounded-xl border border-[#bdeac0] shadow-md">
          <h3 className="text-[#2F6C2F] font-bold text-xl mb-4">
            Main Heading
          </h3>

          <input
            className="input w-full border border-[#9bd49b] rounded-lg p-3 mb-4"
            placeholder="Main Heading (Black)"
            value={form.headingBig}
            onChange={(e) => updateField("headingBig", e.target.value)}
          />

          <input
            className="input w-full border border-[#9bd49b] rounded-lg p-3 mb-4"
            placeholder="Highlight Word (Green)"
            value={form.headingHighlight}
            onChange={(e) => updateField("headingHighlight", e.target.value)}
          />

          <textarea
            className="input w-full border border-[#9bd49b] rounded-lg p-3 min-h-[100px]"
            placeholder="Description..."
            value={form.description}
            onChange={(e) => updateField("description", e.target.value)}
          />
        </div>

        {/* ---------------- IMAGES ---------------- */}
        <div className="grid md:grid-cols-2 gap-8">

          {/* MAIN IMAGE */}
          <div className="p-6 bg-[#F7FFF6] rounded-xl border border-[#bdeac0] shadow">
            <h3 className="font-bold text-[#2F6C2F] mb-3">Main Image</h3>

            <input
              className="w-full border border-[#9bd49b] rounded p-3 mb-3"
              placeholder="Main Image URL"
              value={form.imageMain}
              onChange={(e) => updateField("imageMain", e.target.value)}
            />

            <label className="cursor-pointer bg-[#2F6C2F] text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow">
              <FiUploadCloud />
              Upload
              <input type="file" className="hidden" onChange={(e) => handleFile(e, "imageMain")} />
            </label>

            {form.imageMain && (
              <img src={form.imageMain} className="w-48 mt-4 rounded-xl shadow-lg" />
            )}
          </div>

          {/* SMALL IMAGE */}
          <div className="p-6 bg-[#F7FFF6] rounded-xl border border-[#bdeac0] shadow">
            <h3 className="font-bold text-[#2F6C2F] mb-3">Small Image</h3>

            <input
              className="w-full border border-[#9bd49b] rounded p-3 mb-3"
              placeholder="Small Image URL"
              value={form.imageSmall}
              onChange={(e) => updateField("imageSmall", e.target.value)}
            />

            <label className="cursor-pointer bg-[#7FBF6A] text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow">
              <FiUploadCloud />
              Upload
              <input type="file" className="hidden" onChange={(e) => handleFile(e, "imageSmall")} />
            </label>

            {form.imageSmall && (
              <img src={form.imageSmall} className="w-48 mt-4 rounded-xl shadow-lg" />
            )}
          </div>

        </div>

        {/* ---------------- BENEFITS LIST ---------------- */}
        <div>
          <h3 className="text-2xl font-bold text-[#2F6C2F] mb-4">Benefits List</h3>

          {form.benefits.map((b, i) => {
            const IconPreview = Icons[b.icon] || Icons.Heart;

            return (
              <div key={i} className="p-6 bg-[#F7FFF6] rounded-xl border border-[#bdeac0] mb-4 shadow">
                <div className="flex justify-between mb-3">
                  <h4 className="font-bold text-[#2F6C2F]">Benefit #{i + 1}</h4>
                  <button onClick={() => deleteBenefit(i)}>
                    <FiTrash2 className="text-red-500 hover:text-red-700" />
                  </button>
                </div>

                <div className="flex items-center gap-4 mb-3">
                  <IconPreview size={32} className="text-[#4CAF50]" />
                  <input
                    className="w-full border p-3 rounded"
                    placeholder="Icon name"
                    value={b.icon}
                    onChange={(e) => updateBenefit(i, "icon", e.target.value)}
                  />
                </div>

                <input
                  className="w-full border p-3 rounded mb-3"
                  placeholder="Title"
                  value={b.title}
                  onChange={(e) => updateBenefit(i, "title", e.target.value)}
                />

                <textarea
                  className="w-full border p-3 rounded"
                  placeholder="Description"
                  value={b.description}
                  onChange={(e) => updateBenefit(i, "description", e.target.value)}
                />
              </div>
            );
          })}

          <button
            onClick={addBenefit}
            className="bg-[#7FBF6A] text-white px-6 py-2 rounded-lg shadow hover:bg-[#6bbc60]"
          >
            + Add Benefit
          </button>
        </div>

        {/* ---------------- SAVE BUTTON ---------------- */}
        <button
          onClick={saveSection}
          className="bg-[#2F6C2F] text-white px-10 py-3 rounded-xl shadow-lg hover:bg-[#245c26]"
        >
          Save Benefits
        </button>

      </div>

      {/* ---------------- PREVIEW ---------------- */}
      {savedData && (
        <div className="mt-12 bg-white p-8 rounded-2xl shadow-xl border border-[#cfeacc]">

          <h3 className="text-3xl font-bold text-[#2F6C2F] mb-6">Live Preview</h3>

          <h1 className="text-4xl font-extrabold text-[#2A2A2A]">
            {savedData.headingBig}{" "}
            <span className="text-[#4CAF50]">{savedData.headingHighlight}</span>
          </h1>

          <p className="mt-4 text-gray-600">{savedData.description}</p>

          <div className="flex gap-8 mt-8">
            {savedData.imageMain && <img src={savedData.imageMain} className="w-56 rounded-xl shadow-lg" />}
            {savedData.imageSmall && <img src={savedData.imageSmall} className="w-40 rounded-xl shadow-lg" />}
          </div>

          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {savedData.benefits.map((b, i) => {
              const IconNow = Icons[b.icon] || Icons.Heart;

              return (
                <div key={i} className="p-5 border rounded-xl bg-[#F7FFF6] flex gap-4 shadow">
                  <IconNow size={34} className="text-[#4CAF50]" />
                  <div>
                    <h4 className="font-bold text-lg">{b.title}</h4>
                    <p className="text-gray-600 text-sm">{b.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      )}

    </div>
  );
}
