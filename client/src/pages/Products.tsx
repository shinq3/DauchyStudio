import { useTranslation } from "react-i18next";
import StudioTitle from "@/components/StudioTitle";
import ProductCard from "@/components/ProductCard";
import { useProducts } from "@/lib/products";
import { ContactBand } from "./Home";

export default function Products() {
  const { t, i18n } = useTranslation("products");
  const products = useProducts();
  return (
    <div className="studio" lang={i18n.language}>
      <StudioTitle label="Products" title={t("title")} intro={t("home:productsIntro")} />
      <section className="studio-wrap studio-catalog">
        {products.map(product => <ProductCard key={product.id} {...product} />)}
      </section>
      <ContactBand />
    </div>
  );
}
