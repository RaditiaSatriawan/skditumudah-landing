import type { Metadata } from "next";
import HalamanLegal from "../components/HalamanLegal";
import { SITUS } from "../seo";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi skditumudah.com dan alat penerbitan konten Akadema Konten.",
  alternates: { canonical: `${SITUS.url}/privacy/` },
};

export default function Page() {
  return (
    <HalamanLegal judul="Kebijakan Privasi" berlaku="2 Desember 2026">
      <p>
        Halaman ini menjelaskan bagaimana Akadema Edu, pengelola <strong>SKD Itu Mudah</strong> dan{" "}
        <strong>Polisi Muda</strong>, memperlakukan data pada alat internal kami <strong>Akadema Konten</strong>, yaitu
        alat yang kami pakai untuk menerbitkan video edukasi buatan kami sendiri ke akun media sosial resmi kami sendiri
        (Instagram, Facebook, YouTube, dan TikTok).
      </p>
      <h2>Data yang kami akses</h2>
      <p>Dengan izin pemilik akun melalui login resmi masing-masing platform (termasuk TikTok Login Kit dan Content Posting API), kami hanya mengakses:</p>
      <ul>
        <li>info profil dasar: ID akun, nama tampilan, username, foto profil;</li>
        <li>statistik akun: jumlah pengikut dan jumlah video;</li>
        <li>daftar video yang kami unggah beserta statistiknya (tayangan, suka, komentar, bagikan);</li>
        <li>izin untuk mengunggah video ke akun tersebut.</li>
      </ul>
      <h2>Penggunaan data</h2>
      <p>
        Data dipakai hanya untuk mengunggah video edukasi buatan kami ke akun kami sendiri, mencegah video terunggah dua
        kali, dan mengukur performa konten kami. Kami tidak mengakses akun pengguna lain, tidak menjual data, dan tidak
        membagikannya kepada pihak ketiga.
      </p>
      <h2>Penyimpanan dan keamanan</h2>
      <p>
        Token akses disimpan di server milik kami dengan akses terbatas dan tidak pernah ditampilkan. Kami tidak meminta
        maupun menyimpan password akun media sosial. Statistik video disimpan selama dibutuhkan untuk evaluasi konten.
      </p>
      <h2>Pencabutan izin dan penghapusan data</h2>
      <p>
        Pemilik akun dapat mencabut akses kapan saja. Untuk TikTok: Pengaturan dan privasi → Keamanan → Aplikasi dan
        layanan. Setelah akses dicabut, token dan data terkait kami hapus. Permintaan penghapusan data juga bisa dikirim
        ke email di bawah.
      </p>
      <h2>Kontak</h2>
      <p>
        <a href="mailto:skditumudah02@gmail.com">skditumudah02@gmail.com</a>
      </p>
      <hr className="my-8 border-stone-200" />
      <p className="text-sm text-stone-600">
        <em>English summary:</em> Akadema Konten is an internal tool used by Akadema Edu to publish its own educational
        videos to its own social media accounts, including TikTok. With the account owner&apos;s consent we access basic
        profile info, account statistics, our uploaded videos and their statistics, and the video publishing permission,
        solely to post and measure our own content. We never sell or share this data, never store passwords, and delete
        tokens when access is revoked.
      </p>
    </HalamanLegal>
  );
}
