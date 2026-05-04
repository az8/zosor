import React, { useRef, useState, useEffect, useCallback  } from "react";
import Button from '@mui/material/Button';
import Stack from "@mui/material/Stack";
import { Box } from "@mui/material";


// Neutral, High-Transparency Button Style
const controlsButtonStyle = { 
    color: "rgba(223, 217, 217, 0.8)", 
    borderRadius: "50%", 
    height: "55px", 
    minWidth: "55px", 
    border: "1px solid rgb(161 119 119 / 15%)",
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(10px)",
    fontSize: "20px",
    padding: 0,
    "&:hover": { 
        background: "rgba(255, 255, 255, 0.2)",
        border: "1px solid rgba(218, 216, 216, 0.4)"
    },
    "&:active": {
        background: "rgba(255, 255, 255, 0.3)"
    }
};

export default function DraggableControls({ onUp, onDown, onLeft, onRight, onCenter, centerState }) {
    // Defaulting to center-bottom for better visibility on mobile
    const [position, setPosition] = useState({ x: 250, y: 400 });
    const isDragging = useRef(false);
    const offset = useRef({ x: 0, y: 0 });

    const handleStart = (clientX, clientY, target) => {
        if (target.closest('button')) return;
        isDragging.current = true;
        offset.current = { x: clientX - position.x, y: clientY - position.y };
    };

    useEffect(() => {
        const handleMove = (e) => {
            if (!isDragging.current) return;
            const x = e.type === 'mousemove' ? e.clientX : e.touches[0].clientX;
            const y = e.type === 'mousemove' ? e.clientY : e.touches[0].clientY;
            setPosition({ x: x - offset.current.x, y: y - offset.current.y });
        };
        const stopDragging = () => { isDragging.current = false; };
        window.addEventListener("mousemove", handleMove);
        window.addEventListener("mouseup", stopDragging);
        window.addEventListener("touchmove", handleMove, { passive: false });
        window.addEventListener("touchend", stopDragging);
        return () => {
            window.removeEventListener("mousemove", handleMove);
            window.removeEventListener("mouseup", stopDragging);
            window.removeEventListener("touchmove", handleMove);
            window.removeEventListener("touchend", stopDragging);
        };
    }, [position]);

    return (
        <Box
            onMouseDown={(e) => handleStart(e.clientX, e.clientY, e.target)}
            onTouchStart={(e) => handleStart(e.touches[0].clientX, e.touches[0].clientY, e.target)}
            sx={{
                position: "fixed", 
                left: position.x, 
                top: position.y, 
                zIndex: 2000,
                p: 2, 
                borderRadius: "40px", 
                // Ultra see-through background
                background: "rgba(255, 255, 255, 0.03)",
                backdropFilter: "blur(0.5px) saturate(150%)", 
                border: "1px solid rgba(255, 255, 255, 0.1)",
                boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)", 
                userSelect: "none", 
                touchAction: "none",
                cursor: "grab",
                '&:active': { cursor: 'grabbing' }
            }}
        >
            <Stack spacing={1} alignItems="center">
                <Button sx={controlsButtonStyle} onClick={onUp}>▲</Button>
                <Stack direction="row" spacing={1}>
                    <Button sx={controlsButtonStyle} onClick={onLeft}>◀</Button>
                    <Button sx={{...controlsButtonStyle, background: "rgba(255, 255, 255, 0.15)"}} onClick={onCenter}>
                        {centerState ? "▶" : "II"}
                    </Button>
                    <Button sx={controlsButtonStyle} onClick={onRight}>▶</Button>
                </Stack>
                <Button sx={controlsButtonStyle} onClick={onDown}>▼</Button>
            </Stack>
        </Box>
    );
}

