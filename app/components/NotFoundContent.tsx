"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Compass, Home, RotateCcw, Sparkles } from "lucide-react";

const question = {
  text: "В каком старом городе находится знаменитая улочка из фильма «Бриллиантовая рука»?",
  options: ["Баку", "Тбилиси", "Самарканд"],
  answer: "Баку",
};

export function NotFoundContent() {
  const [answer, setAnswer] = useState("");

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[#f8f9ff] px-4 pb-10 pt-24 text-[#171c24] md:pt-28">
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#e4e8f3] px-4 py-2 text-xs font-semibold text-[#424653]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#0a56c4]" />
          Код ошибки: 404 · Потерялись в переулках?
        </div>
        <div className="relative my-5 flex h-48 w-48 items-center justify-center md:h-56 md:w-56">
          <div className="absolute inset-3 rounded-full bg-[#d9e2ff] blur-2xl" />
          <Image
            src="/images/raccoon-guide.png"
            alt="Енот-гид Baku Walks"
            width={220}
            height={220}
            className="relative h-full w-full object-contain"
            priority
          />
        </div>
        <div className="rounded-full bg-[#d6ea66] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#414b00]">
          ✦ Потерялись в лабиринте ✦
        </div>
        <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight md:text-4xl">
          Даже опытный рассказчик может свернуть не туда
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#424653] md:text-base">
          Похоже, эта страница затерялась среди старинных улочек. Енот-гид знает
          короткую дорогу обратно.
        </p>
        <div className="mt-6 grid w-full max-w-lg gap-3 sm:grid-cols-2">
          <Link
            href="/tour/icheri-sheher"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#0a56c4] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3670df]"
          >
            К главной экскурсии <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#d6ea66] px-4 text-sm font-semibold text-[#414b00] transition-colors hover:bg-[#d9ed69]"
          >
            <Compass size={17} aria-hidden="true" /> Все прогулки
          </Link>
        </div>

        <section className="mt-8 w-full rounded-2xl border border-[#c3c6d5]/50 bg-[#eff3ff] p-5 text-left shadow-sm md:p-6">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0a56c4]">
            <Sparkles size={15} aria-hidden="true" />
            Пока вы здесь · Загадка Старого города
          </div>
          <h2 className="mt-3 font-serif text-lg font-semibold">{question.text}</h2>
          <div className="mt-4 flex flex-col gap-2">
            {question.options.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={answer === option}
                onClick={() => setAnswer(option)}
                className={`min-h-11 rounded-xl border px-4 text-left text-sm transition-colors ${
                  answer === option
                    ? option === question.answer
                      ? "border-[#d6ea66] bg-[#d9ed69]/50 font-semibold text-[#414b00]"
                      : "border-[#ffdad6] bg-[#ffdad6] text-[#93000a]"
                    : "border-[#c3c6d5]/50 bg-white hover:bg-[#e4e8f3]"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          {answer && (
            <p className="mt-3 text-sm font-medium text-[#424653]" role="status">
              {answer === question.answer
                ? "Верно! Съёмки проходили в Старом городе Баку — Ичери Шехер."
                : "Не совсем. Попробуйте ещё раз — ответ где-то рядом."}
            </p>
          )}
          {answer && answer !== question.answer && (
            <button
              type="button"
              onClick={() => setAnswer("")}
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0a56c4]"
            >
              <RotateCcw size={14} aria-hidden="true" /> Сбросить ответ
            </button>
          )}
        </section>

        <Link
          href="/offers"
          className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[#535c6c] hover:text-[#0a56c4]"
        >
          <Home size={16} aria-hidden="true" /> Посмотреть специальные прогулки
        </Link>
      </div>
    </main>
  );
}
