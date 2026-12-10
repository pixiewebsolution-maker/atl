"use client";

import { useState } from "react";

// One large photo with small ones under it; tapping a small one shows it large.
// Used for branch photos and service photos.
export default function BranchGallery({
  photos,
  town,
  focus,
  alt,
  aspect = "aspect-[4/3]",
}: {
  photos: string[];
  town: string;
  focus?: string;
  /** Overrides the default "showroom in {town}" description. */
  alt?: string;
  aspect?: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div>
      <div className={`relative ${aspect} overflow-hidden rounded-2xl bg-secondary`}>
        {photos.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === active ? (alt ?? `Accurate Trade Links showroom in ${town}`) : ""}
            aria-hidden={i !== active}
            loading="lazy"
            decoding="async"
            style={focus ? { objectPosition: focus } : undefined}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
              i === active ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {photos.length > 1 && (
        <ul className="mt-2.5 flex gap-2.5">
          {photos.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`Show photo ${i + 1} of ${photos.length}`}
                aria-pressed={i === active}
                className={`block h-16 w-20 overflow-hidden rounded-lg ring-2 ring-offset-2 transition sm:h-20 sm:w-24 ${
                  i === active ? "ring-primary" : "ring-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <img src={src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
