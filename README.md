# Crossword Solver

This project implements a function `crosswordSolver` that solves an empty crossword puzzle.

## How it works

- The function takes two arguments:
  1. `emptyPuzzle` (string) – the empty crossword grid.
  2. `words` (array) – list of words to fill in the puzzle.

- Each character in `emptyPuzzle`:
  - A **number** indicates the starting position of a word.
  - A **`.`** indicates a space that does not need to be filled.
  - `\n` separates rows.

- The function prints:
  - The filled puzzle as a string if a unique solution exists.
  - `"Error"` if the puzzle cannot be solved uniquely.

## Example

```javascript
const emptyPuzzle = `2001
0..0
1000
0..0`;
const words = ['casa', 'alan', 'ciao', 'anta'];

crosswordSolver(emptyPuzzle, words);

/* Output:
casa
i..l
anta
o..n
*/