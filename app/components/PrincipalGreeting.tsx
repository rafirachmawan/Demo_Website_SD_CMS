import Image from "next/image";
import groq from "groq";
import { sanityClient } from "@/lib/sanityClient";
import { urlFor } from "@/lib/sanityImage";
import { PortableText } from "@portabletext/react";

const query = groq`*[_type=="principalGreeting"] | order(_updatedAt desc)[0]{
  title,
  name,
  position,
  photo,
  message
}`;

export default async function PrincipalGreeting() {
  const data = await sanityClient.fetch(query);

  if (!data) return null;

  const photoUrl = data?.photo
    ? urlFor(data.photo).width(700).height(700).url()
    : null;

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Title */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-emerald-900">
            {data.title ?? "Sambutan Kepala Sekolah"}
          </h2>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-emerald-400" />
        </div>

        {/* Card + floating photo */}
        <div className="relative mt-12">
          {/* Card */}
          <div className="relative rounded-2xl border border-emerald-200/70 bg-emerald-50/40 shadow-sm px-6 sm:px-10 pt-24 sm:pt-28 pb-10">
            {/* Photo (floating) */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-6 sm:-top-8">
              <div className="relative h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden ring-4 ring-white shadow-xl bg-emerald-50">
                {photoUrl ? (
                  <Image
                    src={photoUrl}
                    alt={data.name ?? "Kepala Sekolah"}
                    fill
                    className="object-cover"
                    sizes="128px"
                    priority
                  />
                ) : null}
              </div>
            </div>

            {/* Name & position (NOT ketimpa) */}
            <div className="text-center">
              <div className="text-lg sm:text-xl font-extrabold text-emerald-900">
                {data.name}
              </div>
              {data.position ? (
                <div className="mt-1 text-sm text-emerald-700/80">
                  {data.position}
                </div>
              ) : null}
            </div>

            {/* Message */}
            <div className="mt-6 text-[15px] sm:text-base text-gray-700 leading-relaxed">
              <PortableText value={data.message ?? []} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
