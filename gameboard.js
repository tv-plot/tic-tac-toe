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