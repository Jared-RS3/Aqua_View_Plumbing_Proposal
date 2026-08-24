# Aqua View Plumbing — Website Proposal

Daybreak proposal `DB-AVP-002 · V2`, built to the house style in
[PROPOSAL-SYSTEM.md](PROPOSAL-SYSTEM.md).

| | |
| --- | --- |
| Client | Daniel Klopper · Aqua View Plumbing |
| Quoted | R12,000 — 15 hrs at R800/hr |
| Post-launch | R700/hr, quoted before any work starts |
| Pages | 6 · one A4 sheet each |
| Valid until | 7 September 2026 |

The cover is the client's own flyer, circle-cropped onto the dark sheet.

## Files

```
index.html     the 6 sections
styles.css     tokens, components, print rules
script.js      the data layer + navigation
assets/        client photography
netlify.toml   publish = "."
```

No build step and no dependencies — open `index.html` in a browser.
(The `package.json` in this repo is unrelated to the deck.)

## Changing a figure

Every price and hour count is derived in [script.js](script.js) — nothing is
typed into the HTML. Edit `scope` and the ledger, the total and the deposit /
balance split all re-total together. `buildRate` (R800) drives the build fee;
`proposalData.hourlyRate` (R700) drives post-launch work.

Third-party running costs live in `runningCosts`; the annual figure on page 03
is summed from it.

## Deploy

Netlify, no build command, publish `.`.

## PDF

The PRINT / PDF button calls `window.print()`. Print at A4, scale 100%,
background graphics on — 6 sheets, one section per sheet.
[Aqua-View-Plumbing-Proposal.pdf](Aqua-View-Plumbing-Proposal.pdf) is the
current export.
