import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import API from "../services/api";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [qr, setQr] = useState("");

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await API.post("/files/upload", formData);
    setQr(res.data.qrCodeUrl);
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full">
        <Navbar />

        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">
            Upload File & Generate QR
          </h2>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <input
              type="file"
              onChange={(e) => setFile(e.target.files[0])}
              className="mb-4"
            />

            <button
              onClick={handleUpload}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700"
            >
              Upload
            </button>

            {qr && (
              <div className="mt-6 text-center">
                <h3 className="font-semibold mb-2">
                  Generated QR Code
                </h3>
                <img
                  src={qr}
                  alt="QR Code"
                  className="mx-auto w-40"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}