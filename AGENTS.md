<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Use TanStack Start route modules with a shared `SiteShell`; this preserves SSR, typed navigation, and consistent global navigation.
- Keep image search behind `/api/pexels` with graceful local fallbacks; this protects the Pexels key and keeps pages resilient.
- Store personalized SMART MUM data in Lovable Cloud with user-scoped policies; this keeps profiles and saved items private.
