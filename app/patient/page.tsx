"use client";

import { useEffect, useState } from "react";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";

const BASE = "https://cmsback.sampaarsh.cloud";

export default function PatientPage() {
  const [appointments, setAppointments] = useState<any[]>([]);

  const loadAppointments = async () => {
    const res = await fetch(`${BASE}/appointments/my`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    });
    const data = await res.json();
    setAppointments(data);
  };

  const book = async () => {
    await fetch(`${BASE}/appointments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
      body: JSON.stringify({
        doctorId: 1,
        date: "2026-03-20",
        time: "10:00",
      }),
    });

    loadAppointments();
  };

  useEffect(() => {
    loadAppointments();
  }, []);

  return (
    <ProtectedRoute>
      <Navbar />

      <div className="p-4">
        <h2 className="text-xl font-bold">Patient Panel</h2>

        <button className="bg-blue-500 text-white px-3 py-2" onClick={book}>
          Book Appointment
        </button>

        <ul>
          {appointments.map((a) => (
            <li key={a.id}>
              {a.date} - {a.status}
            </li>
          ))}
        </ul>
      </div>
    </ProtectedRoute>
  );
}