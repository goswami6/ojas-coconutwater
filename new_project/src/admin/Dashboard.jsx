import { useEffect, useState } from "react";
import axios from "axios";
import { FiMail, FiEdit, FiCheckCircle, FiImage, FiPackage } from "react-icons/fi";

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalMessages: 0,
    unreadMessages: 0,
    totalProducts: 0,
    recentMessages: []
  });

  const fetchStats = async () => {
    try {
      const msgRes = await axios.get("http://localhost:5000/api/contact-messages");
      const productRes = await axios.get("http://localhost:5000/api/products");

      const allMsgs = msgRes.data || [];

      setStats({
        totalMessages: allMsgs.length,
        unreadMessages: allMsgs.filter((m) => !m.seen).length,
        totalProducts: productRes.data.length,
        recentMessages: allMsgs.slice(0, 3)
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return (
    <div className="p-8">

      <h1 className="text-4xl font-extrabold text-[#2F6C2F] mb-8">
        🌿 Admin Dashboard
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

        {/* Total Messages */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-green-600">
          <h3 className="text-lg font-semibold text-gray-700">Total Messages</h3>
          <p className="text-3xl font-bold text-green-700 mt-2">{stats.totalMessages}</p>
        </div>

        {/* Unread Messages */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-yellow-500">
          <h3 className="text-lg font-semibold text-gray-700">Unread Messages</h3>
          <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.unreadMessages}</p>
        </div>

        {/* Total Products */}
        <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-600">
          <h3 className="text-lg font-semibold text-gray-700">Total Products</h3>
          <p className="text-3xl font-bold text-blue-700 mt-2">{stats.totalProducts}</p>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <h2 className="text-2xl font-bold text-[#1C5D32] mb-4">Quick Actions</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
        <a href="/admin/cms/hero" className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition flex flex-col items-center">
          <FiEdit size={28} className="text-green-700 mb-2" />
          Edit Hero
        </a>

        <a href="/admin/cms/slider" className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition flex flex-col items-center">
          <FiImage size={28} className="text-green-700 mb-2" />
          Edit Slider
        </a>

        <a href="/admin/cms/vision-values" className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition flex flex-col items-center">
          <FiCheckCircle size={28} className="text-green-700 mb-2" />
          Vision & Values
        </a>

        <a href="/admin/cms/products" className="bg-white p-5 rounded-xl shadow hover:shadow-xl transition flex flex-col items-center">
          <FiPackage size={28} className="text-green-700 mb-2" />
          Products
        </a>
      </div>

      {/* Recent Messages */}
      <h2 className="text-2xl font-bold text-[#1C5D32] mb-4">Recent Messages</h2>

      <div className="bg-white p-6 rounded-2xl shadow-lg border">
        {stats.recentMessages.length ? (
          stats.recentMessages.map((m, i) => (
            <div key={i} className="border-b py-3">
              <p className="font-bold text-[#2F6C2F]">{m.name}</p>
              <p className="text-gray-600 text-sm">{m.message}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No messages found.</p>
        )}
      </div>

    </div>
  );
}
