"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Grid,
  IconButton,
  Link,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import {
  Check as CheckIcon,
  ContentCopy as ContentCopyIcon,
  Groups as GroupsIcon,
  Schedule as ScheduleIcon,
  SupportAgent as SupportAgentIcon,
  TrendingUp as TrendingUpIcon,
  VerifiedUser as VerifiedUserIcon,
} from "@mui/icons-material";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAFFING_ITEMS = [
  {
    id: 1,
    step: "01",
    label: "Tailored Matching",
    icon: GroupsIcon,
    text: "Dedicated talent matching tailored to your team's workflow and project goals.",
  },
  {
    id: 2,
    step: "02",
    label: "Agile Onboarding",
    icon: ScheduleIcon,
    text: "Fast onboarding and flexible scheduling for short-term sprints or long-term roles.",
  },
  {
    id: 3,
    step: "03",
    label: "Vetted Specialists",
    icon: VerifiedUserIcon,
    text: "Vetted specialists with clear communication and reliable delivery standards.",
  },
  {
    id: 4,
    step: "04",
    label: "Dedicated Partnership",
    icon: SupportAgentIcon,
    text: "Direct support throughout hiring, ramp-up, and ongoing team collaboration.",
  },
  {
    id: 5,
    step: "05",
    label: "Elastic Scale",
    icon: TrendingUpIcon,
    text: "Scalable staffing capacity that grows smoothly alongside your product roadmap.",
  },
];

const HopperCharacter = ({ charRef, bodyRef }) => {
  return (
    <Box
      ref={charRef}
      aria-hidden="true"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 30,
        pointerEvents: "none",
        width: "48px",
        height: "52px",
        willChange: "transform, opacity",
        opacity: 0,
      }}
    >
      {/* Ground contact shadow along the card top edge */}
      <Box
        className="hopper-shadow"
        sx={{
          position: "absolute",
          bottom: "0px",
          left: "50%",
          width: "26px",
          height: "5px",
          borderRadius: "50%",
          transform: "translateX(-50%)",
          background: "rgba(54, 52, 103, 0.24)",
          filter: "blur(2px)",
        }}
      />

      {/* Character body with squash & stretch */}
      <Box
        ref={bodyRef}
        sx={{
          width: "48px",
          height: "48px",
          borderRadius: "16px 16px 13px 13px",
          background:
            "linear-gradient(155deg, #4b488c 0%, #363467 65%, #25234a 100%)",
          border: "2px solid #ffffff",
          boxShadow: "0 8px 18px rgba(37, 35, 74, 0.28)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          transformOrigin: "50% 100%",
          willChange: "transform",
        }}
      >
        {/* Little antenna / tuft */}
        <Box
          sx={{
            position: "absolute",
            top: "-8px",
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: "#7c86e8",
            border: "2px solid #ffffff",
          }}
        />
        {/* Eyes */}
        <Box sx={{ display: "flex", gap: "7px", mb: "4px" }}>
          <Box
            sx={{
              width: "6px",
              height: "7px",
              borderRadius: "999px",
              background: "#ffffff",
            }}
          />
          <Box
            sx={{
              width: "6px",
              height: "7px",
              borderRadius: "999px",
              background: "#ffffff",
            }}
          />
        </Box>
        {/* Cheerful visor smile */}
        <Box
          sx={{
            width: "12px",
            height: "5px",
            borderBottomLeftRadius: "8px",
            borderBottomRightRadius: "8px",
            border: "2px solid #b8c2f8",
            borderTop: "none",
          }}
        />
      </Box>
    </Box>
  );
};

