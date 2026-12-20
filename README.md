# Wordaze

An online multiplayer word game on an endless board, in English or Spanish.

**Play here: https://palabrazo-995514334005.us-central1.run.app**

Create a room, share the link or its 4-letter code, and play from any browser. No account and nothing to install. Under the hood it is Node.js and plain JavaScript, with no npm dependencies and no build step.

![A game in progress](docs/game.png)

## What it has

- **Two languages.** The site reads in English or Spanish (🌐 button), and each room plays in its own language: the dictionary, the tiles and the bots follow the room, while every player reads the chat and the moves in their own language. In Spanish the game is called *Palabrazo*.
- **An endless board.** It grows as you play, and you can drag it and zoom. The bonus squares repeat in every direction.
- **No player limit.** The bag is sized for the number of players and the target score, based on simulated games.
- **Rooms.** Whoever creates the room picks the language, the score to win, the rack size, the time per turn, the blanks (2 or 4 per player), the bonus for using all your tiles and how strict the dictionary is. They can also add bots 🤖, which play on the server. There are three bot levels by how many words they know: 3,000, 8,000 (about what an average adult uses) or 20,000. The game starts when 75% of the people connected are ready. When it ends everyone goes back to the same room, with the same code and the wins so far.
- **Join late.** Whoever arrives mid-game plays from the next turn, starting at 0 points. The host can close the room.
- **Watch the others play.** The tiles someone is placing show face down on everyone's board.
- **Chat and reactions.** Messages and moves share one feed, and anything can get an emoji.
- **Real dictionaries.** English: the ENABLE word-game list, 172,823 words. Spanish: 823,958 word forms, with conjugations (voseo included), attached pronouns, plurals, diminutives and common loanwords. No acronyms, brands or abbreviations in either. See [where the words come from](dict/README.md).
- **Cross words checked.** Every word a move forms is highlighted and checked before you play it.
- **Reject a move.** If the dictionary is not strict, the last move can be rejected. With two players it is immediate; with more, 2/3 of the others have to vote for it.
- **Rules at hand.** A button opens them over the game, along with how the current game ends.
- **Works on phones.** Drag the tiles and pinch to zoom.
- **Keyboard play.** Move around the board with the arrow keys and type the letters.
- **Powers, if the room wants them.** An option that starts off. The points you score charge *mana* and experience; leveling up unlocks stronger powers, bought with mana or won by covering a ⚡ square. Some help you (double your word, pick tiles from the bag, turn a tile into a blank) and some hit a rival (freeze their turn, steal a tile, drop a rock on the board, tax half of their next word). Someone who was just attacked can't be attacked again until they play.
- **Sound and motion.** Tiles slide into place, scores count up, each move's points float off the board and zoom is smooth. The sounds are made in the browser, with no audio files, and can be turned off from the menu. Animations follow the system's *reduce motion* setting.

![The powers shop in the middle of a game](docs/powers.png)

![The room, where the options are chosen](docs/lobby.png)

<img src="docs/phone.png" alt="The same game on a phone" width="300">
