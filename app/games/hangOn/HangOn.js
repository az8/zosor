"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";

const GAME_SPEED = 6;
const SPAWN_RATE = 1100;
const SCARE_DISTANCE = 200;
const MOVEMENT_INCREMENT = 2.2; 
const TAP_KICK = 4.5; 

const HoldOn = () => {
  const [gameStarted, setGameStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [score, setScore] = useState(0);
  const [catX, setCatX] = useState(50); 
  const [obstacles, setObstacles] = useState([]);
  const [eyePos, setEyePos] = useState({ x: 0, y: 0 });
  const [isScared, setIsScared] = useState(false);

  const requestRef = useRef();
  const containerRef = useRef();
  const keysPressed = useRef({});
  const pointerDirection = useRef(null); 
  
  const gameActive = gameStarted && !isPaused;

  // Eye movement logic - follows the closest upcoming obstacle
  useEffect(() => {
    if (!gameActive || obstacles.length === 0) {
      setEyePos({ x: 0, y: 0 });
      setIsScared(false);
      return;
    }

    const upcoming = obstacles.filter((o) => o.y > 200).sort((a, b) => a.y - b.y)[0];

    if (upcoming && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const catPixelX = (catX / 100) * rect.width;
      const obsPixelX = (upcoming.x / 100) * rect.width;

      const dx = obsPixelX - catPixelX;
      const dy = upcoming.y - 200;
      const distance = Math.sqrt(dx * dx + dy * dy);

      const moveX = (dx / (distance || 1)) * 8;
      const moveY = (dy / (distance || 1)) * 8;
      setEyePos({ x: moveX, y: moveY });
      setIsScared(distance < SCARE_DISTANCE);
    } else {
      setIsScared(false);
    }
  }, [obstacles, catX, gameActive]);

  // Keyboard Listeners
  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.code] = true;
      if (e.code === "Space") {
        e.preventDefault();
        toggleGame();
      }
    };
    const handleKeyUp = (e) => {
      keysPressed.current[e.code] = false;
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [gameStarted, isPaused]);

  const toggleGame = () => {
    if (!gameStarted) {
      setGameStarted(true);
      setScore(0);
      setObstacles([]);
      setIsPaused(false);
    } else {
      setIsPaused((p) => !p);
    }
  };

  /**
   * Unified Pointer Handler (Mouse, Touch, Trackpad)
   */
  const handlePointerDown = (e) => {
    if (!gameActive || !containerRef.current) return;

    // Prevent default browser tap/zoom behaviors
    if (e.cancelable) e.preventDefault();
    
    // Locks input to this element even if the finger/cursor drifts out
    e.currentTarget.setPointerCapture(e.pointerId);

    const rect = containerRef.current.getBoundingClientRect();
    const clickXPercent = ((e.clientX - rect.left) / rect.width) * 100;

    if (clickXPercent < catX) {
      pointerDirection.current = "left";
      // The "Kick": provides instant movement parity with a key-press
      setCatX(prev => Math.max(10, prev - TAP_KICK));
    } else {
      pointerDirection.current = "right";
      setCatX(prev => Math.min(90, prev + TAP_KICK));
    }
  };

  const handlePointerUp = (e) => {
    pointerDirection.current = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  // Main Game Loop
  const update = useCallback(() => {
    if (!gameActive) return;

    setCatX((prev) => {
      let next = prev;
      // Handle Keyboard continuous move
      if (keysPressed.current["ArrowLeft"]) next -= MOVEMENT_INCREMENT;
      if (keysPressed.current["ArrowRight"]) next += MOVEMENT_INCREMENT;

      // Handle Pointer/Trackpad continuous hold
      if (pointerDirection.current === "left") next -= MOVEMENT_INCREMENT;
      if (pointerDirection.current === "right") next += MOVEMENT_INCREMENT;

      return Math.max(10, Math.min(90, next));
    });

    setObstacles((prev) => {
      const nextObs = prev
        .map((o) => ({ ...o, y: o.y - GAME_SPEED }))
        .filter((o) => o.y > -100);
      
      for (let o of nextObs) {
        // Collision Detection
        if (Math.abs(o.y - 200) < 45 && Math.abs(o.x - catX) < 10) {
          setGameStarted(false);
          pointerDirection.current = null;
          return [];
        }
      }
      return nextObs;
    });

    setScore((s) => s + 1);
    requestRef.current = requestAnimationFrame(update);
  }, [gameActive, catX]);

  useEffect(() => {
    if (gameActive) {
      requestRef.current = requestAnimationFrame(update);
      const spawner = setInterval(() => {
        setObstacles((prev) => [
          ...prev,
          {
            id: Date.now(),
            x: Math.random() * 80 + 10,
            y: window.innerHeight + 50,
          },
        ]);
      }, SPAWN_RATE);
      return () => {
        cancelAnimationFrame(requestRef.current);
        clearInterval(spawner);
      };
    }
  }, [gameActive, update]);

  // Recursive Tail component for smooth CSS animation
  const TailSegment = ({ depth }) => {
    if (depth <= 0) return <div className="cat-tail -end"></div>;
    return (
      <div className="cat-tail">
        <TailSegment depth={depth - 1} />
      </div>
    );
  };

  return (
    <div 
      style={styles.container} 
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onContextMenu={(e) => e.preventDefault()}
    >
      <style>{dynamicCSS}</style>
      <div style={styles.score}>SCORE: {Math.floor(score / 10)}</div>

      {(!gameStarted || isPaused) && (
        <div style={styles.glassOverlay} onClick={(e) => {
          e.stopPropagation();
          toggleGame();
        }}>
          <div style={styles.glassCard}>
            <h1 style={styles.title}>{isPaused ? "PAUSED" : "HANG ON"}</h1>
            <p style={styles.subtitle}>
              {isPaused ? "Tap or press Space to Resume" : "Tap or press Space to Start"}
            </p>
            <p style={styles.controlsHint}>Move with Keys or Tap/Hold sides of Cat</p>
          </div>
        </div>
      )}

      <div className="cat-anchor" style={{ left: `${catX}%` }}>
        <div className="yarn-strings-container">
          <div className="yarn-line left"></div>
          <div className="yarn-line right"></div>
        </div>

        <div 
            className="cat-wrap" 
            onPointerDown={(e) => e.stopPropagation()}
            style={{ pointerEvents: 'auto' }}
        >
          <div className="cat">
            <div className="cat-upper">
              <div className="cat-front-leg left"></div>
              <div className="cat-front-leg right"></div>
              <div className="cat-head">
                <div className="cat-ears">
                  <div className="cat-ear"></div>
                  <div className="cat-ear"></div>
                </div>
                <div className="cat-face">
                  <div
                    className={`cat-eyes ${isScared ? "-scared" : ""}`}
                    style={{ transform: `translate(${eyePos.x}px, ${eyePos.y}px)` }}
                  ></div>
                  <div className={`cat-mouth ${isScared ? "-scared" : "-smile"}`}></div>
                </div>
              </div>
            </div>

            <div className="cat-lower-wrap">
              <div className="cat-lower">
                <div className="cat-back-leg left"></div>
                <div className="cat-back-leg right"></div>
                <div className="tail-container">
                  <TailSegment depth={8} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {obstacles.map((o) => (
        <div key={o.id} className="obstacle-yarn" style={{ left: `${o.x}%`, top: `${o.y}px` }} />
      ))}
    </div>
  );
};

