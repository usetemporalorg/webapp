import { Check } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";

const SIDES = [
  {
    n: "01",
    label: "Borrowers",
    title: "Borrow and keep your shares",
    body: "Sign in with Robinhood Wallet or another EVM wallet and pick the Stock Tokens you want to pledge. For every LTV tier you see what you could borrow, shown beside an indicative rate pulled from the live book.",
    points: [
      "Lenders fill your request one by one during your Launch window",
      "You get margin alerts long before liquidation comes close",
      "Add collateral, pay down part of the loan or start a rollover, all on one screen",
      "The token takes care of dividends and splits on its own",
    ],
  },
  {
    n: "02",
    label: "Lenders",
    title: "You decide what your risk costs",
    body: "Open requests can be filtered by collateral, APR, term and LTV. You sign an offer in one click without paying gas. A standing offer can span a whole tier, which means a borrower never arrives to an empty book.",
    points: [
      "Every slice token shows its health factor, maturity and accrued interest",
      "Unfilled USDG earns in a Morpho USDG vault until a borrower takes it",
      "If a loan liquidates, you can choose to take the collateral in kind",
      "Your risk stays inside your own slice, with no pooling",
    ],
  },
  {
    n: "03",
    label: "Everyone",
    title: "A loan book anyone can audit",
    body: "Every loan appears in the Explorer: collateral, oracle price at origination, rate, syndicate, repayment status and any past liquidations. Each one links straight to its Blockscout transaction.",
    points: [
      "The spread of LTVs and the tokens they cluster in",
      "A ledger of bad debt, aimed at zero",
      "Liquidation prices actually achieved, compared with the oracle",
      "Each parameter change, with its rationale",
    ],
  },
] as const;

export function MarketSidesSection() {
  return (
    <section id="market" className="relative scroll-mt-28 bg-white py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="02"
          label="Market"
          title={
            <>
              Each loan has two sides and one public <span className="accent-word">record</span> anyone can read.
            </>
          }
          description="Temporal has no utilisation curve. Borrowers name the highest rate they accept and lenders name the lowest. Where those meet, the contract clears the loan."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {SIDES.map((side, i) => (
            <article key={side.title} className={`card card-tint card-hover animate-reveal delay-${i + 1} flex flex-col p-7`}>
              <div className="flex items-center justify-between">
                <p className="eyebrow">{side.label}</p>
                <span className="index">{side.n}</span>
              </div>
              <h3 className="mt-5 text-[24px] font-bold leading-tight md:text-[26px]">{side.title}</h3>
              <p className="mt-3 text-[15.5px] leading-relaxed text-smoke">{side.body}</p>
              <ul className="mt-6 space-y-3 border-t border-seam-soft pt-6 text-[15px] leading-snug text-smoke">
                {side.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[2px] inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-white text-mulberry shadow-sm"
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
