"use client";

import { useState } from "react";
import { PHOTOS, VIDEOS } from "@/data/media";
import { Reveal } from "@/components/Reveal";
import { TiltCard } from "@/components/TiltCard";

export function MediaSection() {
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    return (
        <section id="media" className="border-t border-black/10 bg-white">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20">
                <Reveal from="up">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <span className="h-0.5 w-7 bg-blue-500" />
                                <p className="font-mono text-xs font-bold uppercase tracking-widest text-blue-500">
                                    Tech Boyz TV &amp; Gallery
                                </p>
                            </div>
                            <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">Club Media</h2>
                        </div>
                        <span className="shrink-0 font-mono text-[9px] font-bold uppercase tracking-wide text-black/50 sm:text-[11px] sm:tracking-wider">
              Scroll Carousel →
            </span>
                    </div>
                </Reveal>

                <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth pb-4 touch-pan-x sm:gap-6">
                    {VIDEOS.map((video, i) => (
                        <div
                            key={video.id}
                            className="w-[min(310px,calc(100vw-2rem))] shrink-0 snap-start sm:w-[360px]"
                        >
                            <Reveal from={i % 2 === 0 ? "left" : "right"} delay={i * 0.06}>
                                <TiltCard className="overflow-hidden rounded-2xl border border-black/15 bg-white shadow-md transition hover:border-blue-500 hover:shadow-lg">
                                    <div className="relative h-48 w-full bg-black sm:h-52">
                                        {activeVideo === video.id ? (
                                            <iframe
                                                className="h-full w-full"
                                                src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                                                title={video.title}
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setActiveVideo(video.id)}
                                                className="group relative flex h-full w-full items-center justify-center text-left"
                                            >
                                                <img
                                                    src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                                                    alt={video.title}
                                                    className="h-full w-full object-cover opacity-90 transition group-hover:scale-105"
                                                />
                                                <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-blue-500 font-mono text-[11px] font-bold uppercase text-white shadow-md transition group-hover:bg-black">
                          Play
                        </span>
                                                <span className="font-mono absolute bottom-2.5 right-2.5 rounded bg-black/80 px-2 py-0.5 text-[11px] font-bold text-white">
                          {video.duration}
                        </span>
                                            </button>
                                        )}
                                    </div>

                                    <div className="p-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-blue-500">
                      {video.category}
                    </span>
                                        <h3 className="mt-1 line-clamp-2 text-base font-bold leading-snug">
                                            {video.title}
                                        </h3>
                                    </div>
                                </TiltCard>
                            </Reveal>
                        </div>
                    ))}
                </div>

                <div className="mt-12">
                    <Reveal from="left">
                        <h3 className="text-xl font-bold">Matchday Gallery</h3>
                    </Reveal>

                    <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                        {PHOTOS.map((photo, i) => {
                            const dirs = ["left", "up", "down", "right"] as const;
                            return (
                                <Reveal key={photo.id} from={dirs[i % 4]} delay={i * 0.06}>
                                    <TiltCard className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-black/15 bg-white shadow-sm transition hover:border-blue-500 hover:shadow-md">
                                        <div className="relative h-32 w-full border-b border-black/10 bg-blue-500 p-3.5 text-white">
                                            {photo.imageUrl ? (
                                                <img
                                                    src={photo.imageUrl}
                                                    alt={photo.title}
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-full flex-col justify-between">
                          <span className="w-fit rounded-full bg-white px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase text-black">
                            {photo.tag}
                          </span>
                                                    <p className="font-display line-clamp-2 text-base font-bold leading-snug">
                                                        {photo.title}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-3">
                                            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-blue-500">
                                                {photo.tag}
                                            </p>
                                            <p className="mt-0.5 line-clamp-2 text-xs text-black/75">
                                                {photo.caption}
                                            </p>
                                        </div>
                                    </TiltCard>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}