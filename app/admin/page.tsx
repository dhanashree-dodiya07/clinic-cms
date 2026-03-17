"use client";
 import { useEffect, useState } from "react"; 
 import DashboardLayout from "@/components/DashboardLayout"; 
 const BASE = "https://cmsback.sampaarsh.cloud";
  export default function AdminPage() {
     const [users, setUsers] = useState<any[]>([]); 
     const [loading, setLoading] = useState(true); 
     const loadUsers = async () => {
       try { const res = await fetch(`${BASE}/admin/users`, 
        { headers: { Authorization: `Bearer ${localStorage.getItem("token")}`, }, });
         if (!res.ok) throw new Error(); const data = await res.json(); setUsers(data); } catch {
          setUsers([ 
            { id: 1, name: "Admin User", email: "admin@test.com", role: "admin" },
            { id: 2, name: "Patient User", email: "patient@test.com", role: "patient" },
            { id: 3, name: "Doctor User", email: "doctor@test.com", role: "doctor" },
              { id: 4, name: "Reception User", email: "reception@test.com", role: "receptionist" }, ]); } 
              finally { setLoading(false); } };
                const createUser = async () => {
                   try { const res = await fetch(`${BASE}/admin/users`,
                     { method: "POST", headers: { "Content-Type": "application/json",
                       Authorization: `Bearer ${localStorage.getItem("token")}`, },
                        body: JSON.stringify({
                           name: "New User", 
                           email: `user${Date.now()}@test.com`, 
                           password: "123456", role: "patient", }), }); 
                           if (!res.ok) throw new Error(); loadUsers(); } 
                           catch { alert("Using mock mode — user not saved to server"); } };
                            useEffect(() => { loadUsers(); }, []);
                             return (
                               <DashboardLayout> <div className="flex justify-between items-center mb-4"> 
                               <h2 className="text-xl font-bold">User Management</h2> 
                               <button onClick={createUser} className="bg-green-600 text-white px-4 py-2 rounded" >
                                 + Create User </button> </div> {loading ? ( <p>Loading...</p> ) : ( <table className="w-full bg-white shadow rounded"> 
                                  <thead className="bg-gray-200"> 
                                    <tr> 
                                      <th className="p-2 text-left">Name</th> 
                                      <th className="text-left">Email</th>
                                      <th className="text-left">Role</th> 
                                    </tr> 
                                  </thead> 
                                  <tbody> {users.map((u) => ( <tr key={u.id} className="border-t"> 
                                    <td className="p-2">{u.name}</td> <td>{u.email}</td> 
                                    <td className="capitalize">{u.role}</td> 
                                  </tr> ))} </tbody> </table> )} </DashboardLayout> ); }