import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Ban, Coins, Landmark, Lock, Repeat, Scale, ShieldCheck, Vote, Wallet } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { TokenAddress } from "@/components/TokenAddress";
import { Aurora, DotGrid, Rings, Spark } from "@/components/atmosphere";
import { SITE, docsHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tokenomics",
  description:
    "$TEMPORAL: 1 billion tokens, fixed. No mint function, no emissions, and buybacks paid for out of protocol revenue. Here is what the token does, what it does not do, and how the protocol earns.",
  alternates: { canonical: "/tokenomics" },
};

const FACTS = [
  { label: "Ticker", value: "$TEMPORAL" },
  { label: "Network", value: "Robinhood Chain" },
  { label: "Chain ID", value: String(SITE.chainId) },
  { label: "Total supply", value: "1,000,000,000" },
  { label: "Mint function", value: "None" },
  { label: "Emissions", value: "None" },
] as const;

const SUPPLY = [
  {
    icon: Lock,
    title: "A billion tokens, no more",
    body: "Every token that will ever exist has already been created. Nothing unlocks on a schedule, and no formula adds supply when activity picks up.",
  },
  {
    icon: Ban,
    title: "No mint in the contract",
    body: "The token contract has no mint function, which means nobody can choose to expand the supply. The verified source on Blockscout lets you check this yourself.",
  },
  {
    icon: ShieldCheck,
    title: "Governance has no mint either",
    body: "Changes to parameters pass through a timelock and ship with a published reason. Issuing new $TEMPORAL is outside what that process can do.",
  },
] as const;

const UTILITY = [
  {
    icon: Vote,
    title: "Votes on market parameters",
    body: "Holders of $TEMPORAL vote on fees, haircuts, exposure caps and tier limits. Once a proposal passes, it waits out the timelock and goes live with its reason published next to it.",
  },
  {
    icon: Landmark,
    title: "A say in protocol income",
    body: "Audits, the bug bounty and day-to-day operations are paid for out of fees. Holders decide together what happens with the remainder.",
  },
  {
    icon: Repeat,
    title: "Buybacks paid from fees",
    body: "Part of the protocol's fee income goes to buying back $TEMPORAL. Because that money comes from actual loans, buybacks scale with the market.",
  },
  {
    icon: Scale,
    title: "Rules holders cannot change",
    body: "Three things sit outside any vote: the timelock, the published reason behind every change, and the guarantee that repayment cannot be paused.",
  },
] as const;

const NOT_FOR = [
  {
    icon: Coins,
    title: "No subsidised rates",
    body: "On Temporal, each rate is struck by a borrower with the specific lenders who fund the loan. Nothing is boosted with token rewards, so the APR you are quoted is the APR you get.",
  },
  {
    icon: Wallet,
    title: "Not required to borrow or lend",
    body: "You do not need $TEMPORAL to use the market. Loans are in USDG, collateral is Stock Tokens, and fees are paid in USDG.",
  },
  {
    icon: ShieldCheck,
    title: "Not what keeps Temporal running",
    body: "Revenue comes from four fees, each charged when actual work happens. Those fees would keep the market running whether the token existed or not.",
  },
] as const;

const FEES = [
  { stream: "Origination", payer: "Borrower", rate: "0.25% of the principal" },
  { stream: "Interest share", payer: "Lender, deducted from the payout", rate: "10% of all interest paid" },
  { stream: "Rollover", payer: "Borrower", rate: "0.10% of the principal" },
  { stream: "Liquidation penalty", payer: "Borrower in default", rate: "3 points: 1 to the keeper, 2 split between lenders and the protocol" },
  { stream: "Yield share on idle capital", payer: "Lender", rate: "5% of yield, roadmap" },
] as const;

/**
 * Allocation of the supply. Left empty until the figures are published; the section
 * renders only when this list has entries. Shares are percentages of total supply.
 */
const ALLOCATION: ReadonlyArray<{ bucket: string; share: number; note: string }> = [];

const CELL_HEAD = "eyebrow eyebrow-plain text-[10px]";

