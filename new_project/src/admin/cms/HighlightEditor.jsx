// src/admin/pages/AdminHighlightEditor.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import { FiUploadCloud, FiTrash2 } from "react-icons/fi";
import * as FaIcons from "react-icons/fa"; // mapping for preview

export default function AdminHighlightEditor() {
  const [form, setForm] = useState({
    heading: "",
    subHeading: "",
    cards: []
  });
  const [savedData, setSavedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const res = await axios.get("http://localhost:5000/api/highlight-section");
        const d = res.data || {};
        setForm({
          heading: d.heading || "",
          subHeading: d.subHeading || "",
          cards: Array.isArray(d.cards) ? d.cards : []
        });
        setSavedData(d);
      } catch (err) {
        console.error(err);
        alert("Failed to load highlight section");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const updateField = (k, v) => setForm({ ...form, [k]: v });

  const updateCard = (i, k, v) => {
    const updated = [...form.cards];
    updated[i] = { ...(updated[i] || {}), [k]: v };
    setForm({ ...form, cards: updated });
  };

  const addCard = () => {
    setForm({
      ...form,
      cards: [...form.cards, { icon: "FaTint", title: "", description: "", bg: "linear-gradient(135deg,#a8e6cf,#dcedc1)" }]
    });
  };

  const deleteCard = (i) => {
    setForm({ ...form, cards: form.cards.filter((_, idx) => idx !== i) });
  };

  // file -> temporary preview url; consider real upload later
  const handleFile = (e, i) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    updateCard(i, "imagePreview", url); // optional field
  };

  const save = async () => {
    setSaving(true);
    try {
      await axios.put("http://localhost:5000/api/highlight-section", form, {
        headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") }
      });
      setSavedData(form);
      alert("Highlight Section saved");
    } catch (err) {
      console.error(err);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  const IconPreview = ({ name }) => {
    const Icon = FaIcons[name] || FaIcons.FaTint;
    return <Icon size={34} className="text-white" />;
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-[#2F6C2F]">Highlight Cards Editor</h1>
        <button
          onClick={save}
          disabled={saving}
          className={`px-4 py-2 rounded-lg text-white ${saving ? "bg-green-300" : "bg-[#2F6C2F] hover:bg-[#245c26]"}`}
        >
          {saving ? "Saving..." : "Save"}
        </button>
      </div>

      <div className="bg-white p-6 rounded-xl shadow mb-8">
        <label className="block text-sm font-semibold text-[#2F6C2F]">Heading</label>
        <input className="w-full p-3 border rounded mt-2 mb-4" value={form.heading} onChange={(e) => updateField("heading", e.target.value)} />

        <label className="block text-sm font-semibold text-[#2F6C2F]">Subheading</label>
        <input className="w-full p-3 border rounded mt-2" value={form.subHeading} onChange={(e) => updateField("subHeading", e.target.value)} />
      </div>

      <div className="space-y-4">
        {(form.cards || []).map((card, i) => (
          <div key={i} className="bg-[#F7FFF6] p-4 rounded-xl border shadow flex gap-4 items-start">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center" style={{ background: card.bg || "linear-gradient(135deg,#a8e6cf,#dcedc1)" }}>
                <IconPreview name={card.icon} />
              </div>
              <button onClick={() => deleteCard(i)} className="mt-3 text-red-500"><FiTrash2/></button>
            </div>

            <div className="flex-1">
              <div className="grid md:grid-cols-3 gap-3">
                <input className="p-2 border rounded" placeholder="Icon name (FaTint, FaLeaf...)" value={card.icon || ""} onChange={(e)=>updateCard(i,"icon", e.target.value)} />
                <input className="p-2 border rounded md:col-span-2" placeholder="Title" value={card.title || ""} onChange={(e)=>updateCard(i,"title", e.target.value)} />
              </div>

              <textarea className="w-full p-2 border rounded mt-3" placeholder="Description" value={card.description || ""} onChange={(e)=>updateCard(i,"description", e.target.value)} />

              <div className="flex gap-3 mt-3 items-center">
                <input className="p-2 border rounded flex-1" placeholder="Background CSS (optional)" value={card.bg || ""} onChange={(e)=>updateCard(i,"bg", e.target.value)} />
                <label className="cursor-pointer bg-[#2F6C2F] text-white px-3 py-2 rounded">
                  <FiUploadCloud />
                  <input type="file" className="hidden" onChange={(e)=>handleFile(e,i)} />
                </label>
              </div>

              {card.imagePreview && <img src={card.imagePreview} className="w-32 mt-3 rounded shadow" alt="preview" />}
            </div>
          </div>
        ))}

        <div>
          <button onClick={addCard} className="bg-[#7FBF6A] text-white px-4 py-2 rounded mr-3">+ Add Card</button>
          <button onClick={() => { setForm({ ...form, cards: [] }); }} className="px-3 py-2 rounded border">Clear All</button>
        </div>
      </div>

      {/* LIVE PREVIEW */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-[#2F6C2F] mb-4">Live Preview</h2>
        <section style={{ padding: 20, textAlign: "center", backgroundColor: "#f9f9f9", borderRadius: 12 }}>
          <h2 className="text-3xl font-extrabold text-[#1C5D32]">{form.heading}</h2>
          {form.subHeading && <p className="text-[#4B7F4B] mt-2">{form.subHeading}</p>}

          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 20, marginTop: 20 }}>
            {(form.cards || []).map((card, idx) => {
              const Icon = FaIcons[card.icon] || FaIcons.FaTint;
              return (
                <div key={idx} style={{
                  flex: "1 1 200px",
                  maxWidth: 240,
                  padding: 20,
                  borderRadius: 20,
                  background: card.bg || "linear-gradient(135deg, #a8e6cf, #dcedc1)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
                }}>
                  <div style={{ marginBottom: 14, width: 60, height: 60, display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "50%", backgroundColor: "rgba(255,255,255,0.18)", marginLeft: "auto", marginRight: "auto" }}>
                    <Icon size={30} color="#fff" />
                  </div>
                  <h3 style={{ fontSize: "1.15rem", fontWeight: 700, marginBottom: 8, color: "#1C5D32" }}>{card.title}</h3>
                  <p style={{ fontSize: "0.95rem", color: "#2F4F2F" }}>{card.description}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
