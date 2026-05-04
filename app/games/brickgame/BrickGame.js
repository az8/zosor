"use client"
import React, { useState, useEffect } from "react";
import { Typography, Box } from "@mui/material";
import GameBoard from "./GameBoard";

export default function BrickGame() {
    const [gameStarted, setGameStarted] = useState(false);
    const [highestScore, setHighestScore] = useState(0);

    useEffect(() => {
        const saved = localStorage.getItem("highestScore");
        if (saved) setHighestScore(parseInt(saved));
    }, []);

    const updateHighestScore = (s) => {
      if(s > highestScore) {
        setHighestScore(s);
        localStorage.setItem("highestScore", s.toString());
      }};

    return (
        <Box sx={{ width: "100%", minHeight: "100%", background: "#0a0a12", py: 4 }}>
            <Typography variant="h4" sx={{ color: "white", textAlign: "center", fontWeight: 900, mb: 0.5, letterSpacing: 4 }}>NEO BRICK</Typography>
            <Typography variant="caption" sx={{ color: "rgba(255,255,255,0.3)", display: "block", textAlign: "center", mb: 4 }}>HIGH SCORE: {highestScore}</Typography>
            <GameBoard updateHighestScore={(s) => updateHighestScore(s)} gameStarted={gameStarted} setGameStarted={setGameStarted} />
        </Box>
    );
}
