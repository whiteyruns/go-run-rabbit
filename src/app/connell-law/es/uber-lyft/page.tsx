import type { Metadata } from "next";
import Mockup from "../../components/Mockup";
import { html } from "../../_content/esRideshare";

export const metadata: Metadata = { title: { absolute: "Accidentes de Uber y Lyft — Connell Law (vista previa)" } };

export default function Page() {
  return <Mockup html={html} lang="es" />;
}
