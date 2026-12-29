"use client";

import { ArrowUpRight, Play, ThumbsUp, Eye } from "lucide-react";
import { getCityVideoLinks } from "@/data/city-videos";
import { trackEvent } from "@/lib/analytics";

const number = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export function CityVideoLinks({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const videos = getCityVideoLinks(citySlug);
  if (!videos.length) return null;

  return (
    <section id="city-videos" aria-labelledby="city-videos-title" className="scroll-mt-24 rounded-xl border border-ink/10 bg-paper p-5 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-jade">See it before you go</p>
          <h2 id="city-videos-title" className="mt-2 text-2xl font-bold text-ink sm:text-3xl">Watch {cityName} in real life</h2>
        </div>
        <Play aria-hidden="true" size={28} className="text-ember" />
      </div>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink/70">Independent travel videos to help you picture the trip. Open the original video on its platform in a new tab.</p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((video) => (
          <li key={video.url}>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("city_video_clicked", { city_slug: citySlug, video_platform: video.platform, video_url: video.url })}
              className="group flex h-full flex-col rounded-lg border border-ink/12 bg-mist/40 p-4 transition hover:border-jade/50 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2"
            >
              <div className="flex items-center justify-between gap-3 text-sm font-semibold text-jade">
                <span className="inline-flex items-center gap-2"><Play aria-hidden="true" size={15} />{video.platform}{video.language ? ` · ${video.language}` : ""}</span>
                <ArrowUpRight aria-hidden="true" size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">{video.title}</h3>
              <p className="mt-1 text-sm text-ink/65">{video.creator} · {video.publishedAt.slice(0, 4)}</p>
              <p className="mt-2 text-sm text-ink/75">{video.topic}</p>
              <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 text-xs font-medium text-ink/70">
                {video.views !== null && <span className="inline-flex items-center gap-1.5"><Eye aria-hidden="true" size={15} />{number.format(video.views)} views</span>}
                {video.likes !== null && <span className="inline-flex items-center gap-1.5"><ThumbsUp aria-hidden="true" size={15} />{number.format(video.likes)} likes</span>}
                {video.sourceCheck === "public-index" && <span>Counts unavailable · original link indexed</span>}
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-ink/60">Public engagement snapshots reviewed {videos[0].reviewedAt}; counts may change. Videos are for inspiration, not current policy or price advice. Douyin previews are Chinese-language links found in public search; playback has not been independently confirmed and may require the app or an account. Availability may vary. We do not host or embed these videos.</p>
    </section>
  );
}

