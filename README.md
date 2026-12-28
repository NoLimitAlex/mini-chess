<img src="logo.svg" width="96" alt="Mini chess logo">

# Mini chess

Chess on a board 5 squares wide and 6 tall: one of each piece and five pawns a side, with the back row shuffled every game. It grew out of Gardner minichess (5x5).

- **Play online:** looks for another player. If nobody is around, it can match you with a computer player near your rating, and those games count too
- **Play bots:** seven bots from 200 to 2500, the last one locked until the 2000 one is beaten, never rated
- **Puzzles:** 60, from easy to brutal, along a 3D road through six worlds or as a plain list
- **Play against a person:** create a game and send the link or code
- **Pass and play:** two people, one screen
- Profile with separate Bullet, Blitz and Rapid ratings, a progress graph for each and a replayable game history
- Tap an opponent to see their card: ratings, badges and your games against each other
- Game review: every move labelled from Brilliant to Blunder, with accuracy, the better move and an explanation
- Hints, undo and move-by-move replay
- 59 badges to earn, up to 3 shown next to your name
- Profile photos, checked on the phone before they go up
- Six boards and five piece sets

## Run it

Open `index.html` in a browser. Games against a person need the page served over HTTP(S), for example with GitHub Pages or `python3 -m http.server`.

## Install it

The website is also an installable app (`manifest.webmanifest`, `sw.js`). On Android press Get the app, on iPhone use Share, then Add to Home Screen. It loads the newest version whenever there is a connection and still opens without one for bots and pass and play.

## Usernames, friends and challenges

Signed-in players have a username that only one account can hold. They can add friends by username, challenge them, and accept or decline. A rematch online needs both players to agree. All of this is enforced by `firestore.rules`, which has to be pasted into the Firebase console (Firestore Database, Rules) whenever it changes.

## Bot ratings

The bots played 4,920 games against each other to get their ratings. Dougie is fixed at 400, which puts Coco at about 200, Milo at about 1230 and Otto at about 2000. Play online falls back on 14 computer players from 0 to 2000. The strongest ones played the fewest games, so their ratings are the roughest. None of this has been measured against people.

Mirage, Oracle, Brock and Otto use a small engine of their own in `boss/`, written for this board. It looks at a fixed number of positions a move, so they play alike on every phone. It is loaded when one of them plays, and the older search takes over if that fails. The folder is named after its content, like the one in `road/`.

## How online play works

Two people connect directly over WebRTC. [PeerJS](https://peerjs.com) (bundled, MIT) and its free public server introduce them. Each side checks the moves it receives. Each game has one of nine time controls, from 30 seconds to 5 minutes, and the search looks for the same one first and after 2 seconds for others in its group too. The devices keep the clocks between them, without a server. After 4 to 8 seconds without anyone, more often close to 4, a computer player takes the other side.

## Accounts and ratings

Players can sign in with Google (Firebase Authentication). Their rating and games are then saved in Firestore. A game between two people is rated when both are signed in. A Play online game against a computer player is rated when you are. Bullet, Blitz and Rapid each have their own rating, and a game only moves the one it belongs to. Games with no clock and games under Play bots are never rated. Leaving an online game for more than 30 seconds (90 in total per game) loses it, and before both players have moved it is only cancelled. Until then either player can also abort. Three Play online games stopped early within 15 minutes pause Play online for a while. The times are kept in the browser and, for signed-in players, in the account. The two browsers settle this between them, with no server as a judge. Whoever plays without signing in becomes a guest with the first Find match, challenge or finished bot game: an anonymous Firebase account with a name like Guest1234, its own ratings and saved games. Signing in with Google later keeps all of it. Challenges with a guest are unrated. Next to Google there are accounts with a username and a password, email optional. Without one, Firebase gets the made-up address <username>@players.invalid, and a forgotten password is gone for good. This needs the Email/Password sign-in method, guests need Anonymous. While it is off, visitors play unrated and their games stay in the browser. New players say how good they are, which sets their starting rating, and the first 7 rated games in each mode move it by 50 more.

`firestore.rules` must be published in the Firebase console under Firestore > Rules. The rules keep each player to their own data and let a rating move only together with the rated game it comes from, by 20 points at most, or 70 in the first 7 games of a mode. Results are reported by the players' own browsers, so a determined cheater could still fake one.

## The puzzle road

The 3D road in `road/` is loaded when Puzzles is opened, one world at a time. Without WebGL, or when a file is missing or takes too long, the list takes its place. The files are in a folder named after their content, so every version has its own. Only the newest folder has to be online. It uses three.js, meshoptimizer and fflate (MIT), see `licences.txt` there.

## Badges and photos

Badges are worked out from the games, reviews and puzzles on the device. Every earned one is also saved in the account (got), so it is there on the next device. The up to three worn ones (bd) are kept there too, so friends and opponents see them. The rules check their form, not whether they were earned.

A photo is cropped and shrunk on the phone. A small image model in `check/` looks at it there, and the photo isn't sent anywhere for that. Explicit photos are refused. If the check isn't sure, or someone reports the photo, only accepted friends see it and everyone else gets a heavy blur, until a moderator has looked at it under Settings, Rules, Photo checks. A changed page can skip the check, reporting is there for that. Moderators are the documents in `admins`, made by hand in the Firebase console: the document ID is the account ID shown under Photo checks. The check uses TensorFlow.js (Apache 2.0) and the NSFWJS model (MIT), see `check/LICENSES.txt`.

## Rules

Normal chess, including two-square first pawn moves and en passant, except there is no castling. The back row is shuffled every game, mirrored for both sides, between 58 setups that Fairy-Stockfish scored as even. Older 5x5 games in the history still replay with the 5x5 rules.

## How the review works

The review searches every position with its own engine and measures how much each move lowered the chance of winning. The labels follow the expected-points bands chess.com describes (0.02, 0.05, 0.10, 0.20). Its rules for Brilliant, Great, Miss and Tricky are not published in full, so those are approximations. Move accuracy uses the Lichess formula. There is no Book label, because this variant has no opening book here.
