# Pitfalls

These problems occurred during the update to the 2026 rulebook (July 2026 file).
Look for them again in each new rulebook.

## Text extraction

- `pdftotext -raw` and `pdftotext -layout` do not keep the column structure of
  Appendix A. The `-raw` text of the December 2025 file did not contain the FSP
  vehicle list. Thus, use `scripts/appendix_a.py`, which reads the x-position of
  each line from `pdftotext -bbox-layout`.
- The default `pdftotext` text (`rules.txt`) is correct for `main.go`. Do not
  change the mode in `generate_rules_txt.sh`.
- In the table of contents of the July 2026 file, some subchapter names have a
  space before the dot leaders ("13.1 Authorized Modifications ......"). The body
  heading does not have this space. Thus `getSubChapters` in `main.go` must
  remove the space (`strings.TrimSpace`). Without this, `go run main.go` stopped
  with a nil pointer error.
- Some page footers have an incorrect year ("192 — 2025 SCCA® National Solo®
  Rules" in the 2026 book). The page-number patterns must accept each year.
- A font change can split one printed line into two `pdftotext` lines at the
  same y-position ("Mustang" + "(non-GT350,"). `appendix_a.py` joins them
  (`join_split_lines`). Some pages also have small "ghost" text (for example
  "non-" at x = 180 near an Isuzu entry). It goes into the nearest entry.
- The right column starts at x >= 191 (page width 396 pt). Lines with a smaller
  x belong to the left column (`RIGHT_COLUMN_X`).
- Street Prepared make headings can use two lines and name many makes
  ("Chevrolet, Pontiac, Buick," + "Oldsmobile, Geo, & Suzuki"). A heading that
  ends with "," or "&" continues on the next line. `compare` splits such a
  heading into the allSoloCars make keys (`template_makes`).
- Advertisement text (Tire Rack) is on some Appendix A pages. `appendix_a.py`
  ignores the known advertisement lines (`AD_RE`). If a new advertisement
  occurs, an entry with tire names or a phone number shows it. Add the new text
  to `AD_RE`.

## Rulebook text

- Typos in year ranges: "(2020-235)" (BMW 3 Series G20, FS). The extractor gives
  a warning. Use the range that agrees with the other categories.
- Typos in names: "EGallardo", "Ionic 5", "exclc.", "Civis Si", "Leguna Seca".
- Year formats: "(1993.5-98)" means 1993-1998. "(1992-10)" means 1992-2010. "(AWD/Performance 18-23)" means
  2018-2023. "(1993½-98)" means 1993-1998. "(2017-26, exc. Quadrifoglio Revial)"
  has text after the years. "(MORIZO Edition (2023-24 )" has a missing ")".
- An entry can be in two Street classes. Examples in the 2026 book:
  - MINI Cooper Hardtop S (F65/F66, 2025): GS lists the S for 2025, and HS lists
    "Cooper Hardtop (incl. S, ...) (2025-26)".
  - Tesla Model 3 RWD 2024: DS lists "Model 3 (RWD) (2018-24)", and SS lists
    "Model 3 (all) (2024-26)".
  Use the more specific entry and tell the maintainer.
- The 2026 book lists two cars in two Street Prepared classes without "Limited
  Prep": Mitsubishi 3000GT Turbo (CSP and DSP) and Volvo 700 Series (ESP and
  FSP).
- "E36 AMG (2010-16)" in DSP is the E63 AMG.
- A new printing can move a car to a different class without other changes.
  Example: Subaru Legacy 2.5GT moved from GS (December 2025 file) to HS (July
  2026 file).
- A new printing can remove an entry that a Fastrack change added. Example: the
  992.2 911 Carrera (SS, 2025) was in the December 2025 file only. The car stays
  in SS through the SS catch-all.

## allSoloCars data

- The make keys are not always the rulebook names:

  | Rulebook | allSoloCars |
  |---|---|
  | Mercedes-Benz | Mercedes |
  | MINI | Mini |
  | Dodge & SRT | Dodge |
  | Tesla Motors | Tesla |
  | Nissan/Datsun, Nissan & Datsun | Nissan, Datsun |
  | Chrysler & Plymouth | Chrysler, Plymouth |
  | Fiat & Bertone | Fiat |
  | General Motors | NOC (Not Otherwise Classified) |

  `appendix_a.py` has this table (`MAKE_ALIASES`).
- Some model keys group variants that the book puts in different classes, for
  example `Porsche / 911 (non-Turbo)` or `Mini / Cooper S (including JCW &
  JCWGP except Countryman)`. Do not change such a key only to agree with one
  variant. Tell the maintainer.
- Some cars have two keys for the same car, for example `Porsche / Cayman GTS`
  and `Porsche / Cayman GTS 4.0`. Change the two keys together.
- Before the 2026 update, many Street Prepared codes were one class off, mostly
  `dsp` where the book gives ESP or CSP (for example Isuzu, Mitsubishi, and Saab
  turbo models, Mazda MX-5, Honda S2000). Examine SP with `compare --by-make`.
- Approximately 70 year keys have a duplicate code (for example
  `['ssp', 'ssp']`). These existed before the 2026 update. `allsolocars.py
  check -v` shows them.
- The class codes `csm`, `csx`, and `ssc` (Club Spec and Solo Spec Coupe) are
  not in Appendix A.
- The `Kit Cars` make has the kit cars that are approved for DM and EM. The list is in
  Section 18.1.A.1 of the rulebook, not in Appendix A. Thus the scripts do not read it, and you
  must compare it manually. The Stalker (Stalker Cars, before that Brunton Auto) is not in this
  list. It is in the data because it is a Lotus 7 type car that competes in DM and EM at the Solo
  Nationals (clones, Section 18.1.A.2).
