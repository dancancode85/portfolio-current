import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AboutBento } from "./about-bento";

describe("AboutBento", () => {
  it("renders hero and focus cells", () => {
    render(<AboutBento />);
    expect(screen.getByRole("heading", { level: 1, name: /About Dan/ })).toBeInTheDocument();
    expect(screen.getByText("Regulated middleware")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Read about Essene/ })).toBeInTheDocument();
  });
});
