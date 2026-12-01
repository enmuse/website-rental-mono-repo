---
trigger: model_decision
description: Ideal WNC contractor demographic profile, cold SMS/MMS pitch format, and strict 4-point Proof-of-Life anti-hallucination rules for data/clients.json.
---

# Real-Contractor Verification & Outreach Rules

- **Zero Synthetic Placeholders**: NEVER fabricate company names, domains, or phone numbers. Every entry in `data/clients.json` / `ops-control-828` must verify:
  1. Registry (NC SoS, NCLBGC, HBA, BBB, or Chamber).
  2. Active web presence (resolving domain, GBP, or verified directory).
  3. Verified dispatch phone from official/public sources.
  4. Named human principal/owner.
- **Target Profile**: WNC high-ticket trades (\$2.5k–\$25k+ avg ticket), 1–8 person crews, PageSpeed `<45/100`, direct owner cell.
- **Cold MMS Pitch**: Hook + PageSpeed contrast (current vs 100/100 preview at `https://preview.ridgelinetrade.com/sites/<slug>/`) + \$49/mo flat, zero setup, no contracts.
