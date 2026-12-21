import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslation } from "react-i18next";
import choosing from "@/assets/studio/tools/choosing.webp";
import backlog from "@/assets/studio/tools/backlog.svg";
import calendar from "@/assets/studio/tools/calendar.svg";
import kintone from "@/assets/studio/tools/kintone.svg";
import claude from "@/assets/studio/tools/claude.svg";
import "./ToolOrbit.css";

export default function ToolOrbit() {
  const { t } = useTranslation("home");
  const orbit = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const element = orbit.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= .25);
    }, { threshold: .25 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const tools = [
    { name: "Backlog", logo: backlog },
    { name: t("calendar"), logo: calendar },
    { name: "Kintone", logo: kintone },
    { name: "Claude", logo: claude },
  ];
  const action = t(paused ? "playTools" : "pauseTools");

  return (
    <div ref={orbit} className="tool-orbit" data-running={visible && !paused}>
      <img className="tool-thinker" src={choosing} width="620" height="620" alt="" />
      <div className="tool-wheel">
        <svg viewBox="0 0 500 500" fill="none" aria-hidden="true">
          <circle cx="250" cy="250" r="170" stroke="currentColor" strokeDasharray="3 7" strokeWidth="1.5" strokeLinecap="round" />
          {[45, 135, 225, 315].map(angle => (
            <g key={angle} transform={`rotate(${angle} 250 250)`} stroke="var(--studio-orange)" strokeWidth="3" strokeLinecap="round">
              <path d="M225 82Q248 78 265 81M255 72L266 81L253 88" />
            </g>
          ))}
        </svg>
        <dl>
          {tools.map(({ name, logo }, index) => (
            <div key={logo} className="tool-choice">
              <dt>{t(`tasks.${index}`)}</dt>
              <dd>
                <img src={logo} alt={logo === calendar ? "" : name} />
                {logo === calendar && <span>{name}</span>}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <button className="orbit-toggle" type="button" title={action} aria-label={action} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </div>
  );
}
