"use client";

import { useState, useEffect, type CSSProperties } from "react";
import Image from "next/image";
import { useScrollMeltColor } from "../hooks/useScrollMeltColor";
import { useSectionOffsets } from "../hooks/useSectionOffsets";
import { ColorStop, TourData, Lang, TourTheme } from "../types";
import { BookingCard } from "./BookingCard";
import { DesktopMenu } from "./DesktopMenu";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileDrawer } from "./MobileDrawer";
import { StickyCTA } from "./StickyCTA";
import { StoryCard } from "./StoryCard";
import { ThemeCard } from "./ThemeCard";
import { RelatedTours } from "./RelatedTours";

// Дефолтная палитра для тура без своей
const defaultColors: ColorStop[] = [
    [237, 244, 254],
    [244, 245, 246],
    [250, 246, 238],
    [247, 246, 243],
    [244, 245, 248],
    [247, 245, 241],
    [250, 246, 238],
    [250, 245, 235],
    [250, 245, 233],
    [251, 248, 242],
];

const defaultTheme: TourTheme = {
    headerBackground: "rgba(255, 255, 255, 0.85)",
    headerText: "#4A5568",
    heading: "#0d1a26",
    body: "#1c2a38",
    muted: "#4A5568",
    accent: "#508bf5",
    accentSoft: "#d4e965",
    cardBackground: "#ffffff",
    border: "rgba(0, 0, 0, 0.06)",
};

const defaultCopy = {
    scrollPrompt: { ru: "Листайте", en: "Scroll" },
    sectionImageCaption: {
        ru: "Ичери Шехер · Старый город",
        en: "Icheri Sheher · Old City",
    },
    sectionImageLabel: { ru: "ИЧЕРИ ШЕХЕР", en: "ICHERI SHEHER" },
    themeImageAlt: { ru: "Тема экскурсии", en: "Tour theme" },
    themeImageLabel: { ru: "ТРАДИЦИИ", en: "TRADITION" },
    relatedEyebrow: { ru: "Смотрите также", en: "See also" },
    relatedTitle: { ru: "Другие прогулки", en: "More Walks" },
    bookingMessage: {
        ru: "Здравствуйте! Хочу забронировать экскурсию.",
        en: "Hello! I'd like to book this walking tour.",
    },
    stickyLabel: { ru: "Частный тур", en: "Private Tour" },
    priceFrom: { ru: "От", en: "From" },
    stickyCta: { ru: "Забронировать", en: "Book This Walk" },
};

interface TourPageProps {
    tour: TourData;
}

