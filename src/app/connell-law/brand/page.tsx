import type { Metadata } from "next";
import Mockup from "../components/Mockup";
import { html as logos } from "../_content/logos";
import { html as stationery } from "../_content/stationery";
import { html as brandKit } from "../_content/brandKit";
import { html as social } from "../_content/social";

export const metadata: Metadata = { title: { absolute: "Brand — Connell Law preview" } };

export default function Page() {
  return (
    <>
      <Mockup html={logos} board />
      <Mockup html={stationery} board />
      <Mockup html={brandKit} board />
      <Mockup html={social} board />
    </>
  );
}
