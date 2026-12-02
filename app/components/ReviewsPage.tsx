"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  BadgeCheck,
  Camera,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Sparkles,
  Star,
  ThumbsUp,
} from "lucide-react";
import { reviewsCopy } from "../data/reviews";
import { Lang } from "../types";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { MobileDrawer } from "./MobileDrawer";
import { DesktopMenu } from "./DesktopMenu";

export function ReviewsPage() {
  const [lang, setLang] = useState<Lang>("ru");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, boolean>>({});

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const photos = reviewsCopy.photos.filter(
    (photo) => activeFilter === "all" || photo.tags.includes(activeFilter),
  );
  const reviews = reviewsCopy.reviews.filter(
    (review) => activeFilter === "all" || review.tags.includes(activeFilter),
  );

  return (
    <div className="min-h-screen bg-[#f8f9ff] font-sans text-[#171c24]">
      <Header
        lang={lang}
        onLangChange={setLang}
        onMenuOpen={() => setMenuOpen((open) => !open)}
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

      <main id="hero" className="mx-auto flex w-full max-w-xl flex-col gap-6 px-4 pb-8 pt-24 md:px-6 md:pt-28">
        <header className="flex flex-col gap-2">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#0a56c4]">
            <Sparkles size={15} fill="currentColor" aria-hidden="true" />
            <span>{reviewsCopy.eyebrow[lang]} · {reviewsCopy.travelerCount[lang]}</span>
          </div>
          <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#171c24] md:text-4xl">
            {reviewsCopy.title[lang]}
          </h1>
          <p className="text-sm leading-relaxed text-[#424653] md:text-base">
            {reviewsCopy.intro[lang]}
          </p>
        </header>

        <section className="flex flex-col gap-4 rounded-2xl bg-white p-4 shadow-sm" aria-label={reviewsCopy.verified[lang]}>
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div>
                <div className="flex items-baseline gap-1">
                  <span className="font-serif text-3xl font-semibold">{reviewsCopy.rating}</span>
                  <span className="text-xs text-[#424653]">{reviewsCopy.outOf[lang]}</span>
                </div>
                <div className="flex gap-0.5 text-[#586400]" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, index) => (
                    <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col items-end gap-1 text-right">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#d6ea66] px-2.5 py-1 text-[10px] font-semibold text-[#414b00]">
                <CheckCircle2 size={12} aria-hidden="true" />
                {reviewsCopy.verified[lang]}
              </span>
              <span className="text-[10px] text-[#424653]">{reviewsCopy.guarantee[lang]}</span>
            </div>
          </div>

          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1" aria-label={reviewsCopy.eyebrow[lang]}>
            {reviewsCopy.filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#0a56c4] text-white shadow-sm"
                      : "bg-[#eaeef9] text-[#171c24] hover:bg-[#dee2ee]"
                  }`}
                >
                  {filter.label[lang]} ({filter.count})
                </button>
              );
            })}
          </div>
        </section>

        {photos.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 font-serif text-xl font-semibold">
                <Camera size={19} className="text-[#0a56c4]" aria-hidden="true" />
                {reviewsCopy.scrapbookTitle[lang]}
              </h2>
              <span className="text-[11px] text-[#424653]">{reviewsCopy.guestSnaps[lang]}</span>
            </div>

            {photos.map((photo) => (
              <article key={photo.id} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <div className="relative aspect-[4/3] bg-[#eaeef9]">
                  <Image
                    src={photo.image}
                    alt={photo.alt[lang]}
                    fill
                    sizes="(max-width: 640px) 100vw, 600px"
                    className="object-cover"
                  />
                  <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-[#2c3139]/85 px-2.5 py-1 text-[11px] text-white backdrop-blur">
                    <MapPin size={12} className="text-[#d9ed69]" aria-hidden="true" />
                    {photo.title[lang]}
                  </div>
                </div>
                <div className="flex flex-col gap-2.5 p-4">
                  <p className="font-serif text-base italic leading-relaxed text-[#171c24]">
                    {photo.quote[lang]}
                  </p>
                  <div className="flex items-center justify-between gap-2 text-[11px] text-[#424653]">
                    <span className="font-semibold text-[#171c24]">
                      {photo.guest} <span className="font-normal text-[#424653]">· {photo.location[lang]}</span>
                    </span>
                    <time>{photo.date[lang]}</time>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}

        {reviews.length > 0 && (
          <section className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-semibold">{reviewsCopy.detailedTitle[lang]}</h2>
              <span className="shrink-0 text-[11px] text-[#0a56c4]">{reviewsCopy.sortLabel[lang]}</span>
            </div>

            {reviews.map((review) => {
              const voted = helpfulVotes[review.id] ?? false;
              return (
                <article key={review.id} className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4e8f3] text-xs font-bold text-[#0a56c4]">
                        {review.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1 text-xs font-semibold">
                          <span>{review.name[lang]}</span>
                          <BadgeCheck size={14} className="shrink-0 fill-[#0a56c4] text-white" aria-label={reviewsCopy.verified[lang]} />
                        </div>
                        <p className="text-[10px] text-[#424653]">{review.tour[lang]}</p>
                      </div>
                    </div>
                    <div className="flex shrink-0 text-[#586400]" aria-label="5 out of 5 stars">
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} size={13} fill="currentColor" aria-hidden="true" />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-serif text-lg font-semibold leading-snug">{review.title[lang]}</h3>
                  <p className="text-sm leading-relaxed text-[#424653]">{review.text[lang]}</p>

                  <div className="flex items-start gap-2 rounded-xl bg-[#eff3ff] p-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d6ea66] text-xs" aria-hidden="true">🐾</span>
                    <div>
                      <p className="text-[11px] font-bold">{reviewsCopy.guideReply[lang]}</p>
                      <p className="text-xs leading-relaxed text-[#424653]">{review.reply[lang]}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <button
                      type="button"
                      aria-pressed={voted}
                      onClick={() => setHelpfulVotes((current) => ({ ...current, [review.id]: true }))}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] transition-colors ${
                        voted ? "bg-[#d6ea66] text-[#414b00]" : "bg-[#e4e8f3] text-[#424653] hover:bg-[#dee2ee]"
                      }`}
                    >
                      <ThumbsUp size={13} aria-hidden="true" />
                      {reviewsCopy.helpful[lang]} ({review.helpfulCount + (voted ? 1 : 0)})
                    </button>
                    <span className="text-[10px] text-[#424653]">{reviewsCopy.verifiedBooking[lang]}</span>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        <section className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-xl font-semibold">{reviewsCopy.nationsTitle[lang]}</h2>
            <span className="text-xs font-semibold text-[#586400]">{reviewsCopy.nationsCount[lang]}</span>
          </div>
          <p className="text-sm leading-relaxed text-[#424653]">{reviewsCopy.nationsIntro[lang]}</p>
          <div className="flex flex-wrap gap-1.5">
            {reviewsCopy.countries.map((country) => (
              <span key={country.name.en} className="inline-flex items-center gap-1 rounded-full bg-[#eaeef9] px-2.5 py-1 text-[11px]">
                {country.flag} {country.name[lang]}
                <span className="text-[#424653]">{country.count}</span>
              </span>
            ))}
          </div>
        </section>

        <section className="flex flex-col items-center gap-2 rounded-2xl bg-gradient-to-br from-[#eaeef9] to-[#dee2ee] p-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#d6ea66] text-[#414b00]">
            <Camera size={22} aria-hidden="true" />
          </div>
          <h2 className="font-serif text-xl font-semibold">{reviewsCopy.shareTitle[lang]}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-[#424653]">
            {reviewsCopy.shareText[lang]} <span className="font-semibold text-[#0a56c4]">#BakuWalksWithRaccoon</span>
          </p>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0a56c4] shadow-sm transition hover:bg-[#f8f9ff]"
          >
            <ExternalLink size={14} aria-hidden="true" />
            {reviewsCopy.instagram[lang]}
          </a>
        </section>

        <aside className="sticky bottom-2 z-20 flex items-center justify-between gap-2 rounded-2xl bg-white/95 p-3 shadow-lg backdrop-blur">
          <div className="min-w-0">
            <span className="flex items-center gap-1 text-[10px] font-bold text-[#586400]">
              <span className="h-2 w-2 rounded-full bg-[#586400]" />
              {reviewsCopy.smallGroups[lang]}
            </span>
            <p className="truncate font-serif text-base font-semibold">{reviewsCopy.bookingTitle[lang]}</p>
          </div>
          <a
            href="https://wa.me/994515025160"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0a56c4] px-4 py-2.5 text-xs font-semibold text-white transition active:scale-95"
          >
            <MessageCircle size={15} aria-hidden="true" />
            {reviewsCopy.checkDates[lang]}
          </a>
        </aside>
      </main>
      <Footer lang={lang} />
    </div>
  );
}
