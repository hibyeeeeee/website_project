"use client";

import { useEffect, useState } from "react";

export default function IdeasPage() {
  const [ideas, setIdeas] = useState<any[]>([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    submitted_by: "",
    email: "",
    inspiration_image: null as File | null,
  });

  // 🔥 FIX: GET FROM LIST ENDPOINT (NOT create)
  const fetchIdeas = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/ideas/");
      const data = await res.json();

      setIdeas(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      console.error("Ideas fetch failed:", err);
      setIdeas([]);
    }
  };

  useEffect(() => {
    fetchIdeas();
  }, []);

  // SUBMIT
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("submitted_by", form.submitted_by);
    data.append("email", form.email);

    if (form.inspiration_image) {
      data.append("inspiration_image", form.inspiration_image);
    }

    const res = await fetch(
      "http://127.0.0.1:8000/api/ideas/create/",
      {
        method: "POST",
        body: data,
      }
    );

    if (res.ok) {
      alert("Idea submitted ✨");

      setForm({
        title: "",
        description: "",
        submitted_by: "",
        email: "",
        inspiration_image: null,
      });

      // 🔥 refresh list without reload
      fetchIdeas();
    }
  };

  return (
    <div className="page">

      <h1>Future Ideas 💡</h1>

      {/* FORM */}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "10px",
          maxWidth: "500px",
          marginBottom: "40px",
        }}
      >
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          placeholder="Name"
          value={form.submitted_by}
          onChange={(e) =>
            setForm({ ...form, submitted_by: e.target.value })
          }
        />

        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          type="file"
          onChange={(e) =>
            setForm({
              ...form,
              inspiration_image: e.target.files?.[0] || null,
            })
          }
        />

        <button className="heroButton">
          Submit Idea
        </button>
      </form>

      {/* GRID */}
      <div className="grid">
        {ideas.length === 0 ? (
          <p>No ideas yet 💭</p>
        ) : (
          ideas.map((i) => (
            <div className="card" key={i.id}>
              {i.inspiration_image && (
                <div className="imageWrap">
                  <img
                    src={i.inspiration_image}
                    className="image"
                  />
                </div>
              )}

              <div className="info">
                <h2>{i.title}</h2>
                <p>{i.description}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
