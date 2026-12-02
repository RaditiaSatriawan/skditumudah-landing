import Link from "next/link";
import type { ReactNode } from "react";

/** Kerangka sederhana untuk halaman hukum (Kebijakan Privasi, Syarat Layanan). */
export default function HalamanLegal({ judul, berlaku, children }: { judul: string; berlaku: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 font-sans text-stone-800 leading-relaxed">
      <Link href="/" className="text-sm text-amber-700 hover:underline">← skditumudah.com</Link>
      <h1 className="mt-4 text-3xl font-bold text-stone-900">{judul}</h1>
      <p className="mt-1 text-sm text-stone-500">Berlaku sejak {berlaku}</p>
      <div className="mt-8 space-y-6 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-stone-900 [&_h2]:mt-8 [&_a]:text-amber-700 [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
        {children}
      </div>
    </main>
  );
}
