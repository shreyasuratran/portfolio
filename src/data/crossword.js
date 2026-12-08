// Mini crossword (5x5). The grid is generated from a small word list in
// phase 6; Shreya approves the final clues before launch.
// Themes: UT Austin, coffee, LEGO, The Office, product work.

export const crossword = {
  approved: false,
  grid: null, // 5 rows of 5 characters; '#' marks a black square
  across: [], // { number, row, col, answer, clue }
  down: [],
};
