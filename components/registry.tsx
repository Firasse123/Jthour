"use client";
import type { ComponentType } from "react";
import type { SlideProps } from "./slides/common";
import { PlanSlide, TitleSlide } from "./slides/opening";
import { LatifaSlide, BankSlide, NeedSlide } from "./slides/s1";
import { BigNumberSlide, GaugeSlide, MapSlide } from "./slides/s2";
import { AttachmentSlide, OnePercentSlide, RemittancesSlide, WhereSlide } from "./slides/s3";
import { FlipCardsSlide, FlowSlide, LogoSlide, PhoneSlide, RateSwitchSlide } from "./slides/s4";
import { FragmentsSlide, RevenueSlide, ScenarioSlide, SurveySlide, WhoPaysSlide } from "./slides/s56";
import { ImpactSlide, KivaSlide, RoadmapSlide } from "./slides/s78";
import { ClosingSlide, TakeawaysSlide, ThanksSlide } from "./slides/closing";
import { BmcSlide, TeamSlide } from "./slides/bmc";

/** Maps a slide `kind` (from content/slides.ts) to its component. */
export const registry: Record<string, ComponentType<SlideProps>> = {
  title: TitleSlide, plan: PlanSlide,
  amira: LatifaSlide, need: NeedSlide, bank: BankSlide,
  map: MapSlide, bignumber: BigNumberSlide, gauge: GaugeSlide,
  remittances: RemittancesSlide, where: WhereSlide, onepercent: OnePercentSlide, attachment: AttachmentSlide,
  logo: LogoSlide, flipcards: FlipCardsSlide, phone: PhoneSlide, flow: FlowSlide, rateswitch: RateSwitchSlide,
  fragments: FragmentsSlide, survey: SurveySlide,
  whopays: WhoPaysSlide, revenue: RevenueSlide, scenario: ScenarioSlide,
  kiva: KivaSlide,
  impact: ImpactSlide, roadmap: RoadmapSlide,
  takeaways: TakeawaysSlide, bmc: BmcSlide, team: TeamSlide, closing: ClosingSlide, thanks: ThanksSlide,
};
