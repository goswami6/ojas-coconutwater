import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";

export default function CmsHero() {
  const [form, setForm] = useState({
    logo: "",
    tagline: "",
    titles: [],
    description: "",
    btn1: "",
    btn2: "",
    leftCardTitle: "",
    leftCardImg: "",
    rightCardTitle: "",
    rightCardImg: "",
  });

  const [titleInput, setTitleInput] = useState("");
  const [savedData, setSavedData] = useState(null);

  /* ----------------------- FETCH HERO DATA ------------------------ */
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/hero");
    const h = res.data;

    setForm({
      logo: h?.logo || "",
      tagline: h?.tagline || "",
      titles: h?.titles || [],
      description: h?.description || "",
      btn1: h?.btn1 || "",
      btn2: h?.btn2 || "",
      leftCardTitle: h?.leftCard?.title || "",
      leftCardImg: h?.leftCard?.img || "",
      rightCardTitle: h?.rightCard?.title || "",
      rightCardImg: h?.rightCard?.img || "",
    });

    setSavedData(h);
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ----------------------- UPLOAD IMAGE TO BACKEND ------------------------ */
  const handleFileUpload = async (e, key) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("http://localhost:5000/api/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // Save uploaded URL in form
    setForm({ ...form, [key]: res.data.imageUrl });
  };

  /* ----------------------- DELETE IMAGE ------------------------ */
  const deleteImage = (key) => {
    setForm({ ...form, [key]: "" });
  };

  /* ----------------------- DELETE HERO ------------------------ */
  const deleteHero = async () => {
    if (!window.confirm("Are you sure you want to delete the Hero section?"))
      return;

    await axios.delete("http://localhost:5000/api/hero", {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
    });

    alert("Hero section deleted successfully!");
    setSavedData(null);
    fetchData();
  };

  /* ----------------------- SAVE HERO DATA ------------------------ */
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      logo: form.logo,
      tagline: form.tagline,
      titles: form.titles,
      description: form.description,
      btn1: form.btn1,
      btn2: form.btn2,
      leftCard: {
        title: form.leftCardTitle,
        img: form.leftCardImg,
      },
      rightCard: {
        title: form.rightCardTitle,
        img: form.rightCardImg,
      },
    };

    await axios.put("http://localhost:5000/api/hero", payload, {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("adminToken"),
      },
    });

    alert("Hero Updated Successfully!");
    setSavedData(payload);
  };

  return (
    <div className="p-8 bg-[#F4F9F4] min-h-screen">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-4xl font-extrabold text-[#1C5D32] tracking-wide drop-shadow">
          🌿 Hero Section Editor
        </h2>

        <button
          onClick={deleteHero}
          className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-3 
                      rounded-xl flex items-center gap-2 shadow-lg hover:shadow-xl 
                      hover:scale-105 transition-all"
        >
          <FiTrash2 size={18} /> Delete Section
        </button>
      </div>

      {/* MAIN FORM */}
      <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-10 border border-[#dcefd8]">
        <form onSubmit={handleSubmit} className="space-y-10">

          {/* LOGO UPLOAD */}
          <div className="glass-card">
            <h3 className="section-heading">Brand Logo</h3>

            <div className="flex items-center gap-4">
              
              <input
                type="text"
                placeholder="Enter Logo URL"
                className="input-premium flex-1"
                value={form.logo}
                onChange={(e) => setForm({ ...form, logo: e.target.value })}
              />

              <label className="upload-btn">
                <FiUploadCloud size={18} /> Upload
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFileUpload(e, "logo")}
                />
              </label>

              {form.logo && (
                <button type="button" onClick={() => deleteImage("logo")} className="delete-icon">
                  <FiTrash2 size={20} />
                </button>
              )}
            </div>

            {form.logo && <img src={form.logo} className="preview-img-small" />}
          </div>

          {/* TAGLINE */}
          <div className="glass-card">
            <h3 className="section-heading">Tagline</h3>

            <input
              type="text"
              placeholder="Enter tagline text"
              className="input-premium w-full"
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            />
          </div>

          {/* TITLES */}
          <div className="glass-card">
            <h3 className="section-heading">Animated Titles</h3>

            <div className="flex gap-3">
              <input
                type="text"
                placeholder="Enter a new animated title..."
                className="input-premium flex-1"
                value={titleInput}
                onChange={(e) => setTitleInput(e.target.value)}
              />

              <button
                type="button"
                onClick={() => {
                  if (titleInput.trim()) {
                    setForm({
                      ...form,
                      titles: [...form.titles, titleInput.trim()],
                    });
                    setTitleInput("");
                  }
                }}
                className="button-green"
              >
                Add
              </button>
            </div>

            <div className="mt-5 space-y-3">
              {form.titles.length ? (
                form.titles.map((t, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-3 rounded-xl bg-white/70 border shadow-md"
                  >
                    <span className="font-medium">{t}</span>

                    <button
                      type="button"
                      onClick={() =>
                        setForm({
                          ...form,
                          titles: form.titles.filter((_, idx) => idx !== i),
                        })
                      }
                      className="delete-icon"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-sm">No titles yet</p>
              )}
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="glass-card">
            <h3 className="section-heading">Description</h3>

            <textarea
              className="input-premium min-h-[120px]"
              placeholder="Hero description..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            ></textarea>
          </div>

          {/* BUTTONS */}
          <div className="glass-card grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="section-heading">Button 1</h3>
              <input
                type="text"
                className="input-premium"
                placeholder="Button 1 Text"
                value={form.btn1}
                onChange={(e) => setForm({ ...form, btn1: e.target.value })}
              />
            </div>

            <div>
              <h3 className="section-heading">Button 2</h3>
              <input
                type="text"
                className="input-premium"
                placeholder="Button 2 Text"
                value={form.btn2}
                onChange={(e) => setForm({ ...form, btn2: e.target.value })}
              />
            </div>
          </div>

          {/* FLOATING CARDS */}
          <div className="grid md:grid-cols-2 gap-10">
            
            {/* LEFT CARD */}
            <div className="glass-card">
              <h3 className="section-heading">Left Floating Card</h3>

              <input
                type="text"
                placeholder="Left card title"
                className="input-premium mb-3"
                value={form.leftCardTitle}
                onChange={(e) => setForm({ ...form, leftCardTitle: e.target.value })}
              />

              <label className="upload-btn">
                <FiUploadCloud size={18} />
                Upload Image
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, "leftCardImg")}
                />
              </label>

              {form.leftCardImg && (
                <img src={form.leftCardImg} className="preview-img-small" />
              )}
            </div>

            {/* RIGHT CARD */}
            <div className="glass-card">
              <h3 className="section-heading">Right Floating Card</h3>

              <input
                type="text"
                placeholder="Right card title"
                className="input-premium mb-3"
                value={form.rightCardTitle}
                onChange={(e) => setForm({ ...form, rightCardTitle: e.target.value })}
              />

              <label className="upload-btn">
                <FiUploadCloud size={18} />
                Upload Image
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, "rightCardImg")}
                />
              </label>

              {form.rightCardImg && (
                <img src={form.rightCardImg} className="preview-img-small" />
              )}
            </div>
          </div>

          {/* SAVE BUTTON */}
          <button className="button-green-lg">Save Changes</button>
        </form>
      </div>

      {/* PREVIEW */}
      {savedData && (
        <div className="mt-16 bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-[#dcefd8]">

          <h3 className="text-3xl font-bold text-[#1C5D32] mb-5">📌 Saved Hero Data</h3>

          <table className="w-full text-left border-separate border-spacing-y-3">
            <tbody className="text-gray-700">

              <tr className="preview-row">
                <td className="preview-label">Logo</td>
                <td><img src={savedData.logo} className="preview-img-small" /></td>
              </tr>

              <tr className="preview-row">
                <td className="preview-label">Tagline</td>
                <td>{savedData.tagline}</td>
              </tr>

              <tr className="preview-row">
                <td className="preview-label">Titles</td>
                <td>{savedData.titles.join(" | ")}</td>
              </tr>

              <tr className="preview-row">
                <td className="preview-label">Description</td>
                <td>{savedData.description}</td>
              </tr>

              <tr className="preview-row">
                <td className="preview-label">Left Card</td>
                <td>
                  {savedData.leftCard?.title}
                  <img src={savedData.leftCard?.img} className="preview-img-small mt-2" />
                </td>
              </tr>

              <tr className="preview-row">
                <td className="preview-label">Right Card</td>
                <td>
                  {savedData.rightCard?.title}
                  <img src={savedData.rightCard?.img} className="preview-img-small mt-2" />
                </td>
              </tr>

            </tbody>
          </table>

        </div>
      )}

    </div>
  );
}
