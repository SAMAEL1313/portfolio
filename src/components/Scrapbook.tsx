"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  HiChevronLeft,
  HiChevronRight,
  HiOutlinePhoto,
  HiXMark,
} from "react-icons/hi2";
import { Accent } from "@/components/SectionHeader";

type ScrapbookEntry = {
  title: string;
  location: string;
  caption: string;
  image: string;
};

const entries: ScrapbookEntry[] = [
  {
    title: "Jairosoft JIT",
    location: "Jairosoft JIT",
    caption: "Outside the Jairosoft JIT building during our company visit.",
    image: "/images/scrapbook/jairosoft-building.jpg",
  },
  {
    title: "Briefing with the DAWG",
    location: "Jairosoft JIT",
    caption: "Tech talk at Jairosoft with a friendly office dog stealing the spotlight.",
    image: "/images/scrapbook/jairosoft-briefing-dog.jpg",
  },
  {
    title: "Networking Lab",
    location: "Jairosoft JIT",
    caption: "Checking out the hands-on networking racks, patch panels, and workstations.",
    image: "/images/scrapbook/networking-lab.jpg",
  },
  {
    title: "Lab Tour",
    location: "Computer Lab",
    caption: "Exploring the computer lab and snapping photos with classmates.",
    image: "/images/scrapbook/lab-tour-candid.jpg",
  },
  {
    title: "Quick Snap in the Lab",
    location: "Computer Lab",
    caption: "Catching a peace sign between lab stops during the CET Educ-Tour.",
    image: "/images/scrapbook/lab-peace-sign.jpg",
  },
  
  {
    title: "Notes",
    location: "PLDT VITRO",
    caption: "Checking in and jotting down notes after the PLDT VITRO orientation.",
    image: "/images/scrapbook/sign-in.jpg",
  },
  {
    title: "PLDT VITRO Orientation",
    location: "PLDT VITRO",
    caption: "Hearing from the PLDT VITRO team about their workplace values and operations.",
    image: "/images/scrapbook/company-orientation.jpg",
  },
  {
    title: "PLDT VITRO Technical Briefing",
    location: "PLDT VITRO",
    caption: "Learning how PLDT VITRO's data center systems and workflows are structured.",
    image: "/images/scrapbook/tech-talk.jpg",
  },
  {
    title: "Public Safety & Security Office",
    location: "Davao City PSSO",
    caption: "Outside Davao City's Public Safety & Security Office.",
    image: "/images/scrapbook/psso-exterior.jpg",
  },
  {
    title: "Quality Policy Briefing",
    location: "Davao City PSSO",
    caption: "Seated in the conference room during the PSSO orientation.",
    image: "/images/scrapbook/psso-conference.jpg",
  },
  {
    title: "Behind the Wheel at 911",
    location: "Central 911",
    caption: "Getting a close-up look inside a Central 911 emergency response truck.",
    image: "/images/scrapbook/central-911-truck.jpg",
  },
  {
    title: "Trying On Rescue Gear",
    location: "Central 911",
    caption: "Testing out a firefighter helmet and rescue tool during the station visit.",
    image: "/images/scrapbook/rescue-gear.jpg",
  },
  {
    title: "Tour Squad",
    location: "CET Educ-Tour",
    caption: "Group selfie with classmates during the HCDC CET Educational Tour.",
    image: "/images/scrapbook/tour-squad.jpg",
  },
];

const tilts = [
  "-rotate-1",
  "rotate-1",
  "-rotate-[0.6deg]",
  "rotate-[0.6deg]",
];

