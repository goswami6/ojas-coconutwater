import { useState, useEffect } from "react";
import axios from "axios";
import { FiTrash2, FiPlus, FiUpload } from "react-icons/fi";

export default function CmsProductEditor() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const res = await axios.get("http://localhost:5000/api/products");
    setProducts(res.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const updateField = (i, key, value) => {
    const updated = [...products];
    updated[i][key] = value;
    setProducts(updated);
  };

  /** IMAGE UPLOADER — Uploads image to backend and saves URL */
  const uploadImage = async (file, i, key) => {
    const fd = new FormData();
    fd.append("image", file);

    const res = await axios.post("http://localhost:5000/api/upload", fd, {
      headers: { "Content-Type": "multipart/form-data" }
    });

    updateField(i, key, res.data.imageUrl); // SAVE ONLY URL
  };

  const addProduct = () => {
    setProducts([
      ...products,
      {
        title: "",
        description: "",
        size: "",
        link: "",
        defaultImg: "",
        hoverImg: ""
      }
    ]);
  };

  const saveProduct = async (i, product) => {
    if (product._id) {
      await axios.put(`http://localhost:5000/api/products/${product._id}`, product);
    } else {
      await axios.post("http://localhost:5000/api/products", product);
    }
    fetchProducts();
    alert("Product Saved!");
  };

  const deleteProduct = async (id) => {
    await axios.delete("http://localhost:5000/api/products/" + id);
    fetchProducts();
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">

      <h1 className="text-4xl font-bold text-[#2F6C2F] mb-10">
        Product Section Editor
      </h1>

      {products.map((p, i) => (
        <div
          key={i}
          className="p-8 rounded-2xl shadow-2xl bg-white border mb-10 
                     hover:shadow-green-200 transition-all duration-300"
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-5">
            <h2 className="text-2xl font-bold text-green-800">
              Product #{i + 1}
            </h2>

            {p._id && (
              <button
                onClick={() => deleteProduct(p._id)}
                className="text-red-600 hover:text-red-800 transition"
              >
                <FiTrash2 size={24} />
              </button>
            )}
          </div>

          {/* Input Fields */}
          <div className="grid md:grid-cols-2 gap-6">
            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Product Title"
              value={p.title}
              onChange={(e) => updateField(i, "title", e.target.value)}
            />

            <input
              className="w-full border p-3 rounded-lg"
              placeholder="Size (ex: 200ml)"
              value={p.size}
              onChange={(e) => updateField(i, "size", e.target.value)}
            />

            <textarea
              className="w-full border p-3 rounded-lg md:col-span-2"
              placeholder="Product Description"
              value={p.description}
              onChange={(e) => updateField(i, "description", e.target.value)}
            />

            <input
              className="w-full border p-3 rounded-lg md:col-span-2"
              placeholder="Product Link"
              value={p.link}
              onChange={(e) => updateField(i, "link", e.target.value)}
            />
          </div>

          {/* Image Uploads */}
          <div className="grid md:grid-cols-2 gap-10 mt-8">

            {/* Default Image */}
            <div className="text-center">
              <h3 className="font-semibold text-green-700 mb-2">Default Image</h3>

              <label className="cursor-pointer">
                <div className="border-2 border-dashed border-green-500 rounded-xl p-6 hover:bg-green-50 transition">
                  <FiUpload size={30} className="mx-auto mb-2 text-green-700" />
                  <span className="text-green-700 font-medium">
                    Upload Default Image
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      uploadImage(e.target.files[0], i, "defaultImg")
                    }
                  />
                </div>
              </label>

              {p.defaultImg && (
                <img src={p.defaultImg} className="mt-3 w-full rounded-xl shadow" />
              )}
            </div>

            {/* Hover Image */}
            <div className="text-center">
              <h3 className="font-semibold text-green-700 mb-2">Hover Image</h3>

              <label className="cursor-pointer">
                <div className="border-2 border-dashed border-green-500 rounded-xl p-6 hover:bg-green-50 transition">
                  <FiUpload size={30} className="mx-auto mb-2 text-green-700" />
                  <span className="text-green-700 font-medium">
                    Upload Hover Image
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      uploadImage(e.target.files[0], i, "hoverImg")
                    }
                  />
                </div>
              </label>

              {p.hoverImg && (
                <img src={p.hoverImg} className="mt-3 w-full rounded-xl shadow" />
              )}
            </div>
          </div>

          {/* Live Preview */}
          <div className="mt-10 bg-green-50 p-8 rounded-2xl shadow-inner">
            <h3 className="text-2xl font-bold text-green-800 mb-6 text-center">
              Live Preview
            </h3>

            <div className="max-w-sm mx-auto group relative">
              {/* Default */}
              <img
                src={p.defaultImg}
                className="w-full h-80 object-cover rounded-xl 
                          group-hover:opacity-0 transition duration-500"
              />

              {/* Hover */}
              <img
                src={p.hoverImg}
                className="w-full h-80 object-cover rounded-xl 
                          absolute top-0 left-0 opacity-0
                          group-hover:opacity-100 transition duration-500"
              />

              <p className="text-gray-700 mt-3">{p.description}</p>
              <p className="text-sm text-gray-500">Available in</p>
              <h3 className="text-xl font-semibold text-green-700">{p.size}</h3>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={() => saveProduct(i, p)}
            className="bg-green-700 text-white px-8 py-3 rounded-xl mt-6 
                       shadow-lg hover:bg-green-800 transition"
          >
            Save Product
          </button>
        </div>
      ))}

      {/* Add Product */}
      <button
        onClick={addProduct}
        className="bg-green-600 text-white px-8 py-3 rounded-xl shadow-lg 
                   flex items-center gap-2 hover:bg-green-700 transition"
      >
        <FiPlus /> Add New Product
      </button>

    </div>
  );
}
