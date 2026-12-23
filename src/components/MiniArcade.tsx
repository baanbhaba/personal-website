/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Gamepad2, Zap, RotateCcw } from 'lucide-react';

interface MiniArcadeProps {
  onLaunchSnake: () => void;
}

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

function checkWinner(board: Array<'X' | 'O' | null>): 'X' | 'O' | 'DRAW' | null {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a!] && board[a!] === board[b!] && board[a!] === board[c!]) {
      return board[a!] ?? null;
    }
  }
  return board.every(Boolean) ? 'DRAW' : null;
}

function getBotMove(board: Array<'X' | 'O' | null>): number {
  const empty = board.map((v, i) => (v === null ? i : -1)).filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // 1. Win if possible
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = 'O';
    if (checkWinner(copy) === 'O') return idx;
  }
  // 2. Block X if needed
  for (const idx of empty) {
    const copy = [...board];
    copy[idx] = 'X';
    if (checkWinner(copy) === 'X') return idx;
  }
  // 3. Take center or random
  if (board[4] === null) return 4;
  return empty[Math.floor(Math.random() * empty.length)]!;
}

export default function MiniArcade({ onLaunchSnake }: MiniArcadeProps) {
  // Tic-Tac-Toe state (solo vs bot by default)
  const [board, setBoard] = useState<Array<'X' | 'O' | null>>(Array(9).fill(null));
  const [isX, setIsX] = useState(true);
  const [soloMode, setSoloMode] = useState(true);
  const winner = checkWinner(board);

  useEffect(() => {
    if (!soloMode || isX || winner) return;
    const timer = setTimeout(() => {
      const move = getBotMove(board);
      if (move !== -1) {
        setBoard((prev) => {
          const next = [...prev];
          next[move] = 'O';
          return next;
        });
        setIsX(true);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [board, isX, soloMode, winner]);

  const handleCellClick = (idx: number) => {
    if (board[idx] || winner) return;
    if (soloMode && !isX) return;
    const next = [...board];
    next[idx] = isX ? 'X' : 'O';
    setBoard(next);
    setIsX(!isX);
  };

  const resetTTT = () => {
    setBoard(Array(9).fill(null));
    setIsX(true);
  };

  // Reflex Test state
  const [reflexState, setReflexState] = useState<'idle' | 'waiting' | 'ready' | 'done'>('idle');
  const [reflexMs, setReflexMs] = useState<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startReflex = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setReflexState('waiting');
    setReflexMs(null);
    const delay = 1200 + Math.random() * 2000;
    timerRef.current = setTimeout(() => {
      startTimeRef.current = performance.now();
      setReflexState('ready');
    }, delay);
  };

  const tapReflex = () => {
    if (reflexState === 'waiting') {
      if (timerRef.current) clearTimeout(timerRef.current);
      setReflexState('idle');
      setReflexMs(-1); // too early
    } else if (reflexState === 'ready') {
      const elapsed = Math.round(performance.now() - startTimeRef.current);
      setReflexMs(elapsed);
      setReflexState('done');
    } else {
      startReflex();
    }
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      {/* Snake Launcher */}
      <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black/40 border border-white/15">
        <div>
          <div className="font-bold text-saffron flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" /> RETRO SNAKE
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">
            Classic snake with touch D-pad on mobile.
          </p>
        </div>
        <button
          type="button"
          onClick={onLaunchSnake}
          className="px-3 py-1.5 rounded-lg bg-saffron text-black font-bold border-2 border-black hover:bg-turmeric transition-colors cursor-pointer shrink-0"
        >
          PLAY
        </button>
      </div>

      {/* Inline Phone-Friendly Games Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Tic-Tac-Toe */}
        <div className="p-3 rounded-xl bg-black/40 border border-white/15 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-white">TIC-TAC-TOE</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setSoloMode((s) => !s);
                  resetTTT();
                }}
                className="px-1.5 py-0.5 rounded bg-white/10 hover:bg-saffron hover:text-black text-[10px] font-bold text-saffron border border-white/15 cursor-pointer transition-colors"
                title="Toggle Solo vs 2-Player"
              >
                {soloMode ? '1P' : '2P'}
              </button>
              <button
                type="button"
                onClick={resetTTT}
                className="text-gray-400 hover:text-saffron cursor-pointer"
                title="Reset"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 w-32 mx-auto my-1">
            {board.map((cell, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleCellClick(i)}
                className="h-9 rounded bg-white/10 hover:bg-white/20 border border-white/15 font-black text-sm flex items-center justify-center cursor-pointer text-white"
              >
                <span className={cell === 'X' ? 'text-saffron' : 'text-terracotta'}>
                  {cell}
                </span>
              </button>
            ))}
          </div>

          <div className="text-center text-[11px] text-gray-300 mt-2">
            {winner === 'DRAW'
              ? 'Draw!'
              : winner
                ? soloMode
                  ? winner === 'X'
                    ? 'You win!'
                    : 'Bot wins!'
                  : `${winner} wins!`
                : soloMode
                  ? isX
                    ? 'Your turn (X)'
                    : 'Bot thinking...'
                  : `Turn: ${isX ? 'X' : 'O'}`}
          </div>
        </div>

        {/* Reflex Test */}
        <div className="p-3 rounded-xl bg-black/40 border border-white/15 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-white flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-saffron" /> REFLEX
            </span>
            {reflexMs !== null && reflexMs > 0 && (
              <span className="text-saffron font-bold">{reflexMs} ms</span>
            )}
          </div>

          <button
            type="button"
            onClick={tapReflex}
            className={`w-full flex-1 min-h-[108px] rounded-lg border-2 border-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer ${
              reflexState === 'ready'
                ? 'bg-saffron text-black'
                : reflexState === 'waiting'
                  ? 'bg-terracotta text-white'
                  : 'bg-white/10 text-white hover:bg-white/15'
            }`}
          >
            {reflexState === 'idle' && (reflexMs === -1 ? 'Too early! Tap to retry' : 'Tap to start')}
            {reflexState === 'waiting' && 'Wait for Saffron...'}
            {reflexState === 'ready' && 'TAP NOW!'}
            {reflexState === 'done' && `${reflexMs} ms — Tap again`}
          </button>
        </div>
      </div>
    </div>
  );
}
