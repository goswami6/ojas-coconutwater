import { Link, Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";

export default function AdminLayout() {
  const logout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/admin/login";
  };

  return (
    <div className="flex min-h-screen bg-gray-100">

       {/* Sidebar (Reusable) */}
      <AdminSidebar logout={logout} />

      {/* ---------------- MAIN AREA ---------------- */}
      <div className="flex-1 flex flex-col md:ml-64">

        {/* ---------------- TOP BAR ---------------- */}
        <header className="w-full bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-xl font-semibold text-[#2F6C2F] ml-5">
            Welcome, Admin 👋
          </h1>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#2F6C2F] text-white flex items-center justify-center font-semibold">
              A
            </div>

            <button
              onClick={logout}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white text-sm rounded"
            >
              Logout
            </button>
          </div>
        </header>

        {/* ---------------- PAGE CONTENT ---------------- */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
