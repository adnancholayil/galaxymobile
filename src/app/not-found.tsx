import Link from "next/link";
import { ArrowLeft, Smartphone } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center bg-[#080402] px-4 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff5a14] to-[#c2410c] text-white shadow-lg shadow-[#ff5a14]/30">
        <Smartphone className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="mt-5 font-mono text-xs font-bold uppercase tracking-widest text-[#ff5a14]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white">
        Galaxy Mobiles — Perumanallur
      </h1>
      <p className="mt-3 text-sm text-[#a89b91]">
        Return to our main mobile shop &amp; express repair landing page.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ff5a14] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#ff5a14]/30 transition-colors hover:bg-[#ff7433]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