const CandidateRunner = () => {
  return (
    <Box
      className="chase-candidate"
      aria-hidden="true"
      sx={{
        position: "absolute",
        bottom: "48px",
        left: 0,
        width: "58px",
        height: "62px",
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {/* Briefcase */}
      <Box
        className="briefcase-prop"
        sx={{
          position: "absolute",
          top: "26px",
          left: "-6px",
          width: "16px",
          height: "12px",
          borderRadius: "3px",
          background: "#8c5a2b",
          border: "1.5px solid #5c3918",
          transformOrigin: "top center",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-4px",
            left: "4px",
            width: "6px",
            height: "4px",
            borderTopLeftRadius: "3px",
            borderTopRightRadius: "3px",
            border: "1.5px solid #5c3918",
            borderBottom: "none",
          }}
        />
      </Box>

      {/* Head */}
      <Box
        sx={{
          position: "relative",
          mx: "auto",
          width: "22px",
          height: "22px",
          borderRadius: "50%",
          background: "#ffd8b8",
          border: "2px solid #2d3047",
          zIndex: 2,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "7px",
            right: "4px",
            width: "3.5px",
            height: "4px",
            borderRadius: "50%",
            background: "#2d3047",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: "4px",
            right: "5px",
            width: "5px",
            height: "5px",
            borderRadius: "50%",
            background: "#c95b63",
          }}
        />
      </Box>

      {/* Blazer Torso */}
      <Box
        sx={{
          mx: "auto",
          mt: "-2px",
          width: "26px",
          height: "22px",
          borderRadius: "8px 8px 6px 6px",
          background: "linear-gradient(180deg, #363467 0%, #242249 100%)",
          border: "2px solid #ffffff",
          boxShadow: "0 4px 10px rgba(36, 34, 73, 0.2)",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "2px",
            right: "5px",
            width: "4px",
            height: "12px",
            borderRadius: "2px",
            background: "#7c86e8",
          }}
        />
      </Box>

      {/* Striding Legs */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "6px",
          mt: "-2px",
        }}
      >
        <Box
          className="runner-leg-left"
          sx={{
            width: "6px",
            height: "15px",
            borderRadius: "999px",
            background: "#2d3047",
            transformOrigin: "top center",
          }}
        />
        <Box
          className="runner-leg-right"
          sx={{
            width: "6px",
            height: "15px",
            borderRadius: "999px",
            background: "#2d3047",
            transformOrigin: "top center",
          }}
        />
      </Box>
    </Box>
  );
};

const PursuingCat = () => {
  return (
    <Box
      className="chase-cat"
      aria-hidden="true"
      sx={{
        position: "absolute",
        bottom: "48px",
        left: 0,
        width: "54px",
        height: "52px",
        pointerEvents: "none",
        willChange: "transform",
      }}
    >
      {/* Swishing Tail */}
      <Box
        className="cat-tail"
        sx={{
          position: "absolute",
          top: "12px",
          left: "-12px",
          width: "16px",
          height: "6px",
          borderRadius: "999px",
          background: "#e07a38",
          transformOrigin: "right center",
        }}
      />

      {/* Cat Body */}
      <Box
        sx={{
          mx: "auto",
          width: "34px",
          height: "28px",
          borderRadius: "14px 16px 12px 12px",
          background: "linear-gradient(180deg, #f3924b 0%, #d96b27 100%)",
          border: "2px solid #ffffff",
          boxShadow: "0 6px 14px rgba(138, 62, 18, 0.25)",
          position: "relative",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            top: "-7px",
            right: "8px",
            width: 0,
            height: 0,
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderBottom: "8px solid #e87e38",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "-7px",
            right: "1px",
            width: 0,
            height: 0,
            borderLeft: "5px solid transparent",
            borderRight: "5px solid transparent",
            borderBottom: "8px solid #e87e38",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "8px",
            right: "6px",
            width: "4px",
            height: "5px",
            borderRadius: "50%",
            background: "#1e1b2e",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: "13px",
            right: "-5px",
            width: "8px",
            height: "1.5px",
            background: "#ffe6d1",
            transform: "rotate(-6deg)",
          }}
        />
      </Box>

      {/* Pouncing Paws */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          gap: "8px",
          mt: "-2px",
        }}
      >
        <Box
          className="cat-paw-left"
          sx={{
            width: "7px",
            height: "11px",
            borderRadius: "999px",
            background: "#ffd8b8",
            border: "1.5px solid #d96b27",
            transformOrigin: "top center",
          }}
        />
        <Box
          className="cat-paw-right"
          sx={{
            width: "7px",
            height: "11px",
            borderRadius: "999px",
            background: "#ffd8b8",
            border: "1.5px solid #d96b27",
            transformOrigin: "top center",
          }}
        />
      </Box>
    </Box>
  );
};

