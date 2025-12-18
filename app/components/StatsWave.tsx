import groq from "groq";
import { sanityClient } from "@/lib/sanityClient";

const statsQuery = groq`*[_type=="schoolStats"] | order(_updatedAt desc)[0]{
  items[]{value,label}
}`;

export default async function StatsWave() {
  const data = await sanityClient.fetch(statsQuery);

  const stats: { value: string; label: string }[] =
    Array.isArray(data?.items) && data.items.length
      ? data.items
      : [
          { value: "63+", label: "Siswa Aktif" },
          { value: "11", label: "Guru dan Tendik" },
          { value: "55", label: "Alumni" },
          { value: "A", label: "Akreditasi" },
        ];

  return (
    // ✅ isolate bikin layer wave gak “nyangkut” ke section bawah
    <section className="relative isolate bg-emerald-950 overflow-hidden">
      {/* Wave putih (layer paling bawah) */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none pointer-events-none z-0">
        <svg
          className="block w-[calc(100%+2px)] h-[120px]"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 C150,90 350,90 600,35 C850,-20 1050,10 1200,70 L1200,120 L0,120 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* Konten stats (di atas wave) */}
      <div className="mx-auto max-w-6xl px-4 relative z-10">
        <div className="pt-8 pb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.slice(0, 4).map((s) => (
              <div
                key={s.label}
                className="rounded-2xl bg-emerald-900/55 ring-1 ring-emerald-800 shadow-lg overflow-hidden"
              >
                <div className="px-6 pt-7 pb-6 text-center">
                  <div className="text-4xl font-extrabold text-white">
                    {s.value}
                  </div>
                  <div className="mt-2 text-sm text-emerald-100/80">
                    {s.label}
                  </div>
                </div>
                <div className="h-1.5 bg-emerald-300/90" />
              </div>
            ))}
          </div>

          {(!data?.items || data.items.length < 4) && (
            <p className="mt-4 text-xs text-emerald-100/60">
              Isi tepat 4 item di Studio: Beranda - Statistik Sekolah.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
