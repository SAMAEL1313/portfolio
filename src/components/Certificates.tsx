"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  HiArrowUpRight,
  HiOutlineAcademicCap,
  HiXMark,
} from "react-icons/hi2";
import SectionHeader, { Accent } from "@/components/SectionHeader";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  description?: string;
  image?: string;
  credentialUrl?: string;
};

const certificates: Certificate[] = [
  {
    title: "Educational Tour in Davao",
    issuer: "World of Adventures Travel and Tours",
    date: "November 24, 2026",
    image: "/images/certificates/educational-tour-davao.jpg",
  },
  {
    title: "Information Management",
    issuer: "CodeChum · MySQL",
    date: "May 16, 2025",
    image: "/images/certificates/codechum-information-management.png",
    credentialUrl: "https://hcdc.codechum.com/certificates/10956",
  },
];

export default function Certificates() {
  const [preview, setPreview] = useState<Certificate | null>(null);

  useEffect(() => {
    if (!preview) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPreview(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [preview]);

  return (
    <section
      id="certificates"
      className="border-t border-forest-900/20 bg-surface px-6 py-24 text-fg"
    >
      <div className="reveal mx-auto max-w-6xl">
        <SectionHeader
          numeral="V"
          label="Certificates"
          intro="Seminars, workshops, and credentials earned along the way."
        >
          Earned <Accent>certificates</Accent>
        </SectionHeader>

        {certificates.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-forest-900/40 bg-forest-950/10 px-8 py-16 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-silver-600/30 bg-surface/60 text-forest-400">
              <HiOutlineAcademicCap aria-hidden="true" className="h-6 w-6" />
            </span>

            <h3 className="mt-5 text-2xl font-semibold text-silver-200">
              No certificates yet
            </h3>

            <p className="mt-2 max-w-md text-sm leading-6 text-silver-500">
              Certificates from seminars, trainings, and courses will be added
              here soon.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {certificates.map((certificate) => (
              <article
                key={`${certificate.title}-${certificate.date}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-forest-900/30 bg-forest-950/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-forest-500 hover:shadow-[0_0_30px_var(--glow)]"
              >
                {certificate.image && (
                  <button
                    type="button"
                    onClick={() => setPreview(certificate)}
                    aria-label={`Preview ${certificate.title} certificate`}
                    className="relative mb-5 aspect-4/3 w-full overflow-hidden rounded-xl border border-silver-600/20 bg-white/95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest-400"
                  >
                    <Image
                      src={certificate.image}
                      alt={certificate.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain p-1 transition duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                )}

                <div className="flex items-start justify-between gap-4">
                  <p className="font-mono text-xs uppercase tracking-widest text-forest-500">
                    {certificate.date}
                  </p>

                  {certificate.credentialUrl && (
                    <a
                      href={certificate.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${certificate.title} credential`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-silver-600/40 text-silver-400 transition hover:border-forest-500 hover:text-forest-400"
                    >
                      <HiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-bold leading-snug">
                  {certificate.title}
                </h3>

                <p className="mt-1 text-sm font-medium text-silver-300">
                  {certificate.issuer}
                </p>

                {certificate.description && (
                  <p className="mt-3 text-sm leading-6 text-silver-400">
                    {certificate.description}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Certificate preview modal */}
      {preview && preview.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-forest-900/50 bg-surface p-4 shadow-[0_0_50px_var(--glow)] sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="font-mono text-xs uppercase tracking-widest text-forest-400">
                {preview.issuer} · {preview.date}
              </p>

              <div className="flex items-center gap-2">
                {preview.credentialUrl && (
                  <a
                    href={preview.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-silver-600/40 px-3 py-1.5 font-mono text-xs text-silver-300 transition hover:border-forest-500 hover:text-forest-400"
                  >
                    Verify
                    <HiArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close certificate preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-silver-600/40 text-silver-300 transition hover:border-forest-500 hover:text-forest-400"
                >
                  <HiXMark className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="relative h-[68vh] w-full overflow-hidden rounded-xl border border-silver-600/20 bg-white/95">
              <Image
                src={preview.image}
                alt={preview.title}
                fill
                sizes="(max-width: 1024px) 95vw, 860px"
                className="object-contain p-2"
                priority
              />
            </div>

            <div className="mt-4">
              <h4 className="text-2xl font-bold text-fg">{preview.title}</h4>
              {preview.description && (
                <p className="mt-1 text-sm text-silver-400">
                  {preview.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
