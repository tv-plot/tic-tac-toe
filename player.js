function createPlayer(name, marker) {
    if (marker !== 'X' && marker !== 'O') {
        throw Error("Marker should be either 'X' or 'O'");
    }

    return { name, marker };
}

export default createPlayer;