"use client";

import Link from "next/link";
import Image from "next/image";
import { Lang } from "../types";
import { getTour, tours } from "../data/tours/tours-index";

interface RelatedToursProps {
    currentSlug: string;
    lang: Lang;
}

export function RelatedTours({ currentSlug, lang }: RelatedToursProps) {
    const current = getTour(currentSlug);
    if (!current) return null;
    const eyebrow = current.copy?.relatedEyebrow?.[lang] ?? (lang === "ru" ? "Смотрите также" : "See also");
    const title = current.copy?.relatedTitle?.[lang] ?? (lang === "ru" ? "Другие прогулки" : "More Walks");

    const relatedSlugs = current.relatedTours
        ?? Object.keys(tours).filter((s) => s !== currentSlug);

    const related = relatedSlugs
        .map((slug) => getTour(slug))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .slice(0, 3);

    if (related.length === 0) return null;

    return (
        <section className="py-12 md:py-16 px-4 md:px-6 border-t" style={{ borderColor: "var(--tour-border, rgba(0,0,0,.06))" }}>
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 md:mb-10 text-center">
                    <span className="text-xs tracking-[0.3em] uppercase font-sans font-medium" style={{ color: "var(--tour-accent)" }}>
                        {eyebrow}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold mt-2 font-serif" style={{ color: "var(--tour-heading)" }}>
                        {title}
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
                    {related.map((tour) => (
                        <Link
                            key={tour.slug}
                            href={`/tour/${tour.slug}`}
                            className="group block rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition-all"
                            style={{ backgroundColor: "var(--tour-card-background, white)", borderColor: "var(--tour-border, rgba(0,0,0,.06))" }}
                        >
                            <div className="relative w-full aspect-[16/10] overflow-hidden">
                                <Image
                                    src={tour.hero.image}
                                    alt={tour.hero.title[lang]}
                                    fill
                                    sizes="(max-width: 768px) 100vw, 400px"
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="font-serif text-lg font-bold mb-1 group-hover:opacity-80 transition-colors leading-tight" style={{ color: "var(--tour-heading)" }}>
                                    {tour.hero.title[lang]}
                                </h3>
                                <p className="text-xs mb-3 line-clamp-2" style={{ color: "var(--tour-muted)" }}>
                                    {tour.hero.description[lang]}
                                </p>
                                <div className="flex items-center justify-between text-[11px] font-mono pt-3 border-t" style={{ color: "var(--tour-muted)", borderColor: "var(--tour-border)" }}>
                                    <span>{tour.duration}</span>
                                    <span className="font-semibold" style={{ color: "var(--tour-accent)" }}>{tour.price} AZN</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}