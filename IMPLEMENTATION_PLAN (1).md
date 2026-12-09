# Kuromi Poker first release

One human, 1–7 CPU opponents, 4–6 Jokers, and a complete game through final standings. Default to three CPUs and four Jokers. Launch by opening index.html directly.

1. Implement deck, hand evaluation, Joker interpretation, category comparison, and turn state. Test cases where the outcome changes, including ties, Joker ceilings, STP overrides and final-play restrictions, pass and reentry, Freebie directions, and forfeiture ordering.
2. Add one basic rule-based CPU. Generate candidates using rank groups, suit groups, and sequences. Prefer legal finishes and shedding cards. Avoid exhaustive subset search on large hands. Verify seeded CPU-only games across all supported table sizes and Joker counts. Check card conservation, legality, completion, and unique placements. Preserve any failing seed.
3. Build the browser interface. Show opponent setup, opponent card counts, active player, current play, draw pile, hand selection, Play, Pass with draw count, and final standings. Give brief legal or invalid feedback and show Joker assignments. Provide restart and a compact rules panel covering the confirmed edge cases.
4. Apply the pixel theme in style.css. Use dark teal, bright pink and cyan, cream text cards, square controls, and crisp offset shadows. Keep the layout original, readable on narrow screens, and usable with large hands. Use local CSS and system fonts.
5. Verify the final entry point. Check direct offline launch, interactive human turns, CPU progression, and restart. Exercise the minimum and maximum CPU settings. Record which checks ran and attach failing seeds to reproducible defects.

Defer custom artwork, audio, animation controls, save/resume, stats, hints, advanced difficulty, and developer mode.
