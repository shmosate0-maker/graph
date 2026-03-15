"use client";

import Image from "next/image";

const PLACEHOLDER_IMAGES = [
  "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1557683316-973673baf926?w=400&h=500&fit=crop",
  "https://images.unsplash.com/photo-1557682250-702bd8947b9a?w=400&h=500&fit=crop",
];

function MarqueeItem({ src, index }: { src: string; index: number }) {
  return (
    <div className="relative shrink-0 w-[280px] sm:w-[320px] h-[360px] sm:h-[400px] rounded-xl overflow-hidden glass border border-white/10 shadow-lg hover:scale-[1.02] transition-transform duration-300">
      <Image
        src={src}
        alt={`Work sample ${index + 1}`}
        fill
        sizes="(max-width: 640px) 280px, 320px"
        className="object-cover"
        priority={index < 4}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
    </div>
  );
}

function MarqueeTrack({ images }: { images: string[] }) {
  return (
    <div className="flex shrink-0 gap-6 pr-6">
      {images.map((src, i) => (
        <MarqueeItem key={`${i}-${src}`} src={src} index={i} />
      ))}
    </div>
  );
}

export default function WorkMarquee() {
  return (
    <section className="py-16 sm:py-24 relative overflow-hidden" aria-label="Work gallery">
      <div className="absolute inset-0 pointer-events-none select-none z-10">
        <div className="absolute top-0 left-0 w-20 sm:w-28 h-full bg-gradient-to-r from-black to-transparent" />
        <div className="absolute top-0 right-0 w-20 sm:w-28 h-full bg-gradient-to-l from-black to-transparent" />
      </div>

      <div className="flex overflow-hidden">
        <div className="flex w-max animate-marquee will-change-transform">
          <MarqueeTrack images={PLACEHOLDER_IMAGES} />
          <MarqueeTrack images={PLACEHOLDER_IMAGES} />
        </div>
      </div>
    </section>
  );
}
