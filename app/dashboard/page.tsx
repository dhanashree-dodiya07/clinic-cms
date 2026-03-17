"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role === "admin") router.push("/admin");
    else if (role === "patient") router.push("/patient");
    else if (role === "doctor") router.push("/doctor");
    else if (role === "receptionist") router.push("/receptionist");
    else router.push("/login");
  }, []);

  return <p className="p-4">Redirecting...</p>;
}