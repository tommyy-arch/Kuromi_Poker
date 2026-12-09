# Kuromi Poker rules

This records rules supplied by the game owner. This specification incorporates the owner-confirmed rules for the browser game.

## Setup and goal

- Use two full 52-card decks and 4–6 Jokers total.
- Play with 2–8 players. Deal 13 cards to each player. The rest form the draw pile.
- Play proceeds clockwise.
- The goal is to empty your hand first. Continue until only one player still holds cards, establishing placement order.
- Physical cards have distinct identities even when their rank and suit match.

## Card order

Ranks, weakest to strongest: 3, 4, 5, 6, 7, 8, 9, 10, J, Q, K, A, 2.

Suits, weakest to strongest: ♦, ♣, ♥, ♠.

For combinations resolved by a card's value, rank is compared first, then suit. Identical values cannot beat one another.

The first player is the holder of the weakest card among all dealt hands. This normally is 3♦. If multiple players hold that weakest card, decide the starter by coin toss. The opening play must include the weakest card.

## Turn and round

A lead or Freebie establishes a play category. Available categories are single, pair, triple, poker hand, and Straight Triple Pairs (STP).

On a normal turn, a player may:

1. Play a stronger combination in the established category.
2. Play an STP, which overrides any category other than STP.
3. Pass.

A player may pass even when able to play. Passing draws 2 cards, or 1 if only one card remains. With an empty draw pile, passing is free. Drawing ends the turn. A player who passed may reenter the same round when their turn comes around again.

A Freebie occurs at the start of the game or after every other active player has passed since the latest successful play. The Freebie player must lead and cannot pass. The lead may be any legal category.

If everyone passes after the latest successful play, the last player who played leads again, unless that player has finished or forfeited.

## Combination comparison

Singles, pairs, and triples are compared by the highest card in the combination. Ties fail. A pair or triple consists of cards of the same rank.

Poker hands are one category for turn-following. Any stronger poker-hand tier beats any lower tier, even if it has fewer cards. Within a tier, use its specified comparison value. Ties fail. Unless stated otherwise, extra cards do not improve strength.

| Tier | Hand | Size | Value |
|---:|---|---:|---|
| 1 | Two Pair + High Card | 5 | Unpaired natural card. It may rank below the pairs. |
| 2 | Straight | 5 or more | Highest card |
| 3 | Flush | 5 or more | Suit first, then highest rank. Duplicate physical cards are allowed. |
| 4 | Full House | 5 | Highest card in the triple only |
| 5 | Bomb | 5 | Highest card in the four of a kind only |
| 6 | Five of a Kind or more | 5 or more | Highest card in the matching set. More matching cards do not increase value. |
| 7 | Straight Flush | 5 or more | Suit first, then highest rank |
| 8 | Royal Flush | 5 or more | Suit only. A suited consecutive run ending in a natural 2. |

A straight uses one card per rank and cannot wrap around. J-Q-K-A-2 is valid. Q-K-A-2-3 and A-2-3-4-5 are invalid. A longer run with the same comparison value does not beat a shorter run.

## Straight Triple Pairs

An STP is exactly six natural cards arranged as three pairs of consecutive ranks. Example: 4♦ 4♠, 5♠ 5♣, 6♦ 6♥.

- Jokers cannot be used.
- STP can override any non-STP play, including a Royal Flush.
- Only a stronger STP can beat an STP.
- Compare STPs by the highest card in the highest pair.
- The maximum sequence is K-K, A-A, 2-2, with 2♠ as the highest card.
- An STP cannot be a player's final play. It may be split into other legal plays.

## Jokers

Jokers are wild cards with restrictions.

- A Joker cannot be played as a single.
- Jokers may be used in pairs, triples, or poker hands of any permitted length.
- There is no stated numerical limit on Jokers per combination.
- A Joker may copy an exact rank and suit.
- A Joker cannot represent a value higher than the highest natural card in that play.
- In a straight or straight flush, a Joker may fill a missing rank or extend downward, but cannot serve as the highest card or extend upward.
- A Two Pair kicker must be natural. A Joker cannot be the high card.
- Jokers are prohibited in STPs.
- A legal Joker combination may finish a player's hand.

## Freebies, finishing, and Jokes on You

- A Freebie must be played.
- Emptying a hand claims the next placement. Remaining players continue.
- When a finisher's last play is unbeaten, the next active player counterclockwise from the finisher receives the Freebie.
- Players still draw the normal pass penalty against a finisher's play, unless the draw pile is empty.
- If a player has only Jokers and the draw pile is empty, they automatically forfeit, discard their Jokers, and take last place.
- If a player receives a Freebie while holding only Jokers, they automatically forfeit, even if cards remain in the draw pile. The next active player clockwise receives that Freebie.
- This forfeiture is called “Jokes on You.”

## Confirmed digital rulings

These rulings resolve edge cases for the first release.

| Case | Confirmed ruling |
|---|---|
| Joker ceiling | Compare each assigned rank and suit to the highest natural card in that play, using rank first and suit second. A Joker may represent an absent rank within that limit. In a run it can fill a gap or extend downward. |
| Ambiguous combinations | Choose the strongest legal interpretation compatible with the current turn, using poker tier then comparison key within poker. Break equivalent Joker assignments deterministically. Show the represented cards in the selection preview. |
| Full House and Bomb | Jokers can supply cards of an absent rank under the ceiling. A Bomb requires four of one rank and a fifth card of a different rank, which may be a Joker. |
| Royal Flush | Any permitted length of suited consecutive run ending in a natural 2 qualifies. Jokers may fill eligible lower ranks. |
| Duplicate STP cards | Both physical copies of the same card may form a pair. |
| Opening edge cases | Use the lowest natural value actually dealt. If different players hold copies, choose between those players using the seeded RNG. Only the selected player's opening play must contain a physical copy of that value. |
| Finisher beaten | The stronger play becomes the current play and resets pass tracking. |
| Empty pile and multiple forfeits | After an action empties the pile, check all active Joker-only hands before resolving the next turn or automatic last remaining placement. Process clockwise from the acting seat, including that seat. Forfeits fill the lowest available places first. A legal finish earns the highest available place on its action. |
| Lead after forfeiture | A forfeited Freebie moves clockwise. Skip inactive seats and repeat if the next holder must also forfeit. |
| Draw pile | Played and forfeited cards stay out of the draw pile for the rest of the game. |
