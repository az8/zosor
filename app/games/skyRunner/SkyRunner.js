import React, { useState, useEffect, useRef } from 'react';

// --- GAME SETTINGS ---
const GRAVITY = 0.4;
const JUMP_FORCE = -8;
const GAME_WIDTH = 600;
const GAME_HEIGHT = 450;
const GROUND_Y = 370;
const CEILING_Y = 0;
const RABBIT_WIDTH = 40;
const RABBIT_HEIGHT = 40;
const OBSTACLE_SPEED = 6;
const BIRD_SPEED = 8;

const RabbitRunner = () => {
  const [rabbitY, setRabbitY] = useState(GROUND_Y);
  const [velocity, setVelocity] = useState(0);
  const [obstacles, setObstacles] = useState([]);
  const [birds, setBirds] = useState([]);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [birdsEnabled, setBirdsEnabled] = useState(true);

  const requestRef = useRef();
  const frameCount = useRef(0);

  // Unified action handler for jumps and restarts
  const handleAction = (e) => {
    // Prevent button clicks (like the Bird toggle) from triggering a jump
    if (e && e.target.closest('button')) return;
    
    if (e && e.preventDefault) e.preventDefault();

    if (isGameOver) {
      resetGame();
    } else if (!gameStarted) {
      setGameStarted(true);
      setVelocity(JUMP_FORCE);
    } else {
      setVelocity(JUMP_FORCE);
    }
  };

  const resetGame = () => {
    setRabbitY(GROUND_Y);
    setVelocity(0);
    setObstacles([]);
    setBirds([]);
    setScore(0);
    setIsGameOver(false);
    setGameStarted(true);
    frameCount.current = 0;
  };

  const gameLoop = () => {
    if (gameStarted && !isGameOver) {
      setRabbitY((currentY) => {
        let newVelocity = velocity + GRAVITY;
        let nextY = currentY + newVelocity;
        if (nextY <= CEILING_Y) { setVelocity(0); return CEILING_Y; }
        if (nextY >= GROUND_Y) { setVelocity(0); return GROUND_Y; }
        setVelocity(newVelocity);
        return nextY;
      });

      frameCount.current++;

      setObstacles((prev) => {
        let moved = prev.map((obs) => ({ ...obs, x: obs.x - OBSTACLE_SPEED }));
        if (moved.length > 0 && moved[0].x < -50) { moved.shift(); setScore(s => s + 1); }
        if (frameCount.current % 120 === 0) {
          moved.push({ x: GAME_WIDTH, height: Math.floor(Math.random() * 60) + 40 });
        }
        return moved;
      });

      if (birdsEnabled) {
        setBirds((prev) => {
          let moved = prev.map((b) => ({ ...b, x: b.x - BIRD_SPEED }));
          if (moved.length > 0 && moved[0].x < -50) { moved.shift(); setScore(s => s + 1); }
          if (frameCount.current % 160 === 0) {
            moved.push({ x: GAME_WIDTH, y: Math.floor(Math.random() * 200) + 50 });
          }
          return moved;
        });
      }

      const rabbitHitbox = {
        left: 55, right: 50 + RABBIT_WIDTH - 10,
        top: rabbitY + 5, bottom: rabbitY + RABBIT_HEIGHT
      };

      obstacles.forEach((obs) => {
        if (rabbitHitbox.right > obs.x && rabbitHitbox.left < obs.x + 40 && rabbitHitbox.bottom > (GROUND_Y + 40 - obs.height)) {
          setIsGameOver(true);
        }
      });

      if (birdsEnabled) {
        birds.forEach((b) => {
          if (rabbitHitbox.right > b.x && rabbitHitbox.left < b.x + 35 && rabbitHitbox.bottom > b.y && rabbitHitbox.top < b.y + 25) {
            setIsGameOver(true);
          }
        });
      }
    }
    requestRef.current = requestAnimationFrame(gameLoop);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(requestRef.current);
  }, [gameStarted, isGameOver, velocity, obstacles, birds, rabbitY, birdsEnabled]);

  useEffect(() => {
    const handleKeyDown = (e) => { 
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        // Prevent page scrolling when pressing space/up
        e.preventDefault();
        handleAction(); 
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStarted, isGameOver, velocity]);

  return (
    <div onMouseDown={handleAction} style={styles.container}>
      <div style={styles.header}>
        <div style={styles.scoreText}>SCORE: {score}</div>
        <button 
          onClick={(e) => {
            e.stopPropagation(); // Prevents jump when clicking the button
            setBirdsEnabled(!birdsEnabled);
          }} 
          style={{...styles.toggleBtn, backgroundColor: birdsEnabled ? '#ff5252' : '#4caf50'}}
        >
          BIRDS: {birdsEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div style={{ ...styles.gameArea, height: GAME_HEIGHT }}>
        <div style={styles.skyDecoration} />
        
        {/* Rabbit */}
        <div style={{ ...styles.rabbit, top: rabbitY, transform: `rotate(${velocity * 3}deg)` }}>
          <div style={styles.earLeft} /><div style={styles.earRight} />
          <div style={styles.eye} /><div style={styles.nose} /><div style={styles.tail} />
        </div>

        {/* Fences */}
        {obstacles.map((obs, i) => (
          <div key={`obs-${i}`} style={{ ...styles.obstacle, left: obs.x, height: obs.height, top: GROUND_Y + 40 - obs.height }} />
        ))}

        {/* Birds */}
        {birdsEnabled && birds.map((b, i) => (
          <div key={`bird-${i}`} style={{ ...styles.bird, left: b.x, top: b.y }}>
            <div style={styles.birdWing} />
            <div style={styles.birdBeak} />
          </div>
        ))}

        <div style={{ ...styles.groundLine, top: GROUND_Y + RABBIT_HEIGHT }} />

        {/* Modern Glass Overlay */}
        {(!gameStarted || isGameOver) && (
          <div style={styles.overlayWrapper}>
            <div style={styles.glassOverlay}>
              <h2 style={styles.overlayTitle}>{isGameOver ? 'GAME OVER' : 'SKY RUNNER'}</h2>
              <div style={styles.divider} />
              <p style={styles.overlayText}>
                {isGameOver ? `Final Score: ${score}` : 'Ready to Leap?'}
              </p>
              <p style={styles.tapText}>
                {isGameOver ? 'PRESS SPACE/UP OR TAP TO RESTART' : 'PRESS SPACE/UP OR TAP TO BEGIN'}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: { 
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', 
    height: '100%', userSelect: 'none', cursor: 'pointer', fontFamily: 'system-ui, -apple-system, sans-serif' 
  },
  header: { 
    display: 'flex', width: '600px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' 
  },
  scoreText: { fontSize: '24px', fontWeight: '800', color: '#6f6fa2', letterSpacing: '-0.5px' },
  toggleBtn: { 
    padding: '8px 16px', color: 'white', border: 'none', borderRadius: '20px', cursor: 'pointer', 
    fontWeight: 'bold', fontSize: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)', transition: 'all 0.2s ease' 
  },
  gameArea: { 
    position: 'relative', width: '600px', backgroundColor: '#fff', border: '8px solid #fff', 
    borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' 
  },
  skyDecoration: { 
    position: 'absolute', width: '100%', height: '100%', 
    background: 'linear-gradient(180deg, #a1c4fd 0%, #c2e9fb 100%)', top: 0 
  },
  rabbit: { 
    position: 'absolute', left: '50px', width: '40px', height: '40px', backgroundColor: '#fff', 
    borderRadius: '12px 18px 8px 8px', border: '2px solid #e0e0e0', zIndex: 10, boxShadow: '0 4px 8px rgba(0,0,0,0.05)' 
  },
  earLeft: { position: 'absolute', top: '-16px', left: '8px', width: '8px', height: '20px', backgroundColor: '#fff', border: '2px solid #e0e0e0', borderRadius: '4px' },
  earRight: { position: 'absolute', top: '-20px', left: '20px', width: '8px', height: '24px', backgroundColor: '#fff', border: '2px solid #e0e0e0', borderRadius: '4px' },
  eye: { position: 'absolute', top: '10px', right: '10px', width: '5px', height: '5px', backgroundColor: '#333', borderRadius: '50%' },
  nose: { position: 'absolute', top: '18px', right: '-2px', width: '6px', height: '4px', backgroundColor: '#ffc1cc', borderRadius: '50%' },
  tail: { position: 'absolute', bottom: '4px', left: '-8px', width: '14px', height: '14px', backgroundColor: '#fff', borderRadius: '50%', border: '1px solid #eee' },
  obstacle: { position: 'absolute', width: '40px', backgroundColor: '#5d4037', borderRadius: '6px 6px 0 0', boxShadow: 'inset -4px 0 8px rgba(0,0,0,0.1)' },
  bird: { position: 'absolute', width: '35px', height: '20px', backgroundColor: '#ff5252', borderRadius: '10px', zIndex: 5, boxShadow: '0 4px 8px rgba(255,82,82,0.3)' },
  birdWing: { position: 'absolute', top: '-5px', left: '10px', width: '15px', height: '10px', backgroundColor: '#ff8a80', borderRadius: '50%' },
  birdBeak: { position: 'absolute', right: '-8px', top: '5px', width: '8px', height: '6px', backgroundColor: '#ffd740', borderRadius: '0 5px 5px 0' },
  groundLine: { position: 'absolute', width: '100%', height: '80px', backgroundColor: '#8d6e63', bottom: '-40px', borderTop: '4px solid #5d4037' },
  
  overlayWrapper: {
    position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 100, backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  glassOverlay: {
    padding: '40px',
    background: 'rgba(255, 255, 255, 0.25)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    borderRadius: '30px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    textAlign: 'center',
    width: '280px',
    boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
  },
  overlayTitle: { margin: 0, fontSize: '28px', color: '#7b8cc2cc', fontWeight: '600', textShadow: '0 2px 4px #ebe6e61a' },
  divider: { height: '2px', width: '40px', backgroundColor: '#8da2e1cc', margin: '15px auto' },
  overlayText: { fontSize: '18px', color: '#7b8cc2cc', margin: '0 0 10px 0', fontWeight: '500' },
  tapText: { fontSize: '12px', color: '#7b8cc2cc', margin: 0, fontWeight: '700', letterSpacing: '1px' }
};

export default RabbitRunner;