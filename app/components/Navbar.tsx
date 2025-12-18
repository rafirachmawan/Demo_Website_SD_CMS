import Link from "next/link";

const profilMenu = [
  { label: "Identitas", href: "/profil/identitas" },
  { label: "Sejarah", href: "/profil/sejarah" },
  { label: "Akreditasi Sekolah", href: "/profil/akreditasi" },
  { label: "Sarana Prasarana", href: "/profil/sarana-prasarana" },
];

const direktoriMenu = [
  { label: "Peserta Didik", href: "/direktori/peserta-didik" },
  { label: "Guru & Tendik", href: "/direktori/guru-tendik" },
  { label: "PD Non Aktif", href: "/direktori/pd-non-aktif" },
];

const galeriMenu = [
  { label: "Foto", href: "/galeri/foto" },
  { label: "Video", href: "/galeri/video" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-emerald-950/95 backdrop-blur border-b border-emerald-900">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo + Nama */}
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-emerald-900 ring-1 ring-emerald-800 flex items-center justify-center">
              <span className="text-xs font-bold text-emerald-100">SD</span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-white">
                SD Negeri Kedungrejo
              </div>
              <div className="text-xs text-emerald-200/80">
                Website Resmi Sekolah
              </div>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-7">
            <Link
              href="/"
              className="text-sm text-emerald-100/90 hover:text-white transition"
            >
              Home
            </Link>

            {/* Profil Dropdown */}
            <div className="relative group">
              <button className="text-sm text-emerald-100/90 hover:text-white transition flex items-center gap-1">
                Profil <span className="text-emerald-200/80 -mt-[1px]">▾</span>
              </button>

              <div className="absolute left-0 top-full pt-3 hidden group-hover:block">
                <div className="w-64 rounded-xl border border-emerald-900 bg-emerald-950 shadow-lg overflow-hidden">
                  {profilMenu.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="block px-4 py-3 text-sm text-emerald-100/90 hover:bg-emerald-900/60 hover:text-white transition"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/berita"
              className="text-sm text-emerald-100/90 hover:text-white transition"
            >
              Berita
            </Link>

            {/* Direktori Dropdown */}
            <div className="relative group">
              <button className="text-sm text-emerald-100/90 hover:text-white transition flex items-center gap-1">
                Direktori{" "}
                <span className="text-emerald-200/80 -mt-[1px]">▾</span>
              </button>

              <div className="absolute left-0 top-full pt-3 hidden group-hover:block">
                <div className="w-64 rounded-xl border border-emerald-900 bg-emerald-950 shadow-lg overflow-hidden">
                  {direktoriMenu.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="block px-4 py-3 text-sm text-emerald-100/90 hover:bg-emerald-900/60 hover:text-white transition"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Galeri Dropdown */}
            <div className="relative group">
              <button className="text-sm text-emerald-100/90 hover:text-white transition flex items-center gap-1">
                Galeri <span className="text-emerald-200/80 -mt-[1px]">▾</span>
              </button>

              <div className="absolute left-0 top-full pt-3 hidden group-hover:block">
                <div className="w-56 rounded-xl border border-emerald-900 bg-emerald-950 shadow-lg overflow-hidden">
                  {galeriMenu.map((it) => (
                    <Link
                      key={it.href}
                      href={it.href}
                      className="block px-4 py-3 text-sm text-emerald-100/90 hover:bg-emerald-900/60 hover:text-white transition"
                    >
                      {it.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/unduhan"
              className="text-sm text-emerald-100/90 hover:text-white transition"
            >
              Unduhan
            </Link>

            <Link
              href="/kontak"
              className="text-sm text-emerald-100/90 hover:text-white transition"
            >
              Hubungi Kami
            </Link>
          </nav>

          {/* Mobile placeholder */}
          <div className="md:hidden">
            <button className="rounded-lg border border-emerald-800 px-3 py-2 text-sm text-emerald-100 hover:text-white">
              Menu
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
