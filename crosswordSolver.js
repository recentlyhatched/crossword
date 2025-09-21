function crosswordSolver(puzzle, words) {
    const rows = puzzle.split('\n').map(r => r.split(''));
    const height = rows.length;
    const width = rows[0].length;

    // Helper function: get all word slots with coordinates and length
    function getSlots() {
        const slots = [];

        // Horizontal slots
        for (let r = 0; r < height; r++) {
            let c = 0;
            while (c < width) {
                const start = c;
                let len = 0;
                while (c < width && rows[r][c] !== '.') {
                    len++;
                    c++;
                }
                if (len > 1) {
                    slots.push({ r, c: start, len, horizontal: true });
                }
                c++;
            }
        }

        // Vertical slots
        for (let c = 0; c < width; c++) {
            let r = 0;
            while (r < height) {
                const start = r;
                let len = 0;
                while (r < height && rows[r][c] !== '.') {
                    len++;
                    r++;
                }
                if (len > 1) {
                    slots.push({ r: start, c, len, horizontal: false });
                }
                r++;
            }
        }

        return slots;
    }

    const slots = getSlots();
    if (slots.length !== words.length) {
        console.log('Error');
        return;
    }

    // Check if word fits in slot
    function fits(slot, word) {
        if (word.length !== slot.len) return false;
        for (let i = 0; i < word.length; i++) {
            const r = slot.r + (slot.horizontal ? 0 : i);
            const c = slot.c + (slot.horizontal ? i : 0);
            const ch = rows[r][c];
            if (ch !== '0' && ch !== '1' && ch !== '2' && ch !== '3' && ch !== '4' && ch !== '5' && ch !== '6' && ch !== '7' && ch !== '8' && ch !== '9' && ch !== word[i]) {
                return false;
            }
        }
        return true;
    }

    // Place or remove a word in a slot
    function place(slot, word) {
        for (let i = 0; i < word.length; i++) {
            const r = slot.r + (slot.horizontal ? 0 : i);
            const c = slot.c + (slot.horizontal ? i : 0);
            rows[r][c] = word[i];
        }
    }

    let solved = false;

    function backtrack(index, used) {
        if (index === slots.length) {
            solved = true;
            return true;
        }

        const slot = slots[index];
        for (let i = 0; i < words.length; i++) {
            if (!used[i] && fits(slot, words[i])) {
                used[i] = true;
                place(slot, words[i]);
                if (backtrack(index + 1, used)) return true;
                // backtrack
                used[i] = false;
                place(slot, '0'.repeat(slot.len));
            }
        }
        return false;
    }

    if (!backtrack(0, Array(words.length).fill(false))) {
        console.log('Error');
        return;
    }

    console.log(rows.map(r => r.join('')).join('\n'));
}

// Example usage
const emptyPuzzle = `2001
0..0
1000
0..0`;
const words = ['casa', 'alan', 'ciao', 'anta'];
crosswordSolver(emptyPuzzle, words);
