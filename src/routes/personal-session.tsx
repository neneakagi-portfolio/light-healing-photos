import type { ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { LanguageScope, T, useLang } from "@/components/LanguageProvider";
import artwork from "@/assets/personal-session.jpg";
import sessionCss from "@/styles/personal-session.css?url";

const title = "心象写真 個人セッション｜朱樹音々";
const description = "写真家・研究者 朱樹音々による心象写真の個人セッション。写真を通して自己理解を深め、自分自身の価値観に基づく選択と自律を目指す6ヶ月間のプログラム。";
const canonical = "https://neneakagi.com/personal-session";
const imageUrl = new URL(artwork, canonical).href;
const alt = {
  ja: "水滴をのせた青緑の葉に、透き通る布の織り目が重なる朱樹音々の写真作品",
  en: "Water droplets on blue-green leaves layered with the weave of translucent fabric, by Nene Akagi",
};
// Keep booking disabled until the artist confirms the public MOSH trial page.
const trialUrl: string | null = null;

export const Route = createFileRoute("/personal-session")({
  validateSearch: (search: Record<string, unknown>): { lang?: "ja" | "en" } =>
    search.lang === "ja" || search.lang === "en" ? { lang: search.lang } : {},
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonical },
      { property: "og:image", content: imageUrl },
      { property: "og:image:alt", content: alt.ja },
      { property: "og:image:width", content: "1108" },
      { property: "og:image:height", content: "1477" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: alt.ja },
    ],
    links: [
      { rel: "canonical", href: canonical },
      { rel: "stylesheet", href: sessionCss },
    ],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://neneakagi.com/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://neneakagi.com/project" },
          { "@type": "ListItem", position: 3, name: "心象写真 個人セッション", item: canonical },
        ],
      }),
    }],
  }),
  component: PersonalSession,
});

const processSteps = {
  ja: ["見る", "惹かれる", "撮る", "編集する", "鑑賞する", "言語化する", "気づく"],
  en: ["Look", "Feel drawn", "Photograph", "Edit", "View", "Put into words", "Notice"],
};

const months = {
  ja: [
    ["今の自分を知る", "内面の可視化"],
    ["「なぜ惹かれた？」を探る", "自己対話"],
    ["大切にしているもの", "価値観"],
    ["本当はどうしたい？", "本音・方向性"],
    ["選ぶ", "自己決定"],
    ["一人でやってみる", "自律"],
  ],
  en: [
    ["Get to know yourself as you are", "Seeing your inner world"],
    ["Explore what drew you in", "Inner dialogue"],
    ["Explore what matters to you", "Values"],
    ["What do you really want?", "Desires and direction"],
    ["Make a choice", "Self-determination"],
    ["Try it on your own", "Autonomy"],
  ],
};

const questions = {
  ja: [
    ["写真の経験がなくても参加できますか？", "はい。専門的な撮影技術や経験は必要ありません。"],
    ["専門的なカメラは必要ですか？", "いいえ。普段お使いのスマートフォンで参加できます。"],
    ["写真から心理状態を分析するのですか？", "写真を通してご自身の感情や考えを探求します。作品の意味を決めるのは撮影者本人です。心理状態の診断を行うものではありません。"],
    ["トライアル後は必ず本セッションに申し込む必要がありますか？", "いいえ。トライアルを体験したうえで、ご自身で参加をご判断いただけます。"],
  ],
  en: [
    ["Can I take part without any photography experience?", "Yes. You don’t need any special photography skills or experience."],
    ["Do I need a professional camera?", "No. You can use your everyday smartphone."],
    ["Will you analyze my psychological state from my photographs?", "You explore your own feelings and thoughts through your photographs. As the photographer, you decide what the images mean. The sessions do not provide a psychological diagnosis."],
    ["Do I have to join the full program after the trial?", "No. After the trial, you can decide for yourself whether to continue."],
  ],
};

function Heading({ ja, en, label }: { ja: ReactNode; en: ReactNode; label: string }) {
  const { lang } = useLang();
  return (
    <div className="ps-heading">
      <h2>{lang === "ja" ? ja : en}</h2>
      {lang === "ja" && <span lang="en">{label}</span>}
    </div>
  );
}

