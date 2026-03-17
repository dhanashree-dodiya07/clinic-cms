"use client";

import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  const logout = () => {
    localStorage.clear();
    router.push("/login");
  };

  return (
    <div className="flex justify-between p-4 bg-blue-600 text-white">
      <h1 className="font-bold">Clinic CMS</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}