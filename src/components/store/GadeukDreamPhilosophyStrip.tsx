'use client';

import React from 'react';
import { UtensilsCrossed, Gift, Leaf, Heart, ArrowRight } from 'lucide-react';
import { StoreLayoutStyle } from '@/types/store';

interface GadeukDreamPhilosophyStripProps {
  primaryColor: string;
  layoutStyle: StoreLayoutStyle;
}

const SLOGAN_SYSTEM = [
  {
    label: '브랜드 철학',
    text: '내가 먹는 것은 내가 선택한다.',
  },
  {
    label: '음식 철학',
    text: '좋은 재료로 정성껏, 매일의 집밥처럼.',
  },
  {
    label: '고객 약속',
    text: '선택은 자유롭게, 한 끼는 넉넉하게.',
  },
  {
    label: '브랜드 감성',
    text: '한 끼에 담긴 우리 음식의 가치.',
  },
];

export default function GadeukDreamPhilosophyStrip({
  primaryColor,
  layoutStyle,
}: GadeukDreamPhilosophyStripProps) {
  const isEditorial = layoutStyle === 'editorial';

  return (
    <div id="brand-philosophy" className="mx-auto max-w-6xl px-4 pt-12 pb-4 sm:px-6 sm:pt-16">
      {/* 1. 슬로건 체계 */}
      <div
        className={`overflow-hidden rounded-3xl border ${
          isEditorial
            ? 'border-stone-300 bg-[#FAF8F4]'
            : 'border-slate-200 bg-white shadow-xs'
        }`}
      >
        <div
          className={`flex flex-col items-center justify-between gap-4 border-b px-6 py-8 text-center sm:px-10 ${
            isEditorial ? 'border-stone-300/80 bg-[#EFECE4]' : 'border-slate-100 bg-slate-50'
          }`}
        >
          <span
            className="inline-block rounded-full px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white"
            style={{ backgroundColor: primaryColor }}
          >
            BRAND PHILOSOPHY
          </span>
          <h2
            className={`text-2xl font-bold leading-snug sm:text-3xl ${
              isEditorial ? 'font-serif-kr text-stone-900' : 'text-slate-900'
            }`}
          >
            내가 먹는 것은 내가 선택한다.
          </h2>
          <p
            className={`max-w-2xl text-sm leading-relaxed ${
              isEditorial ? 'text-stone-600' : 'text-slate-600'
            }`}
          >
            가득드림은 단순히 배를 채우는 식당이 아닙니다. 고객이 자신의 입맛과 취향에 따라 음식을
            선택하고, 우리 농가의 식재료로 정성껏 준비한 집밥을 편안하게 즐기는 종합 식문화 브랜드입니다.
          </p>
        </div>

        <div className="grid divide-y divide-stone-200/80 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {SLOGAN_SYSTEM.map((item, idx) => (
            <div
              key={item.label}
              className={`flex flex-col items-center justify-center px-5 py-6 text-center ${
                idx < 2 ? 'sm:border-b sm:border-stone-200/80 lg:border-b-0' : ''
              } ${idx % 2 === 0 ? 'sm:border-r sm:border-stone-200/80 lg:border-r-0' : ''}`}
            >
              <span
                className="text-[11px] font-semibold tracking-wider"
                style={{ color: primaryColor }}
              >
                {item.label}
              </span>
              <p
                className={`mt-2 text-sm font-semibold leading-snug ${
                  isEditorial ? 'font-serif-kr text-stone-900' : 'text-slate-900'
                }`}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 2. 두 가지 식문화 축: 셀프도시락 & 주문도시락 */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <a
          href="#products"
          className={`group flex flex-col justify-between rounded-3xl border p-7 transition hover:-translate-y-0.5 hover:shadow-md sm:p-8 ${
            isEditorial
              ? 'border-stone-300 bg-[#FAF8F4]'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <UtensilsCrossed className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                SELF LUNCHBOX
              </span>
            </div>
            <h3
              className={`mt-5 text-xl font-bold ${
                isEditorial ? 'font-serif-kr text-stone-900' : 'text-slate-900'
              }`}
            >
              셀프도시락
            </h3>
            <p className="mt-1.5 text-sm font-semibold" style={{ color: primaryColor }}>
              내가 고르고, 내가 담는 즐거움.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
              정해진 식단이 아니라 내 입맛과 취향에 따라 원하는 반찬을 자유롭게 선택해 넉넉하게 담아
              즐기는 가득드림만의 식문화입니다.
            </p>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 group-hover:underline">
            개인·직장인 한 끼 보기 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </a>

        <a
          href="#products"
          className={`group flex flex-col justify-between rounded-3xl border p-7 transition hover:-translate-y-0.5 hover:shadow-md sm:p-8 ${
            isEditorial
              ? 'border-stone-300 bg-[#FAF8F4]'
              : 'border-slate-200 bg-white'
          }`}
        >
          <div>
            <div className="flex items-center justify-between">
              <span
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl text-white"
                style={{ backgroundColor: primaryColor }}
              >
                <Gift className="h-5 w-5" />
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                ORDER LUNCHBOX
              </span>
            </div>
            <h3
              className={`mt-5 text-xl font-bold ${
                isEditorial ? 'font-serif-kr text-stone-900' : 'text-slate-900'
              }`}
            >
              주문도시락
            </h3>
            <p className="mt-1.5 text-sm font-semibold" style={{ color: primaryColor }}>
              정성을 담아, 한 분 한 분께.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-stone-600 sm:text-sm">
              소중한 식사부터 기업 회의·단체 행사까지, 우리 농가의 좋은 재료와 집밥의 정성을 담아
              함께 나누는 식탁을 완성합니다.
            </p>
          </div>
          <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-stone-800 group-hover:underline">
            맞춤·단체 도시락 보기 <ArrowRight className="h-3.5 w-3.5" />
          </div>
        </a>
      </div>

      {/* 3. 최종 브랜드 방향 배너 */}
      <div
        className="mt-6 flex flex-col items-center justify-between gap-4 rounded-3xl px-6 py-7 text-center text-white sm:flex-row sm:px-10 sm:text-left"
        style={{ backgroundColor: primaryColor }}
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-emerald-100/80">
            GADEUK DREAM · 종합 식문화 브랜드
          </p>
          <p className="font-serif-kr mt-1 text-lg font-bold sm:text-xl">
            가득 담으세요. 한국이 담깁니다.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-emerald-50">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-xs">
            <UtensilsCrossed className="h-3.5 w-3.5" /> 내가 선택하는 즐거움
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-xs">
            <Heart className="h-3.5 w-3.5" /> 집밥의 따뜻함
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1.5 backdrop-blur-xs">
            <Leaf className="h-3.5 w-3.5" /> 한 끼의 건강함
          </span>
        </div>
      </div>
    </div>
  );
}
