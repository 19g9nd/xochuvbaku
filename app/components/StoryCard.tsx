import Image from "next/image";
import { useReveal } from "../hooks/useReveal";
import { Lang, SectionData } from "../types";
import { IconMap } from "./icons";

interface StoryCardProps {
  lang: Lang;
  data: SectionData;
  index: number;
  pageBg?: string;
  fallbackCaption: Record<Lang, string>;
  fallbackLabel: Record<Lang, string>;
}
function darkenRgb(rgb: string, amount = 0.05): string {
  const match = rgb.match(/\d+/g);
  if (!match) return rgb;
  const [r, g, b] = match.map(Number);
  const factor = 1 - amount;
  return `rgb(${Math.round(r * factor)}, ${Math.round(g * factor)}, ${Math.round(b * factor)})`;
}

export function StoryCard({
  lang,
  data,
  index,
  pageBg,
  fallbackCaption,
  fallbackLabel,
}: StoryCardProps) {
  const { ref, visible } = useReveal();
  const Icon = IconMap[data.icon];  // ← достаём компонент по имени
  const quoteBg = pageBg ? darkenRgb(pageBg, 0.03) : "rgba(0,0,0,0.03)";
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
    >
      <div className="py-6 md:py-8">
        {/* Шапка карточки */}
        <div className="flex items-center gap-3 mb-3">
          <span className="flex-shrink-0" style={{ color: "var(--tour-accent)" }}>
            <Icon className="w-6 h-6 md:w-7 md:h-7" aria-hidden="true" />
          </span>
          <span className="text-xs tracking-[0.3em] uppercase font-sans font-medium" style={{ color: "var(--tour-accent)" }}>
            {data.eyebrow[lang]}
          </span>
          <span className="text-xs font-mono" style={{ color: "var(--tour-muted)" }}>
            {(index + 1).toString().padStart(2, "0")}
          </span>
        </div>

        {/* Заголовок */}
        <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight leading-[1.2]" style={{ color: "var(--tour-heading)" }}>
          {data.title[lang]}
        </h2>

        {/* ОСНОВНОЙ ТЕКСТ (перенесён ВЫШЕ картинки — как на 1-м скрине) */}
        <p className="text-base md:text-lg leading-relaxed mb-5 font-light" style={{ color: "var(--tour-body)" }}>
          {data.body[lang]}
        </p>

        {/* БЛОК С КАРТИНКОЙ — как на первом экране */}
        {data.image && (
          <figure className="my-6 rounded-2xl overflow-hidden shadow-md border" style={{ backgroundColor: "var(--tour-card-background)", borderColor: "var(--tour-border)" }}>
            {/* Само изображение */}
            <div className="relative w-full aspect-[16/9] overflow-hidden">
              <Image
                src={data.image}
                alt={data.imageAlt?.[lang] ?? fallbackCaption[lang]}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>

            {/* Подпись-полоска под картинкой */}
            <figcaption className="px-3.5 py-2 bg-black/[0.02] flex items-center justify-between text-[11px] font-medium tracking-wide">
              <span style={{ color: "var(--tour-muted)" }}>
                {data.imageAlt?.[lang] ?? fallbackCaption[lang]}
              </span>
              <span className="text-[10px] uppercase font-mono tracking-[0.2em]" style={{ color: "var(--tour-accent)" }}>
                {data.imageLabel?.[lang] ?? fallbackLabel[lang]}
              </span>
            </figcaption>
          </figure>
        )}

        <div
          className="relative pl-4 border-l-2 mt-6 rounded-r-md py-3 pr-3"
          style={{ backgroundColor: quoteBg, borderColor: "var(--tour-accent-soft)" }}
        >
          <p className="text-sm italic leading-relaxed" style={{ color: "var(--tour-muted)" }}>
            {data.detail[lang]}
          </p>
        </div>
      </div>
    </div>
  );
}