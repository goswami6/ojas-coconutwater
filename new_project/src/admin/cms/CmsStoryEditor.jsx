import { useState, useEffect } from "react";
import axios from "axios";
import { FiUploadCloud } from "react-icons/fi";

export default function StorySectionEditor() {
  const [data, setData] = useState({
    headingMain: "",
    subHeading1: "",
    subHeading2: "",
    paragraph: "",
    backgroundImage: "",
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/api/about-story").then((res) => {
      setData(res.data);
      setPreview(res.data.backgroundImage);
    });
  }, []);

  const uploadImage = async () => {
    if (!file) return data.backgroundImage;

    const formData = new FormData();
    formData.append("image", file);

    const imgRes = await axios.post("http://localhost:5000/api/upload", formData);
    return imgRes.data.imageUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const imageUrl = await uploadImage();

    await axios.put("http://localhost:5000/api/about-story", {
      ...data,
      backgroundImage: imageUrl,
    });

    alert("Story Section Updated Successfully!");
  };

  return (
    <div className="p-0 max-w-6xl mx-auto bg-[#F4FBEF]">

      {/* PAGE TITLE */}
      <h2 className="text-4xl font-extrabold text-[#1C5D32] mb-8 text-center">
        🥥 Story Section Editor
      </h2>

      {/* ===========================
          FORM EDITOR
      ============================== */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-3xl shadow-2xl border border-[#C8EFC4] space-y-8"
      >
        {/* Main Heading */}
        <div>
          <label className="block font-semibold text-[#1C5D32] mb-2">
            Main Heading
          </label>
          <input
            type="text"
            className="w-full border border-[#7FBF6A] p-3 rounded-xl focus:ring-2 focus:ring-[#1C5D32]"
            value={data.headingMain}
            onChange={(e) => setData({ ...data, headingMain: e.target.value })}
            placeholder="Enter main heading"
          />
        </div>

        {/* Sub Headings */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold text-[#1C5D32] mb-2">
              Sub Heading 1
            </label>
            <input
              type="text"
              className="w-full border border-[#7FBF6A] p-3 rounded-xl"
              value={data.subHeading1}
              onChange={(e) => setData({ ...data, subHeading1: e.target.value })}
              placeholder="Enter first sub heading"
            />
          </div>

          <div>
            <label className="block font-semibold text-[#1C5D32] mb-2">
              Sub Heading 2
            </label>
            <input
              type="text"
              className="w-full border border-[#7FBF6A] p-3 rounded-xl"
              value={data.subHeading2}
              onChange={(e) => setData({ ...data, subHeading2: e.target.value })}
              placeholder="Enter second sub heading"
            />
          </div>
        </div>

        {/* Paragraph */}
        <div>
          <label className="block font-semibold text-[#1C5D32] mb-2">
            Paragraph
          </label>
          <textarea
            className="w-full border border-[#7FBF6A] p-4 rounded-xl min-h-[120px]"
            value={data.paragraph}
            onChange={(e) => setData({ ...data, paragraph: e.target.value })}
            placeholder="Write story paragraph..."
          ></textarea>
        </div>

        {/* Background Image */}
        <div className="space-y-3">
          <label className="block font-semibold text-[#1C5D32] mb-2">
            Background Image
          </label>

          <label className="cursor-pointer bg-[#1C5D32] text-white px-5 py-3 rounded-xl inline-flex items-center gap-2 shadow hover:bg-[#154928] transition">
            <FiUploadCloud /> Upload Image
            <input
              type="file"
              className="hidden"
              onChange={(e) => {
                setFile(e.target.files[0]);
                setPreview(URL.createObjectURL(e.target.files[0]));
              }}
            />
          </label>

          {preview && (
            <img
              src={preview}
              alt="Preview"
              className="w-full max-w-xl rounded-2xl shadow border border-[#cfeacc] mt-4"
            />
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#1C5D32] text-white py-4 text-lg font-semibold rounded-xl shadow-xl hover:bg-[#154928] transition"
        >
          Save Changes
        </button>
      </form>

      {/* ====================================================
              LIVE PREVIEW BELOW — FULL WIDTH PREMIUM LOOK
      ==================================================== */}
      <div className="mt-16 bg-white rounded-3xl shadow-2xl border border-[#C8EFC4] overflow-hidden">

        <section
          className="relative w-full py-20 px-6 md:px-20 overflow-hidden"
          style={{
            backgroundImage: `url('${preview || data.backgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Green Overlay */}
          <div className="absolute inset-0 bg-[#86C77A]/60 backdrop-blur-sm"></div>

          {/* Center Content */}
          <div className="relative z-10 text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#1C5D32]">
              {data.headingMain || "Our Story"}
            </h1>

            <div className="w-24 h-1 bg-[#1C5D32] mx-auto mt-3 rounded-full"></div>

            <h3 className="text-xl md:text-3xl text-[#1C5D32] mt-6">
              {data.subHeading1 || "Sub heading 1"}
            </h3>

            <h4 className="text-lg md:text-2xl font-semibold text-[#1C5D32]">
              {data.subHeading2 || "Sub heading 2"}
            </h4>
          </div>

          <p className="relative z-10 text-center text-[#1C5D32] mx-auto leading-relaxed text-base md:text-lg max-w-3xl">
            {data.paragraph || "Paragraph will appear here..."}
          </p>
        </section>
      </div>
    </div>
  );
}
