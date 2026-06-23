/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useEffect, useState } from "react";

type Volunteer = {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  interest: string;
  message: string;
  createdAt: string;
};

export default function AdminDashboard() {
  const [data, setData] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchVolunteers = async () => {
    try {
      const res = await fetch("/api/admin/volunteers");
      const json = await res.json();

      if (json.success) {
        setData(json.data);
      }
    } catch (error) {
      console.log("Error loading admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  return (
    <div className="min-h-screen bg-[#0B1220] text-white p-6">
      
      {/* HEADER */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold">
          NGO Admin Dashboard
        </h1>
        <p className="text-slate-400 mt-2">
          Manage volunteer applications
        </p>
      </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">
        <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold">
            {data.length}
          </h2>
          <p className="text-slate-400">Total Volunteers</p>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold">
            {new Set(data.map(d => d.city)).size}
          </h2>
          <p className="text-slate-400">Cities</p>
        </div>

        <div className="bg-white/10 p-6 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-bold">
            {new Set(data.map(d => d.interest)).size}
          </h2>
          <p className="text-slate-400">Interest Areas</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white/5 rounded-2xl border border-white/10 overflow-hidden">
        
        <div className="p-5 border-b border-white/10">
          <h2 className="text-xl font-semibold">
            Volunteer Applications
          </h2>
        </div>

        {loading ? (
          <div className="p-10 text-center text-slate-400">
            Loading data...
          </div>
        ) : data.length === 0 ? (
          <div className="p-10 text-center text-slate-400">
            No volunteer applications yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-slate-400 text-sm border-b border-white/10">
                <tr>
                  <th className="p-4">Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>City</th>
                  <th>Interest</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {data.map((v) => (
                  <tr
                    key={v._id}
                    className="border-b border-white/5 hover:bg-white/5 transition"
                  >
                    <td className="p-4 font-medium">
                      {v.fullName}
                    </td>
                    <td>{v.email}</td>
                    <td>{v.phone}</td>
                    <td>{v.city}</td>
                    <td>
                      <span className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-xs">
                        {v.interest}
                      </span>
                    </td>
                    <td className="text-slate-400 text-sm">
                      {new Date(v.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}