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

## Project rules

- All visible text, names and the song file path live in `src/story/config.ts`; scenes never hard-code copy. Why: the owner edits wording in one place.
- The storybook is client-only: `src/routes/index.tsx` lazy-loads `src/components/story/Storybook.tsx` behind `<ClientOnly>`; scenes are in `src/components/story/scenes/`, cats in `src/components/cats/`. Why: GSAP, Three.js and Web Audio need the browser.
- Every GSAP timeline is built in full, then jumped to its end with `tl.progress(1)` when `prefersReducedMotion()` is true. Why: reduced-motion users get the same end state without the movement.
- Three.js stays in the single lazy `HeartsLayer`, which renders nothing if WebGL fails. Why: the story must work without 3D.
- WebGL and confetti colours come from `story.palette` (hex); everything else uses the tokens in `src/styles.css`.
