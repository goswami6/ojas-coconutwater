import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";

export default function CmsSlider() {
  const [images, setImages] = useState([]);
  const [inputUrl, setInputUrl] = useState("");

  /* ---------------- FETCH SLIDER ---------------- */
  const fetchSlider = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/slider");
      setImages(Array.isArray(res.data.images) ? res.data.images : []);
    } catch (err) {
      console.error("Fetch Slider Error:", err);
    }
  };

  useEffect(() => {
    fetchSlider();
  }, []);

  /* ---------------- ADD URL IMAGE ---------------- */
  const addUrlImage = () => {
    if (!inputUrl.trim()) return;
    setImages([...images, inputUrl.trim()]);
    setInputUrl("");
  };

  /* ---------------- UPLOAD IMAGE TO SERVER ---------------- */
  const handleFileUpload = async (e) => {
    try {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append("image", file);

      const res = await axios.post("http://localhost:5000/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const uploadedUrl = res.data.imageUrl; // backend returns /uploads/filename.png

      setImages([...images, uploadedUrl]);
    } catch (error) {
      console.error("Upload Error:", error);
      alert("Image Upload Failed!");
    }
  };

  /* ---------------- DELETE IMAGE ---------------- */
  const deleteImage = async (index) => {
    if (!window.confirm("Delete this image?")) return;

    const updated = images.filter((_, i) => i !== index);
    setImages(updated);

    await axios.delete(`http://localhost:5000/api/slider/${index}`, {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
    });
  };

  /* ---------------- SAVE ALL IMAGES ---------------- */
  const saveSlider = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/slider",
        { images },
        {
          headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") },
        }
      );

      alert("Slider Updated Successfully!");
    } catch (err) {
      console.error("Save Slider Error:", err);
      alert("Error saving slider!");
    }
  };

  return (
    <div className="p-8 bg-[#F4FBEF] min-h-screen">

      {/* Heading */}
      <h2 className="text-4xl font-extrabold text-[#1C5D32] mb-10 drop-shadow">
        🌄 Background Slider Editor
      </h2>

      {/* Main Card */}
      <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-8 border border-green-100">

        {/* Add URL */}
        <div className="mb-10 p-6 bg-white/70 rounded-2xl shadow-md border border-green-100">
          <label className="block text-xl font-semibold text-[#1C5D32] mb-2">
            Add Image by URL
          </label>

          <div className="flex gap-3">
            <input
              className="w-full border border-green-300 bg-white/70 rounded-xl p-3 shadow-inner"
              placeholder="Paste image URL..."
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
            />

            <button
              onClick={addUrlImage}
              className="bg-green-700 text-white px-6 py-3 rounded-xl shadow-lg hover:bg-green-800 transition"
            >
              Add
            </button>
          </div>
        </div>

        {/* Upload Local Image */}
        <div className="mb-10 p-6 bg-white/70 rounded-2xl shadow-md border border-green-100">
          <label className="block text-xl font-semibold text-[#1C5D32] mb-2">
            Upload From Device
          </label>

          <label className="cursor-pointer bg-green-600 text-white px-6 py-3 rounded-xl shadow flex items-center gap-2 hover:bg-green-700 transition">
            <FiUploadCloud size={18} />
            Upload Image
            <input type="file" className="hidden" onChange={handleFileUpload} />
          </label>
        </div>

        {/* Preview Grid */}
        <h3 className="text-2xl font-bold text-[#1C5D32] mb-4">Slider Image Preview</h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img, i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden shadow-xl border border-green-100 bg-white/70 group"
            >
              <img
                src={img}
                className="w-full h-48 object-cover rounded-xl group-hover:scale-105 transition"
              />

              <button
                className="absolute top-3 right-3 bg-white/90 p-2 rounded-full shadow text-red-600 hover:bg-red-600 hover:text-white transition"
                onClick={() => deleteImage(i)}
              >
                <FiTrash2 size={18} />
              </button>
            </div>
          ))}
        </div>

        {/* Save Button */}
        <button
          onClick={saveSlider}
          className="mt-10 bg-green-700 text-white px-10 py-4 rounded-xl shadow-xl hover:bg-green-800 hover:scale-105 transition"
        >
          Save Changes
        </button>
      </div>

      {/* Saved Table */}
      {images.length > 0 && (
        <div className="mt-12 bg-white/80 rounded-2xl shadow-xl p-8 border border-green-100">
          <h3 className="text-3xl font-bold text-[#1C5D32] mb-6">Saved Slider Images</h3>

          <table className="w-full table-auto">
            <thead>
              <tr className="bg-green-100 text-[#1C5D32]">
                <th className="p-3 text-left">#</th>
                <th className="p-3 text-left">Preview</th>
                <th className="p-3 text-left">Image URL</th>
                <th className="p-3 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {images.map((img, i) => (
                <tr key={i} className="border-b hover:bg-green-50 transition">
                  <td className="p-3">{i + 1}</td>
                  <td className="p-3">
                    <img src={img} className="w-20 h-14 object-cover rounded-lg shadow" />
                  </td>
                  <td className="p-3 text-sm truncate max-w-xs">{img}</td>
                  <td className="p-3">
                    <button
                      className="text-red-600 hover:text-red-800 flex items-center gap-1"
                      onClick={() => deleteImage(i)}
                    >
                      <FiTrash2 /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
