import type {
  ActionFunctionArgs,
  LoaderFunctionArgs,
  MetaFunction,
} from "react-router";
import { redirect } from "react-router";

import { SiteFooter } from "../../components/marketing/SiteFooter";
import { SiteHeader } from "../../components/marketing/SiteHeader";
import { usePageSeo } from "../../components/marketing/usePageSeo";
import { buildVideoObject } from "../../components/marketing/video-schema";
import { login } from "../../shopify.server";
import { loginErrorMessage } from "./error.server";

import styles from "./styles.module.css";

const APP_STORE_URL = "https://apps.shopify.com/wholesaleneuron";
const VIDEO_TITLE =
  "How to Set Up Shopify Wholesale Without Shopify Plus | WholesaleNeuron";
// rel=0 limits related videos to the same channel; modestbranding trims the YouTube logo bar.
const VIDEO_EMBED =
  "https://www.youtube-nocookie.com/embed/zVuLoIFfP8o?rel=0&modestbranding=1&playsinline=1";
const PAGE_TITLE =
  "WholesaleNeuron | Shopify B2B & Multi-Tier Wholesale App";
const PAGE_DESCRIPTION =
  "Set up Shopify B2B in less than a minute without the Plus upgrade. Automate wholesale checkout with tags and bypass native 3-tier limits with our upcoming unlimited tiers Pro plan.";
const structuredData = {
  "@context": "https://schema.org",
  ...buildVideoObject(),
};

export const meta: MetaFunction = () => {
  return [
    { title: PAGE_TITLE },
    { name: "description", content: PAGE_DESCRIPTION },
  ];
};

export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export const action = async ({ request }: ActionFunctionArgs) => {
  const errors = loginErrorMessage(await login(request));

  return { errors };
};

export default function App() {
  usePageSeo(PAGE_TITLE, PAGE_DESCRIPTION);

  return (
    <div className={styles.index}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SiteHeader
        active="home"
        ctaLabel="Install App"
        ctaHref={APP_STORE_URL}
      />

      <div className={styles.content}>
        <h1 className={styles.heading}>
          <span className={styles.logoWholesale}>Wholesale</span>
          <span className={styles.logoNeuron}>Neuron</span>
        </h1>
        <p className={styles.text}>
          Shopify&apos;s native B2B forces you to waste hours building complex
          Company Profiles, assigning Locations, and managing catalogs just to
          set up basic wholesale rules. WholesaleNeuron is the zero-friction
          alternative: just add a tag to any standard customer account to
          instantly automate B2B discounts, minimums, and payment methods.
        </p>
        <div className={styles.installWrap}>
          <a
            className={styles.installCta}
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Install on Shopify App Store
          </a>
          <p className={styles.installCaption}>
            7-day free trial, then $29/month • Zero theme code edits • Cancel
            anytime
          </p>
        </div>
        <p className={styles.planNote}>
          Note: The current Standard plan ($29/mo) supports one global wholesale
          tier. Unlimited multi-tier PRO plan coming soon!
        </p>
        <section
          className={styles.videoSection}
          aria-labelledby="walkthrough-heading"
        >
          <h2 id="walkthrough-heading" className={styles.videoHeading}>
            See WholesaleNeuron in Action
          </h2>
          <p className={styles.videoCaption}>
            Configure B2B discounts, minimum orders, and approved payment methods in under a minute, without Shopify Plus.
          </p>
          <div className={styles.videoWrap}>
            <iframe
              className={styles.videoIframe}
              src={VIDEO_EMBED}
              title={VIDEO_TITLE}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </section>
        <div className={styles.planSections}>
          <section className={styles.planSection} aria-labelledby="standard-plan-heading">
            <div className={styles.planSectionHeader}>
              <h2 id="standard-plan-heading" className={styles.standardPlanLabel}>
                Standard Plan: Single-Tier
              </h2>
              <span className={styles.liveBadge}>Live</span>
            </div>
            <ul className={styles.standardGrid}>
              <li className={styles.featureCard}>
                <h3 className={styles.featureTitle}>B2B Discount</h3>
                <span className={styles.featureDesc}>
                  Apply a{" "}
                  <strong className={styles.featureStrong}>
                    store-wide percentage discount
                  </strong>{" "}
                  to your tagged wholesale buyers{" "}
                  <strong className={styles.featureStrong}>
                    instantly at checkout
                  </strong>
                  .
                </span>
              </li>
              <li className={styles.featureCard}>
                <h3 className={styles.featureTitle}>B2B Minimum Order</h3>
                <span className={styles.featureDesc}>
                  Enforce a{" "}
                  <strong className={styles.featureStrong}>
                    single minimum order amount
                  </strong>
                  , preventing tagged buyers from checking out below your
                  required threshold.
                </span>
              </li>
              <li className={styles.featureCard}>
                <h3 className={styles.featureTitle}>B2B Approved Payments</h3>
                <span className={styles.featureDesc}>
                  <strong className={styles.featureStrong}>
                    Hide standard retail payment gateways
                  </strong>{" "}
                  and only show your{" "}
                  <strong className={styles.featureStrong}>
                    approved B2B method
                  </strong>{" "}
                  (e.g., Net-30, Bank Wire) for tagged buyers.
                </span>
              </li>
            </ul>
          </section>

          <section className={styles.planSection} aria-labelledby="pro-plan-heading">
            <div className={styles.planSectionHeader}>
              <h2 id="pro-plan-heading" className={styles.proPlanLabel}>
                Pro Plan: Multi-Tier
              </h2>
              <span className={styles.comingSoonBadge}>Coming Soon</span>
            </div>
            <div className={styles.proCard}>
              <h3 className={styles.proTitle}>PRO: Unlimited Tiers</h3>
              <span className={styles.proDesc}>
                Shopify standard caps you at 3 catalogs, forcing a{" "}
                <strong className={styles.proStrong}>
                  $2,500/mo Plus upgrade
                </strong>{" "}
                to add more. Pro gives you infinite flexibility to{" "}
                <strong className={styles.proStrong}>
                  create as many tiers as you like
                </strong>
                , there is no limit. Assign custom deals to a single VIP or
                100+ buyers using simple tags—bypassing the Plus paywall
                entirely.
              </span>
            </div>
          </section>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}
