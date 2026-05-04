import React, { useState, useEffect, useRef, useCallback  } from "react";
import { Typography } from "@mui/material";
import DraggableControls from "./Controls";
import Stack from "@mui/material/Stack";
import { Box } from "@mui/material";
import "./GameBoard.css";

const ROWS = 20;
const COLS = 10;
const BLOCKS = [
    [[1, 1, 1, 1]], // I shape
    [[1, 1], [1, 1]], // O shape
    [[0, 1, 0], [1, 1, 1]], // T shape
    [[1, 1, 0], [0, 1, 1]], // Z shape
];

function GameBoard({ updateHighestScore, gameStarted, setGameStarted }) {
    const [board, setBoard] = useState(Array.from({ length: ROWS }, () => Array(COLS).fill(0)));
    const [currentBlock, setCurrentBlock] = useState(null);
    const [gameOver, setGameOver] = useState(false);
    const [paused, setPaused] = useState(false);
    const [score, setScore] = useState(0);

    const boardRef = useRef(board);
    const spacePressedRef = useRef(false);

    useEffect(() => { boardRef.current = board; }, [board]);

    const checkCollision = useCallback((pos, shape) => {
        if (!shape) return false;
        return shape.some((row, rI) => row.some((cell, cI) => {
            if (!cell) return false;
            const newY = pos.y + rI;
            const newX = pos.x + cI;
            return (newY >= ROWS || newX < 0 || newX >= COLS || (newY >= 0 && boardRef.current[newY][newX] !== 0));
        }));
    }, []);

    const spawnNewBlock = useCallback(() => {
        const shape = BLOCKS[Math.floor(Math.random() * BLOCKS.length)];
        const newPos = { x: 3, y: 0 };
        if (checkCollision(newPos, shape)) {
            setGameOver(true);
            setGameStarted(false);
            setCurrentBlock(null);
        } else {
            setCurrentBlock({ shape, position: newPos });
        }
    }, [checkCollision, setGameStarted]);

    const placeBlock = useCallback((block) => {
        setBoard(prev => {
            const newBoard = prev.map(row => [...row]);
            block.shape.forEach((row, rI) => row.forEach((cell, cI) => {
                if (cell) {
                    const y = block.position.y + rI;
                    const x = block.position.x + cI;
                    if (y >= 0 && y < ROWS) newBoard[y][x] = 1;
                }
            }));
            const filteredBoard = newBoard.filter(row => !row.every(cell => cell !== 0));
            const clearedCount = ROWS - filteredBoard.length;
            if (clearedCount > 0) {
                setScore(s => {
                    const newS = s + (clearedCount * 10);
                    updateHighestScore(newS);
                    return newS;
                });
                return [...Array.from({ length: clearedCount }, () => Array(COLS).fill(0)), ...filteredBoard];
            }
            return newBoard;
        });
        setCurrentBlock(null);
    }, [updateHighestScore]);

    const moveDown = useCallback(() => {
        setCurrentBlock(prev => {
            if (!prev || paused || gameOver) return prev;
            const newPos = { ...prev.position, y: prev.position.y + 1 };
            if (!checkCollision(newPos, prev.shape)) {
                return { ...prev, position: newPos };
            } else {
                placeBlock(prev);
                return null;
            }
        });
    }, [paused, gameOver, checkCollision, placeBlock]);

    const moveBlock = useCallback((dir) => {
        setCurrentBlock(prev => {
            if (!prev || paused || gameOver) return prev;
            const newPos = { ...prev.position, x: prev.position.x + dir };
            if (!checkCollision(newPos, prev.shape)) return { ...prev, position: newPos };
            return prev;
        });
    }, [paused, gameOver, checkCollision]);

    const rotateBlock = useCallback(() => {
        setCurrentBlock(prev => {
            if (!prev || paused || gameOver) return prev;
            const rotated = prev.shape[0].map((_, i) => prev.shape.map(row => row[i]).reverse());
            if (!checkCollision(prev.position, rotated)) return { ...prev, shape: rotated };
            return prev;
        });
    }, [paused, gameOver, checkCollision]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === " ") {
                event.preventDefault();
                if (!spacePressedRef.current && gameStarted) {
                    setPaused(p => !p);
                    spacePressedRef.current = true;
                }
            }
            if (gameOver || paused) return;
            if (event.key === "ArrowLeft") moveBlock(-1);
            if (event.key === "ArrowRight") moveBlock(1);
            if (event.key === "ArrowDown") moveDown();
            if (event.key === "ArrowUp") rotateBlock();
        };
        const handleKeyUp = (event) => { if (event.key === " ") spacePressedRef.current = false; };
        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("keyup", handleKeyUp);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("keyup", handleKeyUp);
        };
    }, [gameStarted, gameOver, paused, moveBlock, moveDown, rotateBlock]);

    useEffect(() => {
        if (gameStarted && !currentBlock && !gameOver) spawnNewBlock();
    }, [gameStarted, currentBlock, gameOver, spawnNewBlock]);

    useEffect(() => {
        if (!gameStarted || paused || gameOver) return;
        const interval = setInterval(moveDown, 800);
        return () => clearInterval(interval);
    }, [gameStarted, paused, gameOver, moveDown]);

    const startGame = () => {
        setBoard(Array.from({ length: ROWS }, () => Array(COLS).fill(0)));
        setScore(0);
        setGameOver(false);
        setPaused(false);
        setGameStarted(true);
    };

    const displayBoard = board.map(row => [...row]);
    if (currentBlock) {
        currentBlock.shape.forEach((row, rI) => row.forEach((cell, cI) => {
            if (cell) {
                const y = currentBlock.position.y + rI;
                const x = currentBlock.position.x + cI;
                if (y >= 0 && y < ROWS && x >= 0 && x < COLS) displayBoard[y][x] = 1;
            }
        }));
    }

    return (
        <Stack direction="column" alignItems="center" sx={{ width: "100%" }}>
            <Box sx={{ position: "relative", p: "12px", background: "rgba(255,255,255,0.05)", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.1)" }}>
                <Typography variant="h6" sx={{ color: "#00f2fe", textAlign: "center", fontWeight: 800 }}>{score}</Typography>
                <div className="game-board">
                    {displayBoard.map((row, rI) => row.map((cell, cI) => (
                        <div key={`${rI}-${cI}`} className={`cell ${cell ? "filled" : ""}`} />
                    )))}
                </div>
                {(!gameStarted || gameOver || paused) && (
                    <div className="glass-overlay" onClick={paused ? () => setPaused(false) : startGame}>
                        <div className="play-button">{gameOver ? "OVER" : paused ? "RESUME" : "START"}</div>
                    </div>
                )}
            </Box>
            {gameStarted && !gameOver && (
                <DraggableControls 
                    onUp={rotateBlock} onDown={moveDown} onLeft={() => moveBlock(-1)} 
                    onRight={() => moveBlock(1)} onCenter={() => setPaused(!paused)} centerState={paused} 
                />
            )}
        </Stack>
    );
}

export default GameBoard;
