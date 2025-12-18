import Link from "next/link";
import groq from "groq";
import { sanityClient } from "@/lib/sanityClient";

const query = groq`*[_type=="post"]|order(publishedAt desc){
  _id,
  title,
  "slug": slug.current,
  publishedAt,
  excerpt
}`;

export default async function BeritaPage() {
  const posts: any[] = await sanityClient.fetch(query);

  return (
    <main style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 900 }}>Berita Sekolah</h1>

      <div style={{ marginTop: 18 }}>
        {posts.length === 0 ? (
          <p>
            Belum ada berita. Tambah dari <a href="/studio">/studio</a>.
          </p>
        ) : (
          <ul style={{ display: "grid", gap: 14 }}>
            {posts.map((p) => (
              <li
                key={p._id}
                style={{
                  padding: 16,
                  border: "1px solid #eee",
                  borderRadius: 12,
                }}
              >
                <Link
                  href={`/berita/${p.slug}`}
                  style={{ fontWeight: 900, fontSize: 18 }}
                >
                  {p.title}
                </Link>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 6 }}>
                  {new Date(p.publishedAt).toLocaleDateString("id-ID")}
                </div>
                {p.excerpt ? (
                  <p style={{ marginTop: 8, opacity: 0.85 }}>{p.excerpt}</p>
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
