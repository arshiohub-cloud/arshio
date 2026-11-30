import { redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

/**
 * Verifies an active Supabase session and admin role via RPC `has_role`.
 * Redirects unauthenticated or unauthorized users to `/admin/login`.
 */
export async function requireAdminSession() {
  const { data: userData, error: userErr } = await supabase.auth.getUser();
  if (userErr || !userData.user) {
    throw redirect({ to: "/admin/login", replace: true });
  }

  const { data: isAdmin, error: roleErr } = await supabase.rpc("has_role", {
    _user_id: userData.user.id,
    _role: "admin",
  });

  if (roleErr || !isAdmin) {
    await supabase.auth.signOut().catch(() => {
      /* ignore signOut error */
    });
    throw redirect({ to: "/admin/login", replace: true });
  }

  return { user: userData.user };
}
