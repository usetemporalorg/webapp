"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Clock, Coins, HandCoins, Telescope } from "lucide-react";
import { useSession } from "@/components/platform/PlatformProviders";
import { useMarketData } from "@/components/platform/usePlatformData";
import { Address, Badge, Console, ConsoleHeader, EmptyState, LtvGauge, Notice, Panel, PanelHeader, Skeleton } from "@/components/platform/ui";
import { TokenAvatar } from "@/components/TokenAvatar";
import { fmtBps, fmtCompact, fmtCountdown, fmtMoney, fmtTerm } from "@/lib/platform/format";
import { indicativeRate, num } from "@/lib/platform/math";

const DOORS = [
  {
    href: "/platform/borrow",
    icon: HandCoins,
    eyebrow: "Borrowers",
    title: "Borrow on your Stock Tokens",
    body: "Put up collateral and set a ceiling on the APR you'll pay. Lenders then fund your request in slices.",
  },
  {
    href: "/platform/lend",
    icon: Coins,
    eyebrow: "Lenders",
    title: "Lend at a rate you set",
    body: "Signing a standing or targeted offer costs nothing. Every slice is its own position, and losses are never pooled.",
  },
  {
    href: "/platform/explorer",
    icon: Telescope,
    eyebrow: "Anyone",
    title: "Open the Explorer",
    body: "Browse each on-chain loan, slice and event alongside the parameters in force at the time.",
  },
] as const;

const tierTone = (tier: number) => (tier === 1 ? "mulberry" : tier === 2 ? "fern" : "saffron");

