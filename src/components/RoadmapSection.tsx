import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type Milestone = {
  name: string;
  body: string;
  detail?: string;
  status: "live" | "next";
};

const LIVE: Milestone[] = [
  {
    name: "Tier A and B collateral, live on Robinhood Chain",
    body: "Borrow USDG against Stock Tokens in the large-cap, mega-cap and index tiers, on fixed terms from 7 to 90 days. Already in operation: the Explorer, parked capital, rollover auctions, plus standing and targeted offers.",
    detail: "Access is for professional lenders and verified borrowers. Each token has its own exposure cap, and no parameter changes without going through the timelock.",
    status: "live",
  },
  {
    name: "Risk engine",
    body: "Session-based haircuts, Dutch auctions with a bounded floor when markets are shut, and in-kind liquidation. Add a grace period after the sequencer comes back and oracle prices taken on the precise token pledged.",
    detail: "Telemetry lists every liquidation alongside its realised price versus the oracle.",
    status: "live",
  },
];

const NEXT: Milestone[] = [
  {
    name: "Long-tail Stock Tokens",
    body: "Tier C tokens with a live Chainlink feed, added market by market once DEX depth and auction track record support each one. Negotiated tier D loans come next, limited to professionals.",
    detail: "Caps rise only after the data backs them.",
    status: "next",
  },
  {
    name: "Junior and senior slices",
    body: "A syndicate can opt into tranches. Junior lenders earn more and absorb losses first, while senior slices get repaid before them.",
    status: "next",
  },
  {
    name: "Retail lenders and tokenized treasuries",
    body: "Bridged treasury and fund-share tokens accepted as collateral with NAV oracle pricing. Also planned: a secondary market for slice tokens, and retail lending wherever local rules allow.",
    status: "next",
  },
  {
    name: "Governance module",
    body: "Control of parameters moves out of the foundation multisig and into a governance module. Both the timelock and the published rationale remain, and nobody will be able to pause repayment.",
    status: "next",
  },
];

function StatusPill({ status }: { status: Milestone["status"] }) {
  const live = status === "live";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-2.5 py-1 caption",
        live ? "bg-fern-soft text-fern-deep" : "bg-linen-2 text-ash"
      )}
    >
      {live && <span className="live-dot" aria-hidden="true" />}
      {live ? "Live" : "Next"}
    </span>
  );
}

function MilestoneCard({ item, index, className }: { item: Milestone; index: number; className?: string }) {
  return (
    <li className={cn("card card-hover flex flex-col p-6", className)}>
      <div className="flex items-center justify-between">
        <StatusPill status={item.status} />
        <span className="index">0{index}</span>
      </div>
      <h3 className="mt-5 text-[19px] font-semibold leading-snug text-night">{item.name}</h3>
      <p className="mt-2.5 text-[14.5px] leading-relaxed text-smoke">{item.body}</p>
      {item.detail && (
        <div className="mt-auto pt-5">
          <p className="surface px-4 py-3 text-[13.5px] leading-relaxed text-smoke">{item.detail}</p>
        </div>
      )}
    </li>
  );
}

export function RoadmapSection() {
  return (
    <section id="roadmap" className="relative scroll-mt-28 bg-linen py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="08"
          label="Roadmap"
          title="What runs now, and the four stages that follow."
          description="Temporal started out with conservative LTVs, a published cap per token and a public risk page. A milestone only opens up when the numbers from the one before it justify the move."
        />

        {/* Row one: what is live. Row two: what follows, in order. */}
        <div className="mt-14 space-y-10">
          <div>
            <div className="flex items-center gap-3">
              <span className="live-dot" aria-hidden="true" />
              <h3 className="caption text-ash">Live on mainnet</h3>
              <span className="rule h-px flex-1" aria-hidden="true" />
            </div>
            <ol className="mt-5 grid gap-4 md:grid-cols-2">
              {LIVE.map((item, i) => (
                <MilestoneCard key={item.name} item={item} index={i + 1} className="animate-reveal delay-1" />
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <span className="size-2 rounded-full border border-ash bg-linen" aria-hidden="true" />
              <h3 className="caption text-ash">Up next, in sequence</h3>
              <span className="rule h-px flex-1" aria-hidden="true" />
            </div>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {NEXT.map((item, i) => (
                <MilestoneCard key={item.name} item={item} index={LIVE.length + i + 1} className="animate-reveal delay-2" />
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
