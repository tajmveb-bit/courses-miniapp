"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, MessageCircle, Sun, Flower2, Users2 } from "lucide-react";
import { hapticImpact } from "@/lib/telegram";

const STEPS = [
  {
    n: "1",
    title: "Введи дату рождения",
    text: "Только дата — без регистрации и анкет.",
  },
  {
    n: "2",
    title: "Получи свою Матрицу",
    text: "Предназначение, роковая ошибка, денежный канал и прогноз — простыми словами.",
  },
  {
    n: "3",
    title: "Разбери её в клубе",
    text: "Задай вопрос эксперту или закажи полный разбор по методу «Сайфер».",
  },
];

const FEATURES = [
  { href: "/matrix/forecast", title: "Прогноз на год и день", text: "Энергия каждого периода и как её использовать.", icon: Sun },
  { href: "/neuro", title: "Нейронастройка", text: "Практики под твои теневые программы.", icon: Flower2 },
  { href: "/matrix/compatibility", title: "Совместимость", text: "Пара, партнёр по бизнесу, ребёнок.", icon: Users2 },
  { href: "/ask", title: "Вопрос эксперту", text: "Личный ответ по твоей Матрице.", icon: MessageCircle },
];

export default function HeroSection() {
  return (
    <>
      <div className="relative px-[18px] pt-4">
        <div className="flex min-h-[44px] items-center justify-between rise">
          <span className="font-serif text-[26px] font-semibold leading-none">Точка Силы</span>
          <span className="text-sm text-ink-soft">Анастасия Гафке</span>
        </div>

        {/* The 3D sphere settles into this box; the glowing star is drawn on the canvas. */}
        <div className="op1 relative mb-2 rise">
          <div className="w3" data-w="core" data-star="0" data-s="1.12" style={{ height: 248 }} />
          <canvas data-fx="birth" aria-hidden />
        </div>

        <div className="rise [animation-delay:90ms]">
          <p className="text-[15px] text-ink-soft">Привет! Рада, что ты здесь</p>
          <h1 className="mt-1 font-serif text-[40px] font-medium leading-[1.06] tracking-[-0.01em] text-gradient pb-1">
            Твоя дата рождения — <span className="italic">это код.</span>
          </h1>
          <p className="mt-2.5 text-[15px] leading-relaxed text-[#e4d5b7]">
            В клубе «Точка Силы» мы расшифровываем его вместе: предназначение, деньги, отношения и твой путь на год
            вперёд — по Матрице судьбы, а не по общему гороскопу.
          </p>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {["Нумерология", "Матрица судьбы", "Метод «Сайфер»"].map((tag) => (
              <span key={tag} className="rounded-[13px] bg-beige-light px-3 py-1 text-[13px] font-semibold text-gold">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-2.5 rise [animation-delay:180ms]">
          <Link
            href="/matrix"
            onClick={() => hapticImpact("light")}
            className="tap-scale shine flex min-h-[56px] w-full items-center justify-center rounded-[28px] bg-beige-dark px-6 text-base font-bold text-on-gold shadow-button"
          >
            Рассчитать мою Матрицу
          </Link>
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/matrix/compatibility"
              onClick={() => hapticImpact("light")}
              className="tap-scale flex min-h-[52px] items-center justify-center gap-2 rounded-[26px] bg-[#221d16]/60 px-3 text-sm font-bold text-gold shadow-[inset_0_0_0_1.5px_rgba(243,220,170,.55)]"
            >
              <Compass className="h-4 w-4" strokeWidth={2} />
              Совместимость
            </Link>
            <Link
              href="/ask"
              onClick={() => hapticImpact("light")}
              className="tap-scale flex min-h-[52px] items-center justify-center gap-2 rounded-[26px] bg-[#221d16]/60 px-3 text-sm font-bold text-gold shadow-[inset_0_0_0_1.5px_rgba(243,220,170,.55)]"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2} />
              Задать вопрос
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-8 px-[18px] rise [animation-delay:260ms]">
        <div className="overflow-hidden rounded-[26px] bg-glass">
          <div className="relative aspect-video w-full bg-black">
            <video
              src="/videos/hero.mp4"
              poster="/images/hero-poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </div>
        </div>
      </section>

      <div className="mt-5 px-[18px]">
        <div className="relative overflow-hidden rounded-[18px] bg-wine py-3.5">
          <div className="gs-marquee flex w-max whitespace-nowrap">
            {[0, 1].map((i) => (
              <span key={i} className="pr-5 font-serif text-[20px] italic text-[#ffe9b8]">
                Предназначение ✦ Деньги ✦ Отношения ✦ Кармические задачи ✦ Совместимость ✦ Прогноз на год ✦
              </span>
            ))}
          </div>
        </div>
      </div>

      <section className="mt-10 px-[18px]">
        <span className="text-[12px] font-bold uppercase tracking-[2px] text-gold">Что такое Матрица судьбы</span>
        <h2 className="mt-2 font-serif text-[31px] font-medium leading-[1.06]">
          Карта твоих энергий, <span className="italic text-gold">собранная из одной даты</span>
        </h2>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
          Из числа, месяца и года рождения складывается схема из 22 арканов. Она показывает, где твоя сила, что мешает
          расти и какие задачи повторяются в жизни, пока их не проработаешь.
        </p>

        <div className="mt-5 flex flex-col gap-3">
          {STEPS.map((step) => (
            <div key={step.n} className="flex items-center gap-4 rounded-[22px] bg-glass px-[18px] py-[17px]">
              <div className="gem flex h-[52px] w-[52px] flex-shrink-0 items-center justify-center rounded-full font-serif text-[26px] font-semibold">
                {step.n}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-serif text-[22px] font-semibold leading-[1.1]">{step.title}</span>
                <span className="text-sm leading-snug text-ink-soft">{step.text}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 px-[18px]">
        <span className="text-[12px] font-bold uppercase tracking-[2px] text-gold">Внутри клуба</span>
        <h2 className="mt-2 font-serif text-[31px] font-medium leading-[1.06]">
          Каждый день — <span className="italic text-gold">шаг к себе</span>
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {FEATURES.map(({ href, title, text, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => hapticImpact("light")}
              className="tap-scale flex min-h-[170px] flex-col rounded-3xl bg-glass p-[18px]"
            >
              <span className="ic-tile flex h-[52px] w-[52px] items-center justify-center rounded-[17px]">
                <Icon className="h-[27px] w-[27px] text-gold" strokeWidth={1.5} />
              </span>
              <span className="mt-auto pt-3.5 font-serif text-[20px] font-semibold leading-[1.1] hyphens-auto">{title}</span>
              <span className="mt-1.5 text-[13px] leading-snug text-ink-soft">{text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-10 px-[18px]">
        <div className="flex flex-col gap-4 rounded-[26px] bg-glass p-[22px]">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-full shadow-[0_0_0_2px_#191510,0_0_0_3.5px_#ffd88c]">
              <Image
                src="/images/expert.jpg"
                alt="Анастасия Гафке"
                width={64}
                height={64}
                className="h-full w-full object-cover object-[64%_30%]"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-[12px] font-bold uppercase tracking-[1.6px] text-gold">Ведущая клуба</span>
              <span className="font-serif text-[25px] font-semibold leading-tight">Анастасия Гафке</span>
            </div>
          </div>
          <p className="text-[15px] leading-relaxed text-ink-soft">
            Автор метода «Сайфер», в котором Матрица судьбы соединяется с 64 Генными Ключами. 20 лет в бизнесе и
            собственный путь от выгорания к ясности — в основе методики.
          </p>
          <Link
            href="/about"
            onClick={() => hapticImpact("light")}
            className="tap-scale flex min-h-[52px] items-center justify-center gap-2 rounded-[26px] bg-[#221d16]/60 text-[15px] font-bold text-gold shadow-[inset_0_0_0_1.5px_rgba(243,220,170,.55)]"
          >
            Об эксперте
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </section>

      <section className="mt-4 px-[18px] pb-2">
        <div className="relative flex flex-col gap-4 overflow-hidden rounded-[26px] bg-wine p-6">
          <h2 className="max-w-[270px] font-serif text-[29px] font-medium leading-[1.1]">
            Начни с одной даты. <span className="italic text-[#ffe9b8]">Остальное — расскажет Матрица.</span>
          </h2>
          <Link
            href="/matrix"
            onClick={() => hapticImpact("light")}
            className="tap-scale shine flex min-h-[56px] items-center justify-center gap-2 rounded-[28px] bg-beige-dark text-base font-bold text-on-gold shadow-button"
          >
            Рассчитать Матрицу
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </Link>
        </div>
      </section>
    </>
  );
}
