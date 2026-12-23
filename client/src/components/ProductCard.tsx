import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";

export interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  image: string;
  backdrop?: string;
  platforms?: string;
  status: "released" | "apple_review" | "in_development" | "beta" | "coming_soon" | "discontinued";
  href: string;
}

const statusColors = {
  released: "bg-emerald-100 text-emerald-900",
  apple_review: "bg-blue-100 text-blue-900",
  in_development: "bg-amber-100 text-amber-900",
  beta: "bg-violet-100 text-violet-900",
  coming_soon: "bg-muted text-muted-foreground",
  discontinued: "bg-red-50 text-red-900 border-red-200",
};

export default function ProductCard({
  id, name, description, image, backdrop, platforms, status, href,
}: ProductCardProps) {
  const { t } = useTranslation("common");
  const hasDetails = status !== "coming_soon";
  const external = href.startsWith("https://");
  const ProductLink = external ? "a" : Link;
  const Arrow = external ? ArrowUpRight : ArrowRight;

  const card = (
    <Card className="flex h-full flex-col overflow-hidden border-border bg-background transition-shadow group-hover:shadow-md">
      <div className={`relative flex aspect-video shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br ${backdrop ?? ""}`}>
        <img
          src={image}
          alt=""
          className={backdrop
            ? "aspect-square w-[30%] max-w-28 rounded-[23%] shadow-lg"
            : "absolute inset-0 h-full w-full object-cover"}
        />
      </div>
      <CardContent className="flex flex-1 flex-col items-start p-5">
        <Badge variant="secondary" className={statusColors[status]} data-testid={`badge-status-${status}`}>
          {t(`productStatus.${status}`)}
        </Badge>
        <h3 className="mb-2 mt-3 text-xl font-semibold" data-testid="text-product-name">
          {name}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground" data-testid="text-product-description">
          {description}
        </p>
        {platforms && <p className="mt-auto pt-3 text-xs font-medium">{platforms}</p>}
      </CardContent>
      {hasDetails && (
        <CardFooter className="mx-5 justify-between border-t p-0 py-4 text-sm font-medium" data-testid="button-view-details">
          {t("buttons.viewDetails")}
          <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </CardFooter>
      )}
    </Card>
  );

  return (
    <motion.div
      whileHover={hasDetails ? { y: -4 } : undefined}
      transition={{ duration: 0.2 }}
      className="h-full"
      data-testid={`product-${id}`}
    >
      {hasDetails ? (
        <ProductLink href={href} className="group block h-full rounded-xl focus-visible:ring-2 focus-visible:ring-ring">
          {card}
        </ProductLink>
      ) : card}
    </motion.div>
  );
}
