import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";

export default function Home() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="bg-gray-50">

      {/* ================= NAVBAR ================= */}
      <div className="flex justify-between items-center px-10 py-5 bg-white shadow-sm">
        <h1 className="text-2xl font-bold text-indigo-600">
          QR Manager
        </h1>

        <div className="hidden md:flex gap-6 text-gray-600">
          <span>Features</span>
          <span>Pricing</span>
          <span>Support</span>
        </div>

        {!user ? (
          <div className="flex gap-3">
            <Link
              to="/login"
              className="px-5 py-2 rounded-lg bg-indigo-600 text-white"
            >
              Login
            </Link>
          </div>
        ) : (
          <div className="relative">
            <div
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 cursor-pointer"
            >
              <img
                src="https://i.pravatar.cc/40"
                className="w-8 h-8 rounded-full"
              />
              <span>{user.name}</span>
              <ChevronDown size={16} />
            </div>

            {open && (
              <div className="absolute right-0 mt-2 w-52 bg-white rounded-xl shadow-lg p-2">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                >
                  Dashboard
                </button>

                <button
                  onClick={() => navigate("/upload")}
                  className="w-full text-left px-3 py-2 hover:bg-gray-100 rounded"
                >
                  Upload
                </button>

                <hr className="my-2" />

                <button
                  onClick={logout}
                  className="w-full text-left px-3 py-2 text-red-500 hover:bg-gray-100 rounded"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ================= HERO ================= */}
      <div className="bg-gradient-to-r from-purple-100 via-indigo-100 to-blue-100 py-20 text-center">

        <h1 className="text-5xl font-bold text-gray-800">
          Create & Customize <br />
          Your Dynamic QR Code for{" "}
          <span className="text-purple-600">FREE</span>
        </h1>

        <p className="mt-4 text-gray-600 text-lg">
          Easily generate, manage and track your QR codes
        </p>

        {/* QR TYPE GRID */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto px-6">

          {[
            "URL / Link",
            "PDF",
            "Image",
            "Email",
            "Apps",
            "Audio",
            "Video",
            "Text",
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl cursor-pointer transition"
            >
              <p className="font-medium text-gray-700">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ================= 3 STEPS ================= */}
      <div className="py-20 px-10 text-center">

        <h2 className="text-3xl font-bold mb-10">
          Create QR Code in 3 Steps
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow">
            <p className="text-purple-600 font-bold mb-2">Step 1</p>
            <h3 className="text-xl font-semibold">
              Choose Type
            </h3>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <p className="text-purple-600 font-bold mb-2">Step 2</p>
            <h3 className="text-xl font-semibold">
              Generate QR
            </h3>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <p className="text-purple-600 font-bold mb-2">Step 3</p>
            <h3 className="text-xl font-semibold">
              Download & Share
            </h3>
          </div>

        </div>
      </div>

    </div>
  );
}