import { useState, useEffect } from "react";// para gaurda datos que cambian
import "./App.css";

type Player = "X" | "O" | null;

export default function App() {
  const [board, setBoard] = useState<Player[]>(() => {
    const saved = localStorage.getItem("game");
    return saved ? JSON.parse(saved).board : Array(9).fill(null);
  });

  const [xTurn, setXTurn] = useState<boolean>(() => {
    const saved = localStorage.getItem("game");
    return saved ? JSON.parse(saved).xTurn : true;
  });

  const winner = checkWinner(board);
  const isDraw = !winner && board.every((cell) => cell !== null);

  useEffect(() => {
    localStorage.setItem("game", JSON.stringify({ board, xTurn }));
  }, [board, xTurn]);

  function handleClick(index: number) {
    if (board[index] || winner || isDraw) return;
    const newBoard = [...board];
    newBoard[index] = xTurn ? "X" : "O";
    setBoard(newBoard);
    setXTurn(!xTurn);
  }

  function checkWinner(b: Player[]) {
    const combos = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for (const [a, b1, c] of combos) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) return b[a];
    }
    return null;
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setXTurn(true);
    localStorage.removeItem("game");
  }

  return (
    <div className="container">
      <h1> Taíno vs Caribe</h1>
      
      <h2>
        {winner ? `🏆 ¡Ganó ${winner}!` : isDraw ? "🤝 Empate" : `Turno: ${xTurn ? "X" : "O"}`}
      </h2>

      <div className="board">
        {board.map((cell, i) => (
          <button 
            key={i} 
            className={`cell ${cell || ''}`} 
            onClick={() => handleClick(i)}
          >
            {cell}
          </button>
        ))}
      </div>

      <button className="reset" onClick={resetGame}>
        🔄 Reiniciar Juego
      </button>
    </div>
  );
}