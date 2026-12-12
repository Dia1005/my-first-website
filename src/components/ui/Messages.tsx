import { AlertCircle, Check, Loader2 } from "lucide-react";

export function ErrorMessage({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <p id={id} role="alert" className="flex items-start gap-2 text-sm text-[#e0606b]">
      <AlertCircle aria-hidden className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </p>
  );
}

export function SuccessMessage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div role="status" className="border-l border-crimson pl-6">
      <p className="flex items-center gap-2 text-bone">
        <Check aria-hidden className="size-4 text-crimson" />
        {title}
      </p>
      {children && <div className="mt-2 text-soft">{children}</div>}
    </div>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <span role="status" className="inline-flex items-center gap-2">
      <Loader2 aria-hidden className="size-4 animate-spin motion-reduce:animate-none" />
      {label}
    </span>
  );
}
