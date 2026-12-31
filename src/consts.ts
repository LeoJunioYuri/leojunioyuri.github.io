/** Global site metadata. */
export const SITE = {
  name: "Leonardo Basso",
  url: "https://leojunioyuri.github.io",
  photo: "/foto-perfil.jpg",
  email: "leojunioyuri@gmail.com",
  socials: {
    github: "https://github.com/leojunioyuri",
    linkedin: "https://www.linkedin.com/in/leojunioyuri/",
    instagram: "https://instagram.com/leojunioyuri",
    // TODO: confirme o handle do seu canal.
    youtube: "https://youtube.com/@leojunioyuri",
  },
  // External profiles for the /life page. Leave empty ("") to hide the link.
  links: {
    imdb: "https://letterboxd.com/leojunioyuri/films/",
    youtube: "https://youtube.com/@leojunioyuri",
    steam: "https://steamcommunity.com/id/leojunioyuri/",
    spotify: "https://open.spotify.com/user/12152000462",
    steamWishlist: "https://store.steampowered.com/wishlist/profiles/76561198115976638/",
    xbox: "https://www.xbox.com/play/user/Leonardo%20Yuri",
  },
  // Hours played that no public API exposes (shown on /life).
  manualHours: {
    wow: 3000,
  },
} as const;

/** GoatCounter site URL. Empty turns the view counter off. */
export const GOATCOUNTER_URL = "https://leojunioyuri.goatcounter.com";

/**
 * PostHog project (personal account). The key is the public "phc_" one, safe to commit.
 * Empty turns reading and click analytics off.
 */
export const POSTHOG = {
  key: "",
  host: "https://us.i.posthog.com",
};

export type Lang = "pt" | "en";
export const LANGS: Lang[] = ["pt", "en"];