export function TourPage({ tour }: TourPageProps) {
    const [lang, setLang] = useState<Lang>("ru");
    const [menuOpen, setMenuOpen] = useState(false);

    const totalSections = tour.sections.length + 2;
    const { refs, offsets } = useSectionOffsets(totalSections);
    const colors = tour.themeColors ?? defaultColors;
    const bg = useScrollMeltColor(colors, offsets);
    const theme = { ...defaultTheme, ...tour.theme };
    const copy = { ...defaultCopy, ...tour.copy };
    const themeStyle = {
        backgroundColor: bg,
        "--tour-header-background": theme.headerBackground,
        "--tour-header-text": theme.headerText,
        "--tour-heading": theme.heading,
        "--tour-body": theme.body,
        "--tour-muted": theme.muted,
        "--tour-accent": theme.accent,
        "--tour-accent-soft": theme.accentSoft,
        "--tour-card-background": theme.cardBackground,
        "--tour-border": theme.border,
    } as CSSProperties;

    // Блокировка скролла
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // Escape
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape" && menuOpen) setMenuOpen(false);
        };
        window.addEventListener("keydown", handleEscape);
        return () => window.removeEventListener("keydown", handleEscape);
    }, [menuOpen]);

    return (
        <div
            style={themeStyle}
            className="min-h-screen font-serif selection:bg-brand-chartreuse transition-colors duration-300"
            suppressHydrationWarning
        >
            <Header
                lang={lang}
                onLangChange={setLang}
                onMenuOpen={() => setMenuOpen((v) => !v)}
                isMenuOpen={menuOpen}
            />

            <MobileDrawer
                lang={lang}
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
                onLangChange={setLang}
            />

            <DesktopMenu
                lang={lang}
                isOpen={menuOpen}
                onClose={() => setMenuOpen(false)}
            />

            <main className="flex-1 pt-16 md:pt-20 lg:pt-16 pb-0">
                {/* Hero */}
                <section
                    ref={(el) => { refs.current[0] = el; }}
                    className="min-h-screen flex items-center justify-center px-4 md:px-6 relative overflow-hidden"
                >
                    <div className="max-w-4xl w-full mx-auto text-center relative z-10">
                        <div className="w-full max-w-xs md:max-w-md mx-auto mb-6 md:mb-8">
                            <div className="relative">
                                <div
                                    className="absolute inset-0 rounded-full blur-3xl"
                                    style={{ background: "linear-gradient(to top, color-mix(in srgb, var(--tour-accent) 8%, transparent), transparent)" }}
                                />
                                <Image
                                    src={tour.hero.image}
                                    alt={tour.hero.title[lang]}
                                    width={800}
                                    height={800}
                                    className="w-full h-auto object-contain relative"
                                    priority
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]" style={{ color: "var(--tour-heading)" }}>
                                {tour.hero.title[lang]}
                            </h1>
                            <p className="text-xs md:text-sm tracking-[0.3em] uppercase font-medium" style={{ color: "var(--tour-accent)" }}>
                                {tour.hero.subtitle[lang]}
                            </p>
                            <p className="text-base md:text-lg font-light max-w-lg mx-auto px-2" style={{ color: "var(--tour-muted)" }}>
                                {tour.hero.description[lang]}
                            </p>
                        </div>

                        <div className="mt-6 md:mt-8 flex justify-center">
                            <div className="flex flex-col items-center gap-2" style={{ color: "var(--tour-muted)" }}>
                                <span className="text-xs tracking-widest uppercase font-sans">{copy.scrollPrompt[lang]}</span>
                                <span className="w-px h-10 md:h-12 bg-gradient-to-b from-current/15 to-transparent" />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Story Sections */}
                <div className="max-w-xl mx-auto px-4 md:px-6">
                    {tour.sections.map((section, i) => (
                        <section
                            key={section.id}
                            ref={(el) => { refs.current[i + 1] = el; }}
                            className="py-4 md:py-6"
                        >
                            <StoryCard
                                lang={lang}
                                data={section}
                                index={i}
                                pageBg={bg}
                                fallbackCaption={copy.sectionImageCaption}
                                fallbackLabel={copy.sectionImageLabel}
                            />
                            {i < tour.sections.length - 1 && (
                                <div className="flex items-center justify-center py-2 md:py-4 opacity-30">
                                    <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--tour-accent) 30%, transparent), transparent)" }} />
                                    <span className="px-3 text-xs" style={{ color: "var(--tour-accent)" }}>✦</span>
                                    <div className="h-px flex-1" style={{ background: "linear-gradient(to right, transparent, color-mix(in srgb, var(--tour-accent) 30%, transparent), transparent)" }} />
                                </div>
                            )}
                        </section>
                    ))}
                </div>

                {/* Themes + Practical */}
                <section
                    ref={(el) => { refs.current[tour.sections.length + 1] = el; }}
                    className="py-12 md:py-20"
                >
                    <div className="max-w-xl mx-auto px-4 md:px-6">
                        <div className="mb-8 md:mb-12">
                            <span className="text-xs tracking-[0.3em] uppercase font-sans font-medium" style={{ color: "var(--tour-accent)" }}>
                                {tour.themes.eyebrow[lang]}
                            </span>
                            <h2 className="text-2xl md:text-3xl font-bold mt-2" style={{ color: "var(--tour-heading)" }}>
                                {tour.themes.title[lang]}
                            </h2>
                        </div>

                        <div className="space-y-4 md:space-y-6">
                            {tour.themes.items.map((theme, i) => (
                                <ThemeCard key={i} lang={lang} {...theme} index={i} />
                            ))}
                        </div>

                        {tour.themes.image && (
                            <figure className="mt-8 md:mt-10 rounded-2xl overflow-hidden shadow-md border" style={{ backgroundColor: "var(--tour-card-background)", borderColor: "var(--tour-border)" }}>
                                <div className="relative w-full aspect-[16/10] overflow-hidden">
                                    <Image
                                        src={tour.themes.image}
                                        alt={tour.themes.imageAlt?.[lang] ?? copy.themeImageAlt[lang]}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 600px"
                                        className="object-cover"
                                    />
                                </div>
                                <figcaption className="px-3.5 py-2 bg-black/[0.02] flex items-center justify-between text-[11px] font-medium tracking-wide">
                                    <span style={{ color: "var(--tour-muted)" }}>{tour.themes.imageAlt?.[lang] ?? copy.themeImageAlt[lang]}</span>
                                    <span className="text-[10px] uppercase font-mono tracking-[0.2em]" style={{ color: "var(--tour-accent)" }}>
                                        {tour.themes.imageLabel?.[lang] ?? copy.themeImageLabel[lang]}
                                    </span>
                                </figcaption>
                            </figure>
                        )}

                        <div className="mt-12 md:mt-16 border-t pt-8 md:pt-12" style={{ borderColor: "var(--tour-border)" }}>
                            <h3 className="text-lg md:text-xl font-bold mb-4 md:mb-6" style={{ color: "var(--tour-heading)" }}>
                                {tour.practical.eyebrow[lang]}
                            </h3>
                            <ul className="space-y-2 md:space-y-3">
                                {tour.practical.points[lang].map((point, i) => (
                                    <li key={i} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--tour-body)" }}>
                                        <span className="mt-0.5 text-xs" style={{ color: "var(--tour-accent)" }}>✦</span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                {/* Booking Card */}
                <BookingCard lang={lang} data={tour.booking} bookingMessage={copy.bookingMessage} />

                {/* Related Tours */}
                <RelatedTours currentSlug={tour.slug} lang={lang} />
            </main>

            <StickyCTA
                lang={lang}
                priceFrom={tour.price}
                hidden={menuOpen}
                copy={copy}
            />
            <Footer lang={lang} />
        </div>
    );
}