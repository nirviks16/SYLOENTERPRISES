import Image from "next/image";

/** A site screenshot framed in a minimal browser window. */
export default function BrowserShot({ src, alt, domain, sizes }: { src: string; alt: string; domain: string; sizes: string }) {
  return (
    <div className="rounded-2xl border border-white/[0.06] bg-surface p-2 sm:p-3">
      <div className="mb-2 flex items-center gap-1.5 px-1.5 sm:mb-3">
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        <span className="ml-3 truncate rounded-full bg-white/[0.04] px-4 py-1 font-mono text-[10px] text-muted">{domain}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );
}
