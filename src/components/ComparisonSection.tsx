import { Spark } from "@/components/atmosphere";
import { SectionHeading } from "@/components/SectionHeading";

const ROWS = [
  { label: "Rate", pooled: "Moves as utilisation changes", temporal: "Set for each loan and locked until maturity" },
  { label: "Term", pooled: "Open-ended until you repay", temporal: "Fixed, and extended through a rollover auction" },
  { label: "Collateral", pooled: "A few curated assets, each capped", temporal: "Any Stock Token that has an oracle price, with long-tail names covered by lender-set LTVs" },
  { label: "Risk sharing", pooled: "Shared by all depositors", temporal: "Limited to a single slice and its syndicate" },
  { label: "Bad debt", pooled: "Socialised across the pool", temporal: "Falls on the lender who priced the loan" },
  { label: "Idle capital", pooled: "Gets the pool's going rate", temporal: "Sits in a Morpho vault until matched, then picks up the P2P spread" },
  { label: "Recovery", pooled: "Sold off by the pool on DEXs", temporal: "The lender takes the collateral in kind, or a Dutch auction runs down to a bounded floor" },
] as const;

const HEAD = "caption";
const COLS = "md:grid-cols-[150px_minmax(0,1fr)_minmax(0,1fr)]";

export function ComparisonSection() {
  return (
    <section id="compare" className="relative scroll-mt-28 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="03"
          label="Versus pools"
          title={
            <>
              Pools serve the liquid few. Temporal was made for the <span className="accent-word">long tail</span>.
            </>
          }
          description="For curated, deep collateral, Aave Horizon, Kamino and Morpho vaults work well. Single-name stocks, thin DEX pools, closed-market weekends and private company tokens sit outside that design. Lending against them calls for per-loan pricing and a fixed term."
        />

        {/* One card for every width: a three column matrix from tablet up, stacked rows on a phone */}
        <div className="card mt-14 overflow-hidden">
          <div className={`hidden border-b border-seam md:grid ${COLS}`}>
            <div className={`px-6 py-4 text-ash ${HEAD}`}>Dimension</div>
            <div className={`px-6 py-4 text-ash ${HEAD}`}>RWA money market pool</div>
            <div className={`bg-mulberry-soft px-6 py-4 text-mulberry ${HEAD}`}>Temporal</div>
          </div>
          <ul className="divide-y divide-seam-soft">
            {ROWS.map((row) => (
              <li key={row.label} className={`grid ${COLS}`}>
                <div className="px-5 pt-5 font-heading text-[13px] font-bold text-night md:px-6 md:py-5 md:text-[14px]">{row.label}</div>
                <div className="px-5 pt-3 text-[15px] leading-relaxed text-smoke md:px-6 md:py-5 md:pt-5">
                  <span className={`mb-1 block text-ash md:hidden ${HEAD}`}>Pool</span>
                  {row.pooled}
                </div>
                <div className="mx-5 mb-5 mt-3 rounded-xl bg-mulberry-soft px-4 py-3.5 text-[15px] leading-relaxed text-night md:m-0 md:rounded-none md:px-6 md:py-5">
                  <span className={`mb-1 block text-mulberry md:hidden ${HEAD}`}>Temporal</span>
                  {row.temporal}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 flex max-w-3xl gap-3 text-[14.5px] leading-relaxed text-smoke">
          <Spark className="mt-[8px]" />
          <span>
            On Robinhood Chain, Temporal works alongside Morpho rather than competing with it. Capital that has not matched waits
            in Morpho, and Morpho backstops liquidity whenever a liquidated position needs a buyer.
          </span>
        </p>
      </div>
    </section>
  );
}
