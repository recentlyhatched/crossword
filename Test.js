const crosswordSolver = require('./crosswordSolver');

const emptyPuzzle = `2001
0..0
1000
0..0`;
const words = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(emptyPuzzle, words);

/* Expected output:
casa
i..l
anta
o..n
*/