<img src="logo.svg" width="96" alt="Mini chess logo">

# Mini chess

Chess on a 5x5 board: one of each piece and five pawns a side (Gardner minichess).

- **Play against a bot:** easy, medium or hard
- **Play against a person:** create a game and send the link or code
- **Pass and play:** two people, one screen
- Profile with an Elo rating, progress graph and replayable game history
- Six boards and five piece sets

## Run it

Open `index.html` in a browser. Games against a person need the page served over HTTP(S), for example with GitHub Pages or `python3 -m http.server`.

## How online play works

The two browsers connect directly over WebRTC. [PeerJS](https://peerjs.com) (bundled, MIT) and its free public server introduce them. Each side checks the moves it receives. 

## Accounts and ratings

Players can sign in with Google (Firebase Authentication). Their rating and games are then saved in Firestore. A game is rated when both players are signed in. Without an account, games are unrated and saved in the browser.

`firestore.rules` must be published in the Firebase console under Firestore > Rules. The rules keep each player to their own data and limit a rating change to 20 points per game. Results are reported by the players' own browsers, so a determined cheater could still fake one.

## Rules

Normal chess, except pawns move one square only (no en passant) and there is no castling.
