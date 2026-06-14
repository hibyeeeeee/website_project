"use client";

import { useEffect, useState } from "react";

type Reservation = {
  id: number;
  customer_name: string;
  email: string;
  phone: string;
  quantity: number;
  status: string;
};

export default function AdminPage() {
  const [data, setData] = useState<Reservation[]>([]);

  const fetchData = async () => {
    const res = await fetch("http://127.0.0.1:8000/api/reservations/");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    await fetch(
      `http://127.0.0.1:8000/api/reservations/${id}/status/`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      }
    );

    fetchData();
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Admin Dashboard</h1>

      {data.map((r) => (
        <div key={r.id} style={{ border: "1px solid #ccc", margin: 10, padding: 10 }}>
          <p>{r.customer_name}</p>
          <p>{r.email}</p>
          <p>Status: {r.status}</p>

          <button onClick={() => updateStatus(r.id, "approved")}>
            Approve
          </button>

          <button onClick={() => updateStatus(r.id, "rejected")}>
            Reject
          </button>
        </div>
      ))}
    </div>
  );
}
