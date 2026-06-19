import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { MetricStack } from "@/domain/content/load-essene";
import { EsseneMetricsStack } from "./essene-metrics-stack";

const STACKS: MetricStack[] = [
  {
    metricKey: "estimated_ml_water",
    label: "Water not boiled",
    emoji: "💧",
    value: 81,
    maxValue: 100,
  },
  {
    metricKey: "estimated_tokens_saved",
    label: "Context not re-read",
    emoji: "🌾",
    value: 1000,
    maxValue: 1000,
  },
];

describe("EsseneMetricsStack", () => {
  it("renders stack labels and values", () => {
    render(
      <EsseneMetricsStack
        stacks={STACKS}
        disclaimer="Illustrative counters"
        methodologyCta="How we count"
        onMethodologyClick={() => {}}
      />,
    );
    expect(screen.getByText("Water not boiled")).toBeInTheDocument();
    expect(screen.getByText("Context not re-read")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "How we count" })).toBeInTheDocument();
  });
});
