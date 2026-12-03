import type { Metadata } from "next";
import Presenter from "@/components/Presenter";

export const metadata: Metadata = { title: "Jthour · Presenter space" };

export default function PresenterPage() {
  return <Presenter />;
}
