import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import {
  ArrowLeft,
  AtSign,
  Facebook,
  Instagram,
  MessageCircle,
  Music2,
  Radio,
  Twitch,
  Youtube,
} from "lucide-react";
import { Bars } from "@/components/site/Bars";
import { FeaturedVideos } from "@/components/site/FeaturedVideos";
import { Reveal, useInView, useScrollProgress } from "@/components/site/Motion";
import { TalentPhoto } from "@/components/site/TalentCard";
import { btn, Pending, Section } from "@/components/site/ui";
import { getMovedTalent, getTalent, type AudienceShare, type Talent } from "@/data/talents";
import { CONTACT, whatsappLink } from "@/data/site";
import { DICT, isLang, pageHead, useLang, type Lang } from "@/lib/i18n";
import { CountUp } from "@/components/site/CountUp";
import { getCardStats } from "@/lib/card-stats";
import { formatCompact, formatMetric } from "@/lib/metric-format";

// One template for every creator, modelled on Lua's profile: each block renders
// only when the talent record has the data for it.
export const Route = createFileRoute("/$lang/talents/$slug")({
  loader: ({ params }) => {
    const t = getTalent(params.slug);
    if (!t) {
      const moved = getMovedTalent(params.slug);
      if (moved)
        throw redirect({
          to: "/$lang/talents/$slug",
          params: { lang: params.lang, slug: moved.slug },
          statusCode: 301,
        });
      throw notFound();
    }
    return { slug: t.slug, name: t.name };
  },
  head: ({ params, loaderData }) => {
    const lang = isLang(params.lang) ? params.lang : "es";
    if (!loaderData) return { meta: [{ title: "Conexa" }, { name: "robots", content: "noindex" }] };
    const t = getTalent(loaderData.slug)!;
    const head = pageHead(
      lang,
      DICT[lang].meta.talent(loaderData.name),
      `talents/${loaderData.slug}`,
    );
    return {
      ...head,
      scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd(t, lang)) }],
    };
  },
  component: Profile,
});

/** schema.org ProfilePage so search engines and AI assistants link the creator to Conexa. */
function personJsonLd(t: Talent, lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    inLanguage: lang,
    url: `${CONTACT.siteUrl}/${lang}/talents/${t.slug}`,
    mainEntity: {
      "@type": "Person",
      name: t.name,
      alternateName: t.handle,
      description: t.intro[lang],
      jobTitle: lang === "es" ? "Creación de contenido" : "Content creator",
      knowsAbout: t.categories.map((c) => c[lang]),
      sameAs: t.socials.map((s) => s.url),
      affiliation: { "@type": "Organization", name: "CONEXA", url: CONTACT.siteUrl },
    },
  };
}

function ParallaxPhoto({ talent, lang }: { talent: Talent; lang: Lang }) {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const { ref: inRef, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div ref={ref} className="relative">
      <div
        ref={inRef}
        data-in={inView}
        className="grain aspect-[4/5] overflow-hidden rounded-3xl"
        style={{ transform: `translateY(${(p - 0.5) * -40}px)` }}
      >
        <TalentPhoto talent={talent} lang={lang} eager className="settle" />
      </div>
    </div>
  );
}

