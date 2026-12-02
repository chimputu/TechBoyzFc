"use client";

import Link from "next/link";
import { useState } from "react";
import { NEWS_ITEMS, NewsItem } from "@/data/clubHub";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";
import { ClubCrest } from "@/components/ClubCrest";

export function NewsSection() {
    const [selected, setSelected] = useState<NewsItem | null>(null);

    const featured =
        NEWS_ITEMS.find((item) => item.featured) ?? NEWS_ITEMS[0];
    const sideItems = NEWS_ITEMS.filter((item) => item.id !== featured.id).slice(
        0,
        3
    );

    return (
        <section id="news" className="border-t border-black/10 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <Reveal from="left">
                        <div className="flex items-center gap-3">
                            <span className="h-0.5 w-7 bg-blue-500" />
                            <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                Latest Dispatches
                            </p>
                        </div>
                        <h2 className="mt-2 text-3xl font-bold sm:text-4xl md:text-5xl">
                            Latest From Tech Boyz
                        </h2>
                    </Reveal>

                    <Reveal from="right">
                        <Link
                            href="/#news"
                            onClick={(e) => {
                                e.preventDefault();
                                setSelected(featured);
                            }}
                            className="inline-flex min-h-11 items-center font-mono text-xs font-bold uppercase tracking-widest text-blue-500 transition hover:text-black"
                        >
                            ALL NEWS →
                        </Link>
                    </Reveal>
                </div>

                <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
                    <div className="lg:col-span-6">
                        <Reveal from="left" className="h-full">
                            <TiltCard className="group relative flex h-full min-h-[360px] flex-col justify-end overflow-hidden rounded-2xl border border-black/15 bg-black text-white shadow-xl transition hover:border-blue-500 sm:min-h-[430px]">
                                {featured.imageUrl ? (
                                    <img
                                        src={featured.imageUrl}
                                        alt={featured.title}
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                ) : (
                                    <div className="absolute inset-0 bg-black">
                                        <div
                                            className="absolute inset-0 opacity-35"
                                            style={{
                                                backgroundImage:
                                                    "radial-gradient(circle at 75% 25%, #3b82f6 0%, transparent 60%)",
                                            }}
                                        />
                                        <div className="absolute top-8 right-8 opacity-85 transition-transform duration-500 group-hover:scale-105">
                                            <ClubCrest className="h-28 w-28" />
                                        </div>
                                    </div>
                                )}

                                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

                                <div className="relative z-10 p-5 sm:p-9">
                  <span className="inline-block rounded-md bg-blue-500 px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white">
                    {featured.category}
                  </span>

                                    <h3 className="mt-4 text-2xl font-bold leading-tight text-white sm:text-4xl">
                                        {featured.title}
                                    </h3>

                                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-white/85 sm:text-base">
                                        {featured.summary}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => setSelected(featured)}
                                        className="mt-5 inline-flex min-h-11 items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-blue-500 transition hover:text-white"
                                    >
                                        READ MORE →
                                    </button>
                                </div>
                            </TiltCard>
                        </Reveal>
                    </div>

                    <div className="flex flex-col justify-between gap-5 lg:col-span-6">
                        {sideItems.map((item, idx) => (
                            <Reveal key={item.id} from="right" delay={idx * 0.08}>
                                <div className="group flex items-center gap-4 rounded-2xl border border-black/15 bg-white p-4 shadow-md transition hover:border-blue-500 hover:shadow-lg sm:gap-5">
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-blue-500 sm:h-28 sm:w-36">
                                        {item.imageUrl ? (
                                            <img
                                                src={item.imageUrl}
                                                alt={item.title}
                                                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className="flex h-full w-full flex-col items-center justify-center bg-black p-2 text-center">
                                                <ClubCrest className="h-11 w-11" />
                                            </div>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                    <span className="inline-block rounded-full bg-blue-500 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                      {item.category}
                    </span>

                                        <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-black sm:text-xl">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1.5 font-mono text-xs font-medium text-black/55">
                                            {item.date}
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => setSelected(item)}
                                            className="mt-2 inline-flex min-h-11 items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-widest text-blue-500 transition hover:text-black"
                                        >
                                            READ MORE →
                                        </button>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>

            {selected && (
                <div
                    onClick={() => setSelected(null)}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
                >
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-[calc(100dvh-2rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-black/15 bg-white p-5 shadow-2xl sm:p-8"
                    >
                        <div className="flex items-center justify-between gap-3">
              <span className="rounded-full bg-blue-500 px-3 py-1 font-mono text-xs font-bold uppercase text-white">
                {selected.category}
              </span>
                            <span className="font-mono text-xs font-bold text-black/55">
                {selected.date}
              </span>
                        </div>

                        <h3 className="mt-4 text-2xl font-bold leading-tight text-black sm:text-3xl">
                            {selected.title}
                        </h3>

                        <p className="mt-4 text-base leading-relaxed text-black/80">
                            {selected.summary}
                        </p>

                        <div className="mt-6 flex items-center justify-between border-t border-black/10 pt-4">
              <span className="font-mono text-[11px] font-bold uppercase text-blue-500">
                Tech Boyz FC Media Desk
              </span>
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                className="rounded-full bg-black px-5 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}