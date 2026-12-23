import { useTranslation } from "react-i18next";
import type { ProductCardProps } from "@/components/ProductCard";
import { linkTo, useLocale } from "@/lib/i18n-utils";
import aigenOne from "@/assets/products/aigen-one.webp";
import shippo from "@/assets/products/shippo.webp";
import tabeta from "@/assets/products/tabeta.webp";
import tomoling from "@/assets/products/tomoling.webp";
import koebiyori from "@/assets/products/koebiyori.webp";
import genbaCrew from "@/assets/products/genba-crew.webp";
import asoViva from "@/assets/products/aso-viva.webp";
import lingaLink from "@assets/generated_images/LingaLink_learning_dashboard_mockup_3e4a3eec.png";
import eduMate from "@assets/generated_images/EduMate_collaboration_interface_5d5ed6fd.png";
import officeBrain from "@assets/generated_images/OfficeBrain_file_system_interface_be3ae664.png";
import enterpriseLLM from "@assets/stock_images/enterprise_ai_dashbo_34de58a9.jpg";
import baydSystem from "@assets/generated_images/Bayd-System_studio_dashboard_36de2e47.png";

export const aigenOneUrl = "https://www.aigen.tokyo/";

const catalog: Omit<ProductCardProps, "name" | "description">[] = [
  {
    id: "aigen-one", image: aigenOne, backdrop: "from-teal-50 to-teal-200",
    status: "released", platforms: "iOS / Android / macOS / Windows", href: aigenOneUrl,
  },
  {
    id: "tomoling", image: tomoling, backdrop: "from-sky-50 to-cyan-200",
    status: "released", platforms: "iOS", href: "https://d-auchy.studio/tomoling",
  },
  {
    id: "tabeta", image: tabeta, backdrop: "from-yellow-50 to-amber-200",
    status: "released", platforms: "iOS", href: "https://www.taberu.d-auchy.studio/",
  },
  {
    id: "shippo", image: shippo, backdrop: "from-orange-50 to-orange-200",
    status: "released", platforms: "iOS", href: "https://www.shippo-app.link/",
  },
  { id: "lingalink", image: lingaLink, status: "released", href: "/products/lingalink" },
  {
    id: "genba-crew", image: genbaCrew, backdrop: "from-slate-100 to-blue-200",
    status: "released", platforms: "iOS", href: "https://genba-crew.d-auchy.studio/",
  },
  {
    id: "koebiyori", image: koebiyori, backdrop: "from-amber-50 to-orange-200",
    status: "apple_review", href: "https://koebiyori.d-auchy.studio/",
  },
  {
    id: "aso-viva", image: asoViva, backdrop: "from-emerald-50 to-teal-200",
    status: "in_development", href: "https://d-auchy.studio/aso-viva",
  },
  { id: "bayd-system", image: baydSystem, status: "coming_soon", href: "/products/bayd-system" },
  { id: "edumate", image: eduMate, status: "discontinued", href: "/products/edumate" },
  { id: "officebrain", image: officeBrain, status: "discontinued", href: "/products/officebrain" },
  { id: "enterprise-llm", image: enterpriseLLM, status: "discontinued", href: "/products/enterprise-llm" },
];

export function useProducts(): ProductCardProps[] {
  const { t } = useTranslation("products");
  const { locale } = useLocale();

  return catalog.map(product => {
    const key = product.id.replace(/-/g, "");
    return {
      ...product,
      name: t(`${key}.name`),
      description: t(`${key}.description`),
      href: product.href.startsWith("/") ? linkTo(product.href, locale) : product.href,
    };
  });
}
