import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
export const inviteStaff = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator(
    z.object({
      businessId: z.string().uuid(),
      email: z.email(),
      password: z.string().min(8).max(100),
      redirectTo: z.url(),
    }),
  )
  .handler(async ({ data, context }) => {
    const { data: membership, error: roleError } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("business_id", data.businessId)
      .eq("user_id", context.userId)
      .maybeSingle();
    if (roleError || membership?.role !== "owner")
      throw new Error("Only the desk owner can add a staff account.");
    const target = new URL(data.redirectTo);
    const requestOrigin = (await import("@tanstack/react-start/server"))
      .getRequest()
      .headers.get("origin");
    if (!requestOrigin || target.origin !== requestOrigin || target.pathname !== "/desk.html")
      throw new Error("Invalid invitation destination.");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: invite, error } = await supabaseAdmin.auth.admin.inviteUserByEmail(data.email, {
      redirectTo: data.redirectTo,
    });
    if (error || !invite.user)
      throw new Error(error?.message || "Could not send the staff invitation.");
    const { error: passwordError } = await supabaseAdmin.auth.admin.updateUserById(invite.user.id, {
      password: data.password,
    });
    const { error: insertError } = passwordError
      ? { error: passwordError }
      : await supabaseAdmin
          .from("user_roles")
          .insert({ user_id: invite.user.id, business_id: data.businessId, role: "staff" });
    if (insertError) {
      await supabaseAdmin.auth.admin.deleteUser(invite.user.id);
      throw new Error("The staff account could not be created. Please try again.");
    }
    return { email: data.email };
  });
