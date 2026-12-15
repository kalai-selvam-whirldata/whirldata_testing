import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import type {
  Block,
  CardGridBlock,
  CtaBandBlock,
  EngagementBlock,
  FaqBlock,
  HeroBlock,
  ImageBandBlock,
  LogosBlock,
  OfficesBlock,
  OutlineBlock,
  PeopleBlock,
  ProofBlock,
  ProseBlock,
  StoryBlock,
  StepsBlock,
  SymptomsBlock,
} from "@/lib/types";
import { LeadForm } from "./LeadForm";
import { PhoneReveal } from "./PhoneReveal";
import styles from "./Blocks.module.css";

/** Small glass chip marking a stock photo, so it is not read as a real client or team member. */
function Badge() {
  return <span className={styles.badge}>Illustrative</span>;
}

function People({ block }: { block: PeopleBlock }) {
  return (
    <section className="section">
      <div className="container">
        {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
        <h2>{block.heading}</h2>
        {block.intro && <p className={`lead ${styles.intro}`}>{block.intro}</p>}
        <ul className={styles.people}>
          {block.items.map((p) => (
            <li key={p.name} className={styles.person}>
              {p.image && (
                <div className={styles.portrait}>
                  <Image src={p.image} alt={p.name} fill sizes="(max-width: 760px) 100vw, 33vw" className={styles.amber} />
                </div>
              )}
              <h3>{p.name}</h3>
              <p className={styles.personTitle}>{p.title}</p>
              <p>{p.bio}</p>
              {p.linkedin && (
                <a className="underlink" href={p.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Offices({ block: given }: { block: OfficesBlock }) {
  // An office photo saved as public/images/offices/<slot> appears without editing the content file.
  const block = {
    ...given,
    items: given.items.map((o) => {
      const src = o.image ? undefined : slotFile("offices", o.imageSlot);
      return src ? { ...o, image: { src, alt: `The ${o.name} office`, illustrative: false } } : o;
    }),
  };
  return (
    <section className={`section ${styles.alt}`}>
      <div className="container">
        {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
        <h2>{block.heading}</h2>
        <div className={styles.offices}>
          {block.items.map((o) => (
            <address key={o.name} className={styles.office}>
              {o.image && (
                <div className={styles.officeImage}>
                  <Image
                    src={o.image.src}
                    alt={o.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 33vw"
                    className={o.image.tint === false ? undefined : "ember-photo"}
                    style={o.image.focus ? { objectPosition: o.image.focus } : undefined}
                  />
                  {o.image.illustrative && <Badge />}
                </div>
              )}
              {!o.image && o.imageSlot && process.env.NODE_ENV !== "production" && (
                <div className={`${styles.officeImage} ${styles.diagramSlot}`}>
                  <span>Photo slot: save as /images/offices/{o.imageSlot}</span>
                </div>
              )}
              <h3>{o.name}</h3>
              <p className={styles.personTitle}>{o.entity}</p>
              {o.lines.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </address>
          ))}
          {(block.revealPhone || block.booking) && (
            <div className={styles.office}>
              <h3>Talk to us</h3>
              {block.booking && (
                <Link href={block.booking.href} className="button">
                  {block.booking.label}
                </Link>
              )}
              {block.revealPhone && <PhoneReveal />}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Prose({ block }: { block: ProseBlock }) {
  return (
    <section className="section">
      <div className={`container ${styles.prose}`} dangerouslySetInnerHTML={{ __html: block.html ?? "" }} />
    </section>
  );
}

/** A drop-in slot fills itself: if public/images/<dir>/<file> exists, its URL is returned. */
function slotFile(dir: string, file?: string): string | undefined {
  if (!file) return undefined;
  return existsSync(join(process.cwd(), "public", "images", dir, file)) ? `/images/${dir}/${file}` : undefined;
}

function StoryDiagram({ d: given }: { d: NonNullable<StoryBlock["diagram"]> }) {
  const d = { ...given, src: given.src ?? slotFile("diagrams", given.slot) };
  if (!d.src) {
    // Empty slot: visible while developing so the drop-in file name is obvious; never shown in production.
    if (process.env.NODE_ENV === "production") return null;
    return (
      <div className={`${styles.diagram} ${styles.diagramSlot}`}>
        <span>Diagram slot{d.slot ? `: save as /images/diagrams/${d.slot}` : ""}</span>
      </div>
    );
  }
  return (
    <figure className={styles.diagramFigure}>
      <div className={styles.diagram}>
        <Image src={d.src} alt={d.alt} fill sizes="(max-width: 760px) 100vw, 60vw" unoptimized={d.src.endsWith(".svg")} />
      </div>
      {d.caption && <figcaption>{d.caption}</figcaption>}
    </figure>
  );
}

function Story({ block }: { block: StoryBlock }) {
  const diagramAfter = block.diagram?.after ?? "What we built";
  return (
    <section className="section">
      <div className="container">
        <div className={styles.story}>
          {block.sections.map((s) => (
            <div key={s.label} className={styles.storyRow}>
              <h2 className={styles.storyLabel}>{s.label}</h2>
              <div className={styles.storyBody}>
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {block.diagram && s.label === diagramAfter && <StoryDiagram d={block.diagram} />}
              </div>
            </div>
          ))}
        </div>
        {block.download && (
          <a href={block.download.href} className={`underlink ${styles.blockLink}`} download>
            {block.download.label}
          </a>
        )}
      </div>
    </section>
  );
}

/** Skeleton marker: lists the sections still to be written. Visible only while a page is a draft. */
function Outline({ block }: { block: OutlineBlock }) {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.outline}>
          <p className={styles.outlineLabel}>{block.heading ?? "Sections to come"}</p>
          <ol>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Hero({ block }: { block: HeroBlock }) {
  const bg = !!block.image && block.imageLayout === "background";
  return (
    <section className={`${styles.hero} ${bg ? styles.heroBg : ""}`}>
      {bg && block.image && (
        <div className={`${styles.heroBackdrop} ${block.image.dim ? styles.heroDim : ""}`} aria-hidden="true">
          <Image src={block.image.src} alt="" fill priority sizes="100vw" />
          <div className={styles.heroBackdropShade} />
        </div>
      )}
      <div className={`container ${styles.heroInner}`}>
        {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
        <h1>{block.heading}</h1>
        <div className={styles.heroAside}>
          {block.lead && <p className="lead">{block.lead}</p>}
          {(block.cta || block.secondary) && (
            <div className={styles.actions}>
              {block.cta && (
                <Link href={block.cta.href} className="button">
                  {block.cta.label}
                </Link>
              )}
              {block.secondary && (
                <Link href={block.secondary.href} className="button secondary">
                  {block.secondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
      {block.image && !bg && (
        <div className={styles.heroImage}>
          <Image
            src={block.image.src}
            alt={block.image.alt}
            fill
            priority
            sizes="100vw"
            className={block.image.tint === false ? undefined : "ember-photo"}
            style={block.image.focus ? { objectPosition: block.image.focus } : undefined}
          />
          <div className={styles.heroShade} />
        </div>
      )}
    </section>
  );
}

function Logos({ block }: { block: LogosBlock }) {
  return (
    <section className={styles.logos} aria-label={block.heading}>
      <div className="container">
        <span className={styles.logosHeading}>{block.heading}</span>
      </div>
      {/* Endless ticker: the list is rendered twice and the track slides by exactly one copy. */}
      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {[0, 1].map((copy) => (
            <ul key={copy} className={styles.logoList} aria-hidden={copy === 1 ? "true" : undefined}>
              {block.items.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

function Symptoms({ block }: { block: SymptomsBlock }) {
  return (
    <section id={block.id} className={`section ${styles.alt}`}>
      <div className={`container ${styles.split} ${block.image ? styles.splitFill : ""}`}>
        <div className={styles.splitMain}>
          {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
          <h2>{block.heading}</h2>
          {block.intro && <p className={`lead ${styles.intro}`}>{block.intro}</p>}
          {block.image && (
            <figure className={styles.sideFigure}>
              <div className={styles.sideImage}>
                <Image
                  src={block.image.src}
                  alt={block.image.alt}
                  fill
                  sizes="(max-width: 760px) 100vw, 40vw"
                  className="ember-photo"
                />
                {block.image.caption && <figcaption>{block.image.caption}</figcaption>}
              </div>
            </figure>
          )}
        </div>
        <div>
          <ul className={styles.symptoms}>
            {block.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          {block.link && (
            <Link href={block.link.href} className={`underlink ${styles.blockLink}`}>
              {block.link.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function Steps({ block }: { block: StepsBlock }) {
  return (
    <section id={block.id} className="section">
      <div className="container">
        <div className={block.image ? styles.stepsHead : undefined}>
          <div>
            {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
            <h2>{block.heading}</h2>
            {block.intro && <p className={`lead ${styles.intro}`}>{block.intro}</p>}
          </div>
          {block.image && (
            <Image
              src={block.image.src}
              alt={block.image.alt}
              width={block.image.width}
              height={block.image.height}
              unoptimized={block.image.src.endsWith(".svg")}
              className={styles.stepsDiagram}
            />
          )}
        </div>
        <ol className={styles.steps}>
          {block.items.map((item, i) => (
            <li key={item.title}>
              {item.image && (
                <div className={styles.stepImage}>
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 760px) 100vw, 20vw"
                    className={item.image.tint === false ? undefined : "ember-photo"}
                    style={item.image.focus ? { objectPosition: item.image.focus } : undefined}
                  />
                  {item.image.illustrative && <Badge />}
                </div>
              )}
              <span className={styles.stepNum}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.href && (
                <Link href={item.href} className="underlink">
                  Learn more
                </Link>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function CardGrid({ block }: { block: CardGridBlock }) {
  return (
    <section className={`section ${styles.alt}`}>
      <div className="container">
        {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
        <h2>{block.heading}</h2>
        {block.intro && <p className={`lead ${styles.intro}`}>{block.intro}</p>}
        <div className={`${styles.cards} ${block.columns ? styles[`cols${block.columns}`] : ""}`}>
          {block.items.map((item) => {
            const inner = (
              <>
                {item.image && (
                  <div className={styles.cardImage}>
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                      className={item.image.tint === false ? undefined : "ember-photo"}
                      style={item.image.focus ? { objectPosition: item.image.focus } : undefined}
                    />
                    {item.image.illustrative && <Badge />}
                  </div>
                )}
                {item.tag && <span className={styles.cardTag}>{item.tag}</span>}
                <h3>{item.title}</h3>
                <p>{item.body}</p>
                {item.href && <span className={styles.cardMore} aria-hidden="true">+</span>}
              </>
            );
            return item.href ? (
              <Link key={item.title} href={item.href} className={styles.card}>
                {inner}
              </Link>
            ) : (
              <div key={item.title} className={styles.card}>
                {inner}
              </div>
            );
          })}
        </div>
        {block.link && (
          <Link href={block.link.href} className={`underlink ${styles.blockLink}`}>
            {block.link.label}
          </Link>
        )}
      </div>
    </section>
  );
}

function Proof({ block }: { block: ProofBlock }) {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.proof} data-placeholder={block.placeholder || undefined}>
          {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
          <p className={styles.metric}>{block.metric}</p>
          <p className={styles.proofLabel}>{block.label}</p>
          {block.quote && <blockquote className={styles.quote}>{block.quote}</blockquote>}
          {block.href && !block.placeholder && (
            <Link href={block.href} className="underlink">
              Read the story
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

function Engagement({ block }: { block: EngagementBlock }) {
  return (
    <section className={`section ${styles.alt}`}>
      <div className="container">
        <h2>{block.heading}</h2>
        <dl className={styles.engagement}>
          {block.items.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Faq({ block }: { block: FaqBlock }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: block.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
  return (
    <section className="section">
      <div className={`container ${styles.split}`}>
        <h2>{block.heading}</h2>
        <div className={styles.faq}>
          {block.items.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </section>
  );
}

function CtaBand({ block }: { block: CtaBandBlock }) {
  return (
    <section className={`section ${styles.ctaBand} ${block.background ? styles.ctaTextured : ""}`}>
      {block.background && (
        <div className={styles.ctaTexture} aria-hidden="true">
          <Image
            src={block.background.src}
            alt=""
            fill
            sizes="100vw"
            style={block.background.focus ? { objectPosition: block.background.focus } : undefined}
          />
        </div>
      )}
      <div className={`container ${block.image ? styles.ctaSplit : ""}`}>
        <div>
          {block.eyebrow && <span className="eyebrow">{block.eyebrow}</span>}
          <h2>{block.heading}</h2>
          <Link href={block.cta.href} className="button">
            {block.cta.label}
          </Link>
        </div>
        {block.image && (
          <Image
            src={block.image.src}
            alt={block.image.alt}
            width={block.image.width}
            height={block.image.height}
            unoptimized={block.image.src.endsWith(".svg")}
            className={styles.ctaImage}
          />
        )}
      </div>
    </section>
  );
}

function ImageBand({ block }: { block: ImageBandBlock }) {
  const img = block.image;
  return (
    <figure className={styles.imageBand}>
      <div className={styles.imageBandPic}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes="100vw"
          className={img.tint === false ? undefined : "ember-photo"}
          style={img.focus ? { objectPosition: img.focus } : undefined}
        />
        {img.illustrative && <Badge />}
        {img.caption && <figcaption>{img.caption}</figcaption>}
      </div>
    </figure>
  );
}

export function Blocks({ blocks, site }: { blocks: Block[]; site: string }) {
  return (
    <>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "outline":
            return <Outline key={i} block={block} />;
          case "story":
            return <Story key={i} block={block} />;
          case "prose":
            return <Prose key={i} block={block} />;
          case "people":
            return <People key={i} block={block} />;
          case "offices":
            return <Offices key={i} block={block} />;
          case "hero":
            return <Hero key={i} block={block} />;
          case "logos":
            return <Logos key={i} block={block} />;
          case "symptoms":
            return <Symptoms key={i} block={block} />;
          case "steps":
            return <Steps key={i} block={block} />;
          case "cardGrid":
            return <CardGrid key={i} block={block} />;
          case "proof":
            return <Proof key={i} block={block} />;
          case "engagement":
            return <Engagement key={i} block={block} />;
          case "faq":
            return <Faq key={i} block={block} />;
          case "ctaBand":
            return <CtaBand key={i} block={block} />;
          case "imageBand":
            return <ImageBand key={i} block={block} />;
          case "leadForm":
            return <LeadForm key={i} block={block} site={site} />;
          default: {
            const unknown: never = block;
            throw new Error(`Unknown block type: ${JSON.stringify(unknown)}`);
          }
        }
      })}
    </>
  );
}
