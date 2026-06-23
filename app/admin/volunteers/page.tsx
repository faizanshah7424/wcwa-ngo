"use client";

import { useEffect, useState } from "react";

interface Volunteer {
  _id: string;
  fullName: string;
  email: string;
  phone: string;
  city?: string;
  interest?: string;
  message?: string;
  createdAt?: string;
}

export default function VolunteersAdmin() {
  const [data, setData] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/admin/volunteers");
      const json = await res.json();
      setData(json.data || []);
      setLoading(false);
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">
        Volunteer Applications
      </h1>

      <div className="grid gap-4">
        {data.map((v: Volunteer) => (
          <div
            key={v._id}
            className="p-5 border rounded-xl bg-white shadow"
          >
            <h2 className="font-bold text-lg">
              {v.fullName}
            </h2>

            <p>Email: {v.email}</p>
            <p>Phone: {v.phone}</p>
            <p>City: {v.city}</p>
            <p>Interest: {v.interest}</p>
            <p>Message: {v.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}