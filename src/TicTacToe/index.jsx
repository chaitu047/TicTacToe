import { useEffect, useState } from "react";
import checkWinner from "../utils/checkWinner";

const GRID = Array.from({ length: 5 }, () =>
  Array.from({ length: 5 }).fill("")
);
export default function TicTacToe() {
  const [board, setBoard] = useState(GRID);
  const [turnX, setTurnX] = useState(true);
  const [winner, setWinner] = useState(null);

  const handleClick = (yc, xc) => {
    if (winner) return;
    setBoard((prev) => {
      let copyBoard = JSON.parse(JSON.stringify(prev));
      copyBoard = copyBoard.map((yd, y) => {
        return yd.map((xd, x) => {
          if (yc == y && xc == x && xd == "") {
            validAction = true;
            return turnX ? "X" : "O";
          } else {
            return xd;
          }
        });
      });
      return copyBoard;
    });
  };

  useEffect(() => {
    setTurnX((prev) => !prev);
    setWinner(checkWinner(board));
  }, [board]);

  return (
    <div className="container">
      <div>Winner {winner ? winner : ""}</div>
      <div className="game-container">
        {board.map((row, yc) => {
          return row.map((col, xc) => {
            return (
              <div className="cell" onClick={() => handleClick(yc, xc)}>
                {col}
              </div>
            );
          });
        })}
      </div>
      <div>Turn of {turnX ? "X" : "O"}</div>
    </div>
  );
}
