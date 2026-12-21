<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Application architecture
- Keep social metadata in the shared leaf-route head helper and render the official preview from scripts/og-preview.html; this avoids duplicate image tags and preserves exact logo geometry in reproducible exports.
- Keep the marketing website and business onboarding in focused LurdDesk components with public content routes; this keeps the homepage usable while giving each section shareable metadata.
- Define visual styling and configurable brand accents in global semantic CSS tokens; this keeps storefronts and previews consistent.
- Create business ownership through the signup trigger or authenticated launch RPC and store memberships in protected user_roles; editable account metadata must never grant access to an existing business.
- Use authenticated server functions only for staff invitations after checking owner membership; ordinary queue reads and updates use the user-scoped client and RLS.
- Expose customer storefronts and private ticket tracking through narrow public RPCs; never expose private ticket rows or internal notes to anonymous visitors.
- Keep one shared auth subscriber in AuthProvider; session-aware navigation and operator views use that context.