export default function TokenomicsPage() {
  return (
    <div className="relative">
      <Header />
      <main>
        {/* Opening: centred, with the facts as one strip beneath */}
        <section className="relative isolate -mt-[72px] overflow-hidden pt-[72px]">
          <Aurora />
          <DotGrid />
          <div
            className="pointer-events-none absolute left-1/2 top-[46%] -z-10 w-[620px] -translate-x-1/2 -translate-y-1/2 opacity-60 md:w-[820px]"
            aria-hidden="true"
          >
            <Rings className="h-auto w-full" />
          </div>

          <div className="container relative pb-16 pt-14 md:pb-24 md:pt-24">
            <div className="mx-auto flex max-w-[820px] flex-col items-center text-center">
              <h1 className="animate-reveal delay-1 mt-6 text-[42px] leading-[1.05] md:text-[64px] lg:text-[76px] [text-wrap:balance]">
                The $TEMPORAL token
                <span className="accent-word block">The token that steers the protocol</span>
              </h1>
              <p className="animate-reveal delay-2 mt-7 max-w-[600px] text-[16px] leading-[1.65] text-smoke md:text-[17px]">
                On Robinhood Chain, $TEMPORAL is the Temporal protocol&apos;s token. Holders vote on the market&apos;s parameters, and part of
                the protocol&apos;s fee income goes toward buying it back.
              </p>
              <div className="animate-reveal delay-3 mt-8">
                <TokenAddress address={SITE.tokenAddress} />
              </div>
              <div className="animate-reveal delay-3 mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
                <Link href={SITE.appHref} className="btn btn-primary btn-lg">
                  Launch the app
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
                <a href={docsHref("resources/revenue")} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-lg">
                  See where revenue comes from
                </a>
              </div>
              <p className="animate-reveal delay-4 mt-5 flex items-center gap-2 text-[12.5px] text-ash">
                <ShieldCheck className="size-3.5 text-mulberry" aria-hidden="true" />
                Supply is fixed with no mint function. Source verified on Blockscout.
              </p>
            </div>
          </div>
        </section>

        {/* Supply */}
        <section id="supply" className="relative scroll-mt-28 bg-white py-20 md:py-28">
          <div className="container">
            <SectionHeading
              index="01"
              label="Supply"
              title={
                <>
                  The supply is final, and <span className="accent-word">no one can add to it.</span>
                </>
              }
              description="If a token's supply can grow, holders are relying on someone's restraint. $TEMPORAL takes that off the table: supply was set at deployment, and nothing in the contract can change it."
            />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {SUPPLY.map((item, i) => (
                <article key={item.title} className="card card-tint card-hover p-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white text-mulberry shadow-sm">
                      <item.icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="index">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[18px] leading-snug">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-smoke">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Allocation, shown once figures are published */}
        {ALLOCATION.length > 0 && (
          <section id="allocation" className="relative scroll-mt-28 py-20 md:py-28">
            <div className="container">
              <SectionHeading
                index="02"
                label="Allocation"
                title="How the billion is split."
                description="Every share of supply, its holder, and the terms it is held on."
              />
              <div className="card mt-14 overflow-hidden">
                <ul>
                  {ALLOCATION.map((row) => (
                    <li key={row.bucket} className="grid gap-3 border-b border-seam-soft px-6 py-5 last:border-b-0 md:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_auto] md:items-center">
                      <div>
                        <p className="text-[15px] font-semibold text-night">{row.bucket}</p>
                        <p className="mt-0.5 text-[13.5px] text-smoke">{row.note}</p>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-linen-2">
                        <div className="h-full rounded-full bg-mulberry" style={{ width: `${row.share}%` }} />
                      </div>
                      <p className="readout text-[15px] font-medium text-night md:text-right">{row.share}%</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        )}

        {/* Utility */}
        <section id="utility" className="relative scroll-mt-28 py-20 md:py-28">
          <div className="container">
            <SectionHeading
              index={ALLOCATION.length > 0 ? "03" : "02"}
              label="Utility"
              title={
                <>
                  Backed by votes and fees, <span className="accent-word">never by emissions.</span>
                </>
              }
              description="$TEMPORAL does two things. Holders help decide how the protocol runs, and fee-funded buybacks link them to the protocol's earnings."
            />
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {UTILITY.map((item, i) => (
                <article key={item.title} className="card card-hover flex flex-col p-6">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <item.icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="index">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[18px] leading-snug">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-smoke">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* What it is not for */}
        <section id="limits" className="relative scroll-mt-28 bg-linen py-20 md:py-28">
          <div className="container">
            <SectionHeading
              index={ALLOCATION.length > 0 ? "04" : "03"}
              label="Limits"
              title={
                <>
                  Three jobs this token <span className="accent-word">was never given.</span>
                </>
              }
              description="Elsewhere, tokens have rented liquidity, gated access to products and covered for weak economics. Temporal is built so this one cannot do any of that."
            />
            <div className="mt-14 grid gap-4 md:grid-cols-3">
              {NOT_FOR.map((item, i) => (
                <article key={item.title} className="card card-hover p-6">
                  <div className="flex items-center justify-between">
                    <span className="icon-tile">
                      <item.icon className="size-[18px]" aria-hidden="true" />
                    </span>
                    <span className="index">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-[18px] leading-snug">{item.title}</h3>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-smoke">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Income */}
        <section id="income" className="relative scroll-mt-28 py-20 md:py-28">
          <div className="container">
            <SectionHeading
              index={ALLOCATION.length > 0 ? "05" : "04"}
              label="Protocol income"
              title={
                <>
                  Revenue is fee income, <span className="accent-word">earned when work gets done.</span>
                </>
              }
              description="Four fees are live today, with a fifth on the roadmap. Each fee is a public parameter, paid in USDG when value moves, and none is folded into a quoted rate."
            />

            {/* Stacked rows on a phone */}
            <div className="mt-14 grid gap-3 md:hidden">
              {FEES.map((fee) => (
                <div key={fee.stream} className="card p-5">
                  <p className="text-[15px] font-semibold text-night">{fee.stream}</p>
                  <p className="readout mt-2 text-[14.5px] text-mulberry">{fee.rate}</p>
                  <p className="mt-1 text-[13px] text-ash">Payer: {fee.payer}</p>
                </div>
              ))}
            </div>

            {/* Table from tablet up */}
            <div className="card mt-14 hidden overflow-hidden md:block">
              <table className="ledger w-full border-collapse text-left text-[14.5px]">
                <thead>
                  <tr>
                    <th scope="col" className="px-6 py-4"><span className={CELL_HEAD}>Fee</span></th>
                    <th scope="col" className="px-6 py-4"><span className={CELL_HEAD}>Paid by</span></th>
                    <th scope="col" className="px-6 py-4"><span className={CELL_HEAD}>Rate</span></th>
                  </tr>
                </thead>
                <tbody>
                  {FEES.map((fee) => (
                    <tr key={fee.stream}>
                      <td className="px-6 py-4 align-top font-semibold text-night">{fee.stream}</td>
                      <td className="px-6 py-4 align-top text-smoke">{fee.payer}</td>
                      <td className="readout px-6 py-4 align-top text-mulberry">{fee.rate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-6 flex max-w-3xl items-start gap-3 text-[13.5px] leading-relaxed text-ash">
              <Spark className="mt-[7px]" />
              Those fees cover audits, the bug bounty and operating costs, and part of them goes to $TEMPORAL
              buybacks.
            </p>
          </div>
        </section>

        {/* Closing */}
        <section className="relative isolate overflow-hidden">
          <Aurora />
          <div className="container flex flex-col items-center pb-24 pt-20 text-center md:pb-32 md:pt-28">
            <p className="eyebrow">Get involved</p>
            <h2 className="mt-6 max-w-3xl text-[34px] leading-[1.08] md:text-[52px] [text-wrap:balance]">
              Hold $TEMPORAL. <span className="accent-word">Have a say in the market.</span>
            </h2>
            <p className="mt-6 max-w-2xl text-[16px] leading-relaxed text-smoke">
              Holders decide the parameters the market uses and benefit from its growth via buybacks. Every fee is
              public, and Blockscout has the verified source. This page is not investment advice.
            </p>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <a href={SITE.docsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                Read the docs
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <Link href="/" className="btn btn-secondary btn-lg">
                Return home
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