export default function OverviewPage() {
  const { authenticated, login } = useSession();
  const { data, loading, error, marketById } = useMarketData();

  const settlementAsset = data?.config.chain.settlement_asset || data?.markets[0]?.loan_symbol || "";
  const bookCoverage = data ? Math.min(100, (num(data.stats?.open_lend_capacity) / Math.max(num(data.stats?.open_demand), 1)) * 100) : 0;
  const liquidations = data?.stats?.liquidations ?? 0;
  const term = data ? (data.config.terms.includes(2_592_000) ? 2_592_000 : data.config.terms[0]) : 0;

  return (
    <>
      <ConsoleHeader
        variant="sky"
        eyebrow="Overview"
        title="The order book, as it is now."
        description="What you see here is read directly from the shared order book, with nothing cached in between. Anyone can find these same requests, offers and loans in the Explorer."
        action={
          !authenticated ? (
            <button type="button" onClick={login} className="btn btn-light cursor-pointer">
              Sign in to get started
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          ) : (
            <Link href="/platform/borrow" className="btn btn-light">
              Request a loan
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          )
        }
        stats={[
          {
            label: "Outstanding principal",
            value: data ? fmtCompact(data.stats?.outstanding_principal, settlementAsset) : "…",
            hint: data ? `${data.stats?.active_loans ?? 0} active loans` : undefined,
          },
          {
            label: "Open lend capacity",
            value: data ? fmtCompact(data.stats?.open_lend_capacity, settlementAsset) : "…",
            hint: data ? `${data.stats?.open_offers ?? 0} standing and targeted offers open` : undefined,
            accent: "mulberry",
          },
          {
            label: "Open demand",
            value: data ? fmtCompact(data.stats?.open_demand, settlementAsset) : "…",
            hint: data ? `${data.stats?.open_requests ?? 0} open requests, offers cover ${bookCoverage.toFixed(0)}%` : undefined,
          },
          {
            label: "Liquidations",
            value: data ? String(liquidations) : "…",
            hint: data ? `${data.stats?.repaid_loans ?? 0} fully repaid, zero bad debt` : undefined,
            accent: data ? (liquidations > 0 ? "scarlet" : "fern") : undefined,
          },
        ]}
      />

      <Console className="space-y-6">
        {error && <Notice tone="error">{error}</Notice>}

        <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <Panel>
            <PanelHeader
              eyebrow="Markets"
              title="Collateral, LTV limits and indicative rates"
              description={`Prices and tier limits come from the protocol configuration. For the indicative APR we take the lowest open offer that still has capacity at ${term ? fmtTerm(term) : "the listed term"}.`}
            />
            {loading && !data ? (
              <Skeleton rows={4} />
            ) : data && data.markets.length === 0 ? (
              <EmptyState title="No markets listed" body="Add rows to the markets table directly, or load them from supabase/seed.sql." />
            ) : (
              <ul className="space-y-2.5">
                {data?.markets.map((m) => {
                  const p = data.prices[m.id];
                  const rate = term ? indicativeRate(data.offers, m.id, m.tier, term) : null;
                  return (
                    <li key={m.id} className="rounded-[20px] border border-seam-soft bg-porcelain/50 p-4 transition-colors hover:border-mulberry-line hover:bg-white">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                        <div className="flex min-w-[180px] flex-1 items-center gap-3">
                          <TokenAvatar symbol={m.collateral_symbol} size={40} />
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-[15px] font-semibold text-night">{m.collateral_symbol}</span>
                              <Badge tone={tierTone(m.tier)}>Tier {m.tier_label}</Badge>
                            </div>
                            <div className="truncate text-[12.5px] text-ash">{m.collateral_name}</div>
                          </div>
                        </div>
                        <div className="w-[120px]">
                          {p ? (
                            <>
                              <div className="readout text-[15px] font-semibold text-night">{fmtMoney(p.price, m.loan_symbol)}</div>
                              <div className="text-[12px] text-ash">{p.session.charAt(0).toUpperCase() + p.session.slice(1)} session</div>
                            </>
                          ) : (
                            <span className="text-[13px] text-ash">Awaiting price</span>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-[12px] text-ash">From</div>
                          {rate === null ? (
                            <div className="text-[13px] font-medium text-ash">no offers</div>
                          ) : (
                            <div className="readout font-display text-[20px] leading-none text-mulberry-deep">{fmtBps(rate)}</div>
                          )}
                        </div>
                      </div>
                      <LtvGauge limitsOnly ltvBps={0} maxBps={m.max_ltv_bps} liqBps={m.liq_ltv_bps} className="mt-4" />
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>

          <Panel>
            <PanelHeader
              eyebrow="Open requests"
              title="Needs funding"
              action={
                <Link href="/platform/lend" className="btn btn-secondary btn-sm">
                  Open the book
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              }
            />
            {loading && !data ? (
              <Skeleton />
            ) : data && data.requests.length === 0 ? (
              <EmptyState title="No open requests" body="As soon as a borrower posts a request, it will be listed here." />
            ) : (
              <ul className="space-y-1">
                {data?.requests.slice(0, 6).map((r) => {
                  const m = marketById[r.market_id];
                  return (
                    <li key={r.id} className="flex items-center gap-3 rounded-2xl px-2 py-3 transition-colors hover:bg-linen">
                      {m && <TokenAvatar symbol={m.collateral_symbol} size={36} />}
                      <div className="min-w-0 flex-1">
                        <div className="readout truncate text-[14px] font-semibold text-night">{fmtMoney(r.principal, m?.loan_symbol ?? "", 0)}</div>
                        <div className="mt-0.5 flex min-w-0 items-center gap-1.5 text-[12px] text-ash">
                          <span className="truncate">
                            on {fmtMoney(r.collateral_amount, m?.collateral_symbol ?? "", 2)} · up to {fmtBps(r.max_apr_bps)} · {fmtTerm(r.term_seconds)}
                          </span>
                        </div>
                      </div>
                      <div className="hidden shrink-0 sm:block">
                        <Address address={r.borrower_address} size={20} className="[&>span:last-child]:text-[12px] [&>span:last-child]:text-ash" />
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-saffron-soft px-2.5 py-1 text-[11.5px] font-semibold text-saffron-deep" title="Launch window">
                        <Clock className="size-3" aria-hidden="true" />
                        {fmtCountdown(r.fill_deadline)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Panel>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {DOORS.map((d) => {
            const Icon = d.icon;
            return (
              <Link key={d.href} href={d.href} className="card card-hover group flex flex-col p-6">
                <span className="flex items-center justify-between">
                  <span className="icon-tile">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-linen text-smoke transition-all group-hover:bg-mulberry group-hover:text-white">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </span>
                <span className="mt-6 text-[12px] font-semibold text-mulberry-deep">{d.eyebrow}</span>
                <span className="mt-1 block font-display text-[21px] leading-tight text-night">{d.title}</span>
                <span className="mt-2 block text-[13.5px] leading-relaxed text-smoke">{d.body}</span>
              </Link>
            );
          })}
        </div>
      </Console>
    </>
  );
}
