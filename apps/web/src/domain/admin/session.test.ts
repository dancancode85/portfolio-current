/**
 * Edge cases: expired token, wrong sig, empty password, length mismatch.
 */
import { describe, expect, it } from "vitest";
import { verifySessionEdge } from "./session-edge";
import { signSession, verifyPassword, verifySession } from "./session-node";

const SECRET = "test-secret-at-least-32-chars-long!!";

describe("admin session", () => {
  it("signs and verifies a valid token", () => {
    const token = signSession(SECRET, 3600);
    expect(verifySession(token, SECRET)).toBe(true);
  });

  it("rejects tampered token", () => {
    const token = signSession(SECRET, 3600);
    expect(verifySession(`${token}x`, SECRET)).toBe(false);
  });

  it("rejects expired token", () => {
    const token = signSession(SECRET, -10);
    expect(verifySession(token, SECRET)).toBe(false);
  });
});

describe("verifySessionEdge", () => {
  it("accepts token signed by signSession", async () => {
    const token = signSession(SECRET, 3600);
    expect(await verifySessionEdge(token, SECRET)).toBe(true);
  });
});

describe("verifyPassword", () => {
  it("matches correct password", () => {
    expect(verifyPassword("correct", "correct")).toBe(true);
  });

  it("rejects wrong password", () => {
    expect(verifyPassword("wrong", "correct")).toBe(false);
  });

  it("rejects empty input", () => {
    expect(verifyPassword("", "correct")).toBe(false);
  });
});
