import { fireEvent, render, screen } from "@testing-library/react";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { EsseneModal } from "./essene-modal";

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.open = false;
  };
});

describe("EsseneModal", () => {
  it("closes via cancel event", () => {
    const onClose = vi.fn();
    render(
      <EsseneModal open title="Test modal" onClose={onClose}>
        <p>Body copy</p>
      </EsseneModal>,
    );
    const dialog = screen.getByRole("dialog");
    fireEvent(dialog, new Event("cancel", { bubbles: true, cancelable: true }));
    expect(onClose).toHaveBeenCalled();
  });

  it("closes when header close button clicked", () => {
    const onClose = vi.fn();
    render(
      <EsseneModal open title="Close me" onClose={onClose}>
        <p>Inner</p>
      </EsseneModal>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Close" }));
    expect(onClose).toHaveBeenCalled();
  });
});
