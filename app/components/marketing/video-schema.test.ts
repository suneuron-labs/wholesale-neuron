import { describe, expect, it } from "vitest";

import { WALKTHROUGH_VIDEO_OBJECT, buildVideoObject } from "./video-schema";

describe("WALKTHROUGH_VIDEO_OBJECT", () => {
  it("is a schema.org VideoObject with the required walkthrough fields", () => {
    expect(WALKTHROUGH_VIDEO_OBJECT).toEqual({
      "@type": "VideoObject",
      name: "How to Set Up Shopify Wholesale Without Shopify Plus | WholesaleNeuron",
      description:
        "How to set up an automated Shopify B2B wholesale channel without upgrading to Shopify Plus ($2,500/mo) or editing theme code using WholesaleNeuron.",
      uploadDate: "2026-11-30T23:00:00+08:00",
      duration: "PT6M26S",
      embedUrl: "https://www.youtube-nocookie.com/embed/zVuLoIFfP8o",
      contentUrl: "https://www.youtube.com/watch?v=zVuLoIFfP8o",
      thumbnailUrl: "https://i.ytimg.com/vi/zVuLoIFfP8o/maxresdefault.jpg",
    });
  });

  it("uses an ISO 8601 upload date with timezone offset and an ISO 8601 duration", () => {
    expect(WALKTHROUGH_VIDEO_OBJECT.uploadDate).toMatch(
      /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/,
    );
    expect(WALKTHROUGH_VIDEO_OBJECT.duration).toMatch(/^PT(\d+M)?(\d+S)?$/);
  });

  it("keeps embedUrl free of query parameters so it matches the iframe host and path", () => {
    expect(WALKTHROUGH_VIDEO_OBJECT.embedUrl).not.toContain("?");
  });
});

describe("buildVideoObject", () => {
  it("returns a fresh copy so callers cannot mutate the shared constant", () => {
    const copy = buildVideoObject();
    copy.name = "mutated";
    expect(WALKTHROUGH_VIDEO_OBJECT.name).not.toBe("mutated");
    expect(buildVideoObject()).toEqual(WALKTHROUGH_VIDEO_OBJECT);
  });
});
