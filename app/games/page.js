"use client";
import React, { useEffect, useRef, useState } from "react";
import BrickGame from "./brickgame/BrickGame";
import BlockRacingGame from "./blockracinggame/BlockRacingGame";
import HangOn from "./hangOn/HangOn";
import FlippyBird from "./flippyBird/FlippyBird";
import SkyRunner from "./skyRunner/SkyRunner";
import Pagination from "@mui/material/Pagination";
import RoundSwitch from "../../lib/components/common/roundSwitch";
import FormControlLabel from '@mui/material/FormControlLabel';

const TOTAL_PAGES = 5;

const containerStyle = {
  height: "100vh",
  width: "90%",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  position: "relative",
  margin: "0 auto", // Center horizontally
  padding: "20px 0", // Optional: gives a little breathing room from top/bottom screen edges
  boxSizing: "border-box" // Ensures padding doesn't break 100vh
};

const topBarStyle = {
  height: "36px",
  width: "100%",
  display: "flex",
  justifyContent: "flex-end", // Pushes content to the top right
  alignItems: "center",
  marginBottom: "16px" // Spacing between the controls and the game container
};

const gameStyles = {
  flex: 1, // Fills all the remaining height automatically
  width: "100%",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  position: "relative",
  background: "#fafafa",
  borderRadius: "25px",
  border: "1px solid #f6f6f6"
};

function GamePage() {
  // 0-based internally
  const [currentPage, setCurrentPage] = useState(0);
  
  // State to track if scrolling is disabled (defaulting to true since defaultChecked was on)
  const [scrollDisabled, setScrollDisabled] = useState(false);

  const isScrolling = useRef(false);
  const touchStartY = useRef(null);

  // Centralized page setter (used by scroll + pagination)
  const goToPage = (newPage) => {
    if (isScrolling.current) return;
    if (newPage < 0 || newPage >= TOTAL_PAGES) return;

    isScrolling.current = true;
    setCurrentPage(newPage);

    setTimeout(() => {
      isScrolling.current = false;
    }, 600);
  };

  const changeByDirection = (direction) => {
    goToPage(currentPage + direction);
  };

  useEffect(() => {
    document.title = "Games | Zosor";
  }, []);

  // Mouse wheel
  useEffect(() => {
    const handleWheel = (e) => {
      // Ignore wheel events if the switch is ON
      if (scrollDisabled) return;

      if (e.deltaY > 0) {
        changeByDirection(1);
      } else if (e.deltaY < 0) {
        changeByDirection(-1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [currentPage, scrollDisabled]); // Added scrollDisabled to dependency array

  // Touch support
  useEffect(() => {
    const handleTouchStart = (e) => {
      touchStartY.current = e.touches[0].clientY;
    };

    const handleTouchEnd = (e) => {
      // Ignore touch events if the switch is ON
      if (scrollDisabled) return;
      if (touchStartY.current === null) return;

      const deltaY =
        touchStartY.current - e.changedTouches[0].clientY;

      if (Math.abs(deltaY) > 50) {
        if (deltaY > 0) {
          changeByDirection(1);
        } else {
          changeByDirection(-1);
        }
      }

      touchStartY.current = null;
    };

    window.addEventListener("touchstart", handleTouchStart, {
      passive: true,
    });
    window.addEventListener("touchend", handleTouchEnd, {
      passive: true,
    });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [currentPage, scrollDisabled]); // Added scrollDisabled to dependency array

  // MUI Pagination (1-based)
  const handlePageChange = (event, value) => {
    goToPage(value - 1); // convert to 0-based
  };

  return (
    <div style={containerStyle}>
      <div style={topBarStyle}>
        <FormControlLabel
          control={
            <RoundSwitch 
              sx={{ mx: 1 }} 
              checked={scrollDisabled} 
              onChange={(e) => setScrollDisabled(e.target.checked)} 
            />
          }
          label="Disable Scroll Pagination"
        />
        {/* Pagination */}
        <Pagination
          count={TOTAL_PAGES}
          page={currentPage + 1} // convert to 1-based
          onChange={handlePageChange}
          size="small"
          showFirstButton
          showLastButton
        />
      </div>

      <div style={gameStyles}>
        {/* Mounted page */}
        {currentPage === 0 && <HangOn />}
        {currentPage === 1 && <SkyRunner />}
        {currentPage === 2 && <FlippyBird />}
        {currentPage === 3 && <BrickGame />}
        {currentPage === 4 && <BlockRacingGame />}
      </div>
    </div>
  );
}

export default GamePage;