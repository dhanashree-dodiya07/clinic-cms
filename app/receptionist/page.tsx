"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";

const BASE = "https://cmsback.sampaarsh.cloud";

export default function ReceptionistPage() {
  const [queue, setQueue] = useState<any[]>([]);

  const loadQueue = async () => {
    const res = await fetch(`${BASE}/queue?date=2026-03-17`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();
    setQueue(data);
  };

  const update = async (id: number) => {
    await fetch(`${BASE}/queue/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({ status: "completed" }),
    });

    loadQueue();
  };

  useEffect(() => {
    loadQueue();
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />

      <div className="p-4">
        <h2 className="text-xl font-bold">Receptionist Panel</h2>

        {queue.map((q) => (
          <div key={q.id} className="border p-2 my-2">
            {q.patientName} - {q.status}
            <button
              className="ml-2 bg-blue-500 text-white px-2"
              onClick={() => update(q.id)}
            >
              Complete
            </button>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}