const HorizontalChaseLane = ({ laneRef, trackRef }) => {
  return (
    <Box
      ref={laneRef}
      sx={{
        width: "100%",
        mt: 4,
        px: { xs: 1.5, sm: 2 },
      }}
    >
      <Box
        ref={trackRef}
        className="chase-card"
        sx={{
          position: "relative",
          width: "100%",
          height: { xs: "220px", md: "280px" },
          overflow: "visible",
          borderRadius: "20px",
          border: "1px solid #d9e0ff",
          background:
            "linear-gradient(180deg, #f4f6ff 0%, #ebeffe 72%, #dfe5fc 100%)",
          boxShadow: "0 10px 28px rgba(54, 52, 103, 0.06)",
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            inset: 0,
            borderRadius: "20px",
            overflow: "hidden",
            pointerEvents: "none",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              left: "20px",
              right: "20px",
              bottom: "46px",
              height: "2px",
              background:
                "repeating-linear-gradient(to right, rgba(109, 120, 214, 0.35) 0px, rgba(109, 120, 214, 0.35) 12px, transparent 12px, transparent 24px)",
            }}
          />

          <Typography
            sx={{
              position: "absolute",
              top: 16,
              left: { xs: 18, sm: 24 },
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#5a607f",
            }}
          >
            Infinite Horizontal Pursuit
          </Typography>

          <Typography
            sx={{
              position: "absolute",
              top: 16,
              right: { xs: 18, sm: 24 },
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#6b73a8",
            }}
          >
            Continuous loop
          </Typography>

          <CandidateRunner />
          <PursuingCat />
        </Box>
      </Box>
    </Box>
  );
};

const IconCell = ({ IconComponent, step, label }) => {
  return (
    <Box
      className="bento-card icon-cell"
      sx={{
        position: "relative",
        overflow: "visible",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        borderRadius: "18px",
        background:
          "radial-gradient(circle at 20% 15%, #f4f5ff 0%, #eef0fd 55%, #e6e9fc 100%)",
        border: "1px solid #dce2fa",
        height: "100%",
        willChange: "transform, opacity",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          borderColor: "#b8c2f2",
          boxShadow: "0 14px 32px rgba(54, 52, 103, 0.08)",
        },
      }}
    >
      <Typography
        className="step-watermark"
        aria-hidden="true"
        sx={{
          position: "absolute",
          top: 14,
          left: 18,
          fontSize: "12px",
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: "#6b73a8",
          opacity: 0.7,
        }}
      >
        {step}
      </Typography>

      <Box
        className="icon-float-wrap"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          willChange: "transform",
        }}
      >
        <IconComponent
          sx={{
            fontSize: { xs: "132px", sm: "164px", md: "184px" },
            color: "#8f98cc",
            filter: "drop-shadow(0 12px 20px rgba(54, 52, 103, 0.09))",
          }}
        />
      </Box>

      <Typography
        sx={{
          mt: 1.5,
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#555d8f",
        }}
      >
        {label}
      </Typography>
    </Box>
  );
};

const TextCell = ({ text, step }) => {
  return (
    <Box
      className="bento-card text-cell"
      sx={{
        position: "relative",
        overflow: "visible",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        p: { xs: 3, sm: 4.5 },
        borderRadius: "18px",
        background: "#ffffff",
        border: "1px solid #e7eaf6",
        boxShadow: "0 6px 24px rgba(36, 41, 66, 0.04)",
        height: "100%",
        willChange: "transform, opacity",
        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          borderColor: "#cdd4f2",
          boxShadow: "0 14px 32px rgba(36, 41, 66, 0.07)",
        },
      }}
    >
      <Box
        className="accent-bar"
        sx={{
          width: "32px",
          height: "3px",
          borderRadius: "999px",
          background: "linear-gradient(90deg, #363467 0%, #838ce0 100%)",
          mb: 2,
          transformOrigin: "left center",
        }}
      />

      <Typography
        sx={{
          fontSize: { xs: "16px", sm: "17.5px" },
          lineHeight: 1.55,
          fontWeight: 450,
          color: "#2f3349",
        }}
      >
        {text}
      </Typography>

      <Typography
        sx={{
          mt: 2,
          fontSize: "12px",
          fontWeight: 600,
          letterSpacing: "0.06em",
          color: "#8a91b8",
        }}
      >
        PILLAR {step}
      </Typography>
    </Box>
  );
};

