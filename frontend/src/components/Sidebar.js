import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Upload,
  FileClock,
  Home,
  LogOut,
} from "lucide-react";

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  const menu = [
    {
      name: "Home",
      path: "/",
      icon: <Home size={20} />,
    },
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Upload",
      path: "/upload",
      icon: <Upload size={20} />,
    },
    {
      name: "Requests",
      path: "/requests",
      icon: <FileClock size={20} />,
    },
  ];

  return (
    <div className="w-64 h-screen bg-white shadow-lg fixed flex flex-col justify-between">
      
      <div>
        <h1 className="text-2xl font-bold text-indigo-600 p-6">
          QR Manager
        </h1>

        <nav className="px-4 space-y-2">
          {menu.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 p-3 rounded-lg ${
                  isActive
                    ? "bg-indigo-100 text-indigo-600"
                    : "hover:bg-gray-100"
                }`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* LOGOUT */}
      <div className="p-4">
        <button
          onClick={logout}
          className="flex items-center gap-2 text-red-500"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>
    </div>
  );
}