import Link from "next/link";
import { Logo } from "@/components/Logo";

const code = "rounded-md bg-linen px-1.5 py-0.5 font-mono text-[13px] font-medium text-mulberry-deep";

export function SetupNotice({ missing }: { missing: string[] }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-porcelain px-6">
      <div className="card card-accent max-w-xl p-8">
        <Logo size={30} />
        <p className="eyebrow eyebrow-pill mt-8">Configuration</p>
        <h1 className="mt-3 text-[24px] leading-snug">Some environment variables have not been set</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-smoke">
          This app is configured through Privy and Supabase. Add the values listed here to <code className={code}>.env.local</code>.
          Next, run <code className={code}>supabase/schema.sql</code> and then <code className={code}>supabase/seed.sql</code>. Restart
          the dev server once that is done.
        </p>
        <ul className="mt-4 space-y-1 font-mono text-[13px] text-night">
          {missing.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <p className="mt-6 text-[14px] leading-relaxed text-ash">
          For every step in detail, read <code className={code}>supabase/README.md</code>. Or{" "}
          <Link href="/" className="text-mulberry underline-offset-4 hover:underline">
            return to the home page
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
