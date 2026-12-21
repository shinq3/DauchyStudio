import { Link } from "wouter";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { useTranslation } from "react-i18next";
import { linkTo, useLocale } from "@/lib/i18n-utils";
import { useTheme } from "./ThemeProvider";
import { Brand } from "./Header";

export default function Footer() {
  const { t } = useTranslation("header");
  const { locale } = useLocale();
  const { theme, setTheme } = useTheme();
  return (
    <footer className="studio-footer">
      <div className="studio-wrap">
        <div className="studio-footrow">
          <Brand />
          <nav>
            {["products", "about", "news", "contact", "chat"].map(path =>
              <Link key={path} href={linkTo("/" + path, locale)}>{path === "chat" ? t("home:chat") : t("navigation." + path)}</Link>
            )}
          </nav>
          <button aria-label="Back to top" onClick={() => window.scrollTo({top:0})}><ArrowUp size={20}/></button>
        </div>
        <div className="studio-footrow">
          <small>{t("footer:company.address")}</small>
          <small>© {new Date().getFullYear()} D'auchy.Studio</small>
          <button aria-label="Light / Dark" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
            {theme === "light" ? <Moon size={16}/> : <Sun size={16}/>}
          </button>
        </div>
      </div>
    </footer>
  );
}
