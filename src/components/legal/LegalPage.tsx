import Link from "next/link";
import { Archivo, Archivo_Narrow } from "next/font/google";
import type { ReactNode } from "react";

// Go Run Rabbit design system (same tokens as the homepage): night theme, signal orange #FF5B00 as the only brand color.
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });
const archivoNarrow = Archivo_Narrow({ subsets: ["latin"], variable: "--font-archivo-narrow" });

const label = "font-[family-name:var(--font-archivo-narrow)] font-bold uppercase tracking-[0.02em]";
const wrap = "mx-auto w-full max-w-3xl px-6";
const navLink = `${label} text-[#F4F4F1] no-underline hover:text-[#FF7A33]`;
// Typography for the page body, applied to whatever the page passes in.
const prose = [
  "space-y-10 text-base leading-relaxed text-[#A3A39E]",
  "[&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-extrabold [&_h2]:text-[#F4F4F1] [&_h2]:[font-stretch:125%]",
  "[&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-bold [&_h3]:text-[#F4F4F1]",
  "[&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6 [&_li]:marker:text-[#FF5B00]",
  "[&_strong]:text-[#F4F4F1]",
  "[&_a]:text-[#F4F4F1] [&_a]:underline [&_a]:decoration-[#FF5B00] [&_a]:decoration-2 [&_a]:underline-offset-4 [&_a:hover]:text-[#FF7A33]",
].join(" ");

// Shared shell for gorunrabbit.com's Privacy, Terms and SMS pages.
// The /sms, /terms and /privacy links must stay exactly as linked (Twilio review).
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <div className={`${archivo.variable} ${archivoNarrow.variable} flex min-h-screen flex-col bg-[#0E0E0E] font-[family-name:var(--font-archivo)] text-[#F4F4F1] selection:bg-[#FF5B00] selection:text-[#0E0E0E]`}>
      <header className="border-b border-[#333333]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-4`}>
          <Link href="/" className="block">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/grr-lockup-white-on-dark.svg" alt="Go Run Rabbit" className="block h-7 w-auto" />
          </Link>
          <nav aria-label="Legal" className="flex gap-6 text-[15px]">
            <Link href="/sms" className={navLink}>SMS</Link>
            <Link href="/terms" className={navLink}>Terms</Link>
            <Link href="/privacy" className={navLink}>Privacy</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 py-16">
        <article className={wrap}>
          <span className={`${label} text-sm text-[#FF5B00]`}>Last updated: {updated}</span>
          <h1 className="mb-12 mt-3 text-[clamp(2rem,5vw,3rem)] font-extrabold uppercase leading-[0.98] [font-stretch:125%]">{title}</h1>
          <div className={prose}>{children}</div>
        </article>
      </main>
      <footer className="border-t border-[#333333] py-10 text-sm text-[#A3A39E]">
        <div className={`${wrap} flex flex-wrap items-center justify-between gap-4`}>
          <span>&copy; {new Date().getFullYear()} Go Run Rabbit LLC &middot; Las Vegas, NV</span>
          <div className="flex gap-6 text-[15px]">
            <Link href="/sms" className={navLink}>SMS Program</Link>
            <Link href="/terms" className={navLink}>Terms</Link>
            <Link href="/privacy" className={navLink}>Privacy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Exact consent wording shown on Jack's opt-in form (keep in sync with braindump/lib/sms-consent.ts).
export const JACK_SMS_CONSENT =
  "I agree to receive recurring automated text messages from Go Run Rabbit (Jack assistant notifications: booking results, " +
  "calendar reminders, and task confirmations) at the number above. Consent is not a condition of any purchase. " +
  "Message frequency varies. Message & data rates may apply. Reply STOP to unsubscribe, HELP for help.";
