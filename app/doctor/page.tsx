"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";

const BASE = "https://cmsback.sampaarsh.cloud";

export default function DoctorPage() {
  const [queue, setQueue] = useState<any[]>([]);

  const loadQueue = async () => {
    const res = await fetch(`${BASE}/doctor/queue`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();
    setQueue(data);
  };

  const addPrescription = async (id: number) => {
    await fetch(`${BASE}/prescriptions/${id}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        notes: "Take medicine twice daily",
      }),
    });
  };

  useEffect(() => {
    loadQueue();
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />

      <div className="p-4">
        <h2 className="text-xl font-bold">Doctor Panel</h2>

        {queue.map((q) => (
          <div key={q.id} className="border p-2 my-2">
            {q.patientName}
            <button
              className="ml-2 bg-green-500 text-white px-2"
              onClick={() => addPrescription(q.id)}
            >
              Add Prescription
            </button>
          </div>
        ))}
      </div>
    </ProtectedRoute>
  );
}