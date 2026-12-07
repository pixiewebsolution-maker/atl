import Image from "next/image";

// A category's photo filling its (relative) parent. With two photos it slides from one to the
// other and back, on a loop (CSS only; `photo-slide` in globals.css). The first photo comes again
// at the end, so the jump back to the start can't be seen. With reduced motion, only the first shows.
export default function CategoryPhotos({
  images,
  sizes,
  className = "",
}: {
  images: string[];
  sizes: string;
  className?: string;
}) {
  if (images.length === 0) return null;
  if (images.length === 1) {
    return <Image src={images[0]} alt="" fill sizes={sizes} className={`object-cover ${className}`} />;
  }
  const frames = [images[0], images[1], images[0]];
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="flex h-full w-[300%] animate-photo-slide">
        {frames.map((src, i) => (
          <div key={i} className="relative h-full w-1/3 overflow-hidden" aria-hidden={i === 2 || undefined}>
            <Image src={src} alt="" fill sizes={sizes} className={`object-cover ${className}`} />
          </div>
        ))}
      </div>
    </div>
  );
}
