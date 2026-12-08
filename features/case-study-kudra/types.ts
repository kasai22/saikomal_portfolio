export interface MetadataItem {
  label: string;
  value: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface UserRole {
  role: string;
  icon: string;
  responsibilities: string[];
  painPoints: string[];
}

export interface ResearchArea {
  area: string;
  desc: string;
}

export interface KeyInsight {
  num: string;
  title: string;
  desc: string;
}

export interface ArchitectureModule {
  module: string;
  icon: string;
  desc: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  items: string[];
}

export interface LifecycleState {
  state: string;
  desc: string;
}

export interface DesignPrinciple {
  p: string;
  d: string;
}

export interface StatusColor {
  state: string;
  color: string;
  label: string;
}

export interface ScreenShowcase {
  imageSrc: string;
  title: string;
  desc: string;
  tag: string;
}

export interface Feature {
  feature: string;
  icon: string;
  detail: string;
}

export interface Challenge {
  ch: string;
  detail: string;
  solution: string;
}

export interface OutcomeMetric {
  metric: string;
  label: string;
  desc: string;
}

export interface Learning {
  l: string;
  d: string;
}

export interface FutureScopeItem {
  title: string;
  icon: string;
  desc: string;
}

export interface Deliverable {
  d: string;
  icon: string;
}

export interface OverviewPoint {
  label: string;
  value: string;
}

export interface ProductRequirement {
  title: string;
  detail: string;
}

export interface ProductDecision {
  decision: string;
  /** The evidence or constraint behind it. */
  why: string;
  /** What it changed downstream — in the product, the data or the build. */
  implication: string;
}

export interface Collaborator {
  who: string;
  role: string;
}
