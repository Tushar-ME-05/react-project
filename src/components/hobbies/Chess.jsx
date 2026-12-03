import { useEffect, useState } from 'react';

// Pieces: uppercase = white, lowercase = black.
const START = ['rnbqkbnr', 'pppppppp', '........', '........', '........', '........', 'PPPPPPPP', 'RNBQKBNR'].join('').split('');
const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const NAME = { k: 'king', q: 'queen', r: 'rook', b: 'bishop', n: 'knight', p: 'pawn' };
const OPENING = [[52, 36], [12, 28], [62, 45], [1, 18], [61, 34], [5, 26], [50, 42], [6, 21], [51, 43], [11, 19]];
const isWhite = (p) => p === p.toUpperCase();

// Basic movement rules (no castling, en passant or check detection).
function targets(board, from) {
  const piece = board[from];
  const white = isWhite(piece);
  const r = Math.floor(from / 8), c = from % 8;
  const out = [];
  const at = (y, x) => (y < 0 || y > 7 || x < 0 || x > 7 ? null : board[y * 8 + x]);
  const push = (y, x) => {
    const t = at(y, x);
    if (t === null) return false;
    if (t === '.') { out.push(y * 8 + x); return true; }
    if (isWhite(t) !== white) out.push(y * 8 + x);
    return false;
  };
  const type = piece.toLowerCase();
  if (type === 'p') {
    const d = white ? -1 : 1;
    if (at(r + d, c) === '.') {
      out.push((r + d) * 8 + c);
      if (r === (white ? 6 : 1) && at(r + 2 * d, c) === '.') out.push((r + 2 * d) * 8 + c);
    }
    [-1, 1].forEach((dx) => {
      const t = at(r + d, c + dx);
      if (t && t !== '.' && isWhite(t) !== white) out.push((r + d) * 8 + c + dx);
    });
    return out;
  }
  if (type === 'n') {
    [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]].forEach(([y, x]) => push(r + y, c + x));
    return out;
  }
  const straight = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const diagonal = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const dirs = type === 'r' ? straight : type === 'b' ? diagonal : [...straight, ...diagonal];
  dirs.forEach(([y, x]) => {
    for (let s = 1; s <= (type === 'k' ? 1 : 7); s++) if (!push(r + y * s, c + x * s)) break;
  });
  return out;
}

// Each piece keeps a stable id so CSS can animate it between squares.
const initial = () => START.map((p, i) => (p === '.' ? null : { id: i, p, at: i })).filter(Boolean);

export default function Chess() {
  const [pieces, setPieces] = useState(initial);
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step, setStep] = useState(0);
  const [selected, setSelected] = useState(null);
  const [whiteTurn, setWhiteTurn] = useState(true);

  const board = Array(64).fill('.');
  pieces.forEach((x) => { board[x.at] = x.p; });
  const moves = selected === null ? [] : targets(board, selected);

  const move = (from, to) =>
    setPieces((list) => list.filter((x) => x.at !== to).map((x) => (x.at === from ? { ...x, at: to } : x)));

  const reset = (play) => {
    setPieces(initial());
    setStep(0);
    setSelected(null);
    setWhiteTurn(true);
    setAuto(play);
  };

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => {
      if (step >= OPENING.length) {
        setPieces(initial());
        setStep(0);
        setWhiteTurn(true);
        return;
      }
      move(...OPENING[step]);
      setStep(step + 1);
      setWhiteTurn((w) => !w);
    }, step >= OPENING.length ? 2600 : 1200);
    return () => clearTimeout(t);
  }, [auto, step]);

  const click = (i) => {
    setAuto(false);
    if (selected !== null && moves.includes(i)) {
      move(selected, i);
      setSelected(null);
      setWhiteTurn((w) => !w);
    } else if (board[i] !== '.' && isWhite(board[i]) === whiteTurn) setSelected(i);
    else setSelected(null);
  };

  const square = (i) => `${'abcdefgh'[i % 8]}${8 - Math.floor(i / 8)}`;

  return (
    <div className="chess">
      <div className="chess-board">
        {board.map((p, i) => (
          <button
            key={i}
            className={`sq ${(Math.floor(i / 8) + i) % 2 ? 'dark' : 'light'} ${selected === i ? 'sel' : ''} ${moves.includes(i) ? 'target' : ''}`}
            onClick={() => click(i)}
            aria-label={`${square(i)} ${p === '.' ? 'empty' : `${isWhite(p) ? 'white' : 'black'} ${NAME[p.toLowerCase()]}`}${moves.includes(i) ? ', can move here' : ''}`}
          />
        ))}
        {pieces.map((x) => (
          <span key={x.id} aria-hidden="true" className={`piece ${isWhite(x.p) ? 'w' : 'b'}`} style={{ left: `${(x.at % 8) * 12.5}%`, top: `${Math.floor(x.at / 8) * 12.5}%` }}>
            {GLYPH[x.p.toLowerCase()]}&#xFE0E;
          </span>
        ))}
      </div>
      <div className="chess-controls">
        <span>{auto ? 'Auto-playing an opening' : `${whiteTurn ? 'White' : 'Black'} to move`}</span>
        <button className="btn btn-ghost btn-small" onClick={() => reset(true)}>Replay</button>
        <button className="btn btn-ghost btn-small" onClick={() => reset(false)}>New board</button>
      </div>
    </div>
  );
}
