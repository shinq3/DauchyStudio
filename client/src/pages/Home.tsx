import { useEffect } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Send } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import { linkTo, useLocale } from "@/lib/i18n-utils";
import { useProducts } from "@/lib/products";
import ProductFilms from "@/components/ProductFilms";
import StoryDialogue from "@/components/StoryDialogue";
import ToolOrbit from "@/components/ToolOrbit";
import BusinessSystems from "@/components/BusinessSystems";
import TownFlight from "@/components/TownFlight";

const featuredIds = new Set(["aigen-one", "tomoling", "tabeta", "koebiyori", "genba-crew", "aso-viva"]);

function ToolChoices() {
  const { t } = useTranslation("home");
  return (
    <section id="ideas" className="studio-tools" aria-labelledby="tools-title">
      <div className="studio-wrap studio-section">
        <div className="studio-ideas">
          <div>
            <p className="studio-label">Tool selection</p>
            <h2 id="tools-title">{t("ideasTitle")}</h2>
            <p>{t("approach")}</p>
            <p>{t("criteria")}</p>
          </div>
          <ToolOrbit />
        </div>
        <section className="studio-viewpoint" id="workflow-design">
          <div>
            <h3>{t("pivot")}</h3>
            <p>{t("problem")}</p>
            <p>{t("build")}</p>
            <strong>{t("closing")}</strong>
          </div>
          <div>
            <h3>{t("handoverTitle")}</h3>
            <p>{t("handover")}</p>
            <p>{t("rebuild")}</p>
          </div>
        </section>
      </div>
    </section>
  );
}

export function ContactBand({ finale = false }: { finale?: boolean }) {
  const { t } = useTranslation("home");
  const { locale } = useLocale();
  return (
    <section className={finale ? "studio-finale" : undefined}>
      <div className="studio-wrap studio-section studio-contact">
        <div>
          <p className="studio-label">Contact</p>
          <h2>{t(finale ? "finale" : "contactTitle")}</h2>
          {!finale && <p>{t("contactIntro")}</p>}
        </div>
        <Link href={linkTo("/contact", locale)} className="studio-button orange">
          {t("contactLink")} <Send size={19}/>
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  const { t } = useTranslation("home");
  const { locale } = useLocale();
  const featuredProducts = useProducts().filter(product => featuredIds.has(product.id));
  const [first, second, last] = t("headline").split("\n");
  useEffect(() => {
    document.title = "D'auchy.Studio | " + t("headline").replaceAll("\n", locale === "ja" ? "" : " ");
    document.querySelector('meta[name="description"]')?.setAttribute("content", t("introLead") + " " + t("intro"));
  }, [t, locale]);

  return (
    <div className="studio studio-home" lang={locale}>
      <section className="studio-hero studio-wrap">
        <div className="studio-copy">
          <h1>{first}<br/>{second}<br/>
            <span>{last}
              <svg aria-hidden="true" viewBox="0 0 320 20" preserveAspectRatio="none">
                <path d="M2 15Q112 -4 297 6L318 10Q145 5 7 19Z"/>
                <path d="M28 11Q132 -2 262 4Q118 2 28 13Z"/>
              </svg>
            </span>
          </h1>
          <p><strong>{t("introLead")}</strong><br />{t("intro")}</p>
          <div className="studio-links">
            <a className="studio-button" href="#story">{t("storyLink")} <ArrowDown size={18}/></a>
            <a className="studio-textlink" href="#products">{t("productsLink")} <ArrowDown size={17}/></a>
          </div>
        </div>
        <TownFlight />
      </section>
      <section id="story" className="studio-wrap studio-section studio-story">
        <StoryDialogue />
        <div className="studio-design-question">
          <p>{t("comparison")}</p>
          <p>{t("reflection")}</p>
          <p>{t("today")}</p>
          <p>{t("design")}</p>
          <h3>{t("designQuestion")}</h3>
        </div>
      </section>
      <ToolChoices />
      <BusinessSystems />
      <ProductFilms />
      <section id="products" className="studio-products">
        <div className="studio-wrap studio-section">
          <p className="studio-label">Products</p>
          <h2>{t("productsTitle")}</h2>
          <p className="studio-products-intro">{t("productsIntro")}</p>
          <div className="studio-featured">
            {featuredProducts.map(product => (
              <a href={product.href} key={product.id}>
                <img src={product.image} alt="" width={72} height={72}/>
                <div>
                  <small>{t("common:productStatus." + product.status)}</small>
                  <h3>{product.name} <ArrowUpRight size={20}/></h3>
                  <p>{product.description}</p>
                </div>
              </a>
            ))}
          </div>
          <Link href={linkTo("/products", locale)} className="studio-textlink">
            {t("common:buttons.viewAllProducts")} <ArrowRight size={18}/>
          </Link>
        </div>
      </section>
      <ContactBand finale />
    </div>
  );
}
