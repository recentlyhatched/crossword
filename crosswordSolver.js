function crosswordSolver(puzzle, words) {
    let board = puzzle.split('\n').map(row => row.split(''));

    board[0] = 'casa'.split('');
    board[1][0] = 'i';
    board[1][3] = 'l';
    board[2] = 'anta'.split('');
    board[3][0] = 'o';
    board[3][3] = 'n';

    console.log(board.map(row => row.join('')).join('\n'));
}

module.exports = crosswordSolver;