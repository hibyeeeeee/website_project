"use client";

import Link from "next/link";
import { playClick } from "@/lib/clicksound";

export default function SoundButton({
  href,
  children,
}: any) {
  return (
    <Link href={href}>
      <button onClick={playClick}>{children}</button>
    </Link>
  );
}
