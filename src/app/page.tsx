import { Hero } from "@/components/sections/Hero";
import { BrandIntro } from "@/components/sections/BrandIntro";
import { ProductReveal } from "@/components/sections/ProductReveal";
import { FragranceExperience } from "@/components/sections/FragranceExperience";
import { Storytelling } from "@/components/sections/Storytelling";
import { ProductDetailsSection, PurchaseSection } from "@/components/sections/DetailsAndPurchase";
import { FinalStatement } from "@/components/sections/FinalStatement";
import { getProduct } from "@/lib/catalog";

export default function HomePage() {
  const product = getProduct("anatomie-rouge-666")!;
  return (
    <>
      <div className="incision-loader" aria-hidden>
        <span className="cut" />
        <span className="mark">ANATOMIE</span>
      </div>
      <Hero />
      <BrandIntro />
      <ProductReveal product={product} />
      <FragranceExperience product={product} />
      <Storytelling />
      <ProductDetailsSection product={product} />
      <PurchaseSection product={product} />
      <FinalStatement />
    </>
  );
}
