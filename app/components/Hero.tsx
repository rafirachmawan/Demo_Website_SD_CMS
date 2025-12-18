import Link from "next/link";
import Image from "next/image";
import groq from "groq";
import { sanityClient } from "@/lib/sanityClient";
import { urlFor } from "@/lib/sanityImage";

const heroQuery = groq`*[_type=="homeHero"][0]{
  badgeText,
  titleLine1,
  titleLine2,
  titleLine3,
  subtitle,
  images
}`;

export default async function Hero() {
  const hero = await sanityClient.fetch(heroQuery);

  const badgeText = hero?.badgeText ?? "Tidak ada informasi penting saat ini.";
  const title1 = hero?.titleLine1 ?? "Selamat Datang di";
  const title2 = hero?.titleLine2 ?? "SD Negeri";
  const title3 = hero?.titleLine3 ?? "Kedungrejo";
  const subtitle =
    hero?.subtitle ??
    "Beriman, Kreatif, Berprestasi, Berkarakter, dan Berbudaya";

  const images: any[] = Array.isArray(hero?.images) ? hero.images : [];

  return (
    <section className="bg-emerald-950">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid lg:grid-cols-2 gap-10 py-10 lg:py-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/60 px-4 py-2 text-sm text-emerald-100 ring-1 ring-emerald-800">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              {badgeText}
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
              {title1}
              <br />
              <span className="text-emerald-300">{title2}</span>
              <br />
              <span className="text-emerald-300">{title3}</span>
            </h1>

            <p className="mt-6 text-base sm:text-lg text-emerald-100/80 max-w-xl">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/berita"
                className="rounded-xl bg-emerald-300 px-5 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-200 transition"
              >
                Lihat Berita
              </Link>

              <Link
                href="/studio"
                target="_blank"
                className="rounded-xl border border-emerald-700 px-5 py-3 text-sm font-semibold text-emerald-100 hover:border-emerald-500 hover:text-white transition"
              >
                Admin (/studio)
              </Link>
            </div>
          </div>

          {/* Right: Collage (4 images from CMS) */}
          <div className="pb-2">
            <div className="grid grid-cols-2 gap-4">
              {images.slice(0, 4).map((img, i) => {
                const src = urlFor(img).width(900).height(650).url();
                return (
                  <div
                    key={i}
                    className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-emerald-900/40 ring-1 ring-emerald-800"
                  >
                    <Image
                      src={src}
                      alt={`Kegiatan ${i + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-emerald-950/10" />
                  </div>
                );
              })}
            </div>

            {images.length < 4 ? (
              <p className="mt-3 text-xs text-emerald-100/60">
                Upload tepat 4 foto di Studio: Beranda - Hero.
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
