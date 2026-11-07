import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

const DELAYS = ["delay-1", "delay-2", "delay-3", "delay-4"] as const;

const COMMITMENTS = [
  {
    title: "Every state change fires an event",
    body: "Fills, repayments, rollovers, auction starts and settlements, and parameter updates are all recorded on-chain. In the Explorer, each one links straight to its transaction on Blockscout.",
  },
  {
    title: "Anyone can read the loan book",
    body: "Look up any open loan to see its collateral, rate, term and LTV, how many lenders fund it, its present health factor, plus the oracle price from the moment it was originated.",
  },
  {
    title: "Anyone can read the risk page",
    body: "On Telemetry you can see protocol-wide LTV distribution, per-token concentration and the bad debt ledger. Every liquidation is shown with its realised price beside the oracle price.",
  },
  {
    title: "Live oracle and reserve status",
    body: "Each token shows its latest Chainlink price, its multiplier, its session state and how stale the feed is. If the issuer runs a proof of reserve feed, we display it too.",
  },
  {
    title: "Governance log, rationale included",
    body: "Timelock proposals and their executions are logged with the reasoning for each, ahead of any change going live.",
  },
  {
    title: "Open code, verified bytecode",
    body: "Contracts, relayer, indexer and keeper bots are all released under a permissive licence. You can reproduce the builds, and the bytecode on-chain is verified.",
  },
  {
    title: "No hidden order flow",
    body: "You can export the complete off-chain book. Running a relayer of your own shows you exactly the offers everyone else sees.",
  },
  {
    title: "No custody until a match",
    body: "Money moves only when a loan settles, using an approval you gave in advance. No one has the power to pause repayment or withdrawal.",
  },
] as const;

export function TransparencySection() {
  return (
    <section id="explorer" className="relative scroll-mt-28 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="07"
          label="Explorer"
          title={
            <>
              Solvency anyone can <span className="accent-word">verify</span>, without asking anyone first.
            </>
          }
          description="Trust in a market comes from what outsiders can check for themselves, no permission needed. These eight commitments are built into Temporal, and you can watch all of them in the Explorer."
        />

        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMITMENTS.map((item, i) => (
            <li key={item.title} className={cn("card card-hover animate-reveal flex flex-col p-6", DELAYS[i % DELAYS.length])}>
              <div className="flex items-center justify-between">
                <span className="index">0{i + 1}</span>
                <span className="size-2 rounded-full bg-mulberry/60" aria-hidden="true" />
              </div>
              <h3 className="mt-6 text-[16.5px] font-semibold leading-snug text-night">{item.title}</h3>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-smoke">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
