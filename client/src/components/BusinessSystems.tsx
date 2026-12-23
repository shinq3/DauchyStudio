import { useTranslation } from "react-i18next";
import { ArrowUpRight, Database, GitFork, UserRoundCheck, UsersRound } from "lucide-react";
import { aigenOneUrl } from "@/lib/products";
import desk from "@/assets/studio/desk.webp";
import aigen from "@/assets/products/aigen-one.webp";
import "./BusinessSystems.css";

const questions = [
  { key: "users", Icon: UsersRound },
  { key: "logic", Icon: GitFork },
  { key: "data", Icon: Database },
  { key: "owner", Icon: UserRoundCheck },
];

function LegacyDesk() {
  return (
    <div className="legacy-desk" aria-hidden="true">
      <img src={desk} width="1536" height="1024" alt="" loading="lazy" />
      <svg viewBox="0 0 1536 1024" fill="none" strokeLinecap="round" strokeWidth="10">
        <g transform="translate(556 313) rotate(-1)">
          <path stroke="#232320" d="M0 0h55m21 0h38M19 31h49m24 0h62M19 62h29m20 0h60M38 93h50m21 0h51M19 124h75M0 155h43"/>
          <path stroke="#f4511b" d="M136 0h25M38 93h50M66 155h22"/>
        </g>
      </svg>
    </div>
  );
}

export default function BusinessSystems() {
  const { t } = useTranslation("home");
  return (
    <>
      <section id="workflow" className="studio-migration" aria-labelledby="migration-title">
        <div className="studio-wrap studio-section systems-layout migration">
          <div className="systems-copy">
            <p className="studio-label">System migration</p>
            <h2 id="migration-title">{t("migration.title")}</h2>
            <p>{t("migration.past")}</p>
            <p>{t("migration.process")}</p>
            <h3>{t("migration.conclusion")}</h3>
          </div>
          <LegacyDesk />
        </div>
      </section>
      <section id="internal-apps" className="studio-apps" aria-labelledby="apps-title">
        <div className="studio-wrap studio-section">
          <div className="systems-layout">
            <div className="systems-copy">
              <p className="studio-label">Internal apps</p>
              <h2 id="apps-title">{t("internalApps.title")}</h2>
              <p>{t("internalApps.intro")}</p>
              <p>{t("internalApps.example")}</p>
            </div>
            <ul className="app-questions">
              {questions.map(({ key, Icon }) => (
                <li key={key}>
                  <Icon size={26} strokeWidth={1.7} aria-hidden="true" />
                  <span>{t(`internalApps.${key}`)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="app-solution">
            <img src={aigen} width="72" height="72" alt="" loading="lazy" />
            <div>
              <h3>{t("internalApps.conclusion")}</h3>
              <p>{t("internalApps.solution")}</p>
            </div>
            <a className="studio-textlink" href={aigenOneUrl}>
              {t("internalApps.link")} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