function Hero() {
  const { lang } = useLang();
  return (
    <header className="ps-hero">
      <img src={artwork} alt={alt[lang]} width={1108} height={1477} fetchPriority="high" />
      <div className="ps-wrap">
        <div className="ps-intro">
          <h1><T ja={<span><span translate="no">心象写真</span> 個人セッション</span>} en={<><span lang="ja" translate="no">心象写真</span> Personal Session</>} /></h1>
          <p className="ps-lead">
            <T ja={<>気づきから、選択へ。<br />選択から、新しい人生へ。</>}
               en={<>From awareness to choice.<br />From choice to a new life.</>} />
          </p>
          <p className="ps-sub"><T ja="自己理解を、人生を歩む力に。" en="Let self-understanding guide your way through life." /></p>
          <p><T ja={<>周囲の期待や責任の中で、<br />いつしか見失っていた自分の本心。</>}
                en="Amid responsibilities and the expectations of others, you may have lost sight of what you truly want." /></p>
          <p><T ja={<>写真を通して自分自身と対話し、<br />本当に望む生き方を見つめ直す。</>}
                en="Through your photographs, start a conversation with yourself and reflect on the life you want to lead." /></p>
          <a className="ps-action" href="#full-program">
            <T ja="本セッションの詳細を見る" en="View the full program" /><span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </header>
  );
}

