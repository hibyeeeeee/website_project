"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { playClick } from "@/lib/clicksound";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  stock: number;
};

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  const safeClick = () => {
    try {
      playClick();
    } catch {}
  };

  return (
    <div>
      <header className="hero">
        <h1 className="title">Enchanté Atelier</h1>
        <p className="subtitle">handmade crochet pieces</p>

        <Link href="/ideas">
          <button onClick={safeClick} className="heroButton">
            Ideas
          </button>
        </Link>

        <Link href="/testimonials">
          <button onClick={safeClick} className="heroButton">
            Reviews
          </button>
        </Link>
      </header>

      <section className="grid">
        {products.map((p) => (
          <Link
            key={p.id}
            href={`/products/${p.id}`}
            className="card"
            onClick={safeClick}
          >
            <div className="imageWrap">
              <img src={p.image} className="image" alt={p.name} />
            </div>

            <div className="info">
              <h2>{p.name}</h2>
              <p>{p.description}</p>

              <span>
                {p.stock > 0
                  ? `🧶 ${p.stock} in stock`
                  : "⚠ preorder only"}
              </span>

              <span>{p.price} DT</span>
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}