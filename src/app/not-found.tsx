import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[80svh] max-w-[1600px] flex-col justify-center px-5 pt-28 sm:px-8 lg:px-12">
      <p className="didone text-2xl text-crimson">404</p>
      <h1 className="statement mt-6">Nothing here.</h1>
      <p className="prose-serif mt-8">This page doesn&rsquo;t exist, or no longer does.</p>
      <Link href="/" className="btn btn-ghost mt-12 self-start">
        Return home
      </Link>
    </div>
  );
}
