const GRID_SIZE = 3;

function createPlayer(name, marker) {
    if (marker !== 'X' && marker !== 'O') {
        throw Error("Marker should be either 'X' or 'O'");
    }

    return { name, marker };
}

function createSpot(x, y) {
    if (x < 0 || x > GRID_SIZE - 1) {
        throw Error('X must be between 0 and 2 inclusively');
    }
    if (y < 0 || y > GRID_SIZE - 1) {
        throw Error('Y must be between 0 and 2 inclusively');
    }
    return { x, y };
}

const gameboard = (function () {
    const grid = new Array(GRID_SIZE);
    initGrid();

    function updateGrid(spot, marker) {
        grid[spot.x][spot.y] = marker;

        return getGrid();
    }

    function getGrid() {
        const copyGrid = new Array(grid.length);

        for (let i = 0; i < grid.length; i++) {
            copyGrid[i] = new Array(grid[i].length);
            for (let j = 0; j < grid[i].length; j++) {
                copyGrid[i][j] = grid[i][j];
            }
        }

        return copyGrid;
    }

    function isMarked(spot) {
        return grid[spot.x][spot.y] !== ' ';
    }

    function reset() {
        initGrid();
    }

    function initGrid() {
        for (let i = 0; i < GRID_SIZE; i++) {
            grid[i] = new Array(GRID_SIZE).fill(" ");
        }
    }

    return { getGrid, updateGrid, isMarked, reset };
})();

function askName(idx, prevPlayerName) {
    while (true) {
        const name = prompt(`Enter player ${idx} name:`);
        if (name === null) {
            throw Error("You haven't picked name");
        }
        if (name === prevPlayerName) {
            alert("This name is already used!")
        } else if (name === "") {
            alert("Name can't be empty");
        } else {
            return name;
        }
    }
}

const name1 = askName(1);
const name2 = askName(2, name1);

const game = (function (name1, name2, gameboard) {
    const player1 = createPlayer(name1, 'X');
    const player2 = createPlayer(name2, 'O');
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

})(name1, name2, gameboard);