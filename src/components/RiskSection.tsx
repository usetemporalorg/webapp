import { Gauge, Hourglass, Satellite, ShieldCheck, Split, TriangleAlert } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type Tone = "mulberry" | "fern" | "saffron" | "muted";

const TIERS: ReadonlyArray<{
  tier: string;
  tone: Tone;
  name: string;
  examples: string;
  maxLtv: string;
  liqLtv: string;
  haircut: string;
  note: string;
}> = [
  {
    tier: "A",
    tone: "mulberry",
    name: "Mega-caps and index funds",
    examples: "SPY, QQQ, NVDA, AAPL, MSFT",
    maxLtv: "55%",
    liqLtv: "70%",
    haircut: "10 pts",
    note: "Backed by the chain's deepest DEX liquidity",
  },
  {
    tier: "B",
    tone: "fern",
    name: "Big individual stocks",
    examples: "About 100 tokens with the most DEX depth",
    maxLtv: "45%",
    liqLtv: "60%",
    haircut: "10 pts",
    note: "",
  },
  {
    tier: "C",
    tone: "saffron",
    name: "Long-tail names",
    examples: "Anything priced by a live Chainlink feed",
    maxLtv: "30%",
    liqLtv: "45%",
    haircut: "15 pts",
    note: "Lenders choose to accept each token individually",
  },
  {
    tier: "D",
    tone: "muted",
    name: "No live price available",
    examples: "Tokens for private companies, if listed",
    maxLtv: "Negotiated",
    liqLtv: "None",
    haircut: "n/a",
    note: "Roadmap item. Professional lenders only, with no automatic liquidation: a loan can default only at maturity",
  },
];

const MECHANISMS = [
  {
    icon: Gauge,
    title: "Two thresholds on a single health factor",
    body: "Take the collateral value, multiply by the liquidation LTV and divide by what is owed. Drop below 1.10 and the borrower is warned and asked to top up. Below 1.00, anyone at all can start the auction.",
  },
  {
    icon: Split,
    title: "Dutch auctions instead of market dumps",
    body: "Bidding starts 3% over the oracle price, then the price steps down toward a floor over about 45 minutes. Bids can come from arbitrageurs, authorised participants or the loan's own lenders.",
  },
  {
    icon: Hourglass,
    title: "Session-aware haircuts",
    body: "Once the market shuts or a feed goes stale, LTV ceilings fall by that tier's haircut. Auctions then can't clear under 85% of the final oracle print, since Monday's open rarely matches Friday's close.",
  },
  {
    icon: Satellite,
    title: "A grace hour once the sequencer is back",
    body: "Liquidations stay off for an hour after a sequencer outage ends, so borrowers get a window to add collateral. Every function can also be called through the L1 delayed inbox, which means a sequencer has no way to stop you repaying.",
  },
  {
    icon: TriangleAlert,
    title: "Oracle safeguards",
    body: "Prices at or below zero get rejected. Staleness limits are set per session. If a price moves more than 25% in one step, that market halts until someone clears it, and corporate actions halt the token until its feed resumes.",
  },
  {
    icon: ShieldCheck,
    title: "Only the escrowed token gets priced",
    body: "Temporal prices the precise token sitting in escrow. It does not price wrappers or exchange rates taken from them. Skipping that rule is what caused the wGOOGLx loss at Edel in July 2026.",
  },
] as const;

const PILL: Record<Tone, string> = {
  mulberry: "bg-mulberry-soft text-mulberry-deep",
  fern: "bg-fern-soft text-fern-deep",
  saffron: "bg-saffron-soft text-saffron-deep",
  muted: "bg-linen-2 text-smoke",
};

function TierPill({ tier, tone }: { tier: string; tone: Tone }) {
  return (
    <span className={cn("inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2.5 font-mono text-[12.5px] font-medium leading-none", PILL[tone])}>
      {tier}
    </span>
  );
}

const CELL_LABEL = "caption text-ash";
const TH = "px-5 py-3.5 caption text-ash";

export function RiskSection() {
  return (
    <section id="telemetry" className="relative scroll-mt-28 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="05"
          label="Telemetry"
          title="Debt sits below collateral. Oracles price it, auctions clear it."
          description="If a Temporal loan breaks down, the contract holds an auction. Courts and collections agents play no part. Collateral has to be liquid, live on-chain and backed by a live price feed. Tiers reflect liquidity and feed quality rather than ticker fame."
        />

        {/* Tier cards, phone and small tablet */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2 md:hidden">
          {TIERS.map((row) => (
            <div key={row.tier} className="card p-5">
              <div className="flex items-start gap-3">
                <TierPill tier={row.tier} tone={row.tone} />
                <div>
                  <div className="text-[16px] font-semibold leading-snug text-night">{row.name}</div>
                  <div className="mt-0.5 text-[13.5px] text-ash">{row.examples}</div>
                </div>
              </div>
              <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-seam-soft pt-4">
                <div>
                  <dt className={CELL_LABEL}>Max LTV</dt>
                  <dd className="readout mt-1 font-mono text-[14px] text-night">{row.maxLtv}</dd>
                </div>
                <div>
                  <dt className={CELL_LABEL}>Liq. LTV</dt>
                  <dd className="readout mt-1 font-mono text-[14px] text-night">{row.liqLtv}</dd>
                </div>
                <div>
                  <dt className={CELL_LABEL}>Haircut</dt>
                  <dd className="readout mt-1 font-mono text-[14px] text-night">{row.haircut}</dd>
                </div>
              </dl>
              {row.note && <p className="mt-3 text-[13.5px] leading-relaxed text-smoke">{row.note}</p>}
            </div>
          ))}
        </div>

        {/* Tier table, tablet and up */}
        <div className="card scrollbar-none mt-14 hidden overflow-x-auto md:block">
          <table className="ledger w-full min-w-[820px] border-collapse text-left text-[15px]">
            <thead>
              <tr>
                <th scope="col" className={TH}>Tier</th>
                <th scope="col" className={TH}>Collateral</th>
                <th scope="col" className={TH}>Max LTV</th>
                <th scope="col" className={TH}>Liquidation LTV</th>
                <th scope="col" className={TH}>Closed-market haircut</th>
                <th scope="col" className={TH}>Notes</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((row) => (
                <tr key={row.tier}>
                  <td className="px-5 py-4 align-top">
                    <TierPill tier={row.tier} tone={row.tone} />
                  </td>
                  <td className="px-5 py-4 align-top">
                    <div className="text-[16px] font-semibold leading-snug text-night">{row.name}</div>
                    <div className="mt-0.5 text-[13.5px] text-ash">{row.examples}</div>
                  </td>
                  <td className="readout px-5 py-4 align-top font-mono text-[14px] text-night">{row.maxLtv}</td>
                  <td className="readout px-5 py-4 align-top font-mono text-[14px] text-night">{row.liqLtv}</td>
                  <td className="readout px-5 py-4 align-top font-mono text-[14px] text-night">{row.haircut}</td>
                  <td className="px-5 py-4 align-top text-[14.5px] text-smoke">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-[13px] text-ash">
          These parameters are live. Any change has to clear the timelock first, and every one is made public.
        </p>

        {/* The six mechanisms */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {MECHANISMS.map((item, i) => (
            <article key={item.title} className="card card-hover p-6">
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <item.icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="index">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold leading-snug">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-smoke">{item.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
