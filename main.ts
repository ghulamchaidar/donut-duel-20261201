// Donut Duel: The 1 kg High-Protein Recipe — entry for
// make.fun bounty u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731
// Deterministic, standard library only, no network, no paid API.
// Writes the complete recipe to output/entry.txt (and /output/entry.txt
// when that directory exists, as in the grading sandbox).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `1kg High-Protein Donuts (~24)
Flour 1000g high-protein, instant yeast 11g, sugar 120g, salt 15g, eggs 4 (200g), warm milk 420ml, butter 80g softened, vanilla 1 tsp.
1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 10 min until smooth. Add butter; knead 8 min more until elastic and windowpane.
2. Proof 1 hour at 28C until doubled. Punch down, roll 1.5cm thick, cut 8cm rings, rest 30 min until puffy.
3. Fry at 170-175C, 60-90 sec per side, until golden. Drain on a rack, not paper.
Toppings: (a) Classic glaze: 200g icing sugar + 60ml milk + vanilla, dip warm donuts. (b) Cinnamon sugar: 150g sugar + 2 tsp cinnamon, toss hot donuts in melted butter first.
Tips: 1. Oil below 170C = greasy donuts; use a thermometer. 2. Never over-proof shaped donuts or they collapse in the oil. 3. Rest dough 15 min before rolling so strong flour relaxes and donuts stay soft, not chewy.
Serve warm — crisp outside, pillowy inside.`;

// Self-checks: 1-1000 characters, no surrounding whitespace. The recipe
// stays well under the cap so every amount and time is stated in full.
if (ENTRY.length === 0 || ENTRY.length > 1000) throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
if (ENTRY !== ENTRY.trim()) throw new Error("entry must not have leading/trailing whitespace");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY, "utf8");
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
} catch {
  // No absolute /output here (e.g. local run); the relative copy is the entry.
}
console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
