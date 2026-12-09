# Single Codex build prompt

Copy the block below into Codex with the companion Markdown files in the project root.

```text
TASK: Build and verify Kuromi Poker as a playable offline browser game, from the rules engine through the first pixel-themed release.

CONTEXT: Read AGENTS.md, RULES.md, IMPLEMENTATION_PLAN.md, and README.md once. Use those files as the specification. Inspect existing code before editing and preserve user changes. Apply the confirmed digital rulings in RULES.md. If the documents omit a decision that would materially change gameplay, continue independent work and report the exact unresolved case instead of silently choosing a permanent rule.

FILES: Use index.html, style.css, focused JavaScript files for cards, rules, state, CPU, and UI, and a focused test entry point. Reuse existing equivalents if present. Update README.md with actual launch and test commands. Record verification in IMPLEMENTATION_REPORT.md.

EXECUTION: Complete the plan in one run. Begin with the shared evaluator and state engine. Verify the rule boundaries before attaching the CPU. Generate CPU candidates by rank, suit, and sequence, then validate through the shared evaluator. Run seeded games to catch bad transitions before styling. Build the clickable text-card interface, then add the original pixel theme in CSS. Finish by testing the actual browser launch and fixing reproducible failures within scope. Each phase can proceed as soon as its dependencies work.

CONSTRAINTS: Keep the first release small and the diff focused. Direct local launch must work without a server, installs, network, or a build step. Use local classic scripts or another approach verified under file URLs. Keep the UI independent of game rules. Skip external art, font downloads, and deferred features. Avoid printing code, architecture recaps, and routine logs in chat.

ACCEPTANCE: index.html opens directly offline. One human can choose 1–7 CPU opponents and 4–6 Jokers, select cards, play or pass, and reach final standings. CPU and human play share validation. Seeded simulations cover all supported player and Joker counts, with card conservation and unique placements. Verify human interaction at both endpoint opponent counts and check that a large hand remains usable. Any unrun check is explicitly marked unverified.

OUTPUT: Write IMPLEMENTATION_REPORT.md with changed files, exact commands, test outcomes, failing seeds if any, remaining limitations. Return PASS, FAIL, or PARTIAL, the report path, and the launch file in under 50 words.
```
