import Image from "next/image";
import { HiArrowUpRight, HiOutlineAcademicCap } from "react-icons/hi2";
import SectionHeader, { Accent } from "@/components/SectionHeader";

type Certificate = {
  title: string;
  issuer: string;
  date: string;
  image?: string;
  credentialUrl?: string;
};

const certificates: Certificate[] = [];

export default function Certificates() {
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
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {certificates.map((certificate) => (
              <article
                key={`${certificate.title}-${certificate.date}`}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-forest-900/30 bg-forest-950/10 p-6 transition duration-300 hover:-translate-y-1 hover:border-forest-500 hover:shadow-[0_0_30px_var(--glow)]"
              >
                {certificate.image && (
                  <div className="relative mb-5 aspect-4/3 w-full overflow-hidden rounded-xl border border-silver-600/20">
                    <Image
                      src={certificate.image}
                      alt={certificate.title}
                      fill
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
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
                      aria-label={`View ${certificate.title} credential`}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-silver-600/40 text-silver-400 transition hover:border-forest-500 hover:text-forest-400"
                    >
                      <HiArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-bold leading-snug">
                  {certificate.title}
                </h3>

                <p className="mt-2 text-sm text-silver-400">
                  {certificate.issuer}
                </p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
