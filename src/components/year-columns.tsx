import { Locale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Event } from "@/models/event";
import Link from "next/link";
import { CSSProperties } from "react";
import MascotList from "./mascot-list";

const metals = ["text-[#ffce4a]", "text-[#dbe4f0]", "text-[#f09a5c]"];

function Rank({
  rank,
  suffix,
  suffixSize = "text-[0.75em]",
}: {
  rank: number;
  suffix: string;
  suffixSize?: string;
}) {
  return (
    <>
      {rank}
      <span className={suffix === "." ? "" : `align-top ${suffixSize}`}>
        {suffix}
      </span>
    </>
  );
}

// The horizontal timeline: one tall column per edition, oldest first.
export default function YearColumns({
  events,
  locale,
}: {
  events: Event[];
  locale: Locale;
}) {
  const t = getDictionary(locale);
  const columns = [...events].reverse();

  return (
    <MascotList
      className="year-columns -mx-8 flex snap-x snap-mandatory scroll-px-8 gap-2 overflow-x-auto px-8 pb-2 xl:mx-0 xl:overflow-visible xl:px-0 xl:pb-0"
      style={{ "--columns": columns.length } as CSSProperties}
    >
      {columns.map((event, index) => {
        const rewards = event.rewards ?? [];
        // The national subject is the one every team gets; the rest are
        // challenges set by companies.
        const national = rewards.find((reward) =>
          reward.title.startsWith("Nuit de l'info")
        );
        const challenges = rewards.filter((reward) => reward !== national);

        return (
          <li
            key={event.slug}
            className="year-column flex w-60 shrink-0 snap-start flex-col gap-3 xl:w-auto xl:min-w-0 xl:shrink xl:grow xl:basis-0"
            style={{ animationDelay: `${index * 110}ms` }}
          >
            <div aria-hidden className="flex items-center gap-3">
              <span className="text-3xl font-bold tabular-nums tracking-tight text-white">
                {event.slug}
              </span>
              <span
                className={`-mr-2 h-0 flex-1 border-t-2 border-indigo-400 ${
                  event.inProgress ? "border-dashed" : ""
                }`}
              />
            </div>

            {/* Dragging would leave the card pressed: the drop swallows the release. */}
            <Link
              href={localePath(locale, event.slug)}
              draggable={false}
              className={`year-column-card relative flex h-[clamp(26rem,calc(100vh-19.5rem),40rem)] flex-col overflow-hidden rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                event.inProgress
                  ? "border-2 border-dashed border-[#ffc861]/60"
                  : ""
              }`}
              style={
                {
                  backgroundColor: event.color,
                  "--card-color": event.color,
                } as CSSProperties
              }
            >
              <span className="sr-only">{event.slug}</span>

              <div className="year-column-text flex flex-col gap-3 p-4">
                {national ? (
                  <div>
                    <p
                      className={`text-8xl font-bold leading-none tracking-tighter [@media(max-height:800px)]:text-7xl ${
                        metals[national.rank - 1]
                      }`}
                    >
                      <Rank
                        rank={national.rank}
                        suffix={t.rankSuffixes[national.rank - 1]}
                        suffixSize="text-[0.4em]"
                      />
                    </p>
                    <p className="mt-1 text-base font-semibold leading-tight text-white">
                      {t.atNationalSubject}
                    </p>
                    {event.teams && (
                      <p className="text-sm leading-tight text-white/75">
                        {t.teamsAtStart(event.teams)}
                      </p>
                    )}
                  </div>
                ) : challenges.length > 0 ? (
                  <div>
                    <p
                      className={`text-6xl font-bold leading-none tracking-tighter ${
                        metals[challenges[0].rank - 1]
                      }`}
                    >
                      <Rank
                        rank={challenges[0].rank}
                        suffix={t.rankSuffixes[challenges[0].rank - 1]}
                        suffixSize="text-[0.4em]"
                      />
                    </p>
                    <p className="mt-1 text-base font-semibold leading-tight text-white">
                      {t.inCompanyChallenge}
                    </p>
                    <p className="text-sm leading-tight text-white/75">
                      {challenges.map((reward) => reward.title).join(", ")}
                    </p>
                  </div>
                ) : event.inProgress ? (
                  <div>
                    <p
                      aria-hidden
                      className="text-8xl font-bold leading-none text-[#ffc861] [@media(max-height:800px)]:text-7xl"
                    >
                      ?
                    </p>
                    <p className="mt-1 text-base font-semibold leading-tight text-white">
                      {t.inProgress}
                    </p>
                  </div>
                ) : null}

                {national && challenges.length > 0 && (
                  <div className="flex flex-col gap-1">
                    <p className="text-sm leading-tight text-white/75">
                      {t.companyChallenges}
                    </p>
                    <ul className="flex flex-col gap-1">
                      {challenges.map((reward) => (
                        <li
                          key={reward.title}
                          className="text-sm font-medium leading-tight text-white"
                        >
                          <span
                            className={`font-bold ${metals[reward.rank - 1]}`}
                          >
                            <Rank
                              rank={reward.rank}
                              suffix={t.rankSuffixes[reward.rank - 1]}
                            />
                          </span>{" "}
                          {reward.title}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Each mascot stands on the name, whatever the text above takes. */}
              <div className="year-column-room relative mb-2 min-h-0 flex-1">
                {event.emblem && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={event.emblem}
                    alt=""
                    draggable={false}
                    className="year-column-mascot absolute inset-0 h-full w-full origin-bottom object-contain object-bottom"
                  />
                )}
              </div>

              <p className="year-column-text year-column-name px-4 pb-4 text-xl font-semibold leading-tight tracking-tight text-white">
                {event.projectName}
              </p>
            </Link>
          </li>
        );
      })}
    </MascotList>
  );
}
