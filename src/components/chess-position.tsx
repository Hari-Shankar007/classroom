const pieces: Record<string, string> = {
  r: "♜",
  n: "♞",
  b: "♝",
  q: "♛",
  k: "♚",
  p: "♟",
  R: "♖",
  N: "♘",
  B: "♗",
  Q: "♕",
  K: "♔",
  P: "♙"
};

export function ChessPosition({ fen }: { fen: string }) {
  const board = fen.split(" ")[0].split("/");
  const squares = board.flatMap((rank) =>
    rank.split("").flatMap((char) => (Number.isNaN(Number(char)) ? [char] : Array(Number(char)).fill("")))
  );

  return (
    <div className="grid aspect-square w-full max-w-sm grid-cols-8 overflow-hidden rounded-md border">
      {squares.map((piece, index) => {
        const file = index % 8;
        const rank = Math.floor(index / 8);
        const light = (file + rank) % 2 === 0;
        return (
          <div
            key={`${piece}-${index}`}
            className={`flex items-center justify-center text-2xl sm:text-3xl ${light ? "bg-[#ede6cf]" : "bg-[#2f6f4e] text-white"}`}
          >
            {pieces[piece]}
          </div>
        );
      })}
    </div>
  );
}
