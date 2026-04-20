import createGame from "./game.js";
import startGame from "./game-view.js";

const preGameDialog = document.getElementById("pre-game-dialog");
const nameErr = document.getElementById("name-err");
const DUPLICATE_NAME_ERROR = "Player names must be different";

preGameDialog.showModal();

document.getElementById("pre-game-form").addEventListener("submit", e => {
    e.preventDefault();
    const preGameFormData = new FormData(e.target);
    const data = Object.fromEntries(preGameFormData.entries());
    const playerName1 = data.player1;
    const playerName2 = data.player2;

    if (playerName1 === playerName2) {
        nameErr.innerText = DUPLICATE_NAME_ERROR;
        return;
    }

    nameErr.innerHTML = "";

    startGame(createGame(playerName1, playerName2));

    preGameDialog.close();
});