const styles = {
  container: { 
    width: "100%", height: "100%", backgroundColor: "#0D0D1F", 
    overflow: "hidden", position: "relative", touchAction: "none",
    userSelect: "none", WebkitUserSelect: "none"
  },
  glassOverlay: {
    position: "absolute", inset: 0, background: "rgba(255, 255, 255, 0.02)",
    backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
    display: "flex", justifyContent: "center", alignItems: "center", zIndex: 100
  },
  glassCard: {
    padding: "40px", background: "rgba(255, 255, 255, 0.05)",
    borderRadius: "30px", border: "1px solid rgba(255, 255, 255, 0.1)",
    textAlign: "center", color: "#fff", fontFamily: "monospace",
    boxShadow: "0 25px 50px rgba(0,0,0,0.6)",
    maxWidth: "85%"
  },
  title: { fontSize: "2.5rem", margin: "0 0 10px 0", letterSpacing: "4px" },
  subtitle: { fontSize: "1rem", color: "#D5E8F8", opacity: 0.8 },
  controlsHint: { fontSize: "0.75rem", marginTop: "20px", color: "#8B9BD9", opacity: 0.6 },
  score: { position: "absolute", top: 20, left: 20, color: "#D5E8F8", fontSize: "20px", zIndex: 50, fontFamily: "monospace" }
};

