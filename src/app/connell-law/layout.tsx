import type { Metadata } from "next";
import AuthGate from "./components/AuthGate";
import PitchBar from "./components/PitchBar";

export const metadata: Metadata = {
  title: { absolute: "Connell Law — Proposal preview | Go Run Rabbit" },
  description: "Private proposal preview for Connell Law.",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
  icons: { icon: "/connell-law/assets/connell-app-icon.svg" },
};

export default function ConnellLawLayout({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ background: "#F6F1E8", color: "#14201C", minHeight: "100vh" }}>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400;6..72,500&family=Instrument+Sans:wght@400;600&display=swap"
      />
      <style>{`
        .cl-scope a { color: #A94A22; }
        .cl-scope a:hover { color: #14201C; }
        .cl-scope input, .cl-scope select, .cl-scope textarea { font: inherit; }
        .cl-scope img { max-width: 100%; }
        .cl-board { overflow-x: auto; -webkit-overflow-scrolling: touch; }
        @media (max-width: 900px) { .cl-scope .hero-photo, .cl-scope .hero-fade { width: 100% !important; } .cl-scope .hero-fade { background: rgba(31,58,51,0.82) !important; } }
      `}</style>
      <AuthGate>
        <PitchBar />
        <div className="cl-scope">{children}</div>
      </AuthGate>
    </div>
  );
}
