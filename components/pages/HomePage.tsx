"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CONTACT, type Lang, SOCIALS, T, routes } from "@/content/site";
import { FEATURED, MAIN_PROJECTS, type Project, imageCaption, projectHref, projectTitle } from "@/content/projects";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import InspirationStrip from "@/components/InspirationStrip";
import ProjectDrawer, { openOnPlainClick } from "@/components/ProjectDrawer";
import Shell from "@/components/Shell";
import SiteNav from "@/components/SiteNav";
import SocialIcon from "@/components/SocialIcon";
import { useParallax } from "@/lib/useParallax";
import s from "@/styles/site.module.css";

/** `year` comes from the server page: computed here, it could differ between the cached HTML and the browser. */
export default function HomePage({ lang, year }: { lang: Lang; year: number }) {
  const t = T[lang];
  const r = routes(lang);
  const rootRef = useRef<HTMLDivElement>(null);
  const [cur, setCur] = useState<string | null>(null);
  const [avatarIn, setAvatarIn] = useState(false);
  useParallax(rootRef);

  // Soft "screen by screen" feel: snap only when stopping close to a section top.
  useEffect(() => {
    const html = document.documentElement;
    html.style.scrollSnapType = "y proximity";
    return () => {
      html.style.scrollSnapType = "";
    };
  }, []);

  const [lead, ...side] = FEATURED;

  return (
    <Shell rootRef={rootRef}>
      <a href="#main" className={s.skipLink}>{t.skipToContent}</a>
      <SiteNav lang={lang} page="home" />

      <main id="main">
        <header id="top" className={`${s.hero} ${s.snap}`}>
          <div className={s.heroHalftone} aria-hidden="true" />
          <div className={`${s.container} ${s.heroRow}`}>
            <div className={s.heroName}>
              <div data-speed="-0.06" style={{ position: "relative" }}>
                <div className={s.avatarWrap}>
                  <Image
                    src="/imgs/props/memoji.webp"
                    alt="Memoji Louise"
                    width={140}
                    height={140}
                    className={`${s.avatar} ${avatarIn ? s.avatarIn : ""}`}
                    onLoad={() => setAvatarIn(true)}
                    unoptimized
                    priority
                  />
                </div>
                <span className={s.roleLabel}>{t.role}</span>
                <h1 className={s.h1}>
                  <span>Louise</span>
                  <span className={s.h1Indent}>
                    Peridy
                  </span>
                </h1>
              </div>
            </div>
            <div className={s.heroCol}>
              <p className={s.intro}>{t.intro}</p>
              <div className={s.statusGroup}>
                <p className={s.availability}>{t.availability}</p>
                <p className={s.status}>{t.now.join("  ·  ")}</p>
              </div>
              <div className={s.ctaRow}>
                <a href="#work" className={s.btnPrimary}>{t.ctaWork} ↓</a>
                <Link href={r.contact} className={s.btnHighlight}>{t.ctaContact}</Link>
                <Link href="/cv" className={s.btnHighlight} hrefLang={lang === "fr" ? undefined : "fr"}>{t.cvLink}</Link>
              </div>
            </div>
          </div>
        </header>

        <section id="work" className={`${s.work} ${s.snap}`}>
          <div className={s.container}>
            <div className={s.sectionHead}>
              <div data-speed="-0.05">
                <h2 className={s.h2}>{t.latest}</h2>
              </div>
            </div>
            <div className={s.workGrid}>
              {lead && <LeadCard p={lead} n={1} lang={lang} onOpen={setCur} />}
              <div className={s.sideCol}>
                {side.map((p, i) => (
                  <Link key={p.slug} href={projectHref(p, lang)} className={`${s.cardBtn} ${s.sideCard}`} onClick={(e) => openOnPlainClick(e, () => setCur(p.slug))}>
                    <span className={`${s.media} ${s.r169}`} style={{ display: "block" }}>
                      <Image src={p.img} alt={imageCaption(p.img, lang)} fill sizes="(max-width: 800px) 100vw, 18vw" className={s.mediaImg} />
                    </span>
                    <div className={s.cardText}>
                      <span className={s.cat}>
                        <span className={s.num}>{String(i + 2).padStart(2, "0")}</span> {t.cats[p.cat]}
                      </span>
                      <h3 className={s.sideTitle}>{projectTitle(p, lang)}</h3>
                      <span className={s.sideDesc}>{p.intro[lang]}</span>
                    </div>
                  </Link>
                ))}
                <Link href={r.projects} className={`${s.btnPink} ${s.allBtn}`}>
                  {t.allProjects} ({MAIN_PROJECTS.length}) →
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className={`${s.exp} ${s.snap}`}>
          <ExperienceTimeline lang={lang} compact />
        </section>

        <section id="inspirations" className={`${s.insp} ${s.snap}`}>
          <div data-speed="0.08" className={s.inspHalftone} aria-hidden="true" />
          <InspirationStrip lang={lang} />
        </section>
      </main>

      <footer id="contact" className={`${s.footer} ${s.snap}`}>
        <div className={`${s.container} ${s.footerInner}`}>
          <div className={s.footerTop}>
            <div>
              <p className={s.footerSocialsLabel}>{t.mySocials}</p>
              <div className={s.socials}>
                {SOCIALS.map(({ kind, label, href }) => (
                  <a key={kind} href={href} target="_blank" rel="noopener noreferrer" className={s.socialLink}>
                    <SocialIcon kind={kind} className={s.footerSocialIcon} />
                    {label} ↗
                  </a>
                ))}
              </div>
            </div>
            <a href={`mailto:${CONTACT.email}`} className={`${s.emailBtn} ${s.footerEmail}`}><span>{CONTACT.email}</span><span aria-hidden="true">→</span></a>
          </div>
          <div className={s.footerBottom}>
            <span className={s.copyright}>© {year} Louise Peridy</span>
          </div>
        </div>
      </footer>

      <ProjectDrawer lang={lang} list={MAIN_PROJECTS} currentId={cur} onChange={setCur} />
    </Shell>
  );
}

function LeadCard({ p, n, lang, onOpen }: { p: Project; n: number; lang: Lang; onOpen: (id: string) => void }) {
  const t = T[lang];
  return (
    <Link href={projectHref(p, lang)} className={`${s.cardBtn} ${s.leadCard}`} onClick={(e) => openOnPlainClick(e, () => onOpen(p.slug))}>
      <span
        className={`${s.media} ${s.r169}`}
        style={{ display: "block", background: p.cover?.bg }}
      >
        <Image
          src={p.cover?.src ?? p.img}
          alt={imageCaption(p.cover?.src ?? p.img, lang)}
          fill
          sizes="(max-width: 800px) 100vw, 60vw"
          className={s.mediaImg}
          priority
        />
      </span>
      <div className={s.cardText}>
        <span className={s.cat}>
          <span className={s.num}>{String(n).padStart(2, "0")}</span> {t.cats[p.cat]}
        </span>
        <h3 className={s.leadTitle}>{projectTitle(p, lang)}</h3>
        <span className={s.leadDesc}>{p.intro[lang]}</span>
      </div>
    </Link>
  );
}
