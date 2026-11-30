// Schema.org VideoObject for the 6-minute WholesaleNeuron walkthrough.
// Shared by the landing page and the blog post so both emit identical video data.

export type VideoObject = {
  "@type": "VideoObject";
  name: string;
  description: string;
  uploadDate: string;
  duration: string;
  embedUrl: string;
  contentUrl: string;
  thumbnailUrl: string;
};

const WALKTHROUGH_VIDEO: VideoObject = {
  "@type": "VideoObject",
  name: "How to Set Up Shopify Wholesale Without Shopify Plus | WholesaleNeuron",
  description:
    "How to set up an automated Shopify B2B wholesale channel without upgrading to Shopify Plus ($2,500/mo) or editing theme code using WholesaleNeuron.",
  uploadDate: "2026-11-30T23:00:00+08:00",
  duration: "PT6M26S",
  embedUrl: "https://www.youtube-nocookie.com/embed/zVuLoIFfP8o",
  contentUrl: "https://www.youtube.com/watch?v=zVuLoIFfP8o",
  thumbnailUrl: "https://i.ytimg.com/vi/zVuLoIFfP8o/maxresdefault.jpg",
};

export const WALKTHROUGH_VIDEO_OBJECT: Readonly<VideoObject> = Object.freeze({
  ...WALKTHROUGH_VIDEO,
});

export function buildVideoObject(): VideoObject {
  return { ...WALKTHROUGH_VIDEO };
}
