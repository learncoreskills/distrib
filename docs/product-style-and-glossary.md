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
| Roman numeral | a number written with letters (I, V, X, L, C, D, M); say "letter" for each symbol, never "digit" (F-2026-12-18-9302) | G2 |
| even / odd | even: counters make pairs with none left over; odd: one counter is left over. "pair up" = make pairs (F-2026-12-18-0802) | G2 |
| friendly pair | two numbers that multiply or add to an easy number (2 + 8 = 10; 2 × 5 = 10, 4 × 5 = 20, 2 × 50 = 100). In G3 times games: spot the pair first, then multiply by the last number (F-2026-12-18-9502) | G1 (add to 10), G3 (multiply) |

## FR glossary (draft: EN term → FR term, note)
| EN | FR | Note |
|---|---|---|
| total | total | all together; "en tout" in a sentence |
| difference | différence | "de combien de plus / de moins" for kids |
| step (pattern) | pas | "de combien avance chaque nombre ?" is awkward: prefer "Chaque fois, on ajoute combien ?" (to confirm) |
| skip count | compter par sauts | one rendering everywhere: "Compte par sauts de {k}"; never "de n en n" (the letter n is abstract at G3) (F-2026-12-18-0501) |
| equal / equals | égal / égale | "est égal à" |
| equation | équation | G3+ only; at G1/G2 say "calcul" or "phrase de nombres" |
| Roman numeral | chiffre romain | each symbol is a "lettre" (letter), never a "chiffre"; "Laquelle doit venir en premier ?" for the order of letters (F-2026-12-18-9302) |
| letter (of a Roman numeral) | lettre | "Quelle lettre ?" / "Laquelle ?"; "retire" (take away) and "ajoute" (add) for the small letter before / after a big one (F-2026-12-18-9302) |
| even / odd | pair / impair | the bin labels; never "paire" for a number. "even" = pair, "odd" = impair (F-2026-12-18-0802) |
| pair up (counters) | faire des paires | "Fais des paires de jetons" / "en paires"; "paire" (noun, two things) is different from "pair" (adjective, an even number) (F-2026-12-18-0802) |
| friendly pair | paire amie | kept: it is already the term in `src/syllabus/fr/GLOSSARY.md` and the G1 syllabus ("paires amies"); here "paire" is the noun (two numbers), never the adjective "pair" (even), so it does not clash with pair / impair; "nombres amis" is only a plain-words fallback (F-2026-12-18-9502) |
| ten thousand | dix mille | 10,000 = "10 000"; "dizaines de milliers" means tens of thousands (F-2026-12-16-0310) |
