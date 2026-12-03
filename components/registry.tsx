"use client";
import type { ComponentType } from "react";
import type { SlideProps } from "./slides/common";
import { PlanSlide, TitleSlide } from "./slides/opening";
import { AmiraSlide, BankSlide, NeedSlide } from "./slides/s1";
import { BigNumberSlide, GaugeSlide, MapSlide } from "./slides/s2";
import { AttachmentSlide, OnePercentSlide, RemittancesSlide, WhereSlide } from "./slides/s3";
import { DragOrderSlide, FlipCardsSlide, FlowSlide, LogoSlide, PhoneSlide, RateSwitchSlide } from "./slides/s4";
import { DetectorSlide, FragmentsSlide, RevenueSlide, ScenarioSlide, SurveySlide, WhoPaysSlide } from "./slides/s56";
import { ChallengeSlide, ImpactSlide, KivaSlide, RegionPollSlide, RoadmapSlide } from "./slides/s78";
import { ClosingSlide, QuizSlide, TakeawaysSlide, ThanksSlide } from "./slides/closing";

/** Maps a slide `kind` (from content/slides.ts) to its component. */
export const registry: Record<string, ComponentType<SlideProps>> = {
  title: TitleSlide, plan: PlanSlide,
  amira: AmiraSlide, need: NeedSlide, bank: BankSlide,
  map: MapSlide, bignumber: BigNumberSlide, gauge: GaugeSlide,
  remittances: RemittancesSlide, where: WhereSlide, onepercent: OnePercentSlide, attachment: AttachmentSlide,
  logo: LogoSlide, flipcards: FlipCardsSlide, phone: PhoneSlide, flow: FlowSlide, dragorder: DragOrderSlide, rateswitch: RateSwitchSlide,
  fragments: FragmentsSlide, detector: DetectorSlide, survey: SurveySlide,
  whopays: WhoPaysSlide, revenue: RevenueSlide, scenario: ScenarioSlide,
  kiva: KivaSlide, challenge: ChallengeSlide,
  impact: ImpactSlide, roadmap: RoadmapSlide, regionpoll: RegionPollSlide,
  quiz: QuizSlide, takeaways: TakeawaysSlide, closing: ClosingSlide, thanks: ThanksSlide,
};