export default function Scrapbook() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % entries.length
        );
      } else if (event.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + entries.length) % entries.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex]);

  const activeEntry = activeIndex !== null ? entries[activeIndex] : null;

  return (
    <div id="scrapbook" className="mt-16 scroll-mt-24">
      <div className="mb-6 flex items-center gap-4">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-forest-500">
          Educ Tour
        </p>
        <span className="h-px flex-1 bg-silver-600/30" />
        {entries.length > 0 && (
          <span className="font-mono text-xs text-silver-500">
            {String(entries.length).padStart(2, "0")} Photos
          </span>
        )}
      </div>

      <h3 className="text-3xl font-bold leading-tight sm:text-4xl">
        Educational tour <Accent>scrapbook</Accent>
      </h3>

      <p className="mt-3 max-w-xl text-base text-silver-400">
        Snapshots and stops from our CET Educational Tour — click any photo to
        view it up close.
      </p>

      {entries.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-dashed border-forest-900/40 bg-forest-950/10 px-8 py-16 text-center">
          <div aria-hidden="true" className="relative flex h-24 w-40 items-center justify-center">
            <div className="absolute h-20 w-16 -translate-x-8 -rotate-12 rounded-lg border border-silver-600/25 bg-surface/60" />
            <div className="absolute h-20 w-16 translate-x-8 rotate-12 rounded-lg border border-silver-600/25 bg-surface/60" />
            <div className="relative flex h-22 w-18 items-center justify-center rounded-lg border border-forest-700/50 bg-surface/90 text-forest-400 shadow-[0_0_20px_var(--glow)]">
              <HiOutlinePhoto className="h-6 w-6" />
            </div>
          </div>

          <h4 className="mt-6 text-2xl font-semibold text-silver-200">
            Pages awaiting memories
          </h4>

          <p className="mt-2 max-w-md text-sm leading-6 text-silver-500">
            Photos, stops, and reflections from the educational tour will be
            pinned to this scrapbook soon.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {entries.map((entry, index) => (
            <figure
              key={entry.image}
              className={`group relative flex flex-col rounded-2xl border border-forest-900/30 bg-forest-950/15 p-3 pb-4 transition duration-300 ${tilts[index % tilts.length]} hover:z-10 hover:-translate-y-1.5 hover:rotate-0 hover:border-forest-500 hover:shadow-[0_0_28px_var(--glow)]`}
            >
              {/* Decorative archival tape */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 left-1/2 z-10 h-4 w-12 -translate-x-1/2 rounded-xs border border-silver-600/20 bg-surface/75 backdrop-blur-xs"
              />

              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View photo: ${entry.title}`}
                className="relative aspect-3/4 w-full overflow-hidden rounded-xl border border-silver-600/20 bg-surface text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
              >
                <Image
                  src={entry.image}
                  alt={entry.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </button>

              <figcaption className="mt-3 px-0.5">
                <p className="font-mono text-[10px] uppercase tracking-widest text-forest-500">
                  {entry.location}
                </p>
                <h4 className="mt-1 text-lg font-bold leading-snug text-fg">
                  {entry.title}
                </h4>
                <p className="mt-1 text-xs leading-5 text-silver-400">
                  {entry.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Lightbox modal */}
      {activeEntry && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeEntry.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-forest-900/50 bg-surface p-4 shadow-[0_0_50px_var(--glow)] sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
                <span className="text-forest-400">{activeEntry.location}</span>
                <span className="text-silver-600">•</span>
                <span className="text-silver-500">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(entries.length).padStart(2, "0")}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo preview"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-silver-600/40 text-silver-300 transition hover:border-forest-500 hover:text-forest-400"
              >
                <HiXMark className="h-5 w-5" />
              </button>
            </div>

            <div className="relative h-[62vh] w-full overflow-hidden rounded-xl border border-silver-600/20 bg-black/30">
              <Image
                src={activeEntry.image}
                alt={activeEntry.title}
                fill
                sizes="(max-width: 768px) 95vw, 720px"
                className="object-contain"
                priority
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + entries.length) % entries.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-silver-600/40 bg-surface/80 text-silver-200 backdrop-blur-xs transition hover:border-forest-500 hover:text-forest-400"
              >
                <HiChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % entries.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-silver-600/40 bg-surface/80 text-silver-200 backdrop-blur-xs transition hover:border-forest-500 hover:text-forest-400"
              >
                <HiChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4">
              <h4 className="text-2xl font-bold text-fg">
                {activeEntry.title}
              </h4>
              <p className="mt-1 text-sm text-silver-400">
                {activeEntry.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