function Profile() {
  const lang = useLang();
  const d = DICT[lang];
  const p = d.profile;
  const { slug } = Route.useParams();
  const t = getTalent(slug);
  if (!t) throw notFound();
  const first = t.shortName ?? t.name.split(" ")[0];
  const cardStats = getCardStats(t, lang);

  return (
    <>
      <section className="relative overflow-hidden px-5 pb-16 pt-10 md:px-8">
        <div className="absolute inset-0 bg-gradient-soft" aria-hidden />
        <div className="relative mx-auto max-w-6xl">
          <Link
            to="/$lang/talents"
            params={{ lang }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> {p.back}
          </Link>
          <div className="mt-8 grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr]">
            <ParallaxPhoto talent={t} lang={lang} />
            <div className="animate-rise min-w-0">
              {t.greeting && (
                <p className="font-display text-2xl font-bold text-primary">{t.greeting[lang]}</p>
              )}
              <h1 className="mt-2 text-5xl font-extrabold leading-none md:text-7xl">{t.name}</h1>
              {(t.handle || t.location) && (
                <p className="mt-2 text-lg text-muted-foreground">
                  {[t.handle, t.location?.[lang]].filter(Boolean).join(" · ")}
                </p>
              )}
              {t.categories.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {t.categories.map((c) => (
                    <li
                      key={c.es}
                      className="rounded-full border bg-card px-3 py-1.5 text-sm font-semibold"
                    >
                      {c[lang]}
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-6 text-xl leading-relaxed">{t.intro[lang]}</p>
              {cardStats.length > 0 && (
                <dl className="mt-6 grid max-w-md grid-cols-2 gap-4 border-t pt-5">
                  {cardStats.map((s, i) => (
                    <div key={s.label} className="flex flex-col-reverse justify-end">
                      <dt className="mt-1 text-sm text-muted-foreground">{s.label}</dt>
                      <dd className={`font-display text-4xl md:text-5xl ${i ? "text-neon" : ""}`}>
                        <CountUp lang={lang} text={s.value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-6 flex flex-wrap gap-2">
                {t.socials.map((s) => (
                  <a
                    key={s.url}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={btn({ variant: "outline" })}
                  >
                    {s.platform === "Instagram" ? (
                      <Instagram className="h-4 w-4" />
                    ) : s.platform === "Twitch" ? (
                      <Twitch className="h-4 w-4" />
                    ) : s.platform === "Facebook" ? (
                      <Facebook className="h-4 w-4" />
                    ) : s.platform === "YouTube" ? (
                      <Youtube className="h-4 w-4" />
                    ) : s.platform === "Kick" ? (
                      <Radio className="h-4 w-4" />
                    ) : s.platform === "X" ? (
                      <AtSign className="h-4 w-4" />
                    ) : (
                      <Music2 className="h-4 w-4" />
                    )}{" "}
                    {s.platform}
                  </a>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/$lang/brands"
                  params={{ lang }}
                  search={{ talent: t.slug }}
                  hash="brief"
                  className={btn({ size: "lg" })}
                >
                  {p.collabWith} {first}
                </Link>
                <a
                  href={whatsappLink(d.contact.waTalent(t.name))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btn({ variant: "ink", size: "lg" })}
                >
                  <MessageCircle className="h-4 w-4" /> {p.whatsappWith}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {t.bio && (
        <Section className="bg-card">
          <Reveal>
            <p className="eyebrow mb-4">
              {p.about} {first}
            </p>
            <div className="grid gap-6 md:grid-cols-2">
              {t.bio.map((b) => (
                <p key={b.es} className="text-lg leading-relaxed">
                  {b[lang]}
                </p>
              ))}
            </div>
            {t.audienceReach && (
              <p className="mt-8 text-muted-foreground">{t.audienceReach[lang]}</p>
            )}
          </Reveal>
        </Section>
      )}

      {t.highlights && (
        <section className="bg-ink px-5 py-16 text-ink-foreground md:px-8">
          <div
            className={`mx-auto grid max-w-6xl gap-4 sm:grid-cols-2 ${t.highlights.length > 4 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}
          >
            {t.highlights.map((m, i) => (
              <Reveal key={m.label.es} delay={i * 90}>
                <div className="h-full rounded-3xl border border-ink-foreground/15 p-6">
                  <p className="font-display text-4xl font-extrabold text-gradient">
                    <CountUp
                      lang={lang}
                      text={(m.prefix ?? "") + formatMetric(m.value, lang, m.format)}
                    />
                  </p>
                  <p className="mt-1 text-sm opacity-80">{m.label[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {(t.whyWork.length > 0 || t.skills.length > 0) && (
        <Section>
          <div className="grid gap-12 md:grid-cols-2">
            {t.whyWork.length > 0 && (
              <Reveal>
                <h2 className="text-4xl md:text-6xl">
                  {d.talents.why} <span className="text-neon">{first}</span>
                </h2>
                <ol className="mt-8 space-y-4">
                  {t.whyWork.map((w, j) => (
                    <li key={w.es} className="flex gap-5 border-t pt-4 text-lg">
                      <span className="font-display text-4xl text-outline-primary">0{j + 1}</span>
                      {w[lang]}
                    </li>
                  ))}
                </ol>
              </Reveal>
            )}
            {t.skills.length > 0 && (
              <Reveal delay={120}>
                <h2 className="text-4xl md:text-6xl">{d.talents.skills}</h2>
                <ul className="mt-8 flex flex-wrap gap-3">
                  {t.skills.map((s) => (
                    <li
                      key={s.es}
                      className="border px-5 py-3 font-display text-2xl uppercase hover:border-primary hover:text-primary"
                    >
                      {s[lang]}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </Section>
      )}

      {t.groups.length > 0 && (
        <Section>
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">{p.stats}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{p.statsNote}</p>
          </Reveal>
          <div className="mt-10 space-y-10">
            {t.groups.map((g) => (
              <Reveal key={g.title.es}>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 sm:flex sm:flex-wrap">
                  <h3 className="text-xl font-bold">{g.title[lang]}</h3>
                  {g.period && (
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground">
                      {g.period[lang]}
                    </span>
                  )}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {g.metrics.map((m) => (
                    <div
                      key={m.label.es}
                      className="min-w-0 rounded-lg border bg-card p-5 shadow-card"
                    >
                      <p className="font-display text-3xl font-extrabold">
                        <CountUp
                          lang={lang}
                          text={(m.prefix ?? "") + formatMetric(m.value, lang, m.format)}
                        />
                      </p>
                      <p className="mt-1 font-semibold">{m.label[lang]}</p>
                      {m.note && (
                        <p className="mt-2 text-xs text-muted-foreground">{m.note[lang]}</p>
                      )}
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
          {t.platformFollowers && (
            <Reveal className="mt-10">
              <div className="rounded-3xl border bg-card p-6 md:p-8">
                <h3 className="font-bold">{p.compare}</h3>
                <div className="mt-4">
                  <Bars
                    lang={lang}
                    format={(v) => formatCompact(v, lang)}
                    items={t.platformFollowers.map((f) => ({ label: f.platform, value: f.value }))}
                  />
                </div>
              </div>
            </Reveal>
          )}
        </Section>
      )}

      {(t.age || t.gender || t.countries) && (
        <Section className="bg-soft">
          <Reveal>
            <h2 className="text-3xl font-bold md:text-4xl">{p.audience}</h2>
            {t.audienceNote && (
              <p className="mt-3 max-w-3xl text-sm text-muted-foreground">{t.audienceNote[lang]}</p>
            )}
            {t.age?.highlight && (
              <p className="mt-4 font-display text-2xl font-bold text-primary">
                {t.age.highlight[lang]}
              </p>
            )}
          </Reveal>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {t.age && (
              <Reveal className="rounded-3xl bg-card p-6 shadow-card">
                <h3 className="mb-5 font-bold">{t.age.title[lang]}</h3>
                <Bars
                  lang={lang}
                  decimals={t.audienceDecimals}
                  items={t.age.items.map((i) => ({ label: i.label[lang], value: i.value }))}
                />
              </Reveal>
            )}
            {t.gender && (
              <Reveal delay={100} className="rounded-3xl bg-card p-6 shadow-card">
                <h3 className="mb-5 font-bold">{p.gender}</h3>
                <Bars
                  lang={lang}
                  decimals={t.audienceDecimals}
                  max={100}
                  items={t.gender.items.map((i) => ({ label: i.label[lang], value: i.value }))}
                />
              </Reveal>
            )}
            {t.countries && (
              <Reveal delay={200} className="rounded-3xl bg-card p-6 shadow-card">
                <h3 className="mb-5 font-bold">{p.countries}</h3>
                <Bars
                  lang={lang}
                  decimals={t.audienceDecimals}
                  items={t.countries.map((c) => ({
                    label: c.label[lang],
                    value: c.value,
                    prefix: c.flag,
                  }))}
                />
              </Reveal>
            )}
          </div>
          {t.extraAudiences?.map((a) => (
            <div key={a.title.es} className="mt-10">
              <h3 className="text-2xl font-bold">{a.title[lang]}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.note[lang]}</p>
              <div className="mt-5 grid gap-6 lg:grid-cols-3">
                {[
                  { title: p.ages, items: a.age },
                  ...(a.gender ? [{ title: p.gender, items: a.gender, max: 100 }] : []),
                  { title: p.countries, items: a.countries },
                ].map((b: { title: string; items: AudienceShare[]; max?: number }) => (
                  <Reveal key={b.title} className="rounded-3xl bg-card p-6 shadow-card">
                    <h4 className="mb-5 font-bold">{b.title}</h4>
                    <Bars
                      lang={lang}
                      decimals={t.audienceDecimals}
                      {...(b.max ? { max: b.max } : {})}
                      items={b.items.map((i) => ({
                        label: i.label[lang],
                        value: i.value,
                        ...(i.flag ? { prefix: i.flag } : {}),
                      }))}
                    />
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
          {t.languages && (
            <Reveal className="mt-8 max-w-xl">
              <h3 className="mb-5 font-bold">{p.languages}</h3>
              <Bars
                lang={lang}
                decimals={t.audienceDecimals}
                max={100}
                items={t.languages.map((i) => ({ label: i.label[lang], value: i.value }))}
              />
            </Reveal>
          )}
          {t.geo && (
            <Reveal className="mt-10 max-w-3xl">
              <h3 className="text-2xl font-bold">{t.geo.title[lang]}</h3>
              <p className="mt-2 text-muted-foreground">{t.geo.text[lang]}</p>
            </Reveal>
          )}
        </Section>
      )}

      {t.pillars && (
        <Section>
          <Reveal>
            <p className="eyebrow mb-4">{p.pillars}</p>
            {t.pillarsIntro && (
              <>
                <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">
                  {t.pillarsIntro.title[lang]}
                </h2>
                <p className="mt-5 max-w-3xl text-lg text-muted-foreground">
                  {t.pillarsIntro.text[lang]}
                </p>
              </>
            )}
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {t.pillars.map((pl, i) => (
              <Reveal key={pl.title.es} delay={(i % 2) * 120}>
                <div className="lift h-full rounded-3xl border bg-card p-7">
                  <span className="font-display text-sm font-bold text-primary">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-bold">{pl.title[lang]}</h3>
                  {pl.text && <p className="mt-2 text-muted-foreground">{pl.text[lang]}</p>}
                </div>
              </Reveal>
            ))}
          </div>
          {t.pillarsNote && (
            <p className="mt-8 text-sm text-muted-foreground">{t.pillarsNote[lang]}</p>
          )}
        </Section>
      )}

      <FeaturedVideos talent={t} lang={lang} />

      {t.pitch && (
        <section className="bg-ink px-5 py-12 text-ink-foreground md:px-8">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <h2 className="max-w-3xl text-3xl font-bold md:text-5xl">{t.pitch.title[lang]}</h2>
              <p className="mt-5 max-w-3xl text-lg opacity-80">{t.pitch.text[lang]}</p>
            </Reveal>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {t.pitch.strengths.map((s, i) => (
                <Reveal key={s.k.es} delay={i * 110}>
                  <div className="h-full rounded-3xl border border-ink-foreground/15 p-7">
                    <p className="text-xs font-bold uppercase tracking-widest opacity-60">
                      {s.k[lang]}
                    </p>
                    <p className="mt-2 font-display text-5xl font-extrabold text-gradient">
                      <CountUp
                        lang={lang}
                        text={(s.prefix ?? "") + formatMetric(s.v, lang, s.format)}
                      />
                    </p>
                    <p className="mt-2 text-sm opacity-80">{s.d[lang]}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <Section>
        <Reveal>
          <div className="rounded-[2rem] bg-gradient-brand p-8 text-primary-foreground md:p-14">
            <h2 className="text-3xl font-bold md:text-4xl">{p.opportunitiesTitle}</h2>
            <p className="mt-3 max-w-2xl opacity-90">{p.opportunitiesText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/$lang/brands"
                params={{ lang }}
                search={{ talent: t.slug }}
                hash="brief"
                className={btn({ variant: "light", size: "lg" })}
              >
                {p.collabWith} {first}
              </Link>
              <a
                href={whatsappLink(d.contact.waTalent(t.name))}
                target="_blank"
                rel="noopener noreferrer"
                className={btn({ variant: "ink", size: "lg" })}
              >
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
        <p className="mt-6 text-sm text-muted-foreground">
          {t.reportedDec2026 ? p.dataNoteDec2026 : p.dataNote}
        </p>
        {t.pendingReview && (
          <div className="mt-8">
            <Pending label={p.pending} items={t.pendingReview.map((x) => x[lang])} />
          </div>
        )}
      </Section>
    </>
  );
}
