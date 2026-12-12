import { formatMoney } from "@/lib/money";
import { Pending } from "./Pending";

export function Price({ minor, currency, className }: { minor: number | null; currency: string | null; className?: string }) {
  if (minor === null || currency === null) return <Pending field="price">Price to be announced</Pending>;
  return <span className={className}>{formatMoney(minor, currency)}</span>;
}
