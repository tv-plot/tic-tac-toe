import { createSpot } from "./gameboard.js";

function startGame(game) {
    const buttons = document.querySelectorAll(".space button");
    const gameStatus = document.getElementById("game-status");
    const restartBtn = document.getElementById("restart");

    gameStatus.innerText = `${game.getCurrentPlayerName()} (${game.getCurrentPlayerMarker()}) turn`;

    buttons.forEach(btn => {
        btn.addEventListener("click", e => {
            if (e.target.disabled) {
                return;
            }
            const marker = game.getCurrentPlayerMarker();
            const spot = createSpot(parseInt(e.target.id[0]), parseInt(e.target.id[1]));
            let turnResult = game.makeTurn(spot);
            updateSpace(e.target, marker);
            updateGameInfo(turnResult);
        });
    });

    restartBtn.addEventListener("click", btn => {
        game.restart();
        gameStatus.innerText = `${game.getCurrentPlayerName()} (${game.getCurrentPlayerMarker()}) turn`;
        buttons.forEach(btn => {
            btn.innerHTML = "";
            btn.disabled = false;
        });
    });

    function updateGameInfo(turnResult) {
        if (!turnResult.hasNext) {
            if (turnResult.won) {
                gameStatus.innerText = `${game.getCurrentPlayerName()} (${game.getCurrentPlayerMarker()}) won. Congrats! 🥳`;
            } else {
                gameStatus.innerText = "It's a draw 🤝";
            }
            buttons.forEach(btn => {
                btn.disabled = true;
            });
        } else {
            gameStatus.innerText = `${game.getCurrentPlayerName()} (${game.getCurrentPlayerMarker()}) turn`;
        }
    }

    function updateSpace(btn, marker) {
        btn.innerText = marker;
        btn.disabled = true;
    }
}

export default startGame;