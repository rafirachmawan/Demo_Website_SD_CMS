import Link from "next/link";

function Card({
  title,
  desc,
  href,
}: {
  title: string;
  desc: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm hover:shadow-md transition block"
    >
      <div className="text-base font-bold text-gray-900">{title}</div>
      <div className="mt-2 text-sm text-gray-600">{desc}</div>
      <div className="mt-4 text-sm font-semibold text-emerald-700">Lihat →</div>
    </Link>
  );
}

export default function HomeSections() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid md:grid-cols-3 gap-4">
        <Card
          title="Berita Terbaru"
          desc="Update kegiatan dan informasi sekolah."
          href="/berita"
        />
        <Card
          title="Pengumuman"
          desc="Info penting, jadwal, dan agenda."
          href="/pengumuman"
        />
        <Card
          title="Galeri"
          desc="Dokumentasi kegiatan sekolah."
          href="/galeri"
        />
      </div>
    </section>
  );
}
