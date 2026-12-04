"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Building2, Clock3, Sparkles } from "lucide-react";
import { toursList } from "../data/tours/tours-index";

type Category = "all" | "old-city" | "modern";

const categories: { id: Category; label: string }[] = [
  { id: "all", label: "Все прогулки" },
  { id: "old-city", label: "Старый город" },
  { id: "modern", label: "Современный Баку" },
];

export function TourCatalog() {
  const [category, setCategory] = useState<Category>("all");
  const filteredTours = toursList.filter((tour) => {
    if (category === "all") return true;
    return category === "old-city"
      ? tour.slug === "icheri-sheher"
      : tour.slug === "modern-baku";
  });

  return (
    <main className="min-h-screen bg-[#f8f9ff] px-4 pb-12 pt-24 text-[#171c24] md:px-8 md:pt-28">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 md:gap-10">
        <header className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e4e8f3] px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#424653]">
            <Sparkles size={14} className="text-[#586400]" aria-hidden="true" />
            Частные и небольшие группы
          </div>
          <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            Прогулки по Баку
            <span className="mt-1 block text-2xl font-medium text-[#535c6c] md:text-3xl">
              с историями, которые хочется увезти с собой
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#424653] md:text-base">
            Выберите свой маршрут — от древних переулков Ичери Шехер до
            набережной Каспия. Неспешный темп, личный гид и живые истории города.
          </p>
        </header>

        <section aria-label="Маршруты" className="flex flex-col gap-5">
          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:px-0">
            {categories.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={category === item.id}
                onClick={() => setCategory(item.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  category === item.id
                    ? "bg-[#0a56c4] text-white shadow-sm"
                    : "bg-white text-[#424653] hover:bg-[#e4e8f3]"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {filteredTours.map((tour) => (
              <article
                key={tour.slug}
                className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_32px_-18px_rgba(23,28,36,0.3)]"
              >
                <Link
                  href={`/tour/${tour.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0a56c4]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#eaeef9]">
                    {tour.slug === "modern-baku" ? (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#d9e2ff] via-[#e4e8f3] to-[#d6ea66]/50 text-[#0a56c4]">
                        <Building2 size={76} strokeWidth={1.2} aria-hidden="true" />
                      </div>
                    ) : (
                      <Image
                        src={tour.hero.image}
                        alt={tour.hero.title.ru}
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider text-[#171c24] backdrop-blur">
                      {tour.slug === "icheri-sheher" ? "Наследие · ЮНЕСКО" : "Архитектура · Каспий"}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 p-5 md:p-6">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#535c6c]">
                      <Clock3 size={15} aria-hidden="true" />
                      <span>{tour.duration}</span>
                      <span aria-hidden="true">·</span>
                      <span>На русском и английском</span>
                    </div>
                    <h2 className="font-serif text-2xl font-semibold leading-snug group-hover:text-[#0a56c4] md:text-3xl">
                      {tour.hero.title.ru}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#424653]">
                      {tour.hero.description.ru}
                    </p>
                    <div className="mt-1 flex items-center justify-between border-t border-black/[0.06] pt-4">
                      <span className="text-sm text-[#535c6c]">
                        От <strong className="text-lg text-[#0a56c4]">{tour.price} AZN</strong>
                      </span>
                      <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0a56c4]">
                        Подробнее <ArrowRight size={17} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <aside className="flex flex-col gap-4 rounded-2xl bg-[#eaeef9] p-5 md:flex-row md:items-center md:justify-between md:p-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#586400]">
              Ваш собственный маршрут
            </p>
            <h2 className="mt-1 font-serif text-xl font-semibold md:text-2xl">
              Хотите исследовать Баку по-своему?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#424653]">
              Расскажите гиду о своих интересах — вместе подберём темп и места.
            </p>
          </div>
          <Link
            href="/offers"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#171c24] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#0a56c4]"
          >
            Идеи для прогулки <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </main>
  );
}
