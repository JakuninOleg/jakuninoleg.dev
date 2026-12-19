import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { blogPath, privacyBlogPath } from "@/content/blog";
import { daryaMoreCase, daryaMoreSite } from "@/content/darya-more-case";
import { CardExercise, MenuComparison } from "./CaseDemos";
import styles from "./case.module.css";

type Props = { params: Promise<{ locale: string }> };
const assets = "/projects/darya-more";
const chapters = ["brief", "design", "cards", "booking", "search"];
const services = ["landing-pages", "design-redesign", "seo-positioning"];
const pathFor = (locale: string) => "/" + locale + "/work/darya-more";

export function generateStaticParams() {
  return [{ locale: "ru" }, { locale: "en" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = daryaMoreCase[locale === "en" ? "en" : "ru"];
  const canonical = pathFor(locale);
  const title = c.metaTitle;
  const description = c.description;
  const image = { url: assets + "/cover.webp", width: 1672, height: 941, alt: c.coverAlt };
  return {
    title, description,
    alternates: { canonical, languages: { ru: pathFor("ru"), en: pathFor("en") } },
    openGraph: { type: "article", url: canonical, title, description, images: [image], locale: locale === "en" ? "en_US" : "ru_RU" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

function Visit({ href = "", label, primary }: { href?: string; label: string; primary?: boolean }) {
  return (
    <a className={primary ? styles.button : styles.lineLink}
      href={daryaMoreSite + href} target="_blank" rel="noopener noreferrer">
      {label} <span aria-hidden="true">↗</span>
    </a>
  );
}

export default async function DaryaMorePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = daryaMoreCase[locale === "en" ? "en" : "ru"];
  const t = await getTranslations("Nav");
  const home = "/" + locale;

  return (
    <div className={styles.page}>
      <a href="#main" className="skip-link">{t("skipToContent")}</a>
      <Header />
      <main className={styles.case} id="main">
        <article>
          <header className={styles.hero}>
            <div className="shell">
              <Breadcrumbs locale={locale} items={[{ label: c.work, href: home + "/work" }, { label: c.name }]} />
              <div className={styles.opening}>
                <div className={styles.title}>
                  <p className={styles.role}>{c.role}</p>
                  <h1>{c.title[0]} <em>{c.title[1]}</em></h1>
                </div>
                <div className={styles.cover}>
                  <Image src={assets + "/cover.webp"} width={1672} height={941} alt={c.coverAlt}
                    sizes="(max-width: 820px) 100vw, (max-width: 1300px) 54vw, 680px" preload />
                </div>
                <div className={styles.intro}>
                  <p>{c.lead}</p>
                  <div className={styles.actions}>
                    <Visit label={c.visit} primary />
                    <a href="#contact-case" className={styles.lineLink}>{c.discuss} <span aria-hidden="true">↓</span></a>
                  </div>
                </div>
              </div>
              <nav className={styles.contents} aria-label={c.chapters}>
                {chapters.map((id, i) => <a href={"#" + id} key={id}>{c.contents[i]}</a>)}
              </nav>
            </div>
          </header>

          <section id="brief" className={"shell " + styles.section}>
            <div className={styles.split}>
              <h2>{c.brief}</h2>
              <div className={styles.copy}>
                <p>{c.briefIntro}</p>
                <p>{c.briefDecision}</p>
                <div className={styles.links}>
                  <Visit href="soundhealing-sochi/" label={c.soundLink} />
                  <Visit href="womens-circles-sochi/" label={c.circleLink} />
                </div>
              </div>
            </div>
            <figure className={styles.screens}>
              <div className={styles.devices}>
                <Image className={styles.desktop} src={assets + "/desktop.webp"} width={1425} height={819} alt={c.homeAlt} sizes="(max-width: 650px) 92vw, 72vw" />
                <Image className={styles.mobile} src={assets + "/mobile.webp"} width={780} height={1688} alt={c.phoneAlt} sizes="(max-width: 650px) 70vw, 255px" />
              </div>
              <figcaption><span>{c.screensCaption}</span><Visit label={c.screenLink} /></figcaption>
            </figure>
          </section>

          <section className={styles.design} id="design">
            <div className={"shell " + styles.section}>
              <div className={styles.split}>
                <h2>{c.menuTitle}</h2>
                <p>{c.menuText}</p>
              </div>
              <MenuComparison labels={{ compare:c.compare, before:c.before, after:c.after, beforeAlt:c.beforeAlt, afterAlt:c.afterAlt }} />
              <div className={styles.identity}>
                <div>
                  <Image src={assets + "/logo.webp"} alt={c.logoAlt} width={766} height={240} sizes="310px" />
                  <div className={styles.swatches} aria-hidden="true">
                    {["#fff3e5", "#f8d4b8", "#db9874", "#a64529", "#562a20", "#3b2018"].map((color) =>
                      <span style={{ backgroundColor: color }} key={color} />)}
                  </div>
                </div>
                <p>{c.colors}</p>
              </div>
            </div>
          </section>

          <section id="cards" className={"shell " + styles.practice + " " + styles.section}>
            <div className={styles.copy}>
              <h2>{c.cardsTitle}</h2>
              <p>{c.cardsIntro}</p>
              <Visit label={c.cardsLink} href="metaforicheskie-karty/#choose" />
            </div>
            <div className={styles.exercise}>
              <p>{c.cardsQuestion}</p>
              <CardExercise label={c.tryCards} cards={c.cards} />
            </div>
          </section>

          <section id="booking" className={styles.booking}>
            <div className={"shell " + styles.section}>
              <div className={styles.certificate}>
                <Image src={assets + "/certificate.webp"} width={1536} height={1024} sizes="(max-width: 820px) 95vw, 52vw" alt={c.certificateAlt} />
                <div className={styles.copy}>
                  <h2>{c.certificateTitle}</h2>
                  <p>{c.certificateStory}</p>
                  <p>{c.certificateFix}</p>
                  <Visit href="schedule/?format=sound&gift=1" label={c.giftLink} />
                </div>
              </div>
            </div>
          </section>

          <section id="form" className={"shell " + styles.section}>
            <div className={styles.split}>
              <h2>{c.bookingTitle}</h2>
              <div className={styles.copy}>
                <p>{c.bookingText}</p>
                <Link className={styles.lineLink} href={privacyBlogPath(locale)}>{c.privacyNote} <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
            <figure className={styles.screens}>
              <a className={styles.enlarge} href={assets + "/booking.webp"} target="_blank" rel="noopener noreferrer">
                <Image src={assets + "/booking.webp"} width={1425} height={865} alt={c.bookingAlt} sizes="(max-width: 1200px) 94vw, 1180px" />
              </a>
              <figcaption><span>{c.bookingCaption}</span><Visit href="schedule/" label={c.bookingLink} /></figcaption>
            </figure>
          </section>

          <section id="search" className={styles.technical}>
            <div className={"shell " + styles.section + " " + styles.split}>
              <div>
                <h2>{c.buildTitle}</h2>
                <p className={styles.stack}>HTML · CSS · JavaScript · Node.js</p>
              </div>
              <div className={styles.copy}>
                <p>{c.buildText}</p>
                <p>{c.searchText}</p>
                <p>{c.indexing}</p>
                <Link className={styles.lineLink} href={blogPath(locale)}>{c.platformLink} <span aria-hidden="true">↗</span></Link>
              </div>
            </div>
          </section>
        </article>

        <aside id="contact-case" className={styles.invitation}>
          <div className={"shell " + styles.section + " " + styles.split}>
            <div className={styles.copy}>
              <h2>{c.ctaTitle}</h2>
              <p>{c.ctaText}</p>
              <Link className={styles.button} href={home + "#contact"}>{c.contact} <span aria-hidden="true">↗</span></Link>
            </div>
            <div className={styles.related}>
              <h3>{c.serviceHeading}</h3>
              {services.map((slug, i) => <Link key={slug} href={home + "/services/" + slug}>{c.services[i]}<span aria-hidden="true">↗</span></Link>)}
            </div>
          </div>
          <nav className={"shell " + styles.next} aria-label={c.more}>
            <Link href={home + "/work"}><span aria-hidden="true">←</span> {c.all}</Link>
            <Link href={home + "/work/el-bebe"}>{c.next} <span aria-hidden="true">→</span></Link>
          </nav>
        </aside>
      </main>
      <Footer />
    </div>
  );
}
