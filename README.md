<img src="logo.svg" width="96" alt="Mini chess logo">

# Mini chess

Chess on a board 5 squares wide and 6 tall: one of each piece and five pawns a side, with the back row shuffled every game. It grew out of Gardner minichess (5x5).

- **Play online:** looks for another player. If nobody is around, it can match you with a computer player near your rating, and those games count too
- **Play bots:** six bots from 200 to 2000, never rated
- **Puzzles:** 60, from easy to brutal
- **Play against a person:** create a game and send the link or code
- **Pass and play:** two people, one screen
- Profile with an Elo rating, progress graph and replayable game history
- Game review: every move labelled from Brilliant to Blunder, with accuracy, the better move and an explanation
- Hints, undo and move-by-move replay
- Badges to earn and wear
- Six boards and five piece sets

## Run it

Open `index.html` in a browser. Games against a person need the page served over HTTP(S), for example with GitHub Pages or `python3 -m http.server`.

## Install it

The website is also an installable app (`manifest.webmanifest`, `sw.js`). On Android press Get the app, on iPhone use Share, then Add to Home Screen. It loads the newest version whenever there is a connection and still opens without one for bots and pass and play.

## Usernames, friends and challenges

Signed-in players have a username that only one account can hold. They can add friends by username, challenge them, and accept or decline. A rematch online needs both players to agree. All of this is enforced by `firestore.rules`, which has to be pasted into the Firebase console (Firestore Database, Rules) whenever it changes.

## Bot ratings

The bots played 4,920 games against each other to get their ratings. Dougie is fixed at 400, which puts Coco at about 200, Milo at about 1230 and Otto at about 2000. Play online falls back on 14 computer players from 0 to 2000. The strongest ones played the fewest games, so their ratings are the roughest. None of this has been measured against people.

## How online play works

Two people connect directly over WebRTC. [PeerJS](https://peerjs.com) (bundled, MIT) and its free public server introduce them. Each side checks the moves it receives. After 7 to 11 seconds without anyone, a computer player takes the other side.

## Accounts and ratings

Players can sign in with Google (Firebase Authentication). Their rating and games are then saved in Firestore. A game between two people is rated when both are signed in. A Play online game against a computer player is rated when you are. Games under Play bots are never rated. Leaving an online game for more than 30 seconds (90 in total per game) loses it, and before both players have moved it is only cancelled. The two browsers settle this between them, with no server as a judge. Without an account, games are unrated and saved in the browser.

`firestore.rules` must be published in the Firebase console under Firestore > Rules. The rules keep each player to their own data and limit a rating change to 20 points per game. Results are reported by the players' own browsers, so a determined cheater could still fake one.

## Rules

Normal chess, including two-square first pawn moves and en passant, except there is no castling. The back row is shuffled every game, mirrored for both sides, between 58 setups that Fairy-Stockfish scored as even. Older 5x5 games in the history still replay with the 5x5 rules.

## How the review works

The review searches every position with its own engine and measures how much each move lowered the chance of winning. The labels follow the expected-points bands chess.com describes (0.02, 0.05, 0.10, 0.20). Its rules for Brilliant, Great, Miss and Tricky are not published in full, so those are approximations. Move accuracy uses the Lichess formula. There is no Book label, because this variant has no opening book here.
