# Style and glossary (living guide, v1.1 draft, owner: language-and-content-editor)
Reading level per grade: `docs/autopilot/rubrics/reading-level.md`. FR glossary: first draft below (council 2026-12-17), to be confirmed by a native FR reviewer.

## Style
- Address the child directly, present tense, positive tone. One instruction per sentence.
- Prefer concrete nouns and numerals over abstract words. No sarcasm, idioms or puns in prompts.
- Feedback: say what is right, then why the answer works. Never "Wrong!" alone.
- FR: natural, not literal; FR ≤ 130% of EN length; keep `§key` tokens and `{placeholders}` identical.
- G1 and G2 prompts: one sentence of 8 words or fewer, where the rubric says so. A rewrite that fixes one problem (e.g. ambiguity) must not add sentences; count them before shipping (F-2026-12-16-4000 → F-2026-12-17-0004).
- Define a term in context before using it as a command ("equation" is not known at G1).

## EN glossary (term → meaning for kids, first grade used)
| Term | Use | Grade |
|---|---|---|
| total | all together (sum) | G1 |
| difference | how many more/less | G2 |
| equal groups | same number in each group | G3 |
| perimeter | distance around a shape | G3 |
| factor / multiple | numbers that multiply to / from a number | G4 |
| fraction | equal parts of a whole | G3 |
| decimal | number with a point showing parts of one | G5 |
| integer | whole number, may be negative | G6 |
| percent | out of 100 | G6 |

## FR glossary (draft: EN term → FR term, note)
| EN | FR | Note |
|---|---|---|
| total | total | all together; "en tout" in a sentence |
| difference | différence | "de combien de plus / de moins" for kids |
| step (pattern) | pas | "de combien avance chaque nombre ?" is awkward: prefer "Chaque fois, on ajoute combien ?" (to confirm) |
| skip count | compter par sauts | one rendering everywhere: "Compte par sauts de {k}"; never "de n en n" (the letter n is abstract at G3) (F-2026-12-18-0501) |
| equal / equals | égal / égale | "est égal à" |
| equation | équation | G3+ only; at G1/G2 say "calcul" or "phrase de nombres" |
| ten thousand | dix mille | 10,000 = "10 000"; "dizaines de milliers" means tens of thousands (F-2026-12-16-0310) |
