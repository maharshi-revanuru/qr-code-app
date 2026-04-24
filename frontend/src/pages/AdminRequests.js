import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function AdminRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const res = await API.get("/requests");
    setRequests(res.data);
  };

  const handleAction = async (id, status) => {
    try {
      await API.put(`/requests/${id}`, { status });
      alert("Updated ✅");
      fetchRequests();
    } catch (err) {
      alert("Error updating");
    }
  };

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 w-full">
        <Navbar />

        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">
            Access Requests
          </h2>

          {requests.length === 0 ? (
            <p>No requests</p>
          ) : (
            requests.map((req) => (
              <div
                key={req._id}
                className="bg-white p-4 rounded-lg shadow mb-4"
              >
                <p className="mb-2">
                  <strong>{req.user.email}</strong> requested access to{" "}
                  <strong>{req.file.originalName}</strong>
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={() =>
                      handleAction(req._id, "approved")
                    }
                    className="bg-green-500 text-white px-4 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() =>
                      handleAction(req._id, "rejected")
                    }
                    className="bg-red-500 text-white px-4 py-1 rounded"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}