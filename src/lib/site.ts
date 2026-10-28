/** Brand constants shared across the site. */
export const SITE = {
  name: "Temporal",
  domain: "usetemporal.org",
  url: "https://usetemporal.org",
  xHandle: "@usetemporalorg",
  xUrl: "https://x.com/usetemporalorg",
  githubUrl: "https://github.com/usetemporalorg",
  docsUrl: "https://docs.usetemporal.org",
  contactEmail: "hello@usetemporal.org",
  chainId: 4663,
  tokenAddress: "",
  appHref: "/platform",
} as const;

export const NAV_LINKS = [
  { label: "Mechanics", href: "/#mechanics" },
  { label: "Market", href: "/#market" },
  { label: "Chain", href: "/#chain" },
  { label: "Explorer", href: "/#explorer" },
  { label: "Roadmap", href: "/#roadmap" },
  { label: "Token", href: "/tokenomics" },
] as const;

/** Pages of the documentation, as served at docs.usetemporal.org. */
export const DOCS_LINKS = [
  { label: "Welcome to Temporal", path: "" },
  { label: "A walk through the system", path: "mechanics/tour" },
  { label: "Borrowing against Stock Tokens", path: "guides/borrowing" },
  { label: "Lending on your own terms", path: "guides/lending" },
  { label: "Risk register", path: "risk/register" },
  { label: "The contract set", path: "architecture/contracts" },
  { label: "FAQ", path: "resources/questions" },
] as const;

export function docsHref(path: string): string {
  return path ? `${SITE.docsUrl}/${path}` : SITE.docsUrl;
}
