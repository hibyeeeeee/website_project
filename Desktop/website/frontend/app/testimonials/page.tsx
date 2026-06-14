"use client";

import { useEffect, useRef, useState } from "react";
import { playClick, playTick } from "@/lib/clicksound";

type Testimonial = {
  id: number;
  name: string;
  message: string;
  rating: number;
};

export default function TestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [dragging, setDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const [form, setForm] = useState({
    name: "",
    message: "",
    rating: 5,
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/testimonials/")
      .then((r) => r.json())
      .then((d) => setTestimonials(Array.isArray(d) ? d : []))
      .catch(() => setTestimonials([]));
  }, []);

  const updateRating = (clientX: number) => {
    if (!sliderRef.current) return;

    const rect = sliderRef.current.getBoundingClientRect();
    const percent = Math.min(
      Math.max((clientX - rect.left) / rect.width, 0),
      1
    );

    const value = Math.max(1, Math.min(5, Math.round(percent * 5)));

    setForm((f) => {
      if (f.rating !== value) playTick();
      return { ...f, rating: value };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    playClick();

    try {
      const res = await fetch(
        "http://127.0.0.1:8000/api/testimonials/create/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );

      if (res.ok) {
        const updated = await fetch(
          "http://127.0.0.1:8000/api/testimonials/"
        ).then((r) => r.json());

        setTestimonials(Array.isArray(updated) ? updated : []);
        setForm({ name: "", message: "", rating: 5 });
      }
    } catch {}
  };

  return (
    <div className="page">

      <h1 style={{ marginBottom: 20 }}>Reviews 💕</h1>

      {/* REVIEWS GRID */}
      <div className="grid">
        {testimonials.map((t) => (
          <div className="card" key={t.id}>
            <h2>{t.name}</h2>
            <p>{"⭐".repeat(Math.max(1, Math.min(5, t.rating)))}</p>
            <p>{t.message}</p>
          </div>
        ))}
      </div>

      {/* FORM */}
      <section style={{ marginTop: 60, maxWidth: 600 }}>
        <h2 style={{ marginBottom: 15 }}>Leave a Review ✨</h2>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <textarea
            placeholder="Message"
            value={form.message}
            onChange={(e) =>
              setForm({ ...form, message: e.target.value })
            }
          />

          {/* SLIDER */}
          <div
            ref={sliderRef}
            onMouseDown={(e) => {
              setDragging(true);
              updateRating(e.clientX);
            }}
            onMouseMove={(e) => dragging && updateRating(e.clientX)}
            onMouseUp={() => setDragging(false)}
            onMouseLeave={() => setDragging(false)}
            style={{
              height: 44,
              borderRadius: 999,
              background: "#eee",
              overflow: "hidden",
              cursor: "pointer",
            }}
          >
            <div
              style={{
                width: `${(form.rating / 5) * 100}%`,
                height: "100%",
                background: "#6b1f2b",
              }}
            />
          </div>

          {/* FIXED BUTTON (your issue) */}
          <button
            type="submit"
            className="confirmBtn"
            style={{
              borderRadius: 0,
            }}
            onClick={() => playClick()}
            >
          Submit Review
          </button>
        </form>
      </section>
    </div>
  );
}