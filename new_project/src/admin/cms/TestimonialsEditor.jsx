import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";
import { CheckCircle } from "lucide-react";

export default function AdminTestimonialsEditor() {
  const [form, setForm] = useState({
    heading: "",
    reviewCountText: "",
    stars: 5,
    reviews: [],
  });

  const [savedData, setSavedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  /* ---------------------- LOAD DATA ---------------------- */
  useEffect(() => {
    const load = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/testimonial-section");
        const d = res.data || {};

        setForm({
          heading: d.heading || "",
          reviewCountText: d.reviewCountText || "",
          stars: d.stars ?? 5,
          reviews: Array.isArray(d.reviews) ? d.reviews : [],
        });

        setSavedData(d);
      } catch (err) {
        console.error(err);
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  /* ---------------------- UPDATE FIELD ---------------------- */
  const updateField = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const updateReview = (index, key, value) => {
    const updated = [...form.reviews];
    updated[index][key] = value;
    setForm({ ...form, reviews: updated });
  };

  /* ---------------------- ADD REVIEW ---------------------- */
  const addReview = () => {
    setForm({
      ...form,
      reviews: [
        ...form.reviews,
        {
          name: "",
          text: "",
          img: "",
          rating: 5,
          verified: true,
        },
      ],
    });
  };

  /* ---------------------- DELETE REVIEW ---------------------- */
  const deleteReview = (index) => {
    setForm({
      ...form,
      reviews: form.reviews.filter((_, i) => i !== index),
    });
  };

  /* ---------------------- REAL IMAGE UPLOAD ---------------------- */
  const uploadImage = async (file, index) => {
    try {
      const fd = new FormData();
      fd.append("image", file);

      const res = await axios.post("http://localhost:5000/api/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      updateReview(index, "img", res.data.imageUrl); // Save real uploaded URL
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Image upload failed!");
    }
  };

  const handleFile = (e, index) => {
    const file = e.target.files?.[0];
    if (!file) return;
    uploadImage(file, index);
  };

  /* ---------------------- SAVE SECTION ---------------------- */
  const saveSection = async () => {
    try {
      setSaving(true);

      await axios.put(
        "http://localhost:5000/api/testimonial-section",
        form,
        { headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") } }
      );

      alert("Testimonials Updated Successfully!");
      setSavedData(form);
    } catch (err) {
      console.error(err);
      setError("Failed to save data.");
    } finally {
      setSaving(false);
    }
  };

  /* ---------------------- RENDER STARS ---------------------- */
  const renderStars = (n) =>
    "★".repeat(Number(n) || 0) + "☆".repeat(5 - (Number(n) || 0));

  /* ---------------------- UI ---------------------- */
  return (
    <div className="p-8">

      {/* HEADER */}
      <div className="flex justify-between mb-10">
        <h1 className="text-4xl font-extrabold text-[#2F6C2F]">
          Testimonials Editor
        </h1>

        <button
          onClick={saveSection}
          disabled={saving}
          className="px-6 py-3 bg-[#2F6C2F] text-white rounded-xl shadow-lg hover:bg-[#245c26]"
        >
          {saving ? "Saving..." : "Save Changes"}
        </button>
      </div>

      {/* MAIN GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* LEFT - FORM */}
        <div className="space-y-6">

          {/* MAIN SETTINGS */}
          <div className="p-6 bg-white rounded-xl shadow-lg border">
            <label className="text-sm font-bold text-[#2F6C2F]">Main Heading</label>
            <input
              className="w-full p-3 border rounded-lg mt-1"
              value={form.heading}
              onChange={(e) => updateField("heading", e.target.value)}
            />

            <label className="mt-4 text-sm font-bold text-[#2F6C2F]">
              Review Count Text
            </label>
            <input
              className="w-full p-3 border rounded-lg mt-1"
              value={form.reviewCountText}
              onChange={(e) => updateField("reviewCountText", e.target.value)}
            />

            <label className="mt-4 text-sm font-bold text-[#2F6C2F]">Stars (1-5)</label>
            <input
              type="number"
              className="w-full p-3 border rounded-lg mt-1"
              min="1"
              max="5"
              value={form.stars}
              onChange={(e) => updateField("stars", e.target.value)}
            />
          </div>

          {/* REVIEWS */}
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold text-[#2F6C2F]">Reviews</h2>
            <button
              onClick={addReview}
              className="bg-[#7FBF6A] px-4 py-2 text-white rounded-lg shadow"
            >
              + Add Review
            </button>
          </div>

          {form.reviews.map((rev, i) => (
            <div key={i} className="p-5 bg-white rounded-xl border shadow space-y-3">

              <div className="flex justify-between">
                <h3 className="font-bold text-[#2F6C2F]">Review #{i + 1}</h3>
                <button
                  className="text-red-500"
                  onClick={() => deleteReview(i)}
                >
                  <FiTrash2 size={18} />
                </button>
              </div>

              <input
                className="w-full p-3 border rounded-lg"
                placeholder="Reviewer Name"
                value={rev.name}
                onChange={(e) => updateReview(i, "name", e.target.value)}
              />

              <textarea
                className="w-full p-3 border rounded-lg min-h-[80px]"
                placeholder="Review Text"
                value={rev.text}
                onChange={(e) => updateReview(i, "text", e.target.value)}
              />

              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max="5"
                  className="p-3 w-20 border rounded-lg"
                  value={rev.rating}
                  onChange={(e) => updateReview(i, "rating", e.target.value)}
                />

                <input
                  className="flex-1 p-3 border rounded-lg"
                  placeholder="Image URL"
                  value={rev.img}
                  onChange={(e) => updateReview(i, "img", e.target.value)}
                />

                <label className="bg-[#2F6C2F] text-white px-4 py-2 rounded-lg cursor-pointer flex items-center gap-2">
                  <FiUploadCloud /> Upload
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => handleFile(e, i)}
                  />
                </label>
              </div>

              {rev.img && (
                <img
                  src={rev.img}
                  className="w-20 h-20 object-cover rounded-lg border"
                />
              )}
            </div>
          ))}
        </div>

        {/* RIGHT - PREVIEW */}
        <div className="p-6 bg-white rounded-xl shadow-lg border">

          <h2 className="text-2xl font-bold text-[#2F6C2F] mb-4">{form.heading}</h2>

          <div className="text-yellow-500 text-xl">{renderStars(form.stars)}</div>
          <p className="text-sm text-[#4B7F4B]">{form.reviewCountText}</p>

          <div className="mt-6 space-y-4">
            {form.reviews.slice(0, 3).map((r, i) => (
              <div key={i} className="p-4 bg-[#F7FFF6] rounded-lg border flex gap-4">
                <div>
                  <p className="text-[#4B7F4B]">“{r.text}”</p>
                  <h4 className="text-[#2F6C2F] font-semibold mt-2">{r.name}</h4>
                  <span className="text-yellow-500">{renderStars(r.rating)}</span>
                </div>

                <img
                  src={r.img}
                  className="w-16 h-16 rounded-lg object-cover border"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
