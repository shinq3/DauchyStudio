import { useTranslation } from "react-i18next";
import StudioTitle from "@/components/StudioTitle";
import { ContactBand } from "./Home";
import uchida from "@assets/shin_s_1759098530802.png";
import ito from "@assets/michael_ito_gaijin_1759376666630.png";
import kaneko from "@assets/generated_images/John_Kaneko_portrait_illustration_92d03ae4.png";

export default function About() {
  const { t, i18n } = useTranslation("about");
  return (
    <div className="studio" lang={i18n.language}>
      <StudioTitle label="About us" title={t("hero.title")} intro={t("home:about")} />
      <section className="studio-wrap studio-section">
        <p className="studio-label">Selected work</p>
        <h2>{t("home:work")}</h2>
        <div className="studio-columns">
          {["healthcare", "business", "culture"].map(group => {
            const key = "home:sections.achievements.categories." + group;
            const systems = t(key + ".systems", {returnObjects:true}) as string[];
            return (
              <div key={group}>
                <h3>{t(key + ".title")}</h3>
                <ul>{systems.map(system => <li key={system}>{system}</li>)}</ul>
              </div>
            );
          })}
        </div>
      </section>
      <section className="studio-tint">
        <div className="studio-wrap studio-section">
          <p className="studio-label">Team</p>
          <h2>{t("team.title")}</h2>
          <div className="studio-columns">
            {[uchida, ito, kaneko].map((image, i) => (
              <div key={image}>
                <img width={110} height={110} src={image} alt="" />
                <h3>{t(`team.members.${i}.name`)}</h3>
                <strong>{t(`team.members.${i}.role`)}</strong>
                <p>{t(`team.members.${i}.description`)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
