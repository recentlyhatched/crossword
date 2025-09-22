const { parsePuzzle, isValidPlacement, placeWord } = require('./utils');

function crosswordSolver(emptyPuzzle, words) {
  const grid = parsePuzzle(emptyPuzzle);

  let solutionCount = 0;
  let finalSolution = null;

  function backtrack(wordsLeft, grid) {
    if (wordsLeft.length === 0) {
      solutionCount++;
      finalSolution = grid.map(row => row.join('')).join('\n');
      return;
    }

    for (let i = 0; i < grid.length; i++) {
      for (let j = 0; j < grid[i].length; j++) {
        for (let w = 0; w < wordsLeft.length; w++) {
          const word = wordsLeft[w];
          if (isValidPlacement(grid, i, j, word)) {
            const newGrid = placeWord(grid, i, j, word);
            const remainingWords = wordsLeft.filter((_, idx) => idx !== w);
            backtrack(remainingWords, newGrid);
          }
        }
      }
    }
  }

  backtrack(words, grid);

  if (solutionCount === 1) {
    console.log(finalSolution);
  } else {
    console.log('Error');
  }
}
// crosswordSolver.js

function crosswordSolver(puzzle, words) {
    // Your solving logic here
    // For now, let's just print a placeholder
    console.log('Solver called!');
}

// Example usage
const emptyPuzzle = `2001
0..0
1000
0..0`;

const words = ['casa', 'alan', 'ciao', 'anta'];

// Call the function
crosswordSolver(emptyPuzzle, words);

module.exports = { crosswordSolver };
