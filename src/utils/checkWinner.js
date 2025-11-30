export default function checkWinner(board) {
  for (let row = 0; row < board.length; row++) {
    let allEqual = false;
    for (let col = 0; col < board.length - 1; col++) {
      if (board[row][col] && board[row][col] == board[row][col + 1]) {
        allEqual = true;
      } else {
        allEqual = false;
        break;
      }
    }
    if (allEqual) {
      return board[row][0];
    }
  }

  for (let col = 0; col < board.length; col++) {
    let allEqual = false;
    for (let row = 0; row < board.length - 1; row++) {
      if (board[row][col] && board[row][col] == board[row + 1][col]) {
        allEqual = true;
      } else {
        allEqual = false;
        break;
      }
    }
    if (allEqual) {
      return board[0][col];
    }
  }

  let row = 0;
  let col = 0;
  let allEqual = false;
  while (row < board.length - 1 && col < board.length - 1) {
    if (board[row][col] && board[row][col] == board[row + 1][col + 1]) {
      allEqual = true;
    } else {
      allEqual = false;
      break;
    }
    row++;
    col++;
  }
  if (allEqual) {
    return board[0][0];
  }

  row = 0;
  col = board.length - 1;
  allEqual = false;
  while (row < board.length - 1 && col >= 0) {
    if (board[row][col] && board[row][col] == board[row + 1][col - 1]) {
      allEqual = true;
    } else {
      allEqual = false;
      break;
    }
    row++;
    col--;
  }
  if (allEqual) {
    return board[0][board.length - 1];
  }
}
