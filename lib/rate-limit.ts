import "server-only";

import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * Fixed-window rate limiting for public forms, backed by
 * `public.consume_rate_limit`. The database only ever sees keyed digests,
 * never the raw address or email value.
 */

function rateLimitDigest(value: string): string {
  // The service key is already required for these actions and is a safe
  // fallback for local setup. Production may use a dedicated secret for
  // easier rotation.
  const secret =
    process.env.CONTACT_RATE_LIMIT_SECRET?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!secret) throw new Error("Contact rate-limit secret is not configured.");

  return createHmac("sha256", secret).update(value).digest("hex");
}

export async function clientAddress(): Promise<string | null> {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0];
  const value = forwarded?.trim() || requestHeaders.get("x-real-ip")?.trim();
  return value ? value.slice(0, 128) : null;
}

/**
 * Consumes one hit per-email and, when known, per-address. Resolves to true
 * when both are within their limits. Throws on a database error.
 */
export async function withinRateLimits(
  supabase: ReturnType<typeof createAdminClient>,
  prefix: string,
  email: string,
  limits: { email: number; address: number; windowSeconds: number },
): Promise<boolean> {
  const address = await clientAddress();
  const checks = [
    supabase
      .rpc("consume_rate_limit", {
        p_scope: `${prefix}:email`,
        p_key_hash: rateLimitDigest(email.toLowerCase()),
        p_limit: limits.email,
        p_window_seconds: limits.windowSeconds,
      })
      .single(),
  ];
  if (address) {
    checks.push(
      supabase
        .rpc("consume_rate_limit", {
          p_scope: `${prefix}:ip`,
          p_key_hash: rateLimitDigest(address),
          p_limit: limits.address,
          p_window_seconds: limits.windowSeconds,
        })
        .single(),
    );
  }

  const results = await Promise.all(checks);
  const rateError = results.find((result) => result.error)?.error;
  if (rateError) throw rateError;
  return results.every(
    (result) => (result.data as { allowed?: boolean } | null)?.allowed === true,
  );
}
