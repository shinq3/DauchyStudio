import { useEffect, useRef, useState, type CSSProperties } from "react";
import { RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import voices from "@/assets/studio/voices.webp";
import salesman from "@/assets/studio/salesman.webp";
import "./StoryDialogue.css";

function Speaker({ field }: { field: boolean }) {
  // Each half of the illustration has its own mouth position and tilt.
  return (
    <svg className="story-speaker" aria-hidden="true" viewBox={field ? "0 0 887 887" : "887 0 887 887"}>
      <image href={voices} width="1774" height="887" />
      <g transform={field ? "translate(529 452) rotate(-12)" : "translate(1308 462) rotate(14) scale(.8 1)"}>
        <g className="story-lips">
          <path fill="white" d="M-57 -4H57V41H-57Z"/>
          <path fill="#191715" d="M-50 0Q-28 -11 49 0Q44 31 5 35Q-32 35 -50 0Z"/>
          <path fill="#fffefa" d="M-34 1Q1 -3 37 2L31 9L-28 8Z"/>
          <path fill="#e68b6c" d="M-21 24Q1 11 24 25Q2 34 -21 24Z"/>
        </g>
      </g>
      <g transform={field ? "translate(680 330)" : "translate(1140 330) scale(-1 1)"}>
        <path className="story-emphasis" stroke="#f4511b" strokeWidth="17" strokeLinecap="round" d="M23 -26L73 -84M40 27L127 12M35 78L96 104"/>
      </g>
    </svg>
  );
}

function Speech({ text, locale }: { text: string; locale: string }) {
  // Keep the whole line laid out while words appear, including Japanese punctuation.
  const line = text.replace(/^[「“]|[」”]$/g, "");
  const words = typeof Intl.Segmenter === "function"
    ? Array.from(new Intl.Segmenter(locale, { granularity: "word" }).segment(line), s => s.segment)
    : Array.from(line);
  const pauseAfter = words.map(word => word.includes("…")).lastIndexOf(true);
  const timing = (i: number) => {
    const delay = pauseAfter >= 0 && i > pauseAfter ? 220 : 0;
    return Math.round((pauseAfter >= 0 ? 1530 : 1750) * i / words.length + delay);
  };
  return (
    <blockquote className="story-bubble">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => {
          const pause = i === pauseAfter || word === "、";
          return (
            <span className={pause ? "story-word story-pause" : "story-word"}
              key={i} style={{ "--at": `${timing(i)}ms` } as CSSProperties}>
              {word}
            </span>
          );
        })}
      </span>
    </blockquote>
  );
}

function useStoryPlayback(threshold = .5) {
  const [round, setRound] = useState(0);
  const dialogue = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = dialogue.current;
    if (!scene || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        // A landscape phone may only be able to show part of the scene.
        const shortScreen = entry.boundingClientRect.height > (entry.rootBounds?.height ?? window.innerHeight);
        if (!entry.isIntersecting || document.hidden) {
          setRound(0);
        } else if (entry.intersectionRatio >= (shortScreen ? .25 : threshold)) {
          setRound(current => current || 1);
        }
      }
    }, { threshold: [0, .25, threshold], rootMargin: "-66px 0px 0px" });
    const watch = () => {
      observer.disconnect();
      if (document.hidden) setRound(0);
      else observer.observe(scene);
    };
    watch();
    document.addEventListener("visibilitychange", watch);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", watch);
    };
  }, [threshold]);

  const waiting = round === 0 && "IntersectionObserver" in window;
  return { dialogue, round, waiting, replay: () => setRound(n => n + 1) };
}

function Replay({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation("home");
  return (
    <button type="button" className="story-replay" title={t("replayDialogue")} aria-label={t("replayDialogue")} onClick={onClick}>
      <RotateCcw size={18} />
    </button>
  );
}

function TimeRewind() {
  return (
    <div className="story-rewind" aria-hidden="true">
      <svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M35 13C48 12 59 22 59 36S49 59 36 59C22 59 12 49 13 35S23 14 35 13Z"/>
        <path d="M36 17v3m19 16h-3M36 55v-3m-19-16h3"/>
        <g className="rewind-hands">
          <path d="M36 22v14l9 5" strokeWidth="3.4"/>
          <circle cx="36" cy="36" r="2" fill="currentColor"/>
        </g>
        <g stroke="var(--studio-orange)" strokeWidth="3.6">
          <path d="M51 62C73 50 71 18 48 8C33 2 17 8 9 22"/>
          <path d="M8 11 8 24 21 21"/>
        </g>
      </svg>
    </div>
  );
}

function Salesman() {
  const { t } = useTranslation("home");
  return (
    <svg className="story-speaker" role="img" aria-label={t("salesman")} viewBox="0 0 1536 1024">
      <image href={salesman} width="1536" height="1024"/>
      <g transform="translate(1051 333) rotate(-14)">
        <g className="story-lips">
          <path fill="#181613" d="M-78 -2Q-62 6 0 0Q60 -3 76 1Q42 54 -12 48Q-49 46 -78 -2Z"/>
          <path fill="white" d="M-63 4Q-26 8 61 2L47 15Q-16 21 -50 15Z"/>
          <path fill="#e68b6c" d="M-34 37Q-11 22 26 36Q-9 52 -34 37Z"/>
        </g>
      </g>
      <path className="story-emphasis" stroke="#f4511b" strokeWidth="19" strokeLinecap="round" d="M1220 231l65 -95M1245 285l127 -30M1247 350l97 33"/>
    </svg>
  );
}

export default function StoryDialogue() {
  const { t, i18n } = useTranslation("home");
  const { dialogue, round, waiting, replay } = useStoryPlayback(.35);
  return (
    <div className="story-dialogue" data-waiting={waiting}>
      <div className="story-memory">
        <p className="studio-label">Our story</p>
        <h2>{t("storyTitle")}</h2>
        <Replay onClick={replay}/>
      </div>
      <div ref={dialogue}>
        <div key={round} className={round ? "story-cast story-speaking" : "story-cast"}>
          {t("present").split("\n").map((text, i) => (
            <article key={i} className="story-line">
              <h3>{t("now")}　{t(i === 0 ? "fieldRole" : "proposalRole")}</h3>
              {i === 1 && <span aria-hidden="true" className="story-intertitle">{t("proposalRole")}</span>}
              <Speech text={text} locale={i18n.language}/>
              <figure><Speaker field={i === 0}/></figure>
            </article>
          ))}
          <TimeRewind />
          <article className="story-line story-flashback" id="flashback">
            <h3>{t("memory")}<span>{t("memoryPause")}</span></h3>
            <span aria-hidden="true" className="story-intertitle">{t("memory")}{t("memoryPause")}</span>
            <Speech text={t("past")} locale={i18n.language}/>
            <figure><Salesman /></figure>
          </article>
        </div>
      </div>
    </div>
  );
}
