"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pt-28 sm:px-8 lg:px-12">
      <h1 className="statement-sm">Something went wrong.</h1>
      <p className="prose-serif mt-8">This page couldn&rsquo;t load. Your bag is safe.</p>
      <button type="button" onClick={reset} className="btn btn-ghost mt-12 self-start">
        Try again
      </button>
    </div>
  );
}
