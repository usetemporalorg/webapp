import { Blocks, CircleDollarSign, Fingerprint, Network, Radio, Zap } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Aurora } from "@/components/atmosphere";

const FACTS = [
  { label: "Chain ID", value: "4663" },
  { label: "Stack", value: "Arbitrum Nitro" },
  { label: "Settles to", value: "Ethereum" },
  { label: "Mainnet since", value: "1 Jul 2026" },
  { label: "Typical tx fee", value: "$0.001" },
] as const;

const FEATURES = [
  {
    icon: Blocks,
    title: "Stock Tokens you fully control",
    body: "A listed broker issues AAPL, NVDA, SPY and others as plain ERC-20s, with a custodied share behind every token. Custody stays with you and transfers have no hooks. Splits and dividends are handled inside the token through ERC-8056.",
  },
  {
    icon: Radio,
    title: "Chainlink pricing, 24 hours a day, 5 days a week",
    body: "Health checks run on Data Feeds and auctions are priced from Data Streams. A market status flag lets the contract know when trading has closed. With the Sequencer Uptime Feed, an outage becomes a pause the system expects rather than a shock.",
  },
  {
    icon: CircleDollarSign,
    title: "USDG as the settlement asset",
    body: "The Global Dollar is issued natively on this chain by Paxos, regulated in the EU under MiCA, and already lent through Robinhood Earn. Markets in USDe or USDC could come later, each set up in isolation.",
  },
  {
    icon: Zap,
    title: "Fast blocks and near-zero fees",
    body: "Blocks arrive every 250 ms and preconfirmations take 100 ms. Most transactions cost around a tenth of a cent. Fills and liquidations settle well before the price has a chance to drift.",
  },
  {
    icon: Fingerprint,
    title: "Smart accounts built in",
    body: "The chain supports ERC-4337 and EIP-7702 today. Lender offers are signed gas-free, and borrowers approve and borrow in one step. EIP-1271 covers verification for contract wallets.",
  },
  {
    icon: Network,
    title: "Liquidity close at hand",
    body: "Uniswap, 1inch and Morpho Blue already run on this chain. Lender funds waiting for a match earn yield in a USDG Morpho vault. Arbitrageurs are on hand to bid whenever an auction starts.",
  },
] as const;

export function ChainSection() {
  return (
    <section id="chain" className="relative isolate scroll-mt-28 overflow-hidden bg-linen py-20 md:py-28">
      <Aurora faint />
      <div className="container">
        <SectionHeading
          index="04"
          label="Robinhood Chain"
          title={
            <>
              We run where a broker issues <span className="accent-word">real stocks</span> on-chain.
            </>
          }
          description="This is the only L2 that combines plain ERC-20 tokenized equities, a Chainlink feed for each of them, permissionless deployment and a broker's own customers. A lending market needs every one of those together, which is why Temporal is here."
        />

        {/* Spec strip */}
        <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {FACTS.map((fact, i) => (
            <div key={fact.label} className={`animate-reveal delay-${Math.min(i + 1, 5)} card px-5 py-4`}>
              <dt className="caption text-ash">{fact.label}</dt>
              <dd className="readout mt-2 font-mono text-[19px] font-medium text-night md:text-[21px]">{fact.value}</dd>
            </div>
          ))}
        </dl>

        {/* What the chain gives a lending market */}
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <article key={feature.title} className="card card-hover flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="icon-tile">
                  <feature.icon className="size-[18px]" aria-hidden="true" />
                </span>
                <span className="index">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold leading-snug">{feature.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-smoke">{feature.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
