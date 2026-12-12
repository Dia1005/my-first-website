import { Pending } from "@/components/ui/Pending";

/**
 * Legal text must come from the business owner. Until supplied, the page
 * states plainly that the policy is pending; nothing is invented.
 */
export function LegalPage({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <article className="mx-auto max-w-[760px] px-5 pb-28 pt-36 sm:px-8 md:pt-44">
      <h1 className="statement-sm">{title}</h1>
      <div className="mt-12 space-y-6 text-soft [&_h2]:mt-12 [&_h2]:font-[family-name:var(--font-display)] [&_h2]:text-3xl [&_h2]:text-bone">
        {children ?? (
          <p>
            <Pending field={`legal:${title}`}>
              This policy is being prepared and will be published here before ordering opens.
            </Pending>
          </p>
        )}
      </div>
    </article>
  );
}