const Staffing = () => {
  const email = "staffing@zosor.com";
  const [copied, setCopied] = useState(false);
  const pageRef = useRef(null);
  const copyFeedbackRef = useRef(null);
  const charRef = useRef(null);
  const bodyRef = useRef(null);
  const chaseLaneRef = useRef(null);
  const chaseTrackRef = useRef(null);

  useEffect(() => {
    document.title = "Staffing | Zosor";
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Scroll progress hairline indicator
        gsap.to(".scroll-progress-bar", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: pageRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.25,
          },
        });

        // 2. Hero entrance choreography
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "transform" },
        });

        heroTl
          .from(".hero-card", {
            y: 28,
            opacity: 0,
            scale: 0.985,
            duration: 0.85,
          })
          .from(
            ".hero-stagger",
            {
              y: 18,
              opacity: 0,
              duration: 0.65,
              stagger: 0.1,
              ease: "power2.out",
            },
            "-=0.55"
          );

        // 3. Ambient micro-float on hero glow orb
        gsap.to(".hero-orb", {
          y: -10,
          x: 8,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // 4. Alternating row scroll choreography with directional weight
        const rows = gsap.utils.toArray(".staffing-row");
        rows.forEach((row, idx) => {
          const isIconFirst = idx % 2 === 0;
          const primaryCard = row.querySelector(
            isIconFirst ? ".icon-cell" : ".text-cell"
          );
          const secondaryCard = row.querySelector(
            isIconFirst ? ".text-cell" : ".icon-cell"
          );
          const accentBar = row.querySelector(".accent-bar");

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              end: "top 45%",
              toggleActions: "play none none reverse",
            },
          });

          rowTl
            .from(primaryCard, {
              x: isIconFirst ? -36 : 36,
              y: 18,
              opacity: 0,
              duration: 0.72,
              ease: "power3.out",
              clearProps: "transform",
            })
            .from(
              secondaryCard,
              {
                x: isIconFirst ? 36 : -36,
                y: 22,
                opacity: 0,
                duration: 0.72,
                ease: "power3.out",
                clearProps: "transform",
              },
              "-=0.52"
            );

          if (accentBar) {
            rowTl.from(
              accentBar,
              {
                scaleX: 0,
                duration: 0.5,
                ease: "power2.out",
              },
              "-=0.45"
            );
          }

          const iconWrap = row.querySelector(".icon-float-wrap");
          if (iconWrap) {
            gsap.fromTo(
              iconWrap,
              { y: -12 },
              {
                y: 12,
                ease: "none",
                scrollTrigger: {
                  trigger: row,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.6,
                },
              }
            );
          }
        });

        // 5. Lowest-visible-card hopper character controller (includes chase lane card)
        const charEl = charRef.current;
        const bodyEl = bodyRef.current;
        const cards = gsap.utils.toArray(".bento-card, .chase-card");

        let hopperCleanup = null;
        if (charEl && bodyEl && cards.length > 0) {
          const charWidth = 48;
          const charHeight = 52;
          const topEdgeOverlap = 2;

          let activeCard = null;
          let jumpTl = null;
          let isJumping = false;
          let hasAppeared = false;
          let currentX = 0;
          let currentY = 0;

          const setCharX = gsap.quickSetter(charEl, "x", "px");
          const setCharY = gsap.quickSetter(charEl, "y", "px");

          const getAnchorForCard = (card) => {
            const rect = card.getBoundingClientRect();
            const clampedCenterX = gsap.utils.clamp(
              16,
              window.innerWidth - charWidth - 16,
              rect.left + rect.width * 0.5 - charWidth * 0.5
            );
            const topY = rect.top - charHeight + topEdgeOverlap;
            return { x: clampedCenterX, y: topY };
          };

          const findLowestVisibleCard = () => {
            const vh = window.innerHeight;
            let lowestCard = null;
            let highestTopValue = -Infinity;

            for (const card of cards) {
              const rect = card.getBoundingClientRect();
              const isVisible =
                rect.bottom > charHeight + 12 && rect.top < vh - 12;
              if (isVisible && rect.top > highestTopValue) {
                highestTopValue = rect.top;
                lowestCard = card;
              }
            }
            return lowestCard;
          };

          const launchJumpTo = (targetCard, isInitial) => {
            if (jumpTl) {
              jumpTl.kill();
            }

            const initialAnchor = getAnchorForCard(targetCard);
            const startX = hasAppeared ? currentX : initialAnchor.x;
            const startY = hasAppeared ? currentY : initialAnchor.y - 64;
            const dx = initialAnchor.x - startX;

            const arcState = { arcY: 0, t: 0 };
            const apexHeight = Math.max(54, Math.abs(dx) * 0.14);

            isJumping = true;
            hasAppeared = true;
            currentX = startX;
            currentY = startY;

            setCharX(currentX);
            setCharY(currentY);
            gsap.set(charEl, { opacity: 1 });

            jumpTl = gsap.timeline({
              onUpdate: () => {
                const liveAnchor = getAnchorForCard(targetCard);
                const progress = arcState.t;
                const liveX = gsap.utils.interpolate(
                  startX,
                  liveAnchor.x,
                  progress
                );
                const liveY =
                  gsap.utils.interpolate(startY, liveAnchor.y, progress) +
                  arcState.arcY;

                currentX = liveX;
                currentY = liveY;
                setCharX(liveX);
                setCharY(liveY);
              },
              onComplete: () => {
                isJumping = false;
                const finalAnchor = getAnchorForCard(targetCard);
                currentX = finalAnchor.x;
                currentY = finalAnchor.y;
                setCharX(currentX);
                setCharY(currentY);
              },
            });

            jumpTl.to(bodyEl, {
              scaleX: 1.16,
              scaleY: 0.82,
              rotation: gsap.utils.clamp(-10, 10, dx * 0.03),
              duration: isInitial ? 0.14 : 0.11,
              ease: "power2.out",
            });

            jumpTl.to(
              arcState,
              {
                t: 1,
                duration: 0.5,
                ease: "power2.inOut",
              },
              "-=0.04"
            );

            jumpTl.to(
              arcState,
              {
                arcY: -apexHeight,
                duration: 0.25,
                ease: "power2.out",
              },
              "<"
            );
            jumpTl.to(arcState, {
              arcY: 0,
              duration: 0.25,
              ease: "power2.in",
            });

            jumpTl.to(
              bodyEl,
              {
                scaleX: 0.9,
                scaleY: 1.14,
                rotation: gsap.utils.clamp(-14, 14, dx * 0.04),
                duration: 0.25,
                ease: "power2.out",
              },
              "<"
            );

            jumpTl.to(
              bodyEl,
              {
                scaleX: 1.22,
                scaleY: 0.76,
                rotation: 0,
                duration: 0.11,
                ease: "power2.out",
              },
              "-=0.02"
            );
            jumpTl.to(bodyEl, {
              scaleX: 1,
              scaleY: 1,
              rotation: 0,
              duration: 0.28,
              ease: "elastic.out(1, 0.45)",
            });
          };

          const syncHopper = () => {
            const lowest = findLowestVisibleCard();

            if (!lowest) {
              activeCard = null;
              if (!isJumping) {
                gsap.to(charEl, {
                  opacity: 0,
                  duration: 0.2,
                  overwrite: "auto",
                });
              }
              return;
            }

            if (lowest !== activeCard) {
              activeCard = lowest;
              launchJumpTo(lowest, !hasAppeared);
              return;
            }

            if (!isJumping) {
              const { x: destX, y: destY } = getAnchorForCard(lowest);
              currentX = destX;
              currentY = destY;
              setCharX(destX);
              setCharY(destY);
              gsap.set(charEl, { opacity: 1 });
            }
          };

          const trigger = ScrollTrigger.create({
            trigger: pageRef.current,
            start: "top bottom",
            end: "bottom top",
            onUpdate: syncHopper,
            onRefresh: syncHopper,
          });

          window.addEventListener("resize", syncHopper);
          gsap.delayedCall(0.15, syncHopper);

          hopperCleanup = () => {
            window.removeEventListener("resize", syncHopper);
            trigger.kill();
            if (jumpTl) jumpTl.kill();
          };
        }

        // 6. Full-width infinite horizontal chase: cat chasing candidate with edge wrap
        let chaseCleanup = null;
        if (chaseLaneRef.current && chaseTrackRef.current) {
          const laneEl = chaseLaneRef.current;
          const trackEl = chaseTrackRef.current;
          const candidateEl = trackEl.querySelector(".chase-candidate");
          const catEl = trackEl.querySelector(".chase-cat");
          const leftLeg = trackEl.querySelector(".runner-leg-left");
          const rightLeg = trackEl.querySelector(".runner-leg-right");
          const briefcase = trackEl.querySelector(".briefcase-prop");
          const leftPaw = trackEl.querySelector(".cat-paw-left");
          const rightPaw = trackEl.querySelector(".cat-paw-right");
          const tail = trackEl.querySelector(".cat-tail");

          const getBounds = () => {
            const trackWidth = trackEl.clientWidth || 800;
            const minX = -64;
            const maxX = trackWidth + 16;
            const span = maxX - minX;
            return { minX, maxX, span };
          };

          const wrapX = gsap.utils.wrap(0, 1);
          const chaseState = { progress: 0 };

          const loopTween = gsap.to(chaseState, {
            progress: 1,
            duration: 6.5,
            repeat: -1,
            ease: "none",
            onUpdate: () => {
              const { minX, span } = getBounds();
              const candP = wrapX(chaseState.progress);
              const catP = wrapX(chaseState.progress - 0.16);

              const candX = minX + candP * span;
              const catX = minX + catP * span;
              const bobY =
                Math.abs(Math.sin(chaseState.progress * Math.PI * 24)) * -6;
              const catHopY =
                Math.abs(Math.sin(chaseState.progress * Math.PI * 28)) * -10;

              gsap.set(candidateEl, { x: candX, y: bobY });
              gsap.set(catEl, { x: catX, y: catHopY });
            },
          });

          const speedTrigger = ScrollTrigger.create({
            trigger: laneEl,
            start: "top bottom",
            end: "bottom top",
            onUpdate: (self) => {
              const velocityBoost = gsap.utils.clamp(
                0.85,
                2.4,
                1 + Math.abs(self.getVelocity()) / 1400
              );
              gsap.to(loopTween, {
                timeScale: velocityBoost,
                duration: 0.25,
                overwrite: true,
              });
            },
          });

          const limbTweens = [
            gsap.to(leftLeg, {
              rotation: 34,
              duration: 0.16,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(rightLeg, {
              rotation: -34,
              duration: 0.16,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(briefcase, {
              rotation: 16,
              duration: 0.18,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(leftPaw, {
              rotation: -32,
              duration: 0.13,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(rightPaw, {
              rotation: 32,
              duration: 0.13,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
            gsap.to(tail, {
              rotation: 26,
              duration: 0.2,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            }),
          ];

          chaseCleanup = () => {
            speedTrigger.kill();
            loopTween.kill();
            limbTweens.forEach((t) => t.kill());
          };
        }

        return () => {
          if (hopperCleanup) hopperCleanup();
          if (chaseCleanup) chaseCleanup();
        };
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(".scroll-progress-bar", { scaleX: 1 });
        if (charRef.current) {
          gsap.set(charRef.current, { opacity: 0 });
        }
      });

      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const animateCopySuccess = contextSafe(() => {
    if (!copyFeedbackRef.current) return;
    gsap.fromTo(
      copyFeedbackRef.current,
      { scale: 0.82 },
      {
        scale: 1,
        duration: 0.55,
        ease: "elastic.out(1, 0.45)",
      }
    );
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      animateCopySuccess();
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <Stack ref={pageRef} sx={{ position: "relative", pb: 8 }}>
      {/* Top Scroll Progress Bar */}
      <Box
        className="scroll-progress-bar"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 20,
          height: "3px",
          width: "100%",
          transformOrigin: "left center",
          transform: "scaleX(0)",
          background: "linear-gradient(90deg, #363467 0%, #6d78d6 100%)",
        }}
      />

      {/* Character that jumps onto & stays on the top of the lowest visible card */}
      <HopperCharacter charRef={charRef} bodyRef={bodyRef} />

      <Grid container sx={{ width: "100%", m: 0, p: 0, pt: 3, pb: 2 }}>
        {/* Hero Banner */}
        <Grid
          item
          xs={12}
          className="hero-card"
          sx={{
            position: "relative",
            overflow: "hidden",
            mx: { xs: "12px", sm: "16px" },
            mb: 4,
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 32px)" },
            minHeight: "280px",
            py: { xs: 5, sm: 6 },
            px: { xs: 2.5, sm: 4 },
            background:
              "linear-gradient(165deg, #e7eaff 0%, #f5f6ff 52%, #ffffff 100%)",
            border: "1px solid #d9e0ff",
            borderRadius: "20px",
            boxShadow: "0 12px 32px rgba(54, 52, 103, 0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            willChange: "transform, opacity",
          }}
        >
          <Box
            className="hero-orb"
            aria-hidden="true"
            sx={{
              position: "absolute",
              top: "-40px",
              right: "-30px",
              width: "180px",
              height: "180px",
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(109, 120, 214, 0.18) 0%, rgba(109, 120, 214, 0) 70%)",
              pointerEvents: "none",
            }}
          />

          <Stack
            spacing={1.5}
            sx={{
              position: "relative",
              zIndex: 1,
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              maxWidth: "700px",
              px: 2,
            }}
          >
            <Typography
              className="hero-stagger"
              sx={{
                fontSize: { xs: "19px", sm: "22px" },
                fontWeight: 500,
                color: "#2d3047",
                lineHeight: 1.4,
              }}
            >
              We provide staffing solutions to employers and job seekers
            </Typography>

            <Typography
              className="hero-stagger"
              sx={{
                fontSize: "14px",
                fontWeight: 600,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#5a607f",
                pt: 0.5,
              }}
            >
              Email us at
            </Typography>

            <Stack
              className="hero-stagger"
              direction="row"
              alignItems="center"
              justifyContent="center"
              spacing={1.25}
              sx={{ flexWrap: "wrap" }}
            >
              <Link
                href={`mailto:${email}`}
                underline="hover"
                sx={{
                  fontSize: { xs: "22px", sm: "30px" },
                  fontWeight: 700,
                  color: "#363467",
                  letterSpacing: "-0.02em",
                  transition: "color 0.2s ease",
                  "&:hover": {
                    color: "#524fa3",
                  },
                }}
              >
                {email}
              </Link>

              <Tooltip
                title={copied ? "Copied!" : "Copy email"}
                arrow
                placement="top"
              >
                <IconButton
                  ref={copyFeedbackRef}
                  onClick={handleCopy}
                  aria-label="Copy staffing email"
                  sx={{
                    backgroundColor: copied
                      ? "#e6f6ec"
                      : "rgba(255, 255, 255, 0.9)",
                    border: "1px solid rgba(54, 52, 103, 0.16)",
                    boxShadow: "0 4px 12px rgba(54, 52, 103, 0.06)",
                    transition: "background-color 0.2s ease, transform 0.2s ease",
                    "&:hover": {
                      backgroundColor: copied ? "#d8f0e1" : "#ffffff",
                      transform: "translateY(-1px)",
                    },
                  }}
                >
                  {copied ? (
                    <CheckIcon sx={{ fontSize: "20px", color: "#2e7d32" }} />
                  ) : (
                    <ContentCopyIcon sx={{ fontSize: "20px", color: "#414242" }} />
                  )}
                </IconButton>
              </Tooltip>
            </Stack>
          </Stack>
        </Grid>

        {/* Alternating 2-Column Value Pillars */}
        <Grid item xs={12} sx={{ width: "100%", px: { xs: 1.5, sm: 2 } }}>
          <Stack spacing={2.5}>
            {STAFFING_ITEMS.map((item, index) => {
              const isIconFirst = index % 2 === 0;
              const iconGrid = (
                <Grid
                  key={`${item.id}-icon`}
                  item
                  xs={12}
                  md={6}
                  sx={{
                    pl: isIconFirst ? "0 !important" : undefined,
                    pr: !isIconFirst ? "0 !important" : undefined,
                    minHeight: { xs: "220px", md: "280px" },
                  }}
                >
                  <IconCell
                    IconComponent={item.icon}
                    step={item.step}
                    label={item.label}
                  />
                </Grid>
              );

              const textGrid = (
                <Grid
                  key={`${item.id}-text`}
                  item
                  xs={12}
                  md={6}
                  sx={{
                    pl: !isIconFirst ? "0 !important" : undefined,
                    pr: isIconFirst ? "0 !important" : undefined,
                    minHeight: { xs: "180px", md: "280px" },
                  }}
                >
                  <TextCell text={item.text} step={item.step} />
                </Grid>
              );

              return (
                <Grid
                  container
                  spacing={2}
                  key={item.id}
                  className="staffing-row"
                  sx={{ width: "100%", m: 0, alignItems: "stretch" }}
                >
                  {isIconFirst ? [iconGrid, textGrid] : [textGrid, iconGrid]}
                </Grid>
              );
            })}
          </Stack>
        </Grid>

        {/* Full-Width Infinite Horizontal Chase Lane at Bottom */}
        <HorizontalChaseLane laneRef={chaseLaneRef} trackRef={chaseTrackRef} />
      </Grid>
    </Stack>
  );
};

export default Staffing;