const dynamicCSS = `
  .cat-anchor { position: absolute; top: 0; transition: left 0.1s linear; z-index: 10; transform: translateX(-50%); pointer-events: none; }
  .yarn-strings-container { position: relative; width: 90px; height: 160px; margin: 0 auto; }
  .yarn-line { position: absolute; width: 2px; height: 100%; background: #DB242A; top: 0; }
  .yarn-line.left { left: 26px; transform: rotate(2deg); transform-origin: top; }
  .yarn-line.right { right: 26px; transform: rotate(-2deg); transform-origin: top; }

  .cat-wrap { width: 90px; height: 130px; animation: reverse-swing 7s infinite both; transform-origin: top center; margin-top: -5px; cursor: default; }
  .cat { position: absolute; width: 100%; height: 100%; animation: swing 7s 0.2s infinite both; transform-origin: top center; }

  .cat-front-leg { position: absolute; width: 16px; height: 100px; background: #D5E8F8; border-radius: 10px; z-index: 5; }
  .cat-front-leg.left { left: 18px; transform: rotate(-8deg); }
  .cat-front-leg.right { right: 18px; transform: rotate(8deg); }

  .cat-head { width: 86px; height: 82px; background: radial-gradient(circle at 30% 30%, white, #D5E8F8 65%, #8B9BD9); border-radius: 50%; position: absolute; top: 85px; left: 2px; z-index: 10; }
  .cat-ear { width: 20px; height: 22px; background: white; position: absolute; top: -6px; border-radius: 4px; }
  .cat-ear:first-child { left: 6px; transform: rotate(-15deg); }
  .cat-ear:last-child { right: 6px; transform: rotate(15deg); }

  .cat-eyes::before, .cat-eyes::after { content: ''; position: absolute; width: 8px; height: 8px; background: #2D2E4D; border-radius: 50%; top: 34px; transition: all 0.2s ease-out; }
  .cat-eyes::before { left: 30px; } .cat-eyes::after { right: 30px; }
  .cat-eyes.-scared::before, .cat-eyes.-scared::after { width: 10px; height: 10px; background: #000; }

  .cat-mouth { position: absolute; left: 50%; transform: translateX(-50%); top: 58px; border: 2px solid #4B4D75; transition: all 0.2s ease-out; }
  .cat-mouth.-smile { width: 18px; height: 4px; border-top: 0; border-bottom-left-radius: 4px; border-bottom-right-radius: 4px; }
  .cat-mouth.-scared { width: 10px; height: 10px; border-radius: 50%; background: #4B4D75; }

  .cat-lower-wrap { position: absolute; top: 100%; width: 70px; left: 10px; animation: reverse-swing 7s 0.2s infinite both; transform-origin: top center; }
  .cat-lower { position: absolute; width: 100%; height: 80px; animation: swing 7s 0.5s infinite both; transform-origin: top center; }
  .cat-lower:after { content: ''; position: absolute; inset: 0; border-radius: 50%; background: #D5E8F8; box-shadow: inset -5px -5px #8B9BD9; z-index: 2; }

  .cat-back-leg { position: absolute; width: 12px; height: 35px; background: #D5E8F8; border-radius: 8px; top: 50px; z-index: 1; }
  .cat-back-leg.left { left: 5px; transform: rotate(-20deg); }
  .cat-back-leg.right { right: 5px; transform: rotate(20deg); }

  .tail-container { position: absolute; top: 65px; left: 31px; z-index: 1; }
  .cat-tail { width: 8px; height: 10px; background: #8B9BD9; border-radius: 4px; transform-origin: top center; animation: swing-tail 1s infinite alternate ease-in-out; }
  .cat-tail div { top: 6px; }
  .cat-tail.-end { height: 12px; background: #D5E8F8; border-radius: 10px; }

  .obstacle-yarn { position: absolute; width: 50px; height: 50px; background: #DB242A; border-radius: 50%; border: 3px solid #fff; box-shadow: 0 10px 20px rgba(0,0,0,0.4); transform: translate(-50%, -50%); pointer-events: none; }

  @keyframes swing { 0%, 100% { transform: rotate(-5deg); } 50% { transform: rotate(5deg); } }
  @keyframes reverse-swing { 0%, 100% { transform: rotate(5deg); } 50% { transform: rotate(-5deg); } }
  @keyframes swing-tail { from { transform: rotate(-15deg); } to { transform: rotate(15deg); } }
`;

export default HoldOn;