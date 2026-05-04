import React, { useState, useEffect, useRef } from 'react';

// Game Constants
const BIRD_HEIGHT = 28; 
const BIRD_WIDTH = 38;
const GAME_WIDTH = 400;
const GAME_HEIGHT = 600;
const GROUND_HEIGHT = 25; // The brown floor at the bottom
const GRAVITY = 3;
const JUMP_HEIGHT = 70;
const PIPE_WIDTH = 65;
const PIPE_GAP = 160;
const PIPE_SPEED = 4;

const FlippyBird = () => {
  const [birdPos, setBirdPos] = useState(250);
  const [gameHasStarted, setGameHasStarted] = useState(false);
  const [pipeHeight, setPipeHeight] = useState(200);
  const [pipeLeft, setPipeLeft] = useState(GAME_WIDTH);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);

  const gameId = useRef();

  const resetGame = () => {
    setBirdPos(250);
    setPipeLeft(GAME_WIDTH);
    setPipeHeight(200);
    setScore(0);
    setRotation(0);
    setIsGameOver(false);
    setGameHasStarted(true);
  };

  const handleAction = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (isGameOver) {
      resetGame();
    } else if (!gameHasStarted) {
      setGameHasStarted(true);
    } else {
      setBirdPos((prev) => Math.max(prev - JUMP_HEIGHT, 0));
      setRotation(-30);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') handleAction();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameHasStarted, isGameOver]);

  // Main Game Loop
  useEffect(() => {
    if (gameHasStarted && !isGameOver) {
      gameId.current = setInterval(() => {
        setBirdPos((pos) => pos + GRAVITY);
        setRotation((prev) => Math.min(prev + 4, 90));

        setPipeLeft((left) => {
          if (left <= -PIPE_WIDTH) {
            setScore(s => s + 1);
            setPipeHeight(Math.floor(Math.random() * (GAME_HEIGHT - PIPE_GAP - 150)) + 50);
            return GAME_WIDTH;
          }
          return left - PIPE_SPEED;
        });
      }, 24);
    }
    return () => clearInterval(gameId.current);
  }, [gameHasStarted, isGameOver]);

  // High Score Sync
  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score]);

  // Collision Detection
  useEffect(() => {
    if (!gameHasStarted || isGameOver) return;

    // The floor starts at GAME_HEIGHT - GROUND_HEIGHT
    const floorTop = GAME_HEIGHT - GROUND_HEIGHT;
    
    // When nose-diving (rotation > 45), the "height" of the bird 
    // is effectively its width because it's vertical.
    const effectiveBirdHeight = rotation > 45 ? BIRD_WIDTH : BIRD_HEIGHT;
    const birdBottom = birdPos + effectiveBirdHeight;

    // 1. FLOOR COLLISION
    if (birdBottom >= floorTop) {
      setIsGameOver(true);
      setBirdPos(floorTop - effectiveBirdHeight); // Snap to floor
    }

    // 2. PIPE COLLISION
    const birdRect = {
      top: birdPos,
      bottom: birdBottom,
      left: 100,
      right: 100 + BIRD_WIDTH
    };

    if (birdRect.right > pipeLeft && birdRect.left < pipeLeft + PIPE_WIDTH) {
      if (birdRect.top < pipeHeight || birdRect.bottom > pipeHeight + PIPE_GAP) {
        setIsGameOver(true);
      }
    }
  }, [birdPos, pipeHeight, pipeLeft, gameHasStarted, isGameOver, rotation]);

  return (
    <div onMouseDown={handleAction} style={styles.container}>
      <div style={styles.header}>
        <div style={styles.scoreText}>SCORE: {score}</div>
        <div style={styles.highScoreText}>BEST: {highScore}</div>
      </div>

      <div style={styles.gameWindow}>
        <div style={styles.skyDecoration} />

        <Pipe left={pipeLeft} height={pipeHeight} type="top" />
        <Pipe left={pipeLeft} height={GAME_HEIGHT - pipeHeight - PIPE_GAP} top={pipeHeight + PIPE_GAP} type="bottom" />

        <div style={{
          ...styles.bird,
          top: birdPos,
          transform: `rotate(${rotation}deg)`,
        }}>
          <div style={styles.birdEye} />
          <div style={{...styles.birdWing, animation: gameHasStarted && !isGameOver ? 'flap 0.3s infinite' : 'none' }} />
          <div style={styles.birdBeak} />
        </div>

        <div style={styles.floor} />

        {(!gameHasStarted || isGameOver) && (
          <div style={styles.overlayWrapper}>
            <div style={styles.glassOverlay}>
              <h2 style={styles.overlayTitle}>{isGameOver ? 'BONK!' : 'FLIPPY BIRD'}</h2>
              <div style={styles.divider} />
              <div style={styles.statsContainer}>
                <div style={styles.statBox}>
                  <span style={styles.statLabel}>SCORE</span>
                  <span style={styles.statValue}>{score}</span>
                </div>
                <div style={styles.statBox}>
                  <span style={styles.statLabel}>BEST</span>
                  <span style={styles.statValue}>{highScore}</span>
                </div>
              </div>
              <p style={styles.tapText}>TAP OR HIT SPACE TO START</p>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes flap {
          0% { transform: rotate(0deg); }
          50% { transform: rotate(-35deg); }
          100% { transform: rotate(0deg); }
        }
      `}</style>
    </div>
  );
};

const Pipe = ({ left, height, top = 0, type }) => (
  <div style={{ ...styles.pipe, left, height, top }}>
    <div style={{ ...styles.pipeCap, [type === 'top' ? 'bottom' : 'top']: -5 }} />
  </div>
);

const styles = {
  container: { 
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
    height: '100%', userSelect: 'none', cursor: 'pointer', fontFamily: 'sans-serif' 
  },
  header: { display: 'flex', width: `${GAME_WIDTH}px`, justifyContent: 'space-between', marginBottom: '10px' },
  scoreText: { fontSize: '20px', fontWeight: 'bold', color: '#888' },
  highScoreText: { fontSize: '20px', fontWeight: 'bold', color: '#888' },
  gameWindow: {
    position: 'relative', width: '400px', height: '600px',
    backgroundColor: '#70c5ce', overflow: 'hidden', border: '5px solid #fff', borderRadius: '15px'
  },
  skyDecoration: { position: 'absolute', width: '100%', height: '100%', background: 'linear-gradient(rgb(144 143 251), rgb(169 190 255))' },
  bird: {
    position: 'absolute', left: '100px', width: '38px', height: '28px',
    backgroundColor: '#f7d10c', borderRadius: '14px', border: '2px solid #2d2714', zIndex: 10,
    transition: 'transform 0.1s ease-in'
  },
  birdEye: { position: 'absolute', top: '4px', right: '8px', width: '6px', height: '6px', backgroundColor: '#fff', borderRadius: '50%', border: '1px solid #000' },
  birdWing: { position: 'absolute', top: '10px', left: '-5px', width: '18px', height: '12px', backgroundColor: '#e5c100', borderRadius: '50%', border: '2px solid #2d2714' },
  birdBeak: { position: 'absolute', top: '12px', right: '-8px', width: '10px', height: '8px', backgroundColor: '#f07020', borderRadius: '0 4px 4px 0', border: '1px solid #000' },
  pipe: { position: 'absolute', width: `${PIPE_WIDTH}px`, backgroundColor: '#73bf2e', borderLeft: '3px solid #558022', borderRight: '3px solid #558022', zIndex: 5 },
  pipeCap: { position: 'absolute', width: `${PIPE_WIDTH + 10}px`, height: '20px', backgroundColor: '#73bf2e', border: '3px solid #558022', left: '-8px', borderRadius: '4px' },
  floor: { position: 'absolute', bottom: 0, width: '100%', height: '25px', backgroundColor: '#ded895', borderTop: '4px solid #736d2c', zIndex: 6 },
  overlayWrapper: { position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 },
  glassOverlay: { padding: '25px', background: 'rgba(255, 255, 255, 0.3)', backdropFilter: 'blur(10px)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.4)', textAlign: 'center', width: '250px' },
  overlayTitle: { margin: 0, fontSize: '30px', color: '#444' },
  divider: { height: '2px', width: '40px', backgroundColor: '#666', margin: '15px auto' },
  statsContainer: { display: 'flex', justifyContent: 'space-around', marginBottom: '15px' },
  statBox: { display: 'flex', flexDirection: 'column' },
  statLabel: { fontSize: '12px', color: '#666' },
  statValue: { fontSize: '24px' },
  tapText: { fontSize: '12px', color: '#555', fontWeight: 'bold' }
};

export default FlippyBird;