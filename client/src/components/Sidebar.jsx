import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  User,
  LogOut,
} from "lucide-react";

function Sidebar() {
  const logout = () => {
    localStorage.removeItem("accessToken");
    window.location.href = "/login";
  };

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen">

      <div className="text-3xl font-bold p-6 border-b border-slate-700">
        CivicAI
      </div>

      <nav className="mt-6">

        <NavLink
          to="/dashboard"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </NavLink>

        <NavLink
          to="/report"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <FileText size={20} />
          Report Issue
        </NavLink>

        <NavLink
          to="/profile"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <User size={20} />
          Profile
        </NavLink>

        <button
          onClick={logout}
          className="flex items-center gap-3 px-6 py-4 hover:bg-red-600 w-full text-left"
        >
          <LogOut size={20} />
          Logout
        </button>

      </nav>
    </div>
  );
}

export default Sidebar;