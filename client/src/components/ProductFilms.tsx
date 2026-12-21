import { useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, X, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import intro from "@/assets/studio/movies/intro.webp";
import sharedWork from "@/assets/studio/movies/shared-work.webp";
import workReport from "@/assets/studio/movies/work-report.webp";
import short1 from "@/assets/studio/movies/short-1.jpg";
import short2 from "@/assets/studio/movies/short-2.jpg";
import short3 from "@/assets/studio/movies/short-3.jpg";
import short4 from "@/assets/studio/movies/short-4.jpg";
import short5 from "@/assets/studio/movies/short-5.jpg";
import short6 from "@/assets/studio/movies/short-6.jpg";
import productIcon from "@/assets/products/aigen-one.webp";
import "./ProductFilms.css";

const featuredId = "5xBz3kFdmFw";
const shorts = [
  { id: "w4Nsak-qOEk", poster: sharedWork },
  { id: "RYaz15RtTDY", poster: workReport },
  { id: "FRvYDCeY4sc", poster: short1 },
  { id: "crTaPI7aDSs", poster: short2 },
  { id: "s6rt-ZhfYBo", poster: short3 },
  { id: "NF4y8nVA6Cs", poster: short4 },
  { id: "oB5WKp0E4jw", poster: short5 },
  { id: "VPtGVQ6d1FM", poster: short6 },
];
const demoId = "QnKgrSrNcmo";

export default function ProductFilms() {
  const { t } = useTranslation(["home", "products"]);
  const [track, carousel] = useEmblaCarousel({
    align: "start", loop: true, breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const featured = { id: featuredId, title: t("movies.featured"), poster: intro, short: false };
  const films = [
    ...shorts.map((film, i) => ({ ...film, title: t(`movies.titles.${i}`), short: true })),
    { id: demoId, title: t("movies.main"), poster: `https://i.ytimg.com/vi/${demoId}/hqdefault.jpg`, short: false },
  ];
  const movie = playing === featuredId ? featured : films.find(film => film.id === playing);

  useEffect(() => {
    if (!carousel || !expanded) return;
    carousel.reInit();
    const sync = () => setActive(carousel.selectedScrollSnap());
    carousel.on("select", sync);
    return () => { carousel.off("select", sync); };
  }, [carousel, expanded]);

  function open(id: string) {
    setPlaying(id);
    dialog.current?.showModal();
  }

  return (
    <section id="movies" className="studio-tint" aria-labelledby="film-title">
      <div className="studio-wrap studio-section studio-films">
        <div className="film-intro">
          <div>
            <button type="button" className="film-poster" onClick={() => open(featured.id)}
              aria-label={`${featured.title} — ${t("movies.play")}`} aria-haspopup="dialog">
              <img src={featured.poster} alt="" loading="lazy" />
              <span><Play fill="currentColor" aria-hidden="true"/></span>
            </button>
            <div className="film-caption">
              <strong>{featured.title}</strong>
              <a href={`https://youtu.be/${featured.id}`} target="_blank" rel="noreferrer">
                {t("movies.youtube")} <ArrowUpRight size={16}/>
              </a>
            </div>
          </div>
          <div>
            <p className="studio-label">AI at work</p>
            <h2 id="film-title">{t("movieTitle")}</h2>
            {films.slice(0, 4).map((film, i) => (
              <button key={film.id} className="film-row" type="button" aria-haspopup="dialog" onClick={() => open(film.id)}>
                <span>0{i + 1}</span>{film.title}<Play size={16} fill="currentColor" aria-hidden="true"/>
              </button>
            ))}
            <button className="studio-textlink film-toggle" type="button" aria-expanded={expanded}
              aria-controls="all-films" onClick={() => setExpanded(value => !value)}>
              {t(expanded ? "hideFilms" : "browseFilms")} <Plus size={18}/>
            </button>
          </div>
        </div>
        <div className="film-library" id="all-films" hidden={!expanded} role="region"
          aria-roledescription={t("movies.carousel")} aria-labelledby="films-title">
          <div className="film-header">
            <h3 id="films-title">{t("movies.title")}</h3>
            <div className="film-arrows">
              <button type="button" aria-label={t("movies.previous")} onClick={() => carousel?.scrollPrev()}><ArrowLeft size={20}/></button>
              <button type="button" aria-label={t("movies.next")} onClick={() => carousel?.scrollNext()}><ArrowRight size={20}/></button>
            </div>
          </div>
          <div className="film-viewport" ref={track}>
            <div className="film-strip">
              {films.map((film, i) => (
                <button key={film.id} type="button" className="film-card" onClick={() => open(film.id)}
                  aria-label={`${film.title} — ${t("movies.play")}`} aria-haspopup="dialog">
                  <span className="film-poster">
                    <img src={film.poster} alt="" loading="lazy" className={film.short ? undefined : "film-demo"}
                      onError={film.short ? undefined : e => { e.currentTarget.src = productIcon; }} />
                    <span><Play size={17} fill="currentColor" aria-hidden="true"/></span>
                  </span>
                  <small>{film.short ? `SHORT FILM ${String(i+1).padStart(2, "0")}` : "PRODUCT FILM"}</small>
                  <strong>{film.title}</strong>
                </button>
              ))}
            </div>
          </div>
          <div className="film-index">
            {films.map((film, i) => (
              <button key={film.id} type="button" aria-label={film.title} aria-current={i === active}
                onClick={() => carousel?.scrollTo(i)} />
            ))}
            <span aria-live="polite">{active + 1} / {films.length}</span>
          </div>
        </div>
      </div>
      <dialog ref={dialog} className="film-dialog" aria-labelledby="player-title"
        onClose={() => setPlaying(null)}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        {movie && <>
          <div className="film-bar">
            <strong id="player-title">{movie.title}</strong>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={t("movies.stop")}><X/></button>
          </div>
          <iframe className={movie.short ? "film-vertical" : undefined}
            src={`https://www.youtube-nocookie.com/embed/${movie.id}?autoplay=1&rel=0&playsinline=1`}
            title={movie.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          <a href={`https://youtu.be/${movie.id}`} target="_blank" rel="noreferrer">
            {t("movies.youtube")} <ArrowUpRight size={16}/>
          </a>
        </>}
      </dialog>
    </section>
  );
}
