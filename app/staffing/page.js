"use client";
import React, { useEffect, useState } from "react";
import { Grid, Typography, Tooltip, IconButton, Stack, Box, Link } from "@mui/material";
import {
  ContentCopy as ContentCopyIcon,
  Check as CheckIcon,
  Groups as GroupsIcon,
  Schedule as ScheduleIcon,
  VerifiedUser as VerifiedUserIcon,
  SupportAgent as SupportAgentIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";

const STAFFING_ITEMS = [
  {
    id: 1,
    icon: GroupsIcon,
    text: "Dedicated talent matching tailored to your team's workflow and project goals.",
  },
  {
    id: 2,
    icon: ScheduleIcon,
    text: "Fast onboarding and flexible scheduling for short-term sprints or long-term roles.",
  },
  {
    id: 3,
    icon: VerifiedUserIcon,
    text: "Vetted specialists with clear communication and reliable delivery standards.",
  },
  {
    id: 4,
    icon: SupportAgentIcon,
    text: "Direct support throughout hiring, ramp-up, and ongoing team collaboration.",
  },
  {
    id: 5,
    icon: TrendingUpIcon,
    text: "Scalable staffing capacity that grows smoothly alongside your product roadmap.",
  },
];

const IconCell = ({ IconComponent }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 2,
        borderRadius: "12px",
        background: "linear-gradient(135deg, #f5f7ff 0%, #eef7f1 100%)",
        border: "1px solid #e3e8f8",
        height: "100%",
      }}
    >
      <IconComponent sx={{ fontSize: "232px", color: "#629273" }} />
    </Box>
  );
};

const TextCell = ({ text }) => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        p: 4,
        borderRadius: "12px",
        background: "#ffffff",
        border: "1px solid #eceef8",
        boxShadow: "0 4px 16px rgba(36, 41, 66, 0.04)",
        height: "100%",
      }}
    >
      <Typography sx={{ fontSize: "26px", lineHeight: 1.4, color: "#414242" }}>
        {text}
      </Typography>
    </Box>
  );
};

const Staffing = () => {
  const email = "staffing@zosor.com";
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = "Staffing | Zosor";
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <Stack sx={{ pb: 6 }}>
      <Grid container sx={{ width: "100%", m: 0, p: 0, py: 4 }}>
        <Grid
          item
          xs={12}
          sx={{
            mx: "16px",
            mb: 4,
            width: "calc(100% - 32px)",
            minHeight: "260px",
            py: 5,
            px: 4,
            background: "linear-gradient(135deg, #f5f7ff 0%, #eef7f1 100%)",
            border: "1px solid #d9e0ff",
            borderRadius: "14px",
            boxShadow: "0 8px 24px rgba(54, 52, 103, 0.08)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Stack
            spacing={1.25}
            sx={{
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              maxWidth: "680px",
              px: 2,
            }}
          >
            <Typography
              sx={{
                fontSize: { xs: "19px", sm: "26px" },
                color: "#414242",
                lineHeight: 1.35,
              }}
            >
              We provide staffing solutions to employers and job seekers
            </Typography>

            <Typography
              sx={{
                fontSize: "15px",
                fontWeight: 500,
                color: "#5a607f",
                pt: 0.5,
              }}
            >
              Email us at
            </Typography>

            <Stack
              direction="row"
              alignItems="center"
              justifyContent="center"
              spacing={1}
              sx={{ flexWrap: "wrap" }}
            >
              <Link
                href={`mailto:${email}`}
                underline="hover"
                sx={{
                  fontSize: { xs: "22px", sm: "28px" },
                  fontWeight: 600,
                  color: "#363467",
                  letterSpacing: "-0.01em",
                }}
              >
                {email}
              </Link>

              <Tooltip title={copied ? "Copied!" : "Copy email"} arrow placement="top">
                <IconButton
                  onClick={handleCopy}
                  aria-label="Copy staffing email"
                  sx={{
                    backgroundColor: copied ? "#e6f6ec" : "rgba(255, 255, 255, 0.85)",
                    border: "1px solid rgba(54, 52, 103, 0.14)",
                    "&:hover": {
                      backgroundColor: copied ? "#d8f0e1" : "#ffffff",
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

        {/* 2-Column Grid repeated 5 times with alternating column order */}
        <Grid item xs={12} sx={{ width: "100%", px: 2 }}>
          <Stack spacing={2}>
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
                    height: "300px",
                  }}
                >
                  <IconCell IconComponent={item.icon} />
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
                    height: "300px",
                  }}
                >
                  <TextCell text={item.text} />
                </Grid>
              );

              return (
                <Grid
                  container
                  spacing={2}
                  key={item.id}
                  sx={{ width: "100%", m: 0, alignItems: "stretch" }}
                >
                  {isIconFirst ? [iconGrid, textGrid] : [textGrid, iconGrid]}
                </Grid>
              );
            })}
          </Stack>
        </Grid>
      </Grid>
    </Stack>
  );
};

export default Staffing;