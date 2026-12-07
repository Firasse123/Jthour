import type { Metadata } from "next";
import Presenter from "@/components/Presenter";

export const metadata: Metadata = { title: "Roots · Presenter space" };

export default function PresenterPage() {
  return <Presenter />;
}
