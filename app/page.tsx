import type { Metadata } from "next";
import { AtlasApp } from "./AtlasApp";

export const metadata: Metadata = {
  title: "VOYAGE Founder Atlas",
  description:
    "An interactive operating blueprint for building VOYAGE from solo-founder prototype to global streaming company.",
};

export default function Home() {
  return <AtlasApp />;
}
