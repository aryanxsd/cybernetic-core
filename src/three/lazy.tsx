import { lazy, Suspense, type ComponentType } from "react";

/** 3D code is large, so it loads after the page text is on screen. */
function later<P extends object>(load: () => Promise<ComponentType<P>>) {
  const Inner = lazy(async () => ({ default: (await load()) as ComponentType<object> }));
  return (props: P) => <Suspense fallback={<div className="stage3d" />}><Inner {...props} /></Suspense>;
}
const scenes = () => import("./scenes");

export const HeroScene = later(() => import("./HeroScene").then((m) => m.default));
export const BotRow = later(() => scenes().then((m) => m.BotRow));
export const WorkScene = later(() => scenes().then((m) => m.WorkScene));
export const CouncilScene = later(() => scenes().then((m) => m.CouncilScene));
export const SpeakScene = later(() => scenes().then((m) => m.SpeakScene));
export const BenchScene = later(() => scenes().then((m) => m.BenchScene));
export const CricketScene = later(() => scenes().then((m) => m.CricketScene));
export const FitScene = later(() => scenes().then((m) => m.FitScene));
export const HelloScene = later(() => scenes().then((m) => m.HelloScene));
export const RagScene = later(() => scenes().then((m) => m.RagScene));
export const EvalScene = later(() => scenes().then((m) => m.EvalScene));
