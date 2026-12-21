import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { linkTo, useLocale } from "@/lib/i18n-utils";

export function Brand() {
  const { locale } = useLocale();
  return (
    <Link className="studio-brand" href={linkTo("/", locale)} data-testid="link-home">
      <img src="/studio.svg" alt="" width="44" height="40" />
      D'auchy.Studio
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [path] = useLocation();
  const { t } = useTranslation("header");
  const { locale } = useLocale();
  const home = linkTo("/", locale);
  useEffect(() => setOpen(false), [path]);
  return (
    <header className="studio-header" onKeyDown={e => e.key === "Escape" && setOpen(false)}>
      <div className="studio-bar">
        <Brand />
        <nav id="studio-nav" data-open={open} onClick={e => { if ((e.target as HTMLElement).closest("a")) setOpen(false); }}>
          <a href={home + "#workflow"}>{t("home:workflowLink")}</a>
          <a href={home + "#story"}>{t("home:storyLink")}</a>
          <a href={home + "#ideas"}>{t("home:ideaLink")}</a>
          <a href={home + "#movies"}>{t("home:movieLink")}</a>
          <Link href={linkTo("/products", locale)}>{t("navigation.products")}</Link>
          <Link href={linkTo("/about", locale)}>{t("navigation.about")}</Link>
          <Link href={linkTo("/news", locale)}>{t("navigation.news")}</Link>
          <div className="studio-mobile-locale"><LanguageSwitcher /></div>
        </nav>
        <div className="studio-actions">
          <LanguageSwitcher />
          <Link className="studio-button orange" href={linkTo("/contact", locale)} data-testid="button-contact">
            {t("navigation.contact")}<ArrowUpRight size={18}/>
          </Link>
          <button type="button" aria-label="Menu" className="studio-menu" aria-controls="studio-nav" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
