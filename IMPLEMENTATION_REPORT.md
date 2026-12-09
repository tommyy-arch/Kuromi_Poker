# Kuromi Poker implementation report

## Result

**PARTIAL.** The dependency-free first-release game is implemented in `index.html`, `style.css`, and `game.js`; it launches from a file URL without any runtime dependency. Direct-file browser control was blocked by the environment's browser URL policy, so visual/interative browser checks are recorded as unverified rather than claimed.

## Completed checks

- `node --check game.js` — passed.
- `node test_runtime.js` — passed: focused rule checks plus 210 deterministic CPU-only simulations (seeds 1–10 × 2–8 total players × 4–6 Jokers).
- Simulations checked completion within 20,000 actions, unique placements, and card identity conservation for cards remaining in hands/draw pile.
- Rule cases covered: comparison ordering, Joker-single prohibition, Joker pair ceiling, Joker-aided straight, STP override, STP final-play prohibition, and a natural-2 Royal Flush.

## Failing seeds

None in the executed seeded suite.

## CPU Freebie stall fix

- **Root cause:** `cpu()` returned when the active seat *was* a CPU (`G.players[G.turn].cpu`) instead of when it was not. A CPU selected as opener therefore remained at “CPU 1 — FREEBIE” indefinitely.
- **Fix:** inverted that scheduling guard. Startup now invokes `cpu()` after its first render.
- **Opener correctness:** opener selection now uses the lowest dealt natural rank-and-suit value, coin-flips only among holders of that exact physical value, records the selected physical card, and restricts the CPU's opening candidates to selections containing it. The human opening check uses the same recorded card.
- **Evidence:** `node test_ui_startup.js` passed using seed `1`, two players, four Jokers. Neither `3♦` is dealt; CPU 1 holds and plays `3♥` through the startup handler, then the turn advances to YOU. The same assertion passed after Restart. `node --check game.js` and `node test_runtime.js` also passed (210 seeded CPU simulations).

## Turn and Freebie fix

- **Root cause:** after every other active seat passed, the pass transition called `next(lastPlaySeat)`, skipping the player who made the accepted hand. This awarded the Freebie to the next seat instead of the last successful player.
- **Fix:** the normal pass-completion branch now returns the Freebie directly to `lastPlaySeat`. It retains only the explicit counterclockwise transfer when that player has finished. Accepted plays alone continue to update `lastPlaySeat` and reset pass tracking.
- **CPU safety:** CPU callbacks capture a game epoch and re-check that the current seat is CPU before making a move. Restart advances the epoch, so delayed callbacks cannot act on a replacement game; no CPU callback runs on a human turn.
- **Evidence:** `node test_turns.js` passed deterministic assertions for (1) two separate human pass cycles, (2) human lead then two opponent passes returning the Freebie to that human, and (3) CPU play advancing to the human. The startup, syntax, and 210-game seeded suites also passed.

## Reliability and CPU levels (current pass)

- **Engine diff:** `engine.js` is a separate, reversible rules/transition layer; `game.js` is now only the browser adapter. To roll back this pass, restore the prior `game.js`, remove the `engine.js` script tag from `index.html`, and remove `engine.js`.
- **Transition repairs:** a finisher's successful play remains the current play while the other active seats answer or pass. Only after all remaining active seats pass does the finisher's explicit counterclockwise Freebie transfer occur. Normal successful plays reset passes and return the Freebie to their own seat. Poker responses now compare as one category by tier then prescribed key.
- **CPU UI:** added the requested Easy / Medium / Hard selector, defaulting to Medium. All use the same legal-move generator and validator. Easy prefers immediate finishes; Medium adds a small remainder/awkward-card heuristic; Hard currently uses the shared Medium scoring fallback.
- **Executed evidence:** `node test_engine.js` passed cross-tier poker, STP evaluation, and opener transition. Ten fixed-seed, four-seat/four-Joker all-seat simulations completed with final placements (seeds 1–10; 14,700 ms total). Syntax checks passed.
- **Unverified / incomplete:** the required 100-seed UI-handler suite, eight hidden-deal Hard rollouts, paired rotated-seat comparisons, 7-CPU latency comparison, explicit Joker-forfeit fixture, and strategy fixtures for protected groups/blocking one-card exits are not complete. The browser `file:` page could not be automated because the environment blocks the protocol. Hard therefore remains a safe Medium fallback rather than the requested rollout policy.

## Display and opening-state pass

- **Implemented:** straight resolution assigns each Joker the actual missing rank while preserving its ID and comparison key. `displayCards()` is presentation-only: it sorts runs, groups Full Houses triple-first, and groups STPs as ascending pairs. The UI renders ranks and pips separately, gives clubs/spades distinct dark secondary colors, adds capped opponent card-back stacks, and confines the required-opening hint/highlight to the pending opening state.
- **Checks run:** `node --check engine.js`, `node --check game.js`, `node test_display.js`, and `node test_engine.js` passed. The display fixture verifies 3♦, 4♥, 5♠, 6♥, Joker→7, 8♦ ordering, unchanged straight high key, Full House/STP grouping, and opening-state clear after an accepted opener.
- **Unverified:** direct-file browser rendering (including glyph appearance, restart hint reset, and zero/one/high opponent stacks) remains blocked by browser `file:` automation policy. `test_runtime.js` is currently failing because it targets the retired in-file engine API; it has not been counted as a regression pass.

## Unverified / remaining issues

- Direct `file:///.../index.html` UI smoke test, human play-through, 1-CPU interaction, 7-CPU interaction, restart, and visual narrow-screen inspection are **unverified**. The browser automation environment blocks the `file:` protocol and policy forbids an alternate workaround.
- Manual check: open `index.html`, choose one CPU, and press Start. If CPU 1 is shown as the Freebie opener, it should play within about 300 ms and the turn label should advance; press Restart and Start again to repeat.
- CPU strategy deliberately prioritizes inexpensive singles, pairs, triples, and hand-ending plays. It is legal but not strategically sophisticated; it does not proactively generate every poker/long-run opportunity.
- The engine has rule coverage for stated first-release categories and Joker constraints, but it is not a substitute for a broader exhaustive oracle of every Joker assignment.
