import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Verifies the caller is a signed-in admin. Returns { isAdmin, userId, email }.
 */
export const whoAmI = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase.rpc("has_role", {
      _user_id: context.userId,
      _role: "admin",
    });
    if (error) throw new Error(error.message);
    return {
      isAdmin: !!data,
      userId: context.userId,
      email: (context.claims as { email?: string })?.email ?? null,
    };
  });
