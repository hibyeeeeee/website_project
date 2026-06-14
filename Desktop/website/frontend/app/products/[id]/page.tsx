import SoundButton from "@/components/SoundButton";

export default async function ProductPage({ params }: any) {
  const { id } = await params;

  const res = await fetch(
    `http://127.0.0.1:8000/api/products/${id}/`,
    { cache: "no-store" }
  );

  if (!res.ok) return <h1>Product not found</h1>;

  const product = await res.json();

  return (
    <div style={{ padding: 40, maxWidth: 1000, margin: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        <img src={product.image} style={{ width: "100%", borderRadius: 20 }} />

        <div>
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <h2>{product.price} TND</h2>

          <p>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          <div style={{ display: "flex", gap: 15, marginTop: 20 }}>
            <SoundButton href={`/reserve?product=${product.id}`}>
              Reserve
            </SoundButton>

            <SoundButton href={`/reserve?product=${product.id}&type=preorder`}>
              Preorder
            </SoundButton>
          </div>
        </div>
      </div>
    </div>
  );
}