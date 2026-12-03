import AppIcon from "@/components/app-icon";
import Badge from "@/components/badge";
import RewardComponent from "@/components/reward";
import { Locale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Event } from "@/models/event";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const focusRing =
  "rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

function ProjectName({ event }: { event: Event }) {
  const { projectName, accent } = event;

  return (
    <span className="flex items-center gap-3">
      <AppIcon event={event} className="h-12 w-12" />
      <span>
        {accent && projectName.startsWith("Rati") ? (
          <>
            Rati<span style={{ color: accent }}>{projectName.slice(4)}</span>
          </>
        ) : (
          projectName
        )}
      </span>
    </span>
  );
}

export default function TimelineEntry({
  event,
  image,
  locale,
  isLast,
}: {
  event: Event;
  image?: string;
  locale: Locale;
  isLast: boolean;
}) {
  const t = getDictionary(locale);
  const url = localePath(locale, event.slug);

  return (
    <li className="group grid grid-cols-[1rem_minmax(0,1fr)] gap-x-4 md:grid-cols-[6rem_1rem_minmax(0,1fr)] md:gap-x-6">
      <p
        aria-hidden
        className="max-md:hidden text-right text-3xl font-semibold tracking-tight tabular-nums leading-8 text-white"
      >
        {event.slug}
      </p>

      <div aria-hidden className="relative flex justify-center">
        <span
          className={`relative z-10 mt-2 h-4 w-4 rounded-full border-2 border-indigo-400 transition-colors group-hover:bg-indigo-300 group-focus-within:bg-indigo-300 ${
            event.inProgress ? "bg-slate-900" : "bg-indigo-500"
          }`}
        />
        {!isLast && (
          <span
            className={`absolute bottom-[-0.5rem] top-6 border-l-2 border-indigo-500/60 ${
              event.inProgress ? "border-dashed" : ""
            }`}
          />
        )}
      </div>

      <article
        className={`flex flex-col gap-5 xl:flex-row xl:gap-8 ${
          isLast ? "" : "pb-14"
        }`}
      >
        <p className="md:hidden text-xl font-semibold tabular-nums leading-8 text-white">
          {event.slug}
        </p>
        <span className="sr-only max-md:hidden">{event.slug}</span>

        {image && (
          <Link
            href={url}
            tabIndex={-1}
            aria-hidden
            className="relative block aspect-video w-full max-w-xl shrink-0 self-start overflow-hidden rounded-xl border border-slate-700 transition duration-300 ease-out group-hover:-translate-y-1 group-hover:border-indigo-400/70 motion-reduce:transform-none xl:w-96"
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1280px) 24rem, (min-width: 768px) 36rem, 90vw"
              className="object-cover object-top"
            />
          </Link>
        )}

        <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
          {event.inProgress && <Badge>{t.inProgress}</Badge>}
          <h3 className="text-2xl font-semibold tracking-tight text-white">
            <ProjectName event={event} />
          </h3>
          <p className="max-w-prose text-slate-300">{event.excerpt}</p>

          {event.rewards?.length > 0 && (
            <div className="-mx-3 grid w-full sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
              {event.rewards.map((reward, index) => (
                <RewardComponent
                  key={index}
                  rank={reward.rank}
                  rankLabel={t.ranks[reward.rank - 1]}
                  title={reward.title}
                  description={reward.description}
                />
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
            {event.projectLink && (
              <a
                href={event.projectLink}
                target="_blank"
                rel="noreferrer"
                aria-label={`${t.tryIt} : ${event.projectName}`}
                className={`${focusRing} flex items-center gap-2 bg-indigo-500 px-5 py-2 font-medium text-white transition hover:bg-indigo-600 active:scale-95`}
              >
                {t.tryIt}
                <ExternalLink size={18} aria-hidden />
              </a>
            )}
            <Link
              href={url}
              className={`${focusRing} flex items-center gap-1 py-2 font-medium text-indigo-300 hover:text-indigo-200`}
            >
              {t.edition(event.slug)}
              <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>
      </article>
    </li>
  );
}
