import { useEffect, useState } from "react";
import axios from "axios";
import { FiMail, FiUser, FiEye, FiEyeOff, FiTrash2 } from "react-icons/fi";

export default function CmsContactMessages() {
  const [messages, setMessages] = useState([]);

  const fetchMessages = async () => {
    const res = await axios.get("http://localhost:5000/api/contact-messages", {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") }
    });

    const data = res.data;

    if (Array.isArray(data)) setMessages(data);
    else if (Array.isArray(data.messages)) setMessages(data.messages);
    else setMessages([]);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  // Mark message seen/unseen
  const markSeen = async (id, seen) => {
    await axios.put(
      "http://localhost:5000/api/contact-messages/" + id,
      { seen },
      {
        headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") }
      }
    );
    fetchMessages();
  };

  // DELETE MESSAGE
  const deleteMessage = async (id) => {
    if (!window.confirm("Are you sure you want to delete this message?")) return;

    await axios.delete("http://localhost:5000/api/contact-messages/" + id, {
      headers: { Authorization: "Bearer " + localStorage.getItem("adminToken") }
    });

    fetchMessages();
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl text-[#2F6C2F] font-extrabold mb-10">
        Contact Messages
      </h1>

      <div className="bg-white p-6 rounded-2xl shadow-lg border">
        {messages.length === 0 ? (
          <p className="text-center text-gray-500 py-10">No messages found.</p>
        ) : (
          messages.map((msg) => (
            <div
              key={msg._id}
              className={`border p-5 rounded-xl mb-5 shadow-md ${
                msg.seen ? "bg-[#F7FFF6]" : "bg-[#FFF8E1]"
              }`}
            >
              {/* Top Row */}
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-[#2F6C2F] flex items-center gap-2">
                  <FiUser /> {msg.name}
                </h3>

                <div className="flex gap-3">
                  {/* Seen/Unseen Toggle */}
                  <button
                    onClick={() => markSeen(msg._id, !msg.seen)}
                    className="text-[#2F6C2F] bg-[#E8FFE4] px-3 py-2 rounded-lg shadow hover:bg-[#d9fcd6]"
                  >
                    {msg.seen ? <FiEyeOff /> : <FiEye />}
                  </button>

                  {/* DELETE Button */}
                  <button
                    onClick={() => deleteMessage(msg._id)}
                    className="text-white bg-red-500 px-3 py-2 rounded-lg shadow hover:bg-red-600"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>

              {/* Email */}
              <p className="text-[#4B7F4B] mt-2">
                <FiMail className="inline mr-1" /> {msg.email}
              </p>

              {/* Subject */}
              <p className="mt-2">
                <strong>Subject:</strong> {msg.subject}
              </p>

              {/* Message Body */}
              <p className="mt-2 p-3 bg-[#ECFDF5] rounded-lg border">
                {msg.message}
              </p>

              {/* Time */}
              <p className="text-sm text-gray-500 mt-3">
                {new Date(msg.createdAt).toLocaleString()}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
