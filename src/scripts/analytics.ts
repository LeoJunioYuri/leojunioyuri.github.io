import { POSTHOG, SITE } from "@/consts";

type Props = Record<string, string | number>;
type Client = { capture: (event: string, props?: Props) => unknown };

const PROGRESS_STEPS = [25, 50, 75, 100];

let client: Client | null = null;
const queue: [string, Props][] = [];

const article = document.querySelector<HTMLElement>("[data-post-key]");
const page: Props = { lang: document.documentElement.lang };
if (article?.dataset.postKey) page.post = article.dataset.postKey;

function capture(event: string, props: Props) {
  if (client) client.capture(event, props);
  else queue.push([event, props]);
}

/** Seconds the tab was actually visible, so a forgotten tab is not a long read. */
let visibleMs = 0;
let visibleSince = document.hidden ? null : performance.now();
document.addEventListener("visibilitychange", () => {
  if (document.hidden && visibleSince !== null) {
    visibleMs += performance.now() - visibleSince;
    visibleSince = null;
  } else if (!document.hidden) {
    visibleSince ??= performance.now();
  }
});
function activeSeconds() {
  const current = visibleSince === null ? 0 : performance.now() - visibleSince;
  return Math.round((visibleMs + current) / 1000);
}

/** Measures the post text only: the footer below it does not count as reading. */
function trackReading(body: HTMLElement) {
  const pending = [...PROGRESS_STEPS];
  const check = () => {
    const { top, height } = body.getBoundingClientRect();
    const percent = ((window.innerHeight - top) / height) * 100;
    while (pending.length && percent >= pending[0]) {
      capture("post_progress", {
        percent: pending.shift()!,
        active_seconds: activeSeconds(),
      });
    }
    if (!pending.length) window.removeEventListener("scroll", check);
  };
  window.addEventListener("scroll", check, { passive: true });
}

function linkName(link: HTMLAnchorElement) {
  if (link.dataset.link) return link.dataset.link;
  if (link.protocol === "mailto:") return "email";
  if (link.hostname.endsWith("linkedin.com")) return "linkedin";
  if (link.hostname.endsWith("github.com")) return "github";
  if (link.origin !== location.origin) return "external";
  if (/^\/(curriculo|en\/resume)\/?$/.test(link.pathname)) return "resume";
  return "internal";
}

function trackLinks() {
  const onClick = (event: MouseEvent) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (!link) return;
    const name = linkName(link);
    capture("link_clicked", {
      link: name,
      // Without the address or query string: only where the link goes.
      to: name === "email" ? "email" : link.hostname + link.pathname,
      place: link.closest<HTMLElement>("[data-place]")?.dataset.place ?? "page",
    });
  };
  document.addEventListener("click", onClick);
  // Middle click opens a new tab and does not fire "click".
  document.addEventListener("auxclick", (event) => {
    if (event.button === 1) onClick(event);
  });
}

async function load() {
  const { default: posthog } = await import(
    "posthog-js/dist/module.slim.no-external"
  );
  posthog.init(POSTHOG.key, {
    api_host: POSTHOG.host,
    cookieless_mode: "always",
    person_profiles: "never",
    autocapture: false,
    disable_session_recording: true,
    disable_surveys: true,
    advanced_disable_flags: true,
    capture_pageview: true,
    capture_pageleave: true,
    // On every event, page views included.
    loaded: (instance) => instance.register(page),
  });
  client = posthog;
  for (const [event, props] of queue.splice(0)) client.capture(event, props);
}

// Preview and local builds stay out of the numbers. Do Not Track is checked here because
// cookieless mode "always" ignores PostHog's own opt-out.
if (location.origin === SITE.url && navigator.doNotTrack !== "1") {
  const body = article?.querySelector<HTMLElement>("[data-post-body]");
  if (body) trackReading(body);
  trackLinks();

  // The post comes first: the library waits for the page to load and go idle.
  const start = () =>
    "requestIdleCallback" in window
      ? requestIdleCallback(() => void load().catch(() => {}), { timeout: 3000 })
      : setTimeout(() => void load().catch(() => {}), 1000);
  if (document.readyState === "complete") start();
  else window.addEventListener("load", start, { once: true });
}
