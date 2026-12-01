# website-rental-mono-repo

WNC \$49/mo contractor rental websites (`sites/<client>/`) & preview portal (`barebones3d/website-rental-mono-repo`, Bare Bones 3D LLC).

## Commands
- `./scripts/agent-run.sh verify` — Run `scripts/test_sites_compliance.py` + syntax checks
- `./scripts/agent-run.sh test` — `python3 scripts/test_sites_compliance.py`
- `python3 scripts/deploy_cloudflare_pages.py` — Deploy to Cloudflare Pages

## Invariants
- **Site Isolation & 100/100 PageSpeed**: Each client site in `sites/<client-slug>/` is standalone with inlined `<style id="inlined-styles">`, system fonts, inline SVGs, zero React/jQuery/cross-site imports.
- **Strict Non-Compete SEO**: Rental sites target brand NAP/entity queries (`LocalBusiness` schema) with zero links to the 19 WNC Trade Network domains until corridor lease is signed.
- **Zero Synthetic Contractors**: Every contractor in `data/clients.json` and `sites/` MUST pass the 4-point Proof-of-Life verification (no fake companies, domains, or phones).

## Deeper Rules
- @.agents/rules/client-site-standards.md
- @.agents/rules/contractor-verification.md
