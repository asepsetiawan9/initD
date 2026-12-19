function MarqueeTrack({
  items,
  direction,
}: {
  items: string[];
  direction: "left" | "right";
}) {
  if (items.length === 0) return null;
  const repeated = [...items, ...items];

  return (
    <div className="flex overflow-hidden">
      <div
        className={`flex shrink-0 items-center gap-6 whitespace-nowrap py-2 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 rounded-full border border-white/[0.08] bg-[#121512]/80 px-6 py-3"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#69B342]" />
            <span className="font-display text-sm font-medium tracking-wide text-[#F4F7F3] sm:text-base">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TechMarquee({
  row1,
  row2,
}: {
  row1: string[];
  row2: string[];
}) {
  if (row1.length === 0 && row2.length === 0) return null;

  return (
    <section
      aria-label="Technology Ecosystem"
      className="group relative border-t border-white/[0.06] py-16 overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#090B09] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#090B09] to-transparent" />

      <div className="flex flex-col gap-4">
        <MarqueeTrack items={row1} direction="left" />
        <MarqueeTrack items={row2} direction="right" />
      </div>
    </section>
  );
}
