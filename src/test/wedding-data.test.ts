import { createElement } from "react";
import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { getCountdownValue } from "@/components/countdown";
import { EventTimeline } from "@/components/event-timeline";
import { MusicPlayer } from "@/components/music-player";
import { PhotoGallery } from "@/components/photo-gallery";
import { getWeddingDescription, weddingData } from "@/data/wedding-data";

describe("wedding invitation details", () => {
  it("keeps the supplied muhurtham at 10:52 AM in Asia/Kolkata", () => {
    expect(weddingData.wedding.timeZone).toBe("Asia/Kolkata");
    expect(new Date(weddingData.wedding.isoDate).toISOString()).toBe("2026-12-10T05:22:00.000Z");
    expect(weddingData.wedding.dateLabel).toBe("Thursday, 10th December 2026");
    expect(weddingData.wedding.timeLabel).toBe("At 10:52 AM");
  });

  it("keeps the auspicious Telugu headings and excludes couple details from invitation copy", () => {
    expect(weddingData.welcomeAuspiciousWords).toEqual(["శ్రీరస్తు", "శుభమస్తు", "అవిఘ్నమస్తు"]);
    expect("invocation" in weddingData).toBe(false);
    expect("bride" in weddingData).toBe(false);
    expect("groom" in weddingData).toBe(false);
    expect(weddingData.invitationMessage).not.toMatch(/bride|groom|daughter/i);
    expect(getWeddingDescription()).not.toMatch(/Swapna|Raj Kumar|Ganesha/i);
    expect("compliments" in weddingData).toBe(false);
  });

  it("counts down to the actual muhurtham and stops at its start", () => {
    const target = new Date(weddingData.wedding.isoDate).getTime();
    expect(getCountdownValue(target - 90_061_000)).toEqual({
      days: 1,
      hours: 1,
      minutes: 1,
      seconds: 1,
      finished: false,
    });
    expect(getCountdownValue(target)).toEqual({
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      finished: true,
    });
  });

  it("uses the provided directions and contact links without inventing events", () => {
    expect(weddingData.venue.mapsUrl).toBe("https://maps.app.goo.gl/piZjk9YfZakQbLoZ8?g_st=ic");
    expect(weddingData.contactNumber).toBe("9640343134");
    expect(weddingData.additionalEvents).toHaveLength(0);
  });

  it("keeps optional events, gallery, and music hidden until configured", () => {
    const { container } = render(
      createElement(
        "div",
        null,
        createElement(EventTimeline),
        createElement(PhotoGallery),
        createElement(MusicPlayer),
      ),
    );

    expect(container.textContent).toBe("");
  });
});
