"use client";

import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/types/product";
import { BottleMark } from "./BottleMark";

export function ProductGallery({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  if (product.images.length <= 1) {
    return <BottleMark product={product} priority className="aspect-[4/5] w-full" sizes="(min-width: 1024px) 50vw, 100vw" />;
  }
  const img = product.images[active];
  return (
    <div>
      <div className="relative aspect-[4/5] overflow-hidden bg-deep">
        <Image src={img.src} alt={img.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <ul className="mt-3 grid grid-cols-5 gap-3" aria-label="Product images">
        {product.images.map((im, i) => (
          <li key={im.src}>
            <button
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show image ${i + 1}: ${im.alt}`}
              aria-current={i === active}
              className={`relative block aspect-square w-full overflow-hidden border ${i === active ? "border-bone" : "border-transparent opacity-60"}`}
            >
              <Image src={im.src} alt="" fill sizes="10vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
