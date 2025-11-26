import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";

export default function AdminCertificationEditor() {
  const [form, setForm] = useState({
    heading: "",
    subHeading: "",
    certificates: [],
  });

  const [savedData, setSavedData] = useState(null);

  /* ------------ FETCH DATA ------------ */
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/certificate-section");

      const data = res.data;

      setForm({
        heading: data.heading || "",
        subHeading: data.subHeading || "",
        certificates: Array.isArray(data.certificates) ? data.certificates : [],
      });

      setSavedData(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  /* ------------ UPDATE FIELD ------------ */
  const updateField = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  /* ------------ UPDATE A CERTIFICATE ------------ */
 const updateCert = (index, key, value) => {
  const updated = [...form.certificates];
  updated[index][key] = value;
  setForm({ ...form, certificates: updated });
};


  /* ------------ ADD NEW CERTIFICATE ------------ */
 const addBadge = () => {
  setForm({
    ...form,
    certificates: [...form.certificates, { title: "", image: "" }],
  });
};


  /* ------------ DELETE A CERTIFICATE ------------ */
 const deleteBadge = (index) => {
  const updated = form.certificates.filter((_, i) => i !== index);
  setForm({ ...form, certificates: updated });
};


  /* ------------ UPLOAD IMAGE TO BACKEND ------------ */
 const uploadImage = async (file, index) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await axios.post("http://localhost:5000/api/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  updateCert(index, "image", res.data.imageUrl);
};


  /* ------------ SAVE SECTION ------------ */
  const saveSection = async () => {
    try {
      await axios.put(
        "http://localhost:5000/api/certificate-section",
        form,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("adminToken"),
          },
        }
      );

      alert("Certification Section Updated!");
      setSavedData(form);
    } catch (err) {
      console.error("Save error:", err);
    }
  };

  return (
    <div className="p-8">
      {/* Title */}
      <h2 className="text-4xl text-[#2F6C2F] font-extrabold mb-10">
        Certification & Trust Badges Editor
      </h2>

      <div className="bg-white shadow-xl rounded-xl p-8 border-2 border-[#b7dfb7] space-y-10">

        {/* HEADINGS BLOCK */}
        <div className="border border-[#c3eac3] rounded-xl p-5 bg-[#F7FFF6]">
          <label className="block text-[#2F6C2F] font-bold text-lg mb-3">
            Section Headings
          </label>

          <input
            className="input w-full border border-[#9bd49b] rounded-lg mb-4"
            placeholder="Main Heading"
            value={form.heading}
            onChange={(e) => updateField("heading", e.target.value)}
          />

          <textarea
            className="input w-full border border-[#9bd49b] rounded-lg min-h-[100px]"
            placeholder="Sub Heading"
            value={form.subHeading}
            onChange={(e) => updateField("subHeading", e.target.value)}
          />
        </div>

        {/* CERTIFICATION BADGES */}
        <div>
          <label className="block text-[#2F6C2F] font-bold text-xl mb-5">
            Certification Badges
          </label>

          {form.certificates.map((badge, index) => (
            <div
              key={index}
              className="border border-[#c3eac3] rounded-xl p-5 mb-6 bg-[#F7FFF6] shadow"
            >
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-[#2F6C2F]">
                  Badge #{index + 1}
                </h3>

                <button
                  onClick={() => deleteBadge(index)}
                  className="text-red-500 hover:text-red-700"
                >
                  <FiTrash2 size={22} />
                </button>
              </div>

              <input
                className="input w-full border border-[#9bd49b] rounded-lg mb-4"
                placeholder="Badge Title"
                value={badge.title}
                onChange={(e) => updateCert(index, "title", e.target.value)}
              />

              <div className="flex items-center gap-4 mb-3">
                <input
                  className="input flex-1 border border-[#9bd49b] rounded-lg"
                  placeholder="Image URL"
                  value={badge.image}
                  onChange={(e) => updateCert(index, "image", e.target.value)}
                />

                <label className="cursor-pointer bg-[#2F6C2F] text-white px-4 py-2 rounded-lg flex items-center gap-2">
                  <FiUploadCloud />
                  Upload
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => uploadImage(e.target.files[0], index)}
                  />
                </label>
              </div>

              {badge.image && (
                <img
                  src={badge.image}
                  className="w-32 rounded-xl shadow-md border border-[#8cca8c]"
                />
              )}
            </div>
          ))}

          <button
            onClick={addBadge}
            className="bg-[#7FBF6A] text-white px-6 py-2 rounded-lg shadow hover:bg-[#6bbd5e]"
          >
            + Add New Badge
          </button>
        </div>

        <button
          onClick={saveSection}
          className="bg-[#2F6C2F] text-white px-8 py-3 rounded-xl shadow-lg hover:bg-[#245c26]"
        >
          Save Section
        </button>
      </div>

      {/* PREVIEW */}
      {savedData && (
        <div className="mt-12 bg-white p-6 rounded-xl shadow-lg border border-[#cfeacc]">
          <h3 className="text-3xl font-bold text-[#2F6C2F] mb-6">Live Preview</h3>

          <div className="flex gap-6 flex-wrap">
            {savedData.certificates.map((b, i) => (
              <div key={i} className="text-center">
                <img
                  src={b.image}
                  className="w-24 mb-2 rounded shadow"
                />
                <p className="font-medium">{b.title}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
