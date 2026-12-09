# Codex project instructions

- Read RULES.md and IMPLEMENTATION_PLAN.md once at the start. RULES.md governs gameplay, including its confirmed digital rulings.
- Preserve existing user work. Keep changes within the playable first release.
- Keep card data, rules, turn state, CPU logic, and UI separate. Use one validator for both human and CPU. Give each physical card a unique ID and restrict CPU inputs to its own hand plus public state.
- Support direct offline launch from index.html. Use browser-compatible local scripts and styles that work from file URLs. Keep the runtime dependency-free.
- Keep theme changes in style.css. Use original visual styling, text ranks and suits, and system fonts.
- Use seeded games for reproducibility. Keep test output concise and capture failing seeds.
- Record tested, failed, and unverified checks in IMPLEMENTATION_REPORT.md. Keep the chat summary under 50 words with status and report path.
