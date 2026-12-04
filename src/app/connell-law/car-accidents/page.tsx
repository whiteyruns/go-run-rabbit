import type { Metadata } from "next";
import Mockup from "../components/Mockup";
import { html } from "../_content/carAccidents";

export const metadata: Metadata = { title: { absolute: "Car accidents — Connell Law preview" } };

export default function Page() {
  return <Mockup html={html} />;
}
