import { LoanTicket } from "@/components/LoanTicket";
import { SectionHeading } from "@/components/SectionHeading";
import { Spark } from "@/components/atmosphere";
import { cn } from "@/lib/utils";

/*
 * The six stages a loan passes through, in order. Each card carries a short
 * tag with the one parameter a reader is most likely to look for.
 */
const STAGES = [
  {
    n: "01",
    title: "Request",
    tag: "Launch window",
    tone: "bg-linen text-ash",
    body: "Stock Tokens go in as collateral. The borrower then sets the USDG amount, the highest APR they will pay and a term from 7 to 90 days. The Launch window is the deadline for the request to fill.",
  },
  {
    n: "02",
    title: "Offer",
    tag: "Gasless",
    tone: "bg-linen text-ash",
    body: "Offers are signed off-chain with EIP-712, so making one is free and the lender can cancel it at any time. An offer can aim at one specific request, or sit on the book for an entire tier the way a limit order would.",
  },
  {
    n: "03",
    title: "Settle",
    tag: "Single transaction",
    tone: "bg-mulberry-soft text-mulberry",
    body: "Settlement is one transaction. It checks every signature and that every lender is eligible, moves the collateral into escrow, sends each lender's USDG to the borrower, and mints a slice token per lender.",
  },
  {
    n: "04",
    title: "Accrue",
    tag: "3 day minimum",
    tone: "bg-fern-soft text-fern-deep",
    body: "Interest accrues per second at a simple fixed rate, and repayment is open at any time. There is one floor: interest is charged for at least 3 days. Repay on day one and you still owe three days.",
  },
  {
    n: "05",
    title: "Rollover",
    tag: "Climbing rate",
    tone: "bg-saffron-soft text-saffron-deep",
    body: "Before the loan matures, the borrower may start a rollover auction. Its rate begins at the blended APR and rises toward a cap. Accepting lenders fund the next term, the current syndicate gets repaid on-chain, and there is no cliff at the end.",
  },
  {
    n: "06",
    title: "Liquidate",
    tag: "45 minutes",
    tone: "bg-scarlet-soft text-scarlet-deep",
    body: "If the health factor falls below 1.0, any address can start a 45 minute Dutch auction on the collateral. The keeper's share is paid from the proceeds first, the lenders next, and the borrower gets back anything that remains.",
  },
] as const;

const SYNDICATION = [
  "A loan big enough to need an institution can be shared among lenders of every size.",
  "Borrowers get the full amount without waiting on one big lender to show up.",
  "Unmatched USDG earns in a Morpho USDG vault until a borrower draws it.",
] as const;

export function HowItWorksSection() {
  return (
    <section id="mechanics" className="relative scroll-mt-28 py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="01"
          label="Mechanics"
          title={
            <>
              Six stages take a <span className="accent-word">request</span> to settlement.
            </>
          }
          description="Each loan on Temporal is funded by its own small syndicate. Say a borrower wants 20,000 USDG with tokenized NVDA as collateral. Three lenders might fill it, or thirty, and each one holds a slice at a rate of their choosing. Losses never cross between slices, so whoever priced the risk is the one who carries it."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* The worked example stays in view while the stages scroll past it */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <LoanTicket />
            <div className="surface mt-6 p-5">
              <p className="eyebrow eyebrow-muted">Why split a loan</p>
              <ul className="mt-4 space-y-3 text-[15px] leading-relaxed text-smoke">
                {SYNDICATION.map((point) => (
                  <li key={point} className="flex gap-3">
                    <Spark className="mt-[8px]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* The six stages as numbered cards */}
          <ol className="grid gap-4 sm:grid-cols-2">
            {STAGES.map((stage, i) => (
              <li key={stage.title} className={cn("card card-hover animate-reveal flex flex-col p-6", `delay-${Math.min(i + 1, 5)}`)}>
                <div className="flex items-center justify-between gap-3">
                  <span className="readout inline-flex size-9 items-center justify-center rounded-[10px] bg-mulberry-soft font-mono text-[12px] font-medium text-mulberry">
                    {stage.n}
                  </span>
                  <span className={cn("rounded-full px-2.5 py-1 caption", stage.tone)}>{stage.tag}</span>
                </div>
                <h3 className="mt-5 text-[22px] font-bold leading-tight md:text-[24px]">{stage.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-smoke">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
