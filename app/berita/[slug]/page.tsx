import groq from "groq";
import Link from "next/link";
import { sanityClient } from "@/lib/sanityClient";
import { PortableText } from "@portabletext/react";

const query = groq`*[_type=="post" && slug.current==$slug][0]{
  title,
  publishedAt,
  content
}`;

export default async function BeritaDetail({
  params,
}: {
  params: { slug: string };
}) {
  const post = await sanityClient.fetch(query, { slug: params.slug });

  if (!post) {
    return (
      <main style={{ padding: 24 }}>
        <p>Berita tidak ditemukan.</p>
        <Link href="/berita">← Kembali</Link>
      </main>
    );
  }

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <Link href="/berita">← Kembali</Link>

      <h1 style={{ fontSize: 30, fontWeight: 900, marginTop: 12 }}>
        {post.title}
      </h1>

      <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>
        {new Date(post.publishedAt).toLocaleDateString("id-ID")}
      </div>

      <article style={{ marginTop: 18, lineHeight: 1.85 }}>
        <PortableText value={post.content || []} />
      </article>
    </main>
  );
}
