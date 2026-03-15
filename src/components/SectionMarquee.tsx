"use client";

import Image from "next/image";

export type WorkItem = {
  id: string;
  image: string;
  title?: string;
};

type SectionMarqueeProps = {
  title: string;
  items: WorkItem[];
  ariaLabel?: string;
  /** "rtl" = right to left (default), "ltr" = left to right */
  direction?: "rtl" | "ltr";
};

function MarqueeItem({ item }: { item: WorkItem }) {
  return (
    <div className="relative shrink-0 w-[260px] sm:w-[300px] h-[340px] sm:h-[380px] rounded-xl overflow-hidden glass border border-white/10 shadow-[0_0_24px_rgba(109,40,217,0.2)] hover:shadow-[0_0_32px_rgba(109,40,217,0.3)] hover:scale-[1.02] transition-all duration-300">
      <Image
        src={item.image}
        alt={item.title ?? "Work sample"}
        fill
        sizes="(max-width: 640px) 260px, 300px"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
      {item.title && (
        <p className="absolute bottom-3 left-3 right-3 text-white text-sm font-medium truncate">
          {item.title}
        </p>
      )}
    </div>
  );
}

function MarqueeTrack({ items }: { items: WorkItem[] }) {
  return (
    <div className="flex shrink-0 gap-5 sm:gap-6 pr-5 sm:pr-6">
      {items.map((item) => (
        <MarqueeItem key={item.id} item={item} />
      ))}
    </div>
  );
}

export default function SectionMarquee({
  title,
  items,
  ariaLabel,
  direction = "rtl",
}: SectionMarqueeProps) {
  if (items.length === 0) return null;

  const isLtr = direction === "ltr";

  return (
    <section
      className="py-12 sm:py-16 border-t border-white/10"
      aria-label={ariaLabel ?? title}
    >
      <div className="px-6 sm:px-10 lg:px-20 mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {title}
        </h2>
      </div>

      <div className="relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <div
            className={
              isLtr
                ? "flex w-max will-change-transform animate-marquee-ltr"
                : "flex w-max will-change-transform animate-marquee"
            }
          >
            <MarqueeTrack items={items} />
            <MarqueeTrack items={items} />
          </div>
        </div>
      </div>
    </section>
  );
}
