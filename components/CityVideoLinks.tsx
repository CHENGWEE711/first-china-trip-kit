"use client";

import { useState } from "react";
import { ArrowUpRight, Play, ThumbsUp, Eye } from "lucide-react";
import { getCityVideoLinks, type CityVideoPlatform } from "@/data/city-videos";
import { trackEvent } from "@/lib/analytics";

const number = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

export function CityVideoLinks({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const allVideos = getCityVideoLinks(citySlug);
  const [platform, setPlatform] = useState<"All" | CityVideoPlatform>("All");
  const platforms = ["All", ...new Set(allVideos.map(v => v.platform))] as const;
  const videos = platform === "All" ? allVideos : allVideos.filter(v => v.platform === platform);
  if (!allVideos.length) return null;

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
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter travel videos by platform">
        {platforms.map(option => <button key={option} type="button" aria-pressed={platform===option}
          onClick={()=>{setPlatform(option);trackEvent("city_video_filter_changed",{city_slug:citySlug,video_platform:option});}}
          className={"inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-jade "+(platform===option?"border-jade bg-jade text-white":"border-ink/15 bg-paper text-ink hover:border-jade")}>
          {option} ({option==="All"?allVideos.length:allVideos.filter(v=>v.platform===option).length})
        </button>)}
      </div>
      <p className="sr-only" role="status">{videos.length} videos shown</p>
      <ul data-testid="city-video-list" className="mt-4 grid gap-3 sm:grid-cols-2">
        {videos.map((video) => (
          <li key={video.url}>
            <a
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("city_video_clicked", { city_slug: citySlug, video_platform: video.platform, video_url: video.url, video_language: video.language || "not-labelled" })}
              className="group flex h-full min-w-0 flex-col rounded-lg border border-ink/12 bg-mist/40 p-4 transition hover:border-jade/50 hover:bg-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-jade focus-visible:ring-offset-2"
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
                {video.likes !== null && <span className="inline-flex items-center gap-1.5"><ThumbsUp aria-hidden="true" size={15} />{video.metricPrecision === "rounded" ? "≈" : ""}{number.format(video.likes)} indexed likes</span>}
                {video.sourceCheck === "public-index" && video.likes === null && <span>Counts unavailable · original link indexed</span>}
                {video.snapshotNote && <span className="w-full text-ink/65">{video.snapshotNote}</span>}
              </div>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs leading-relaxed text-ink/60">Public search-index snapshots reviewed {allVideos[0].reviewedAt}; counts are not live, and rounded likes refer to individual videos, not creator totals. Videos are for inspiration, not current policy or price advice. Douyin links are in Chinese; playback may require its app or an account and has not been independently confirmed. No videos are hosted or embedded here.</p>
    </section>
  );
}

