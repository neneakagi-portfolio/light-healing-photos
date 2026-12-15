import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { T } from "@/components/LanguageProvider";
import { news } from "@/data/news";
import hero from "@/assets/nene-hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "朱樹音々（Nene Akagi）｜写真家・研究者｜心象写真" },
      { name: "description", content: "写真家・研究者 朱樹音々（Nene Akagi）の公式サイト。光と影を通して人間の多面性と生き様を描き、写真芸術と心理学を融合した「心象写真」の研究を通して、自己理解と自己対話の可能性を探求しています。" },
      { property: "og:title", content: "朱樹音々（Nene Akagi）｜写真家・研究者｜心象写真" },
      { property: "og:description", content: "写真家・研究者 朱樹音々（Nene Akagi）の公式サイト。光と影を通して人間の多面性と生き様を描き、写真芸術と心理学を融合した「心象写真」の研究を通して、自己理解と自己対話の可能性を探求しています。" },
      { property: "og:url", content: "https://neneakagi.com/" },
      { property: "og:image", content: `https://neneakagi.com${hero}` },
      { property: "og:image:alt", content: "Nene Akagi — portrait" },
      { name: "twitter:image", content: `https://neneakagi.com${hero}` },
    ],
    links: [{ rel: "canonical", href: "https://neneakagi.com/" }],
  }),
  component: () => <SiteLayout><Home /></SiteLayout>,
});

function Home() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-5rem)] grid md:grid-cols-12">
        <div className="md:col-span-7 relative order-2 md:order-1 flex items-center px-6 sm:px-10 lg:px-20 py-20 md:py-0">
          <div className="max-w-xl">
            <p className="font-sans text-[11px] text-ember reveal">PHOTOGRAPHER ・ RESEARCHER</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.1] mt-8 reveal reveal-2">
              <T
                ja={<>心の景色を、<br/><span className="italic font-light">一枚の光へ。</span></>}
                en={<>The inner<br/><span className="italic font-light">landscape, in light.</span></>}
              />
            </h1>
            <div className="hairline w-12 my-10 reveal reveal-3" />
            <p className="font-jp text-[15px] leading-loose text-foreground/75 max-w-md reveal reveal-3 space-y-4">
              <T
                ja={
                  <>
                    <span className="block">写真家・研究者　朱樹音々（Nene Akagi）</span>
                    <span className="block mt-4">光と影を通して、人間の多面性と生き様を描く。</span>
                    <span className="block mt-4">言葉になる前の感情、記憶、無意識。<br/>人の内側にある、まだ輪郭を持たない景色を、写真という表現を通して可視化しています。</span>
                    <span className="block mt-4">写真芸術と心理学を融合した<span className="text-foreground">「心象写真」</span>の研究を通して、自己理解と自己対話の可能性を探求しています。</span>
                  </>
                }
                en={
                  <>
                    <span className="block">Through light and shadow, Nene Akagi portrays the many facets of who we are and how we live.</span>
                    <span className="block mt-4">Emotions, memories, the unconscious.<br/>Her photographs give shape to the landscapes within us before we can put them into words.</span>
                    <span className="block mt-4">Her research into <span className="text-foreground">Shinshō Shashin</span> brings photographic art and psychology together to explore self-understanding and inner dialogue.</span>
                  </>
                }
              />
            </p>
            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 reveal reveal-4">
              <Link to="/project" className="group inline-flex items-center gap-3 border-b border-foreground pb-1 font-sans text-[11px]">
                VIEW SERVICES
                <span className="transition-transform duration-500 group-hover:translate-x-2">→</span>
              </Link>
              <Link to="/contact" className="font-sans text-[11px] text-muted-foreground hover:text-ember transition-colors">
                CONTACT
              </Link>
            </div>
          </div>
          <div className="hidden xl:block absolute left-6 bottom-12 vrl font-sans text-[10px] text-muted-foreground">
            NENE AKAGI ・ 朱樹音々 ・ TOKYO / KYOTO
          </div>
        </div>
        <div className="md:col-span-5 relative order-1 md:order-2 min-h-[55vh] md:min-h-full bg-sumi">
          <img
            src={hero}
            alt="写真家・研究者 朱樹音々（Nene Akagi）のポートレート / Portrait of photographer and researcher Nene Akagi"
            width={1280}
            height={1600}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover fade-in"
          />
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-32 text-center">
        <div className="hairline w-16 mx-auto mb-12" />
        <blockquote className="font-display italic text-2xl md:text-3xl leading-relaxed text-foreground/85">
          <T
            ja={<>「写真は、外を写すと同時に<br className="hidden sm:inline"/>内側の沈黙を映し出す。」</>}
            en={<>“A photograph captures the world,<br className="hidden sm:inline"/>and the silence within us.”</>}
          />
        </blockquote>
        <p className="font-sans text-[10px] text-muted-foreground mt-10">— NENE AKAGI</p>
      </section>

      {news.length > 0 && (
        <section className="max-w-3xl mx-auto px-6 lg:px-12 pt-28 md:pt-32">
          <div className="flex items-baseline justify-between mb-12">
            <div>
              <p className="font-sans text-[11px] text-ember tracking-[0.3em]">NEWS</p>
              <h2 className="font-display text-2xl md:text-3xl mt-3">
                <T ja={<>お知らせ</>} en={<>News</>} />
              </h2>
            </div>
            <Link to="/news" className="font-sans text-[11px] text-muted-foreground hover:text-ember transition-colors">
              <T ja="すべて見る →" en="VIEW ALL →" />
            </Link>
          </div>
          <ol className="divide-y divide-border/60 border-t border-border/60">
            {news.slice(0, 3).map((n, i) => (
              <li key={i} className="py-6 grid md:grid-cols-12 gap-3 md:gap-6">
                <time className="md:col-span-3 font-sans text-[11px] tracking-[0.2em] text-muted-foreground">
                  {n.date}
                </time>
                <div className="md:col-span-9">
                  <Link to="/news" className="font-jp text-[14px] leading-relaxed text-foreground/85 hover:text-ember transition-colors">
                    <T ja={n.title.ja} en={n.title.en} />
                  </Link>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
