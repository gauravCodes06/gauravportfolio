import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-5 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309]">404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#00171F]">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#5E6472]">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#FFC107] px-6 py-2.5 text-sm font-medium text-[#00171F] transition-colors hover:bg-[#E5AD06]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </main>
  );
}
