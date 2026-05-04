import React, { useEffect, useRef, useState } from "react";
import Stack from "@mui/material/Stack";
import { Typography, Box, Paper, Fade, Fab } from "@mui/material";
import Settings from "./Settings";
import { Settings as SettingsIcon, Pause as PauseIcon, PlayArrow as PlayArrowIcon, Favorite as FavoriteIcon } from '@mui/icons-material';
import IconButton from '@mui/material/IconButton';

const GAME_WIDTH = 340;
const GAME_HEIGHT = 500;
const CAR_WIDTH = 50; 
const CAR_HEIGHT = 85;
const PLAYER_SPEED = 9; 
const CLICK_STEER_AMOUNT = 45; 
const SIDE_MARGIN = 10; 

const LANES = [
  SIDE_MARGIN,
  GAME_WIDTH / 2 - CAR_WIDTH / 2,
  GAME_WIDTH - CAR_WIDTH - SIDE_MARGIN
];

type Obstacle = { id: number; x: number; y: number; isFuel?: boolean };
type SpeedConfig = { speed: number; spawnRate: number; scoreRate: number; };

const SPEED_LEVELS: SpeedConfig[] = [
  { speed: 5, spawnRate: 1400, scoreRate: 150 },
  { speed: 7, spawnRate: 1000, scoreRate: 120 },
  { speed: 9, spawnRate: 850, scoreRate: 90 },
  { speed: 11, spawnRate: 700, scoreRate: 60 },
  { speed: 14, spawnRate: 550, scoreRate: 40 },
];

