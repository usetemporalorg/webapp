"use client";

import { useEffect, useState } from "react";
import { useSession } from "@/components/platform/PlatformProviders";
import { RequireAuth } from "@/components/platform/PlatformShell";
import { useAsync } from "@/components/platform/usePlatformData";
import { Badge, Button, Console, ConsoleHeader, Field, Input, Notice, Panel, PanelHeader, Skeleton } from "@/components/platform/ui";
import { Blockie } from "@/components/Blockie";
import { Briefcase, Gavel, HandCoins, Radio, UserRound, type LucideIcon } from "lucide-react";
import { shortAddress } from "@/lib/platform/format";
import { getMyAttestations, upsertProfile } from "@/lib/platform/queries";
import { fmtDate, friendlyError } from "@/lib/platform/format";
import { platformEnv } from "@/lib/platform/env";

export default function SettingsPage() {
  return (
    <>
      <ConsoleHeader
        eyebrow="Settings"
        title="Your account and access."
        description="Set the name you use on Temporal. You can also see which wallet signs for you and any roles the registry has attested to that address."
      />
      <Console>
        <RequireAuth title="Sign in to manage your settings">
          <Settings />
        </RequireAuth>
      </Console>
    </>
  );
}

const ROLES = ["BORROWER", "LENDER_PROFESSIONAL", "LENDER_RETAIL", "LIQUIDATOR", "RELAYER"] as const;

const ROLE_INFO: Record<(typeof ROLES)[number], { title: string; body: string; icon: LucideIcon }> = {
  BORROWER: { title: "Borrower", body: "Borrow USDG with Stock Tokens as collateral by posting requests.", icon: HandCoins },
  LENDER_PROFESSIONAL: { title: "Professional lender", body: "For professional clients like market makers or credit funds who fund slices.", icon: Briefcase },
  LENDER_RETAIL: { title: "Retail lender", body: "Lend into slices wherever local rules allow retail lenders.", icon: UserRound },
  LIQUIDATOR: { title: "Liquidator", body: "Bid on collateral at auction, or take it directly if a loan is settled in kind.", icon: Gavel },
  RELAYER: { title: "Relayer", body: "Submit signed requests for borrowers, acting on their behalf.", icon: Radio },
};

function Settings() {
  const { api, userId, walletAddress, email, profile, refreshProfile } = useSession();
  const attestations = useAsync(() => getMyAttestations(api), [api, userId]);
  const [displayName, setDisplayName] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setDisplayName(profile?.display_name ?? "");
  }, [profile]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId) return;
    setSaving(true);
    setError(null);
    setMsg(null);
    try {
      await upsertProfile(api, { display_name: displayName || null, wallet_address: walletAddress, email });
      await refreshProfile();
      setMsg("Changes saved.");
    } catch (err) {
      setError(friendlyError(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <Panel>
        <div className="flex items-center gap-4">
          <span className="size-16 shrink-0 overflow-hidden rounded-full ring-4 ring-mulberry-soft">
            {walletAddress ? <Blockie address={walletAddress} className="block size-full" /> : <span className="block size-full bg-linen-2" />}
          </span>
          <div className="min-w-0">
            <p className="truncate font-display text-[22px] leading-tight text-night">{profile?.display_name || "Your profile"}</p>
            <p className="readout truncate text-[13px] text-ash">{walletAddress ? shortAddress(walletAddress) : "No wallet yet"}</p>
          </div>
        </div>

        <form onSubmit={save} className="mt-6 space-y-4">
          <Field label="Display name" hint="Only you see this name. Everyone on the public book is shown by address.">
            <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Optional" />
          </Field>
          <Field label="Wallet">
            <Input value={walletAddress ?? ""} readOnly className="readout text-[13px]" />
          </Field>
          <Field label="Email">
            <Input value={email ?? ""} readOnly />
          </Field>
          <Field label="User id">
            <Input value={userId ?? ""} readOnly className="readout text-[12px]" />
          </Field>
          {msg && <Notice tone="success">{msg}</Notice>}
          {error && <Notice tone="error">{error}</Notice>}
          <Button type="submit" disabled={saving} className="w-full">
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </form>
      </Panel>

      <Panel>
        <PanelHeader
          eyebrow="Eligibility"
          title="Roles this wallet holds"
          description="Attestations come from the KYC provider after you clear identity, sanctions and residency checks. Only three things go into the registry: your role, a jurisdiction class and an expiry date."
        />
        {attestations.loading && !attestations.data ? (
          <Skeleton rows={5} />
        ) : (
          <ul className="space-y-2">
            {ROLES.map((role) => {
              const a = attestations.data?.find((x) => x.role === role && x.status === "active" && new Date(x.expires_at) > new Date());
              const info = ROLE_INFO[role];
              const Icon = info.icon;
              return (
                <li key={role} className="flex items-center gap-3.5 rounded-[18px] border border-seam-soft bg-white p-3.5">
                  <span className={a ? "icon-tile" : "inline-flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-linen text-ash"}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14px] font-semibold text-night">{info.title}</div>
                    <div className="mt-0.5 text-[12.5px] leading-snug text-ash">
                      {a ? `${a.jurisdiction_class ?? "?"}, class ${a.investor_class ?? "?"}, valid until ${fmtDate(a.expires_at)}` : info.body}
                    </div>
                  </div>
                  <Badge tone={a ? "fern" : "muted"}>{a ? "active" : "not issued"}</Badge>
                </li>
              );
            })}
          </ul>
        )}
        <p className="mt-5 rounded-2xl bg-linen px-4 py-3 text-[12.5px] leading-relaxed text-smoke">
          Attestations are written by the issuer using the service role, then mirrored to the PermissionRegistry on {platformEnv.chainName}. If you want to start onboarding, get in touch with us.
        </p>
      </Panel>
    </div>
  );
}
