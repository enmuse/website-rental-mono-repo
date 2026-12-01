---
trigger: glob
globs: "sites/**"
---

# Client Rental Site Architecture & Non-Compete SEO Rules

- **Isolation**: `sites/<client-slug>/` must have zero imports from sibling client folders.
- **100/100 PageSpeed**: Inline all CSS in `<style id="inlined-styles">`, system font stack (`-apple-system, BlinkMacSystemFont, ...`), vanilla JS only, compressed inline SVGs.
- **Non-Compete SEO**: Never target generic WNC corridor keywords (`emergency tree removal asheville nc`) belonging to `wnc[trade].com`. Use `LocalBusiness` schema with verified GeoCoordinates, license, and phone. Zero links to WNC Trade Network until corridor lease is signed.
- **Scripted Edits**: Use `/scripts/` automation rather than hand-editing repetitive HTML/JSON.
