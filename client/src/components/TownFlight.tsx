import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pause, Play } from "lucide-react";
import town from "@/assets/studio/town-loop.webp";
import TownStreet from "./TownStreet";

// Coordinates follow the ink line in town-loop.webp, from the truck to the crane.
const route = `M-90 1040 L5 952 C 132 831 214 945 346 920 L531 894
  C 702 846 651 726 508 718
  C 254 702 132 472 343 417
  C 417 397 493 422 530 314
  C 554 245 635 221 728 230
  C 818 239 885 224 885 178
  C 885 135 775 149 787 174
  C 802 206 969 193 1045 203
  C 1180 206 1285 151 1362 127
  C 1428 105 1392 72 1460 43 L1610 -21`;
const duration = 16000;

export default function TownFlight() {
  const { t } = useTranslation("home");
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [visible, setVisible] = useState(false);
  const [time, setTime] = useState(0);
  const elapsed = useRef(0);
  const path = useRef<SVGPathElement>(null);
  const plane = useRef<SVGGElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onPreference = () => setPaused(reduced.matches);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(scene.current!);
    reduced.addEventListener("change", onPreference);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", onPreference);
    };
  }, []);

  useEffect(() => {
    const trail = path.current;
    const flyer = plane.current;
    if (!ready || !trail || !flyer || !visible || paused) return;
    const length = trail.getTotalLength();
    let frame = 0;
    let last: number | undefined;

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (last !== undefined && now - last < 1000 / 30 - 1) return;
      // Discard long gaps when the tab is in the background.
      elapsed.current = (elapsed.current + Math.min(100, now - (last ?? now))) % duration;
      last = now;
      const cycle = elapsed.current / duration;
      setTime(cycle);

      // Two flights per street loop. Both ends of the path are off canvas.
      const t = (cycle * 2 + .92) % 1;
      const distance = length * (t - .38 * Math.sin(2 * Math.PI * t) / (2 * Math.PI));
      const here = trail.getPointAtLength(distance);
      const ahead = trail.getPointAtLength(Math.min(length, distance + 20));
      const behind = trail.getPointAtLength(Math.max(0, distance - 20));
      const heading = Math.atan2(ahead.y - behind.y, ahead.x - behind.x);
      const turn = (here.x - behind.x) * (ahead.y - here.y) - (here.y - behind.y) * (ahead.x - here.x);
      const bank = Math.max(0.46, 1 - Math.abs(turn) / 560);
      const size = 1 + 0.26 * Math.sin(t * Math.PI);
      flyer.setAttribute("transform", `translate(${here.x} ${here.y}) rotate(${heading * 180 / Math.PI}) scale(${size} ${size * bank})`);
      trail.setAttribute("stroke-dashoffset", String(300 - distance));
      trail.style.opacity = String(Math.min(1, (1 - t) * 13));
    };

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [ready, visible, paused]);

  const action = t(paused ? "play" : "pause");
  return (
    <div className="studio-town">
      <div className="town-art" ref={scene} aria-hidden="true">
        <div className="town-stage" style={{visibility: ready ? "visible" : "hidden"}}>
          <img width="1536" height="1024" src={town} alt="" onLoad={() => setReady(true)} />
          <svg viewBox="0 0 1536 1024" fill="none" strokeLinejoin="round">
            <TownStreet time={time} />
          </svg>
        </div>
        <svg className="town-flight" viewBox="0 0 1536 1024" fill="none" strokeLinejoin="round">
          {/* The flying plane replaces the one printed in the corner of the illustration. */}
          <path fill="white" d="M1408 12H1520V82H1434L1408 58Z" />
          <path ref={path} d={route} stroke="#ff541a" strokeWidth="5" strokeLinecap="round" strokeDasharray="300 4000" strokeDashoffset="300"/>
          <g ref={plane} transform="translate(1460 43) rotate(-23)" stroke="#f4511b" strokeWidth="4" fill="white">
            <path d="M-35 -25L51 0L-6 27L-23 -4Z"/>
            <path fill="#ff631a" strokeWidth="2" d="M-23 -4L51 0L-16 4L-30 13Z"/>
            <path stroke="#c8440a" strokeWidth="1.5" fill="#c8440a" d="M-30 13L-16 4L-13 10Z"/>
          </g>
        </svg>
      </div>
      <button type="button" className="town-toggle" onClick={() => setPaused(value => !value)}
        aria-label={action} title={action}>
        {paused ? <Play size={17} /> : <Pause size={17} />}
      </button>
    </div>
  );
}
