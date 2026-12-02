import type { Metadata } from "next";
import HalamanLegal from "../components/HalamanLegal";
import { SITUS } from "../seo";

export const metadata: Metadata = {
  title: "Syarat Layanan",
  description: "Syarat layanan alat penerbitan konten Akadema Konten milik Akadema Edu.",
  alternates: { canonical: `${SITUS.url}/terms/` },
};

export default function Page() {
  return (
    <HalamanLegal judul="Syarat Layanan" berlaku="2 Desember 2026">
      <h2>1. Layanan</h2>
      <p>
        Akadema Konten adalah alat internal Akadema Edu untuk menyiapkan dan menerbitkan video edukasi persiapan SKD dan
        seleksi Polri ke akun media sosial resmi milik Akadema Edu (SKD Itu Mudah dan Polisi Muda). Alat ini tidak
        disediakan untuk publik.
      </p>
      <h2>2. Pengguna</h2>
      <p>
        Hanya pemilik atau pengelola akun resmi Akadema Edu yang boleh menghubungkan akun media sosial. Setiap video
        ditinjau dan disetujui pemilik sebelum diterbitkan.
      </p>
      <h2>3. Konten</h2>
      <p>
        Semua konten dibuat oleh Akadema Edu, tanpa musik berhak cipta, dan mematuhi pedoman komunitas serta syarat
        layanan setiap platform, termasuk TikTok. Konten bersifat edukasi dan tidak menjanjikan kelulusan.
      </p>
      <h2>4. Integrasi platform</h2>
      <p>
        Penggunaan API TikTok tunduk pada Syarat Layanan Developer TikTok. Pemilik akun dapat mencabut akses kapan saja
        dari pengaturan platform.
      </p>
      <h2>5. Perubahan</h2>
      <p>Syarat ini dapat diperbarui sewaktu-waktu; versi terbaru selalu tersedia di halaman ini.</p>
      <h2>Kontak</h2>
      <p>
        <a href="mailto:skditumudah02@gmail.com">skditumudah02@gmail.com</a>
      </p>
    </HalamanLegal>
  );
}
