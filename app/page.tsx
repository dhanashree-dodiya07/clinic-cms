"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token) {
      router.push("/login");
      return;
    }

    // Redirect based on role
    if (role === "admin") router.push("/admin");
    else if (role === "patient") router.push("/patient");
    else if (role === "doctor") router.push("/doctor");
    else if (role === "receptionist") router.push("/receptionist");
    else router.push("/login");
  }, []);

  return (
    <div className="flex justify-center items-center h-screen">
      <p className="text-lg">Checking authentication...</p>
    </div>
  );
}