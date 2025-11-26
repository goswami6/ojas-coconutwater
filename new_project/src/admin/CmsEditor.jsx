import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function CmsEditor() {
  const { key } = useParams(); // route: /admin/cms/:key
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/cms/${key}")
      .then(r => r.json())
      .then(d => {
        setTitle(d.title || "");
        setText(d.text || "");
        setPreview(d.image ? `http://localhost:5000${d.image}` : "");
      });
  }, [key]);

  const handleSubmit = async () => {
    const fd = new FormData();
    fd.append("title", title);
    fd.append("text", text);
    if (imageFile) fd.append("image", imageFile);
    // you can append extra JSON: fd.append("extra", JSON.stringify({...}))
    const token = localStorage.getItem("adminToken");
    const res = await fetch("http://localhost:5000/api/cms/${key}", {
      method: "POST",
      headers: { Authorization: `Bearer ${token} `},
      body: fd
    });
    const data = await res.json();
    if (data.success) {
      alert("Saved");
      if (data.doc?.image) setPreview("http://localhost:5000${data.doc.image}");
    } else alert("Error");
  };

  return (
    <div className="max-w-3xl">
      <h2 className="text-2xl font-semibold mb-4 text-[#2F6C2F]">Edit: {key}</h2>

      <label className="block mb-1">Title</label>
      <input className="w-full p-2 mb-3 border" value={title} onChange={e=>setTitle(e.target.value)} />

      <label className="block mb-1">Text / HTML</label>
      <textarea className="w-full p-2 mb-3 border h-40" value={text} onChange={e=>setText(e.target.value)} />

      <label className="block mb-1">Image</label>
      <input type="file" className="mb-3" onChange={e=>{ setImageFile(e.target.files[0]); setPreview(URL.createObjectURL(e.target.files[0])); }} />

      {preview && <img src={preview} className="w-48 mb-3" alt="preview" />}

      <button className="bg-[#2F6C2F] text-white px-4 py-2 rounded" onClick={handleSubmit}>Save Changes</button>
    </div>
  );
}