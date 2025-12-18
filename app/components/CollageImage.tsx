import Image from "next/image";

export default function CollageImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  return (
    <div className="relative aspect-[16/11] overflow-hidden rounded-2xl bg-emerald-900/40 ring-1 ring-emerald-800">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 50vw, 25vw"
      />
      <div className="absolute inset-0 bg-emerald-950/10" />
    </div>
  );
}
