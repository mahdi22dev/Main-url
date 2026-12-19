const links = [
  { href: "#custom", label: "صمّم باقتك", emoji: "✨" },
  { href: "#events", label: "تجهيز مناسبات", emoji: "🎉" },
  { href: "#bouquets", label: "باقات الورد", emoji: "🌹" },
  { href: "#vases", label: "فازات و زيارات", emoji: "💐" },
  { href: "#store-map", label: "موقع المحل", emoji: "📍" },
];

export default function QuickNav() {
  return (
    <div className="relative z-10 -mt-2 bg-pearl pb-2 pt-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex snap-x gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="card-pearl inline-flex shrink-0 snap-start items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-extrabold text-wine transition-all duration-300 hover:-translate-y-0.5 hover:border-rose/60 hover:text-rose-deep hover:shadow-rose-glow"
            >
              <span className="text-base leading-none">{l.emoji}</span>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
