import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Check, Clock3, MessageCircle, Sparkles } from "lucide-react";
import { toursList } from "../data/tours/tours-index";

export const metadata = {
  title: "Специальные прогулки | Baku Walks",
  description: "Подберите прогулку по Баку и обсудите удобное время напрямую с гидом.",
};

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-[#f8f9ff] px-4 pb-12 pt-24 text-[#171c24] md:px-8 md:pt-28">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 md:gap-10">
        <header className="flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#d9ed69] px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.15em] text-[#414b00]">
            <Sparkles size={14} aria-hidden="true" />
            Личные прогулки · прямое бронирование
          </div>
          <h1 className="mt-4 max-w-3xl font-serif text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
            Особенные истории Баку — в вашем темпе
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#424653] md:text-base">
            Выберите маршрут и напишите гиду, чтобы узнать свободные даты,
            формат прогулки и детали для вашей компании.
          </p>
        </header>

        <section aria-label="Маршруты" className="grid gap-5 md:grid-cols-2">
          {toursList.map((tour) => {
            const title = tour.hero.title.ru;
            const message = encodeURIComponent(
              `Здравствуйте! Подскажите, пожалуйста, о свободных датах для прогулки «${title}».`,
            );
            return (
              <article
                key={tour.slug}
                className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_32px_-18px_rgba(23,28,36,0.3)]"
              >
                <div className="relative h-52 overflow-hidden bg-[#eaeef9]">
                  {tour.slug === "modern-baku" ? (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#d9e2ff] via-[#e4e8f3] to-[#d6ea66]/50 text-[#0a56c4]">
                      <Building2 size={68} strokeWidth={1.2} aria-hidden="true" />
                    </div>
                  ) : (
                    <Image
                      src={tour.hero.image}
                      alt={title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  )}
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-wider backdrop-blur">
                    {tour.slug === "icheri-sheher" ? "Символическая прогулка" : "Город и Каспий"}
                  </span>
                </div>
                <div className="flex flex-col gap-4 p-5 md:p-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#535c6c]">
                      {tour.hero.subtitle.ru}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl font-semibold">
                      {title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#424653]">
                      {tour.hero.description.ru}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-y border-black/[0.06] py-3 text-sm text-[#535c6c]">
                    <span className="inline-flex items-center gap-2">
                      <Clock3 size={16} aria-hidden="true" /> {tour.duration}
                    </span>
                    <span>
                      От <strong className="text-lg text-[#0a56c4]">{tour.price} AZN</strong>
                    </span>
                  </div>
                  <ul className="flex flex-col gap-2 text-sm text-[#424653]">
                    {tour.sections.slice(0, 3).map((section) => (
                      <li key={section.id} className="flex items-start gap-2">
                        <Check size={16} className="mt-0.5 shrink-0 text-[#586400]" aria-hidden="true" />
                        <span>{section.title.ru}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Link
                      href={`/tour/${tour.slug}`}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#e4e8f3] px-3 text-sm font-semibold text-[#171c24] transition-colors hover:bg-[#dee2ee]"
                    >
                      О маршруте <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <a
                      href={`https://wa.me/994515025160/?text=${message}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#0a56c4] px-3 text-sm font-semibold text-white transition-colors hover:bg-[#3670df]"
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      Написать
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </section>

        <aside className="rounded-2xl bg-[#eaeef9] p-5 md:p-7">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#d9ed69] text-[#414b00]">
              <Sparkles size={21} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#586400]">
                Особый запрос?
              </p>
              <h2 className="mt-1 font-serif text-xl font-semibold">
                Соберём прогулку под ваши интересы
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#424653]">
                Семейный маршрут, архитектура или фотографии без спешки —
                обсудите с гидом детали и подходящее время.
              </p>
              <a
                href="https://wa.me/994515025160/?text=Здравствуйте!%20Хочу%20обсудить%20индивидуальную%20прогулку%20по%20Баку."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#171c24] px-5 text-sm font-semibold text-white hover:bg-[#0a56c4]"
              >
                Обсудить маршрут <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
