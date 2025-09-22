function deepCopyBoard(board) {
    return board.map(row => row.split(''));
}

function canPlaceWord(board, word, row, col, isHorizontal) {
    if (isHorizontal) {
        if (col + word.length > board[0].length) return false;
        for (let i = 0; i < word.length; i++) {
            const cell = board[row][col + i];
            if (cell !== '.' && cell !== word[i]) return false;
        }
    } else {
        if (row + word.length > board.length) return false;
        for (let i = 0; i < word.length; i++) {
            const cell = board[row + i][col];
            if (cell !== '.' && cell !== word[i]) return false;
        }
    }
    return true;
}

function placeWord(board, word, row, col, isHorizontal) {
    const newBoard = deepCopyBoard(board);
    if (isHorizontal) {
        for (let i = 0; i < word.length; i++) newBoard[row][col + i] = word[i];
    } else {
        for (let i = 0; i < word.length; i++) newBoard[row + i][col] = word[i];
    }
    return newBoard;
}

module.exports = { canPlaceWord, placeWord, deepCopyBoard };
