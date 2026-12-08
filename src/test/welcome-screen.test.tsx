import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { WelcomeScreen } from "@/components/welcome-screen";

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

function mockReducedMotion(matches: boolean) {
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as MediaQueryList);
}

describe("Welcome screen transition", () => {
  it("shows the supplied Lord Ganesha artwork in the welcome screen", () => {
    render(<WelcomeScreen onOpening={vi.fn()} onComplete={vi.fn()} />);

    expect(
      screen.getByRole("img", {
        name: "Intricately detailed Lord Ganpati illustration inside a floral ornamental frame",
      }),
    ).toHaveAttribute("src", "/images/ganesha-outline.png");
    expect(screen.queryByText(/bride|groom/i)).not.toBeInTheDocument();
  });

  it("keeps a short curtain fade for visitors who prefer reduced motion", () => {
    vi.useFakeTimers();
    mockReducedMotion(true);
    const onOpening = vi.fn();
    const onComplete = vi.fn();

    render(<WelcomeScreen onOpening={onOpening} onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: "Open wedding invitation" }));

    expect(onOpening).toHaveBeenCalledOnce();
    act(() => vi.advanceTimersByTime(599));
    expect(onComplete).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(onComplete).toHaveBeenCalledOnce();
  });

  it("plays the full curtain transition when motion is enabled", () => {
    vi.useFakeTimers();
    mockReducedMotion(false);
    const onOpening = vi.fn();
    const onComplete = vi.fn();

    render(<WelcomeScreen onOpening={onOpening} onComplete={onComplete} />);
    fireEvent.click(screen.getByRole("button", { name: "Open wedding invitation" }));

    expect(onOpening).toHaveBeenCalledOnce();
    act(() => vi.advanceTimersByTime(1799));
    expect(onComplete).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(1));
    expect(onComplete).toHaveBeenCalledOnce();
  });
});
