import createPlayer from "./player.js";
import { GRID_SIZE, createGameboard } from "./gameboard.js";

function createGame(name1, name2) {
    const player1 = createPlayer(name1, 'X');
    const player2 = createPlayer(name2, 'O');
    const gameboard = createGameboard();
    let currentPlayer = player1;
    let turnCounter = 9;

    function checkWin(grid, spot, marker) {
        let wonHorizontal = () => grid[spot.x].every(cell => cell === marker);
        let wonVertical = () => grid.every(row => row[spot.y] === marker);
        let wonDiagonal = () => checkWonDiagonal1(grid, marker) || checkWonDiagonal2(grid, marker);

        return wonHorizontal() || wonVertical() || wonDiagonal();
    }

    function checkWonDiagonal1(grid, marker) {
        for (let i = 0; i < GRID_SIZE; i++) {
            if (grid[i][i] !== marker) {
                return false;
            }
        }
        return true;
    }

    function checkWonDiagonal2(grid, marker) {
        for (let i = GRID_SIZE - 1, y = 0; i >= 0; i--, y++) {
            if (grid[i][y] !== marker) {
                return false;
            }
        }
        return true;
    }

    function makeTurn(spot) {
        if (gameboard.isMarked(spot)) {
            console.log("The space is already marked. Try unmarked spot");
            return {
                hasNext: true,
                won: false
            };
        }

        let grid = gameboard.updateGrid(spot, currentPlayer.marker);

        if (checkWin(grid, spot, currentPlayer.marker)) {
            console.log(`${currentPlayer.name} won. Congrats!`);
            return {
                hasNext: false,
                won: true
            };
        }

        if (!--turnCounter) {
            return {
                hasNext: false,
                won: false
            };
        }

        currentPlayer = currentPlayer === player1 ? player2 : player1;
        return {
            hasNext: true,
            won: false
        };
    }

    function getCurrentPlayerMarker() {
        return currentPlayer.marker;
    }

    function getCurrentPlayerName() {
        return currentPlayer.name;
    }

    function restart() {
        gameboard.reset();
        currentPlayer = player1;
        turnCounter = 9;
    }

    return { makeTurn, getCurrentPlayerMarker, getCurrentPlayerName, restart };

}

export default createGame;