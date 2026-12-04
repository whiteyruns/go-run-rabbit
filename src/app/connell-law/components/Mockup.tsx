// Renders a page generated from the Connell Law design canvas (our own markup, no user input).
export default function Mockup({ html, board = false, lang }: { html: string; board?: boolean; lang?: string }) {
  return <div className={board ? "cl-board" : undefined} lang={lang} dangerouslySetInnerHTML={{ __html: html }} />;
}
