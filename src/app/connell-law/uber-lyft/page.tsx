import type { Metadata } from "next";
import Mockup from "../components/Mockup";
import { html } from "../_content/rideshare";

export const metadata: Metadata = { title: { absolute: "Uber & Lyft accidents — Connell Law preview" } };

export default function Page() {
  return <Mockup html={html} />;
}
