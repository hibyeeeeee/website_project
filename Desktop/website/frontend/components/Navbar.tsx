import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px 40px",
      }}
    >
      {/* LOGO */}
      <Link href="/">
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Image
            src="/logo.png"
            alt="Enchanté Atelier"
            width={50}
            height={50}
          />
          <span style={{ fontWeight: 600 }}>
            Enchanté Atelier
          </span>
        </div>
      </Link>

      {/* LINKS */}
      <div style={{ display: "flex", gap: "20px" }}>
        <Link href="/reserve">Reserve</Link>
        <Link href="/ideas">Ideas</Link>
        <Link href="/testimonials">Reviews</Link>
      </div>
    </nav>
  );
}
