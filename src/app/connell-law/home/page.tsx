import type { Metadata } from "next";
import Mockup from "../components/Mockup";
import { html } from "../_content/home";

export const metadata: Metadata = { title: { absolute: "Homepage — Connell Law preview" } };

export default function Page() {
  return <Mockup html={html} />;
}