function Process() {
  const { lang } = useLang();
  return (
    <section className="ps-process">
      <Heading ja={<><span translate="no">心象写真</span>の<span>7つのプロセス</span></>} en={<>The seven steps of <span lang="ja" translate="no">心象写真</span></>} label="PROCESS" />
      <ol>
        {processSteps[lang].map((step, i) => (
          <li key={step}>
            <span className="ps-num">{String(i + 1).padStart(2, "0")}</span>{step}
            {i === 2 && <small><T ja="（約2分）" en="(about 2 min)" /></small>}
          </li>
        ))}
      </ol>
      <div className="ps-caption">
        <p><T ja={<>撮影と編集はご自身で行います。<span>特別な撮影技術は必要ありません。</span></>}
              en="You take and edit the photographs yourself. No special photography skills are needed." /></p>
        <Link to="/about"><T ja={<><span translate="no">心象写真</span>について詳しく知る</>} en={<>Learn more about <span lang="ja" translate="no">心象写真</span></>} /> <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}

function Cycle() {
  const { lang } = useLang();
  const ja = lang === "ja";
  const steps = ja ? ["気づく", "考える", "選ぶ", "行動する", "振り返る"] : ["Notice", "Think", "Choose", "Act", "Reflect"];
  const name = ja ? "自律" : "Autonomy";
  const meaning = ja ? ["自分の人生を", "自分で選ぶ"] : ["Choose your own", "path in life"];
  const summary = [name, meaning.join(ja ? "" : " "), [...steps, steps[0]].join(" → ")].join(ja ? "。" : ". ");
  return (
    <section className="ps-cycle" id="cycle">
      <Heading ja="自律の循環" en="The cycle of autonomy" label="CYCLE" />
      {/* Keep labels in the same translatable HTML as the body. Only the arrows are SVG. */}
      <div className="ps-diagram" role="img" aria-label={summary}>
        <svg viewBox="0 0 400 298" aria-hidden="true" focusable="false">
          <defs>
            <marker id="ps-arrow" markerWidth="9" markerHeight="9" refX="7" refY="4" orient="auto" markerUnits="userSpaceOnUse">
              <path d="M1 1 L7 4 L1 7" fill="none" stroke="currentColor" />
            </marker>
          </defs>
          <g stroke="currentColor" strokeWidth="1" fill="none" markerEnd="url(#ps-arrow)">
            <path d="M244 34 Q284 48 305 87" />
            <path d="M318 141 Q321 200 286 242" />
            <path d="M236 271 Q200 282 164 271" />
            <path d="M114 242 Q79 200 82 141" />
            <path d="M95 87 Q116 48 156 34" />
          </g>
        </svg>
        <div className="ps-cycle-steps">
          {steps.map((word) => <span key={word}>{word}</span>)}
        </div>
        <span className="ps-cycle-name">{name}</span>
        <span className="ps-cycle-meaning">{meaning[0]}{ja ? "" : " "}<br />{meaning[1]}</span>
      </div>
    </section>
  );
}

function Program() {
  const { lang } = useLang();
  return (
    <section className="ps-months">
      <Heading ja="6ヶ月のプログラム" en="The six-month program" label="PROGRAM" />
      <ol>
        {months[lang].map(([topic, focus], i) => (
          <li key={topic}>
            <span className="ps-num">{String(i + 1).padStart(2, "0")}</span>
            <span>{topic}</span>
            <small>{focus}</small>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Sessions() {
  return (
    <div className="ps-offers" id="full-program" tabIndex={-1}>
      <section className="ps-full">
        <Heading ja="本セッション" en="Full program" label="FULL PROGRAM" />
        <p className="ps-price">¥360,000</p>
        <ul>
          <li><T ja="6ヶ月間" en="Six months" /></li>
          <li><T ja="マンツーマンの個人セッション全6回" en="Six one-to-one sessions" /></li>
          <li><T ja="日常生活での写真と自己対話の実践" en="Photography and inner dialogue in everyday life" /></li>
          <li><T ja="修了後のオリジナル実践ガイド" en="An original practice guide after completion" /></li>
        </ul>
        <p className="ps-note"><T ja={<>本セッションへの参加には、<span>事前にトライアルセッションの</span><span>受講が必要です。</span></>}
          en="Please complete a trial session before joining the full program." /></p>
      </section>
      <section className="ps-trial">
        <Heading ja="トライアルセッション" en="Trial session" label="TRIAL" />
        <p className="ps-price"><span><T ja="90分" en="90 min" /> ／ </span>¥16,500</p>
        <p><T ja="マンツーマン" en="One-to-one" /></p>
        <p><T ja={<><span translate="no">心象写真</span>を実際に体験しながら、<span>現在の課題や目的を整理し、</span><span>継続プログラムへの参加を検討する。</span></>}
              en={<>Experience <span lang="ja" translate="no">心象写真</span>, clarify your current challenges and goals, and consider whether the full program is right for you.</>} /></p>
        <p className="ps-note"><T ja={<>トライアルのみの参加も可能です。<span>本セッションへの参加は任意です。</span></>}
              en="You may take the trial on its own. Joining the full program is optional." /></p>
      </section>
    </div>
  );
}

function Start() {
  const { lang } = useLang();
  const steps = lang === "ja" ? ["トライアル", "参加のご検討", "本セッション"] : ["Trial session", "Consider joining", "Full program"];
  return (
    <>
      <section className="ps-start">
        <Heading ja="ご利用の流れ" en="How to start" label="HOW TO START" />
        <ol>
          {steps.map((step, i) => (
            <li key={step}><span className="ps-num">{String(i + 1).padStart(2, "0")}</span>{step}</li>
          ))}
        </ol>
      </section>
      <details className="ps-faq">
        <summary><T ja="よくあるご質問" en="Frequently asked questions" /><span aria-hidden="true" /></summary>
        <dl>
          {questions[lang].map(([question, answer]) => (
            <div key={question}><dt>{question}</dt><dd>{answer}</dd></div>
          ))}
        </dl>
      </details>
    </>
  );
}

function Booking() {
  const label = <><T ja="トライアルセッションを予約する" en="Book a trial session" /><span aria-hidden="true">→</span></>;
  return (
    <section className="ps-booking">
      <h2><T ja={<>いつもの景色に、<br />まだ知らない自分を探す。</>}
             en={<>In the familiar, discover<br />a side of yourself you’ve yet to meet.</>} /></h2>
      {trialUrl ? (
        <a href={trialUrl} className="ps-action">{label}</a>
      ) : (
        <button disabled className="ps-action">{label}</button>
      )}
      <p><T ja="90分 ／ ¥16,500" en="90 min ／ ¥16,500" /></p>
    </section>
  );
}

function PersonalSession() {
  const site = useLang();
  const lang = Route.useSearch().lang ?? site.lang;
  const navigate = Route.useNavigate();

  function selectLanguage(next: typeof lang) {
    // The seven steps above the diagram take more rows in English on mobile.
    const cycle = document.getElementById("cycle")?.getBoundingClientRect();
    const keepCycle = !!cycle && cycle.top < window.innerHeight / 2 && cycle.bottom > 160;
    site.setLang(next);
    void navigate({
      search: (prev) => ({ ...prev, lang: next }),
      hash: (prev) => keepCycle ? "cycle" : prev,
      replace: true,
      resetScroll: keepCycle,
      hashScrollIntoView: keepCycle ? { behavior: "instant" } : false,
    });
  }

  return (
    <LanguageScope lang={lang} setLang={selectLanguage}>
      <SiteLayout>
        {/* A translator may have wrapped the previous language's text nodes. */}
        <article key={lang} className="ps-page" lang={lang}>
          <Hero />
          <div className="ps-wrap">
            <Process />
            <div className="ps-practice">
              <Cycle />
              <Program />
            </div>
            <Sessions />
            <Start />
            <Booking />
          </div>
        </article>
      </SiteLayout>
    </LanguageScope>
  );
}
