"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({ title, thumbnail, images = [] }) {
  const gallery = images.length > 0 ? images : [thumbnail];
  const [activeSrc, setActiveSrc] = useState(gallery[0]);

  return (
    <div className="space-y-3">
      <div className="relative aspect-square rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <Image
          src={activeSrc}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, 520px"
          priority
          className="object-contain p-6"
        />
      </div>

      {gallery.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {gallery.map((imgUrl, idx) => {
            const isSelected = activeSrc === imgUrl;
            return (
              <button
                key={imgUrl}
                type="button"
                onClick={() => setActiveSrc(imgUrl)}
                aria-label={`View image ${idx + 1} of ${title}`}
                aria-pressed={isSelected}
                className={`relative w-16 h-16 shrink-0 rounded-xl border overflow-hidden bg-white dark:bg-slate-900 cursor-pointer ${
                  isSelected
                    ? "border-2 border-blue-600"
                    : "border-slate-200 dark:border-slate-800 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={imgUrl}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain p-1.5"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
