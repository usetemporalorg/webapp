import { SectionHeading } from "@/components/SectionHeading";
import { Spark } from "@/components/atmosphere";

const PRECEDENTS = [
  {
    event: "Maple and Orthogonal Trading",
    when: "Dec 2022",
    loss: "$36M",
    what: "Orthogonal hid its FTX exposure until the funds had vanished. The default wiped out nearly 30% of Maple's total lending.",
    lesson: "If you cannot audit the borrower, an unsecured credit line is a wager. Every Temporal position carries more collateral than debt, and the contract enforces it.",
  },
  {
    event: "Goldfinch",
    when: "2023 to 2026",
    loss: "$18M",
    what: "Tugende, Stratos and Lend East each defaulted. The protocol went into maintenance mode, and GFI shed 99.8% of its value.",
    lesson: "Covenants mean nothing to a blockchain. Off-chain collection drags on for years and gets back cents on the dollar. Temporal recovers by liquidating, so no court is ever involved.",
  },
  {
    event: "Centrifuge ConsolFreight and Harbor",
    when: "2023",
    loss: "$4M",
    what: "Lending piled up on a handful of obligors. Maker was one of the exposed parties, and redemptions sat frozen for months.",
    lesson: "The harm comes from concentration. With per-token caps and fully separate syndicates, a single bad loan cannot trap anybody else's money.",
  },
  {
    event: "Edel Finance and wGOOGLx",
    when: "Jul 2026",
    loss: "$403K",
    what: "Nothing was wrong with the price feed. An attacker drove the exchange rate on a wrapper up to 78 times its real level, and the protocol took the number at face value.",
    lesson: "Price the exact token you hold and nothing else. Temporal never values wrappers, or anything built on top of one.",
  },
] as const;

export function LessonsSection() {
  return (
    <section id="precedents" className="relative scroll-mt-28 bg-white py-20 md:py-28">
      <div className="container">
        <SectionHeading
          index="06"
          label="Precedents"
          title="The ledger went on-chain. The credit risk never moved an inch."
          description="Four collapses from the last wave of RWA credit, what each one cost, and the lesson it left behind. The contracts enforce all four of those lessons."
        />

        <div className="scrollbar-none -mx-6 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 lg:mx-0 lg:grid lg:grid-cols-4 lg:overflow-visible lg:px-0">
          {PRECEDENTS.map((item, i) => (
            <article
              key={item.event}
              className={`animate-reveal delay-${i + 1} card card-tint card-hover flex w-[300px] shrink-0 snap-start flex-col p-6 lg:w-auto`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="readout font-mono text-[30px] font-medium leading-none text-scarlet-deep">{item.loss}</span>
                <span className="caption text-ash">{item.when}</span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold leading-snug">{item.event}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-smoke">{item.what}</p>
              <div className="mt-auto border-t border-seam pt-4">
                <p className="flex items-center gap-2 caption text-mulberry">
                  <Spark />
                  What it taught us
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-night">{item.lesson}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