const BlockRacingGame: React.FC = () => {
  const [playerX, setPlayerX] = useState<number>(LANES[1]);
  const [obstacles, setObstacles] = useState<Obstacle[]>([]);
  const [score, setScore] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [level, setLevel] = useState<number>(0);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  const playerXRef = useRef<number>(LANES[1]);
  const obstaclesRef = useRef<Obstacle[]>([]);
  const obstacleIdRef = useRef<number>(0);
  const keysRef = useRef({ left: false, right: false });
  const speedRef = useRef<SpeedConfig>(SPEED_LEVELS[0]);
  const lastSpawnRef = useRef<number>(0);
  const lastScoreRef = useRef<number>(0);
  const animationFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => { speedRef.current = SPEED_LEVELS[level]; }, [level]);

  const startGame = () => {
    if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    setObstacles([]);
    obstaclesRef.current = [];
    setScore(0);
    setLives(3);
    setGameOver(false);
    setIsPaused(false);
    setGameStarted(true);
    playerXRef.current = LANES[1];
    setPlayerX(playerXRef.current);
    lastSpawnRef.current = performance.now();
    lastScoreRef.current = performance.now();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") keysRef.current.left = true;
      if (e.key === "ArrowRight") keysRef.current.right = true;
      if (e.key === " ") {
        e.preventDefault();
        if (gameOver || !gameStarted) startGame();
        else setIsPaused(prev => !prev);
      }
    };
    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") keysRef.current.left = false;
      if (e.key === "ArrowRight") keysRef.current.right = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameStarted, gameOver]);

  const handleStageInteraction = (e: React.MouseEvent | React.TouchEvent) => {
    if (!gameStarted || gameOver || isPaused) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const clientX = 'touches' in e ? (e as React.TouchEvent).touches[0].clientX : (e as React.MouseEvent).clientX;
    const clickX = clientX - rect.left;
    const carMid = playerXRef.current + CAR_WIDTH / 2;
    if (Math.abs(clickX - carMid) < 20) return;
    if (clickX < carMid) playerXRef.current = Math.max(SIDE_MARGIN, playerXRef.current - CLICK_STEER_AMOUNT);
    else playerXRef.current = Math.min(GAME_WIDTH - CAR_WIDTH - SIDE_MARGIN, playerXRef.current + CLICK_STEER_AMOUNT);
    setPlayerX(playerXRef.current);
  };

  useEffect(() => {
    if (!gameStarted || gameOver || isPaused) return;
    const loop = (time: number) => {
      let nextX = playerXRef.current;
      if (keysRef.current.left) nextX -= PLAYER_SPEED;
      if (keysRef.current.right) nextX += PLAYER_SPEED;
      const maxBound = GAME_WIDTH - CAR_WIDTH - SIDE_MARGIN;
      nextX = Math.max(SIDE_MARGIN, Math.min(maxBound, nextX));
      playerXRef.current = nextX;
      setPlayerX(nextX);

      if (time - lastSpawnRef.current > speedRef.current.spawnRate) {
        lastSpawnRef.current = time;
        const randomLane = LANES[Math.floor(Math.random() * LANES.length)];
        obstaclesRef.current.push({ id: obstacleIdRef.current++, x: randomLane, y: -CAR_HEIGHT, isFuel: Math.random() > 0.9 });
      }

      const nextObstacles: Obstacle[] = [];
      const playerY = GAME_HEIGHT - CAR_HEIGHT - 20;

      for (const ob of obstaclesRef.current) {
        const nextY = ob.y + speedRef.current.speed;
        
        // --- IMPROVED COLLISION LOGIC ---
        const b = 4; // Tighter buffer for precise detection
        const hasCollision = (
          nextY + CAR_HEIGHT - b > playerY && 
          nextY + b < playerY + CAR_HEIGHT &&
          ob.x + CAR_WIDTH - b > playerXRef.current && 
          ob.x + b < playerXRef.current + CAR_WIDTH
        );

        if (hasCollision) {
          if (ob.isFuel) { 
            setLives(prev => Math.min(prev + 1, 5)); 
            continue; 
          } else { 
            setLives(prev => { 
              const r = prev - 1; 
              if (r <= 0) setGameOver(true); 
              return r; 
            }); 
            continue; 
          }
        }
        
        if (nextY < GAME_HEIGHT + 100) nextObstacles.push({ ...ob, y: nextY });
      }
      
      obstaclesRef.current = nextObstacles;
      setObstacles(nextObstacles);
      
      if (time - lastScoreRef.current > speedRef.current.scoreRate) { 
        lastScoreRef.current = time; 
        setScore(prev => prev + 1); 
      }
      animationFrameRef.current = requestAnimationFrame(loop);
    };
    animationFrameRef.current = requestAnimationFrame(loop);
    return () => {
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [gameStarted, gameOver, isPaused, level]);

  const Car = ({ x, y, color1, color2, isPlayer, isFuel }: any) => (
    <Box sx={{ 
      position: "absolute", left: x, top: y, width: CAR_WIDTH, height: CAR_HEIGHT, 
      zIndex: isPlayer ? 10 : 5, 
      transition: isPlayer ? 'left 0.1s linear' : 'none' // Faster transition for player feedback
    }}>
      <Box sx={{ width: '100%', height: '100%', background: `linear-gradient(${color1}, ${color2})`, borderRadius: '10px', position: 'relative', border: '1px solid rgba(255,255,255,0.2)' }}>
        {[ {t: '10%', l: '3px'}, {t: '10%', r: '3px'}, {t: '70%', l: '3px'}, {t: '70%', r: '3px'} ].map((p, i) => (
          <Box key={i} sx={{ position: 'absolute', width: '10px', height: '16px', bgcolor: '#000', borderRadius: '3px', ...p }} />
        ))}
        <Box sx={{ position: 'absolute', top: '18%', left: '15%', right: '15%', height: '24%', bgcolor: 'rgba(0,0,0,0.7)', borderRadius: '4px' }} />
        {isFuel && <FavoriteIcon sx={{ position: 'absolute', bottom: '12%', left: '50%', transform: 'translateX(-50%)', color: 'white', fontSize: '22px' }} />}
      </Box>
    </Box>
  );

  return (
    <Stack alignItems="center" sx={{ minHeight: "100%", pt: 4, userSelect: 'none' }}>
      <Paper elevation={0} sx={{ 
        width: GAME_WIDTH, mb: 2, p: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
        bgcolor: 'rgba(255, 255, 255, 0.05)', color: 'white', borderRadius: '16px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)'
      }}>
        <Box sx={{ display: 'flex', gap: 0.5, ml: 1 }}>
          {[...Array(5)].map((_, i) => (
            <FavoriteIcon key={i} sx={{ fontSize: 20, color: i < lives ? '#ff6d75' : 'rgba(152, 151, 151, 0.43)' }} />
          ))}
        </Box>
        <Box>
          {(gameOver || !gameStarted) ? (
            <IconButton onClick={startGame}><PlayArrowIcon /></IconButton>
          ) : (
            <IconButton onClick={() => setIsPaused(!isPaused)}>
              {isPaused ? <PlayArrowIcon /> : <PauseIcon />}
            </IconButton>
          )}
          <IconButton onClick={() => setSettingsOpen(true)}><SettingsIcon /></IconButton>
        </Box>
      </Paper>

      <Box onMouseDown={handleStageInteraction} onTouchStart={handleStageInteraction}
        sx={{ position: "relative", width: GAME_WIDTH, height: GAME_HEIGHT, background: "#111", overflow: "hidden", borderRadius: "24px", border: "4px solid #222" }}>
        
        {gameStarted && !gameOver && <Car x={playerX} y={GAME_HEIGHT - CAR_HEIGHT - 20} color1="#00e5ff" color2="#00838f" isPlayer={true} />}
        {obstacles.map(ob => <Car key={ob.id} x={ob.x} y={ob.y} color1={ob.isFuel ? "#00e676" : "#ff5252"} color2={ob.isFuel ? "#1b5e20" : "#b71c1c"} isFuel={ob.isFuel} />)}

        {(!gameStarted || isPaused || gameOver) && (
           <Box sx={{ 
             position: "absolute", inset: 0, zIndex: 100, display: "flex", justifyContent: "center", alignItems: "center",
             background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", borderRadius: '24px', 
           }}>
             <Box sx={{ 
               width: '90%', p: 4, borderRadius: '24px', textAlign: 'center', color: 'white',
               background: 'rgb(176 176 188 / 20%)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 8px 32px rgba(0,0,0,0.5)'
             }}>
               <Typography variant="h5" sx={{ mb: 1, letterSpacing: 2, color: '#3098ff' }}>DRIVE UP</Typography>
               
               {gameOver ? (
                 <>
                   <Typography variant="h2" sx={{ color: '#c9c3c4' }}>{score}</Typography>
                   <Typography variant="overline" sx={{ mb: 3, display: 'block' }}>SCORE</Typography>
                 </>
               ) : (
                 <Typography variant="h6" sx={{ fontWeight: 700, mb: 3, opacity: 0.8 }}>{isPaused ? "PAUSED" : "READY?"}</Typography>
               )}

               <Fab color="primary" onClick={isPaused ? () => setIsPaused(false) : startGame} sx={{ mb: 2 }}>
                 <PlayArrowIcon />
               </Fab>
               
               <Typography variant="caption" sx={{ display: 'block', opacity: 0.6, letterSpacing: 1 }}>
                 PRESS SPACEBAR to START.
               </Typography>
               <Typography variant="caption" sx={{ display: 'block', opacity: 0.6, letterSpacing: 1, mt: 2 }}>
                 CLICK OR PRESS LEFT, RIGHT TO MOVE.
               </Typography>
             </Box>
           </Box>
        )}
      </Box>

      <Paper elevation={0} sx={{ 
        width: GAME_WIDTH, mt: 2, p: 2, textAlign: 'center', background: "transparent"

      }}>
        <Typography variant="h4" sx={{ color: '#82b3df', letterSpacing: 4 }}>
          {score.toString().padStart(5, '0')}
        </Typography>
      </Paper>

      <Settings open={settingsOpen} level={level} handleSpeedChange={(e: any) => setLevel(Number(e.target.value))} handleClose={() => setSettingsOpen(false)} />
    </Stack>
  );
};

export default BlockRacingGame;