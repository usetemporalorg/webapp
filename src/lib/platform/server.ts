import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { PrivyClient } from "@privy-io/server-auth";

/** Header the database reads to learn which user a service-role request is acting for (see app_user_id()). */
export const ACTOR_HEADER = "x-temporal-actor";

export class ApiError extends Error {
  constructor(
    message: string,
    public status = 400
  ) {
    super(message);
  }
}

/** Verify the Privy access token on an incoming request and return the Privy user id. */
export async function verifyPrivyRequest(req: Request): Promise<string> {
  const appId = process.env.NEXT_PUBLIC_PRIVY_APP_ID;
  const appSecret = process.env.PRIVY_APP_SECRET;
  if (!appId || !appSecret) throw new ApiError("Server is missing Privy config: set PRIVY_APP_SECRET and NEXT_PUBLIC_PRIVY_APP_ID.", 500);

  const auth = req.headers.get("authorization") ?? "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7) : null;
  if (!token) throw new ApiError("No bearer token sent", 401);

  try {
    const claims = await new PrivyClient(appId, appSecret).verifyAuthToken(token);
    return claims.userId;
  } catch {
    throw new ApiError("Privy token expired or not valid", 401);
  }
}

/**
 * Service-role Supabase client acting on behalf of `actorId`. The actor id travels as a request header that
 * `app_user_id()` trusts only when the JWT role is `service_role`, so the security-definer functions and
 * ownership checks in the schema see the real user.
 */
export function createServiceClient(actorId: string): SupabaseClient {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new ApiError("Server is missing Supabase config: set SUPABASE_SERVICE_ROLE_KEY and NEXT_PUBLIC_SUPABASE_URL.", 500);
  assertServiceRoleKey(key);
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { headers: { [ACTOR_HEADER]: actorId } },
  });
}

/**
 * Fail fast with a clear message when the configured key is not a service-role key. Supabase issues two
 * shapes: legacy JWT keys (whose payload carries `role`) and the newer `sb_secret_...` / `sb_publishable_...`
 * keys. The anon or publishable key would silently run under row-level security and every write would fail.
 */
function assertServiceRoleKey(key: string) {
  if (key.startsWith("sb_secret_")) return;
  if (key.startsWith("sb_publishable_")) {
    throw new ApiError("SUPABASE_SERVICE_ROLE_KEY holds a publishable key. Replace it with the secret service-role key (Project Settings, API keys).", 500);
  }
  if (key.startsWith("eyJ")) {
    try {
      const payload = JSON.parse(Buffer.from(key.split(".")[1] ?? "", "base64url").toString("utf8")) as { role?: string };
      if (payload.role === "service_role") return;
      throw new ApiError(
        `SUPABASE_SERVICE_ROLE_KEY has role "${payload.role ?? "unknown"}", but service_role is required. In Project Settings, API keys, copy the service_role one instead.`,
        500
      );
    } catch (e) {
      if (e instanceof ApiError) throw e;
      throw new ApiError("SUPABASE_SERVICE_ROLE_KEY is unreadable as a Supabase key.", 500);
    }
  }
  throw new ApiError("SUPABASE_SERVICE_ROLE_KEY does not match any known Supabase service-role key format.", 500);
}
