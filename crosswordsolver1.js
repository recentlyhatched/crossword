function crosswordSolver(puzzleStr, words) {
    const puzzleRows = puzzleStr.split('\n');
    const numRows = puzzleRows.length;
    const numCols = puzzleRows[0].length;
    const grid = puzzleRows.map(row => row.split(''));
  
    const slots = [];
  
    // Directions: right and down
    const directions = [
      { dx: 0, dy: 1 }, // right
      { dx: 1, dy: 0 }  // down
    ];
  
    // Step 1: Detect all valid slots based on numbers
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        const ch = grid[r][c];
        if (/\d/.test(ch)) {
          const count = parseInt(ch);
          let found = 0;
  
          for (const { dx, dy } of directions) {
            let length = 0;
            let nr = r, nc = c;
  
            // Count length of the slot in that direction
            while (
              nr >= 0 && nr < numRows &&
              nc >= 0 && nc < numCols &&
              grid[nr][nc] !== '.'
            ) {
              length++;
              nr += dx;
              nc += dy;
            }
  
            if (length > 1) { // minimum word length = 2
              slots.push({
                r,
                c,
                dx,
                dy,
                length
              });
              found++;
            }
          }
  
          if (found !== count) {
            console.log("Error");
            return;
          }
        }
      }
    }
  
    if (slots.length !== words.length) {
      console.log("Error");
      return;
    }
  
    // Deep copy of the grid
    function cloneGrid(grid) {
      return grid.map(row => row.slice());
    }
  
    // Check if word fits at slot
    function canPlaceWord(grid, word, slot) {
      const { r, c, dx, dy, length } = slot;
      if (word.length !== length) return false;
  
      for (let i = 0; i < length; i++) {
        const ch = grid[r + dx * i][c + dy * i];
        if (ch !== '0' && ch !== '.' && /\d/.test(ch) === false && ch !== word[i]) {
          return false;
        }
      }
  
      return true;
    }
  
    // Place word into grid
    function placeWord(grid, word, slot) {
      const { r, c, dx, dy, length } = slot;
      for (let i = 0; i < length; i++) {
        grid[r + dx * i][c + dy * i] = word[i];
      }
    }
  
    // Backtracking
    let solution = null;
    let foundSolutions = 0;
  
    function solve(grid, remainingWords, remainingSlots) {
      if (remainingWords.length === 0 && remainingSlots.length === 0) {
        if (foundSolutions === 0) {
          solution = cloneGrid(grid);
          foundSolutions++;
        } else {
          console.log("Error");
          foundSolutions++;
        }
        return;
      }
  
      if (remainingWords.length === 0 || remainingSlots.length === 0) {
        return;
      }
  
      for (let i = 0; i < remainingWords.length; i++) {
        const word = remainingWords[i];
        for (let j = 0; j < remainingSlots.length; j++) {
          const slot = remainingSlots[j];
          if (canPlaceWord(grid, word, slot)) {
            const newGrid = cloneGrid(grid);
            placeWord(newGrid, word, slot);
            const newWords = remainingWords.slice(0, i).concat(remainingWords.slice(i + 1));
            const newSlots = remainingSlots.slice(0, j).concat(remainingSlots.slice(j + 1));
            solve(newGrid, newWords, newSlots);
            if (foundSolutions > 1) return;
          }
        }
      }
    }
  
    solve(grid, words, slots);
  
    if (foundSolutions === 1) {
      console.log(solution.map(row => row.join('')).join('\n'));
    } else {
      console.log("Error");
    }
  }
  