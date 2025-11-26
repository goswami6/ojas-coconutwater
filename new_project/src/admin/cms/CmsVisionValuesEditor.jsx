import { useEffect, useState } from "react";
import axios from "axios";
import * as Icons from "react-icons/fa";
import { FiTrash2, FiPlus, FiUploadCloud } from "react-icons/fi";

export default function CmsVisionValuesEditor() {
  const [form, setForm] = useState({
    visionTitle: "",
    visionDescription: "",
    bgImage: "",
    sideImage: "",
    values: []
  });

  const [iconList] = useState(Object.keys(Icons));

  /** Fetch Data */
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/vision-values");
    const d = res.data;

    setForm({
      visionTitle: d.visionTitle || "",
      visionDescription: d.visionDescription || "",
      bgImage: d.bgImage || "",
      sideImage: d.sideImage || "",
      values: Array.isArray(d.values) ? d.values : [],
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateField = (key, value) => setForm({ ...form, [key]: value });

  const updateValueItem = (i, key, value) => {
    const updated = [...form.values];
    updated[i][key] = value;
    setForm({ ...form, values: updated });
  };

  const addValue = () =>
    setForm({
      ...form,
      values: [...form.values, { icon: "FaLeaf", title: "", description: "" }],
    });

  const deleteValue = (idx) =>
    setForm({
      ...form,
      values: form.values.filter((_, i) => i !== idx),
    });

  /** ----------------------- IMAGE UPLOAD ----------------------- */
  const uploadImage = async (file, key) => {
    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await axios.post("http://localhost:5000/api/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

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

  /** Save to Backend */
  const saveChanges = async () => {
    await axios.put(
      "http://localhost:5000/api/vision-values",
      form,
      { headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") } }
    );

    alert("Vision & Values updated successfully!");
    fetchData();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold text-[#2F6C2F] mb-10">
        Vision & Values Editor
      </h1>

      {/* EDITOR CARD */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border space-y-10">

        {/* ========= VISION SECTION ========= */}
        <div className="p-6 bg-[#F7FFF6] rounded-xl border shadow">
          <h3 className="text-xl font-bold text-[#2F6C2F] mb-4">Vision Section</h3>

          <input
            className="w-full border p-3 rounded-lg mb-4"
            placeholder="Vision Title"
            value={form.visionTitle}
            onChange={(e) => updateField("visionTitle", e.target.value)}
          />

          <textarea
            className="w-full border p-3 rounded-lg min-h-[120px]"
            placeholder="Vision Description"
            value={form.visionDescription}
            onChange={(e) => updateField("visionDescription", e.target.value)}
          />
        </div>

        {/* ========= IMAGES SECTION ========= */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* BACKGROUND IMAGE */}
          <div className="p-6 bg-[#F7FFF6] rounded-xl border shadow">
            <h3 className="font-bold text-[#2F6C2F] mb-3">Background Image</h3>

            <input
              className="w-full border p-2 rounded mb-3"
              placeholder="Image URL"
              value={form.bgImage}
              onChange={(e) => updateField("bgImage", e.target.value)}
            />

            {/* Upload button */}
            <label className="cursor-pointer bg-[#2F6C2F] text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input type="file" className="hidden" onChange={(e) => handleFile(e, "bgImage")} />
            </label>

            {form.bgImage && (
              <img src={form.bgImage} alt="" className="w-full mt-3 rounded-xl shadow" />
            )}
          </div>

          {/* SIDE IMAGE */}
          <div className="p-6 bg-[#F7FFF6] rounded-xl border shadow">
            <h3 className="font-bold text-[#2F6C2F] mb-3">Side Image</h3>

            <input
              className="w-full border p-2 rounded mb-3"
              placeholder="Image URL"
              value={form.sideImage}
              onChange={(e) => updateField("sideImage", e.target.value)}
            />

            {/* Upload button */}
            <label className="cursor-pointer bg-[#7FBF6A] text-white px-4 py-2 rounded-lg inline-flex items-center gap-2">
              <FiUploadCloud /> Upload
              <input type="file" className="hidden" onChange={(e) => handleFile(e, "sideImage")} />
            </label>

            {form.sideImage && (
              <img src={form.sideImage} alt="" className="w-full mt-3 rounded-xl shadow" />
            )}
          </div>
        </div>

        {/* ========= VALUES SECTION ========= */}
        <div>
          <h3 className="text-2xl font-bold text-[#2F6C2F] mb-4">Values List</h3>

          {form.values.map((item, i) => {
            const IconComponent = Icons[item.icon] || Icons["FaLeaf"];

            return (
              <div key={i} className="p-5 bg-[#F7FFF6] rounded-xl border mb-4 shadow">

                <div className="flex justify-between mb-3">
                  <h4 className="font-bold text-[#2F6C2F]">Value #{i + 1}</h4>
                  <button onClick={() => deleteValue(i)} className="text-red-500">
                    <FiTrash2 size={20} />
                  </button>
                </div>

                {/* Icon Selector */}
                <label className="font-semibold text-[#2F6C2F]">Icon</label>
                <select
                  className="w-full border p-2 rounded mb-3"
                  value={item.icon}
                  onChange={(e) => updateValueItem(i, "icon", e.target.value)}
                >
                  {iconList.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>

                <div className="mb-3 text-green-600">
                  <IconComponent size={30} />
                </div>

                <input
                  className="w-full border p-2 rounded mb-3"
                  placeholder="Title"
                  value={item.title}
                  onChange={(e) => updateValueItem(i, "title", e.target.value)}
                />

                <textarea
                  className="w-full border p-2 rounded"
                  placeholder="Description"
                  value={item.description}
                  onChange={(e) => updateValueItem(i, "description", e.target.value)}
                />
              </div>
            );
          })}

          <button
            onClick={addValue}
            className="bg-[#7FBF6A] text-white px-6 py-2 rounded-lg shadow flex items-center gap-2"
          >
            <FiPlus /> Add Value
          </button>
        </div>

        {/* SAVE BUTTON */}
        <button
          onClick={saveChanges}
          className="bg-[#2F6C2F] text-white px-10 py-3 mt-6 rounded-xl shadow-lg"
        >
          Save Section
        </button>
      </div>

      {/* ===== LIVE PREVIEW ===== */}
      <div className="mt-16 bg-white p-10 rounded-2xl shadow-xl border">
        <h2 className="text-3xl font-bold text-[#2F6C2F] mb-6">Live Preview</h2>

        {/* Vision Preview */}
        <div
          className="p-10 rounded-xl mb-10 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${form.bgImage})` }}
        >
          <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-xl"></div>

          <div className="relative z-10 text-center px-6">
            <h1 className="text-4xl font-bold text-[#1C5D32] mb-4">
              {form.visionTitle || "Vision Title"}
            </h1>

            <p className="text-gray-700 max-w-3xl mx-auto">
              {form.visionDescription || "Vision description will appear here."}
            </p>
          </div>
        </div>

        {/* Side Image */}
        {form.sideImage && (
          <img
            src={form.sideImage}
            alt=""
            className="w-full max-w-xl mx-auto rounded-xl shadow mb-10"
          />
        )}

        {/* Values Preview */}
        <div className="grid md:grid-cols-2 gap-6">
          {form.values.map((item, i) => {
            const IconComponent = Icons[item.icon] || Icons["FaLeaf"];
            return (
              <div key={i} className="flex items-start gap-4 p-5 bg-[#F7FFF6] rounded-xl shadow">
                <IconComponent size={30} className="text-green-600" />
                <div>
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-gray-700">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
