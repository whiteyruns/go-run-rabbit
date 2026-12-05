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
        .cl-scope .cl-dd { position: relative; }
        .cl-scope .cl-dd-menu { display: none; position: absolute; top: 100%; left: -16px; z-index: 40; min-width: 240px; padding: 8px 0; margin-top: 6px; background: #FFFFFF; border: 1px solid #D8CCB8; border-radius: 4px; box-shadow: 0 8px 24px rgba(20,32,28,0.12); flex-direction: column; }
        .cl-scope .cl-dd-menu::before { content: ''; position: absolute; top: -8px; left: 0; right: 0; height: 8px; }
        .cl-scope .cl-dd:hover .cl-dd-menu, .cl-scope .cl-dd:focus-within .cl-dd-menu { display: flex; }
        .cl-scope .cl-dd-menu a { padding: 10px 16px; color: #14201C; text-decoration: none; font-weight: 400; }
        .cl-scope .cl-dd-menu a:hover, .cl-scope .cl-dd-menu a:focus { background: #F3DFD2; color: #A94A22; }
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
