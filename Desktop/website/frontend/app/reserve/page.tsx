"use client";

import { useEffect, useState } from "react";
import { playClick, playTick } from "@/lib/clicksound";

type Product = {
  id: number;
  name: string;
  stock: number;
};

type Step = 1 | 2 | 3;

export default function ReservePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [step, setStep] = useState<Step>(1);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const [form, setForm] = useState({
    product: "",
    customer_name: "",
    email: "",
    phone: "",
    quantity: 1,
    notes: "",
    order_type: "normal",
  });

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  const selected = products.find(
    (p) => p.id === Number(form.product)
  );

  // ✅ AUTO PREORDER LOGIC (SOURCE OF TRUTH = STOCK)
  useEffect(() => {
    if (!selected) return;

    const shouldBePreorder = selected.stock <= 0;

    setForm((prev) => ({
      ...prev,
      order_type: shouldBePreorder ? "preorder" : "normal",
    }));
  }, [selected]);

  const next = () => {
    playClick();
    setStep((s) => {
      const newStep = Math.min(3, s + 1) as Step;
      playTick();
      return newStep;
    });
  };

  const back = () => {
    playClick();
    setStep((s) => Math.max(1, s - 1) as Step);
  };

  const handleSubmit = async () => {
    playClick();
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/reserve/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: Number(form.product),
          customer_name: form.customer_name,
          email: form.email,
          phone: form.phone,
          quantity: form.quantity,
          notes: form.notes,
          order_type: form.order_type,
        }),
      });

      if (!res.ok) throw new Error();
      setDone(true);
    } catch {
      alert("Reservation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page">
      {/* PROGRESS */}
      <div style={{ display: "flex", gap: 6, marginBottom: 30 }}>
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            style={{
              flex: 1,
              height: 4,
              borderRadius: 999,
              background:
                step >= s ? "#6b1f2b" : "rgba(0,0,0,0.1)",
              transition: "0.3s ease",
            }}
          />
        ))}
      </div>

      {done ? (
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <h1>✨ Confirmed</h1>
        </div>
      ) : (
        <section className="reserveCard">

          {/* ORDER TYPE (LOCKED BY STOCK) */}
          <div className="orderToggle">
            <button
              disabled={selected?.stock === 0}
              onClick={() => {
                if (selected?.stock === 0) return;
                playClick();
                setForm({ ...form, order_type: "normal" });
              }}
              className={
                form.order_type === "normal"
                  ? "toggleBtn active"
                  : "toggleBtn"
              }
            >
              🧶 Reserve
            </button>

            <button
              onClick={() => {
                playClick();
                setForm({ ...form, order_type: "preorder" });
              }}
              className={
                form.order_type === "preorder"
                  ? "toggleBtn active"
                  : "toggleBtn"
              }
            >
              ✨ Preorder
            </button>
          </div>

          {/* SLIDER FIX (NO LEAK VERSION) */}
          <div className="sliderMask">
            <div
              style={{
                display: "flex",
                width: "100%",
                transform: `translateX(-${(step - 1) * 100}%)`,
                transition:
                  "transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >

              {/* STEP 1 */}
              <div style={{ minWidth: "100%", flexShrink: 0 }}>
                <h2>Select piece</h2>

                <select
                  value={form.product}
                  onChange={(e) => {
                    playClick();
                    setForm({ ...form, product: e.target.value });
                  }}
                >
                  <option value="">Choose product</option>
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.stock})
                    </option>
                  ))}
                </select>

                {selected && (
                  <p style={{ opacity: 0.6, marginTop: 10 }}>
                    {selected.name}
                    {selected.stock === 0 && " ⚠ preorder only"}
                  </p>
                )}
              </div>

              {/* STEP 2 */}
              <div style={{ minWidth: "100%", flexShrink: 0 }}>
                <h2>Your details</h2>

                <input
                  placeholder="Name"
                  onChange={(e) =>
                    setForm({
                      ...form,
                      customer_name: e.target.value,
                    })
                  }
                />

                <input
                  placeholder="Email"
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                />

                <input
                  placeholder="Phone"
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                />
              </div>

              {/* STEP 3 */}
              <div style={{ minWidth: "100%", flexShrink: 0 }}>
                <h2>Confirm</h2>

                <p>{selected?.name}</p>
                <p>{form.customer_name}</p>
                <p>{form.email}</p>
                <p>{form.order_type}</p>

                <textarea
                  onChange={(e) =>
                    setForm({ ...form, notes: e.target.value })
                  }
                />
              </div>

            </div>
          </div>

          {/* NAV */}
          <div className="nav">
            <button onClick={back} disabled={step === 1}>
              Back
            </button>

            {step < 3 ? (
              <button onClick={next}>Continue</button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="confirmBtn"
              >
                Confirm
              </button>
            )}
          </div>

        </section>
      )}
    </main>
  );
}