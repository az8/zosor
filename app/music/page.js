"use client";
import React, { useEffect, useRef, useState, useMemo, useCallback } from "react";
import { useSelector } from "react-redux";
import { useAppDispatch } from "../../lib/redux/hooks";
import { getMusicFeedData } from "../../lib/redux/slices/sharedSlice";
import { MusicIcons } from "./icons";
import { MUI } from "./mui";
import { MusicService } from "@/lib/services/music/MusicService";
import PointingCat from "../../lib/components/common/showingCat";

const PAGE_SIZE = 100;
const DEFAULT_THUMBNAIL = "https://img.youtube.com/vi/uFzbO3tb3pk/hqdefault.jpg";
const YT_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function isValidYouTubeId(id) {
  return typeof id === "string" && YT_ID_REGEX.test(id);
}

function getSafeVideoId(url) {
  if (!url || typeof url !== "string") return null;
  try {
    const id = MusicService.getId(url);
    return isValidYouTubeId(id) ? id : null;
  } catch {
    return null;
  }
}

export default function Music() {
  const playerRef = useRef(null);
  const intervalRef = useRef(null);
  const shouldPlayRef = useRef(false);

  // Refs for async YouTube player callbacks
  const loopModeRef = useRef("off");
  const currentIndexRef = useRef(0);
  const queueRef = useRef([]);
  const playerReadyRef = useRef(false);
  const volumeRef = useRef(80);
  const mutedRef = useRef(false);

  const [ytReady, setYtReady] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);

  const loadingMusicFeedData = useSelector((state) => state.shared.loadingMusicFeedData);
  const musicFeedData = useSelector((state) => state.shared.musicFeedData);

  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);

  const [shuffle, setShuffle] = useState(false);
  const [loopMode, setLoopMode] = useState("off");
  const [volume, setVolume] = useState(80);
  const [muted, setMuted] = useState(false);

  const [thumbnail, setThumbnail] = useState(DEFAULT_THUMBNAIL);

  const reduxDispatch = useAppDispatch();

  const [currentPaginationPage, setCurrentPaginationPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  // Keep refs synced with latest state
  useEffect(() => { loopModeRef.current = loopMode; }, [loopMode]);
  useEffect(() => { currentIndexRef.current = currentIndex; }, [currentIndex]);
  useEffect(() => { queueRef.current = queue; }, [queue]);
  useEffect(() => { playerReadyRef.current = playerReady; }, [playerReady]);
  useEffect(() => { volumeRef.current = volume; }, [volume]);
  useEffect(() => { mutedRef.current = muted; }, [muted]);

  const stopTracking = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startTracking = useCallback(() => {
    stopTracking();
    intervalRef.current = setInterval(() => {
      const player = playerRef.current;
      if (!player || typeof player.getCurrentTime !== "function" || typeof player.getDuration !== "function") {
        return;
      }

      const currentTime = player.getCurrentTime();
      const totalDuration = player.getDuration();

      if (totalDuration > 0) {
        setDuration(totalDuration);
        if (totalDuration - currentTime < 0.5) {
          setProgress(totalDuration);
        } else {
          setProgress(Math.min(currentTime, totalDuration));
        }
      }
    }, 250);
  }, [stopTracking]);

  // Fetch feed & cleanup on unmount
  useEffect(() => {
    document.title = "Music | Zosor";
    reduxDispatch(getMusicFeedData());

    return () => {
      stopTracking();
      shouldPlayRef.current = false;
      playerReadyRef.current = false;
      if (playerRef.current && typeof playerRef.current.destroy === "function") {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore cleanup errors during route unmount
        }
        playerRef.current = null;
      }
    };
  }, [reduxDispatch, stopTracking]);

  // Sync queue when feed data or shuffle changes
  useEffect(() => {
    const sourceList = musicFeedData?.allMusic;
    if (!Array.isArray(sourceList) || !sourceList.length) return;

    const validList = sourceList.filter((track) => Boolean(getSafeVideoId(track?.url)));
    const nextQueue = shuffle
      ? MusicService.shuffleArray([...validList])
      : [...validList];

    setQueue(nextQueue);
    queueRef.current = nextQueue;
    setCurrentIndex(0);
    currentIndexRef.current = 0;
    setProgress(0);
    setDuration(0);
    setIsPlaying(false);
  }, [musicFeedData?.allMusic, shuffle]);

  // Processed Music (Search & Sort)
  const processedMusic = useMemo(() => {
    let list = [...(musicFeedData?.allMusic || [])];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((track) => track.title?.toLowerCase().includes(q));
    }

    if (sortBy) {
      list.sort((a, b) => {
        if (sortBy === "title") return (a.title || "").localeCompare(b.title || "");
        if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
        if (sortBy === "releaseId") return Number(a.releaseId) - Number(b.releaseId);
        return 0;
      });
    }
    return list;
  }, [musicFeedData?.allMusic, searchQuery, sortBy]);

  const allPaginationPageCount = Math.ceil(processedMusic.length / PAGE_SIZE) || 1;
  const musicFeedPageData = useMemo(() => {
    const start = (currentPaginationPage - 1) * PAGE_SIZE;
    return processedMusic.slice(start, start + PAGE_SIZE);
  }, [processedMusic, currentPaginationPage]);

  // Update thumbnail for active track
  useEffect(() => {
    const activeTrack = queue[currentIndex];
    const videoId = activeTrack ? getSafeVideoId(activeTrack.url) : null;
    if (!videoId) {
      setThumbnail(DEFAULT_THUMBNAIL);
      return;
    }

    const hqUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    const maxResUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

    setThumbnail(hqUrl);
    let cancelled = false;
    const img = new window.Image();
    img.src = maxResUrl;
    img.onload = () => {
      if (!cancelled && img.naturalWidth > 120) {
        setThumbnail(maxResUrl);
      }
    };

    return () => {
      cancelled = true;
    };
  }, [currentIndex, queue]);

  // Load YouTube IFrame API safely across route visits
  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.YT && typeof window.YT.Player === "function") {
      setYtReady(true);
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === "function") prevCallback();
      setYtReady(true);
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const handleTrackEnd = useCallback(() => {
    const mode = loopModeRef.current;
    const idx = currentIndexRef.current;
    const q = queueRef.current;
    const player = playerRef.current;

    if (mode === "one" && player && typeof player.seekTo === "function") {
      try {
        player.seekTo(0, true);
        if (typeof player.playVideo === "function") player.playVideo();
      } catch (err) {
        console.error("Failed to repeat track:", err);
      }
      return;
    }

    if (mode === "all" && q.length > 0) {
      const nextIdx = idx + 1 < q.length ? idx + 1 : 0;
      const nextTrackItem = q[nextIdx];
      const videoId = nextTrackItem ? getSafeVideoId(nextTrackItem.url) : null;
      if (videoId && player && typeof player.loadVideoById === "function") {
        try {
          shouldPlayRef.current = true;
          setCurrentIndex(nextIdx);
          currentIndexRef.current = nextIdx;
          setProgress(0);
          setDuration(0);
          setIsPlaying(true);
          player.loadVideoById(videoId);
        } catch (err) {
          console.error("Failed to load next looped track:", videoId, err);
          setIsPlaying(false);
        }
        return;
      }
    }

    setIsPlaying(false);
    stopTracking();
    if (player && typeof player.getDuration === "function") {
      try {
        setProgress(player.getDuration());
      } catch {
        // Ignore duration read error after end
      }
    }
  }, [stopTracking]);

  // Initialize YT.Player once API is ready and feed isn't loading
  useEffect(() => {
    if (!ytReady || loadingMusicFeedData === "loading" || playerRef.current) return;
    const container = document.getElementById("yt-player");
    if (!container) return;

    const initialTrack = queueRef.current[currentIndexRef.current];
    const initialVideoId = initialTrack ? getSafeVideoId(initialTrack.url) : null;

    playerRef.current = new window.YT.Player("yt-player", {
      height: "0",
      width: "0",
      ...(initialVideoId ? { videoId: initialVideoId } : {}),
      playerVars: {
        controls: 0,
        rel: 0,
        disablekb: 1,
        playsinline: 1,
      },
      events: {
        onReady: (e) => {
          setPlayerReady(true);
          playerReadyRef.current = true;
          try {
            e.target.setVolume(volumeRef.current);
            if (mutedRef.current) {
              e.target.mute();
            } else {
              e.target.unMute();
            }

            if (shouldPlayRef.current && typeof e.target.playVideo === "function") {
              e.target.playVideo();
              shouldPlayRef.current = false;
            }
          } catch (err) {
            console.error("Error configuring YouTube player onReady:", err);
          }
        },
        onStateChange: (e) => {
          const PlayerState = window.YT?.PlayerState;
          if (!PlayerState) return;

          if (e.data === PlayerState.PLAYING) {
            setIsPlaying(true);
            startTracking();
          } else if (e.data === PlayerState.ENDED) {
            setIsPlaying(false);
            handleTrackEnd();
          } else if (e.data === PlayerState.PAUSED) {
            setIsPlaying(false);
            stopTracking();
          } else if (e.data === PlayerState.CUED && shouldPlayRef.current) {
            try {
              e.target.playVideo();
            } catch (err) {
              console.error("Error playing cued video:", err);
            }
            shouldPlayRef.current = false;
          }
        },
        onError: (e) => {
          console.warn(
            "YouTube player error:",
            e.data,
            "for track:",
            queueRef.current[currentIndexRef.current]
          );
          setIsPlaying(false);
          stopTracking();
        },
      },
    });
  }, [ytReady, loadingMusicFeedData, startTracking, stopTracking, handleTrackEnd]);

  const cueTrack = useCallback((i, autoPlay = false) => {
    const currentQueue = queueRef.current;
    const track = currentQueue[i];
    if (!track) return;

    const videoId = getSafeVideoId(track.url);
    if (!videoId) {
      console.warn("Skipping track with invalid YouTube ID:", track);
      setIsPlaying(false);
      return;
    }

    setCurrentIndex(i);
    currentIndexRef.current = i;
    setProgress(0);
    setDuration(0);
    setIsPlaying(autoPlay);
    shouldPlayRef.current = autoPlay;

    const player = playerRef.current;
    if (!playerReadyRef.current || !player) return;

    try {
      if (autoPlay && typeof player.loadVideoById === "function") {
        player.loadVideoById(videoId);
        shouldPlayRef.current = false;
      } else if (!autoPlay && typeof player.cueVideoById === "function") {
        player.cueVideoById(videoId);
      }
    } catch (err) {
      console.error("Failed to load/cue video:", videoId, err);
      setIsPlaying(false);
    }
  }, []);

  const playTrack = useCallback((i) => {
    cueTrack(i, true);
  }, [cueTrack]);

  const togglePlay = useCallback(() => {
    const player = playerRef.current;
    if (!player) return;

    try {
      if (isPlaying && typeof player.pauseVideo === "function") {
        player.pauseVideo();
      } else if (!isPlaying) {
        const activeTrack = queueRef.current[currentIndexRef.current];
        const videoId = activeTrack ? getSafeVideoId(activeTrack.url) : null;
        const state = typeof player.getPlayerState === "function" ? player.getPlayerState() : null;

        if (state === -1) {
          if (!videoId) {
            console.warn("Cannot play unstarted track with invalid YouTube ID:", activeTrack);
            return;
          }
          if (typeof player.loadVideoById === "function") {
            setIsPlaying(true);
            player.loadVideoById(videoId);
          }
        } else if (typeof player.playVideo === "function") {
          setIsPlaying(true);
          player.playVideo();
        }
      }
    } catch (err) {
      console.error("Error toggling playback:", err);
      setIsPlaying(false);
    }
  }, [isPlaying]);

  const handleFeaturedPlayToggle = (fTrack) => {
    if (!fTrack || !getSafeVideoId(fTrack.url)) return;
    const activeTrack = queue[currentIndex];
    if (fTrack.url === activeTrack?.url) {
      togglePlay();
      return;
    }
    const idxInQueue = queue.findIndex((t) => t.url === fTrack.url);
    if (idxInQueue !== -1) {
      playTrack(idxInQueue);
    }
  };

  const handleFeaturedNav = (dir) => {
    const list = musicFeedData?.featuredMusic || [];
    if (!list.length) return;
    let nextIdx = dir === "next" ? featuredIndex + 1 : featuredIndex - 1;
    if (nextIdx >= list.length) nextIdx = 0;
    if (nextIdx < 0) nextIdx = list.length - 1;
    setFeaturedIndex(nextIdx);
  };

  const handleNext = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex < queue.length) {
      playTrack(nextIndex);
    } else if (loopMode === "all" && queue.length > 0) {
      playTrack(0);
    }
  };

  const handlePrev = () => {
    const prevIndex = currentIndex - 1;
    if (prevIndex >= 0) {
      playTrack(prevIndex);
    } else if (loopMode === "all" && queue.length > 0) {
      playTrack(queue.length - 1);
    }
  };

  const handleSeek = (_, v) => {
    const val = Array.isArray(v) ? v[0] : v;
    if (playerRef.current && typeof playerRef.current.seekTo === "function") {
      try {
        playerRef.current.seekTo(val, true);
      } catch (err) {
        console.error("Failed to seek:", err);
      }
    }
    setProgress(val);
  };

  const handleVolume = (_, v) => {
    const val = Array.isArray(v) ? v[0] : v;
    if (playerRef.current && typeof playerRef.current.setVolume === "function") {
      try {
        playerRef.current.setVolume(val);
        if (val > 0 && typeof playerRef.current.unMute === "function") {
          playerRef.current.unMute();
        }
      } catch (err) {
        console.error("Failed to set volume:", err);
      }
    }
    setVolume(val);
    if (val > 0) setMuted(false);
  };

  const toggleMute = () => {
    const player = playerRef.current;
    try {
      if (muted) {
        if (player && typeof player.unMute === "function") player.unMute();
        setMuted(false);
      } else {
        if (player && typeof player.mute === "function") player.mute();
        setMuted(true);
      }
    } catch (err) {
      console.error("Failed to toggle mute:", err);
    }
  };

  const currentTrack = queue[currentIndex];
  const nextTrack =
    currentIndex + 1 < queue.length
      ? queue[currentIndex + 1]
      : loopMode === "all"
        ? queue[0]
        : null;
  const currentFeatured = musicFeedData?.featuredMusic?.[featuredIndex];
  const isFeaturedActive = currentFeatured?.url === currentTrack?.url && isPlaying;

  return (
    <MUI.Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100vh",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div id="yt-player" style={{ position: "absolute", top: -1000, left: -1000, visibility: "hidden" }} />

      {loadingMusicFeedData === "loading" ? (
        <MUI.Stack flexDirection="row" justifyContent="center" alignItems="center" sx={{ height: "100%" }}>
          <PointingCat
            direction="left"
            variant={10}
            pointerDirection="horizontal"
            headPosition="center"
            headSize="small"
            size={300}
            outlineColor="#9d88cd"
          />
        </MUI.Stack>
      ) : (
        <>
          {/* Search & Sort Section */}
          <MUI.Stack direction="row" justifyContent="flex-end" sx={{ px: 2, width: "100%", mt: 2, mb: 1 }}>
            <MUI.TextField
              variant="standard"
              placeholder="Search"
              InputProps={{ disableUnderline: true }}
              sx={{
                pl: 1,
                width: 200,
                ml: 2,
                backgroundColor: "#f2f7f7 !important",
                "& .MuiInputBase-input": { boxShadow: "none !important" },
              }}
              size="small"
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPaginationPage(1);
              }}
            />
            <MUI.Autocomplete
              size="small"
              options={["title", "rating", "releaseId"]}
              getOptionLabel={(option) => option.charAt(0).toUpperCase() + option.slice(1)}
              onChange={(_, val) => setSortBy(val)}
              renderInput={(params) => (
                <MUI.TextField
                  {...params}
                  variant="standard"
                  placeholder="Sort"
                  InputProps={{ ...params.InputProps, disableUnderline: true }}
                  sx={{ pl: 1 }}
                />
              )}
              sx={{
                width: 200,
                ml: 2,
                backgroundColor: "#f2f7f7 !important",
                "& .MuiInputBase-input": { boxShadow: "none !important" },
              }}
            />
          </MUI.Stack>

          {/* Featured Section */}
          <div style={{ display: "flex", justifyContent: "center", height: 38, margin: "36px 0" }}>
            <MUI.Badge
              badgeContent="Featured"
              sx={{
                "& .MuiBadge-badge": {
                  backgroundColor: "red",
                  color: "#FFF",
                  fontSize: "0.75rem",
                  height: 20,
                  minWidth: 20,
                  px: 1,
                  borderRadius: 1,
                },
              }}
            >
              <MUI.Box
                sx={{
                  padding: "30px 4px",
                  background: "rgb(242 242 242)",
                  borderRadius: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <MUI.IconButton onClick={() => handleFeaturedNav("prev")} sx={{ width: 45, height: 45, mr: 2 }}>
                  <MusicIcons.ArrowBackIos sx={{ color: "#9ea4a9" }} />
                </MUI.IconButton>

                <MUI.Stack sx={{ minWidth: 0 }}>
                  <MUI.Typography noWrap sx={{ fontSize: "1.2rem", color: "#363467" }}>
                    {currentFeatured?.title || "No Featured Music"}
                  </MUI.Typography>
                  <MUI.Stack direction="row" alignItems="center">
                    <MUI.Typography sx={{ mr: 1, fontSize: "0.8rem" }}>
                      {currentFeatured?.rating || 0}
                    </MUI.Typography>
                    <MUI.StyledRating
                      value={currentFeatured?.rating || 0}
                      readOnly
                      size="small"
                      icon={<MusicIcons.FavoriteIcon fontSize="inherit" />}
                      emptyIcon={<MusicIcons.FavoriteBorderIcon fontSize="inherit" />}
                      $fillColor="#a5a0f9"
                    />
                  </MUI.Stack>
                </MUI.Stack>

                <MUI.IconButton
                  onClick={() => handleFeaturedPlayToggle(currentFeatured)}
                  sx={{
                    width: 45,
                    height: 45,
                    background: "#ff7e88",
                    "&:hover": { background: "#181f23" },
                    ml: 2,
                    flexShrink: 0,
                  }}
                >
                  {isFeaturedActive ? (
                    <MusicIcons.PauseIcon sx={{ color: "#FFF" }} />
                  ) : (
                    <MusicIcons.PlayArrowIcon sx={{ color: "#FFF" }} />
                  )}
                </MUI.IconButton>

                <MUI.IconButton onClick={() => handleFeaturedNav("next")} sx={{ width: 45, height: 45, ml: 2 }}>
                  <MusicIcons.ArrowForwardIos sx={{ color: "#9ea4a9" }} />
                </MUI.IconButton>
              </MUI.Box>
            </MUI.Badge>
          </div>

          {/* Track List */}
          <MUI.Box sx={{ overflowY: "auto", flex: 1, width: "100%" }}>
            {allPaginationPageCount > 1 && (
              <MUI.Pagination
                count={allPaginationPageCount}
                sx={{ mx: 7, my: 2 }}
                page={currentPaginationPage}
                onChange={(_, value) => setCurrentPaginationPage(value)}
              />
            )}

            <MUI.Grid container spacing={1} sx={{ p: 2, width: "100%", m: 0 }}>
              {musicFeedPageData.map((t, i) => {
                const indexInMasterQueue = queue.findIndex((qTrack) => qTrack.url === t.url);
                const isCurrent = indexInMasterQueue !== -1 && indexInMasterQueue === currentIndex;
                const activePlaying = isCurrent && isPlaying;

                return (
                  <MUI.Grid
                    key={`${t.id ?? t.url}-${i}`}
                    item
                    xs={12}
                    sx={{ width: "100%", p: "0 !important", mb: 1 }}
                  >
                    <MUI.Box
                      sx={{
                        width: "100%",
                        boxSizing: "border-box",
                        position: isCurrent ? "relative" : "static",
                        zIndex: isCurrent ? 2 : 1,
                        padding: activePlaying ? "7px 0px 7px 12px" : "19px 12px",
                        background: isCurrent ? "#f0f2ffdb" : i % 2 === 0 ? "#f8f8f8" : "#fefefe",
                        borderRadius: "8px",
                        boxShadow: isCurrent ? "0 0 5px rgb(131 117 177 / 75%)" : "none",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        gap: 2,
                      }}
                    >
                      <MUI.Stack sx={{ flex: 1, minWidth: 0 }}>
                        <MUI.Typography
                          noWrap
                          sx={{ fontSize: "1.1rem", color: isCurrent ? "#363467" : "#000000" }}
                        >
                          {t.title}
                        </MUI.Typography>
                        <MUI.Stack direction="row" alignItems="center">
                          <MUI.Typography sx={{ mr: 1, fontSize: "0.8rem" }}>
                            {t.rating || 0}
                          </MUI.Typography>
                          <MUI.StyledRating
                            value={t.rating || 0}
                            readOnly
                            size="small"
                            icon={<MusicIcons.FavoriteIcon fontSize="inherit" />}
                            emptyIcon={<MusicIcons.FavoriteBorderIcon fontSize="inherit" />}
                            $fillColor={isCurrent ? "#a5a0f9" : "#ff878d"}
                          />
                        </MUI.Stack>
                      </MUI.Stack>

                      <PointingCat
                        direction="left"
                        variant={10}
                        pointerDirection="horizontal"
                        headPosition="center"
                        headSize="small"
                        size={70}
                        outlineColor="#9d88cd"
                        show={activePlaying}
                      >
                        <MUI.IconButton
                          onClick={() =>
                            isCurrent
                              ? togglePlay()
                              : indexInMasterQueue !== -1 && playTrack(indexInMasterQueue)
                          }
                          sx={{
                            width: 45,
                            height: 45,
                            flexShrink: 0,
                            background: isCurrent ? "#ada8ff" : "#ff7e88",
                            "&:hover": { background: "#181f23" },
                          }}
                        >
                          {activePlaying ? (
                            <MusicIcons.PauseIcon sx={{ color: "#FFF" }} />
                          ) : (
                            <MusicIcons.PlayArrowIcon sx={{ color: "#FFF" }} />
                          )}
                        </MUI.IconButton>
                      </PointingCat>
                    </MUI.Box>
                  </MUI.Grid>
                );
              })}
            </MUI.Grid>
          </MUI.Box>

          {/* PLAYER BAR */}
          <MUI.Box
            sx={{
              backdropFilter: "blur(20px)",
              background: "linear-gradient(to right, rgba(10,10,10,0.95), rgba(25,25,25,0.95))",
              color: "#fff",
              px: 2,
              py: 1.5,
              position: "relative",
              flexShrink: 0,
            }}
          >
            <MUI.Box
              sx={{
                position: "absolute",
                inset: 0,
                backgroundImage: `url(${thumbnail})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(60px)",
                opacity: 0.3,
                zIndex: -1,
              }}
            />
            <MUI.Box display="flex" alignItems="center" gap={1.5}>
              <MUI.Typography sx={{ minWidth: 35 }} fontSize="11px">
                {MusicService.formatTime(Math.floor(progress))}
              </MUI.Typography>
              <MUI.Slider
                size="small"
                min={0}
                max={duration || 100}
                value={progress}
                onChange={handleSeek}
                sx={{ flex: 1, color: "#1db954", "& .MuiSlider-thumb": { width: 12, height: 12 } }}
              />
              <MUI.Typography sx={{ minWidth: 35 }} fontSize="11px">
                {MusicService.formatTime(Math.floor(duration))}
              </MUI.Typography>
            </MUI.Box>

            <MUI.Box display="flex" alignItems="center" gap={1} mt={0.5} justifyContent="center">
              <MUI.Box sx={{ width: 40, height: 40, borderRadius: 1, overflow: "hidden", flexShrink: 0 }}>
                <img src={thumbnail} alt="thumb" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </MUI.Box>
              <MUI.Typography fontSize="13px" noWrap sx={{ width: 140, fontWeight: 500 }}>
                {currentTrack?.title}
              </MUI.Typography>
              <MUI.IconButton size="small" onClick={() => setShuffle(!shuffle)}>
                <MusicIcons.ShuffleIcon sx={{ color: shuffle ? "#1db954" : "#fff", fontSize: 20 }} />
              </MUI.IconButton>
              <MUI.IconButton size="small" onClick={handlePrev}>
                <MusicIcons.SkipPreviousIcon sx={{ color: "#fff" }} />
              </MUI.IconButton>
              <MUI.IconButton
                onClick={togglePlay}
                sx={{
                  background: "#1db954",
                  color: "#000",
                  width: 40,
                  height: 40,
                  "&:hover": { background: "#1ed760" },
                }}
              >
                {isPlaying ? <MusicIcons.PauseIcon /> : <MusicIcons.PlayArrowIcon />}
              </MUI.IconButton>
              <MUI.IconButton size="small" onClick={handleNext}>
                <MusicIcons.SkipNextIcon sx={{ color: "#fff" }} />
              </MUI.IconButton>
              <MUI.IconButton
                size="small"
                onClick={() => setLoopMode((l) => (l === "off" ? "all" : l === "all" ? "one" : "off"))}
              >
                {loopMode === "one" ? (
                  <MusicIcons.RepeatOneIcon sx={{ color: "#1db954", fontSize: 20 }} />
                ) : (
                  <MusicIcons.RepeatIcon sx={{ color: loopMode === "all" ? "#1db954" : "#fff", fontSize: 20 }} />
                )}
              </MUI.IconButton>
              <MUI.Box sx={{ display: "flex", alignItems: "center", ml: 1, gap: 1 }}>
                <MUI.IconButton size="small" onClick={toggleMute}>
                  {muted || volume === 0 ? (
                    <MusicIcons.VolumeOffIcon sx={{ color: "#fff", fontSize: 20 }} />
                  ) : (
                    <MusicIcons.VolumeUpIcon sx={{ color: "#fff", fontSize: 20 }} />
                  )}
                </MUI.IconButton>
                <MUI.Slider
                  size="small"
                  min={0}
                  max={100}
                  value={muted ? 0 : volume}
                  onChange={handleVolume}
                  sx={{ width: 70, color: "#fff" }}
                />
              </MUI.Box>
              <MUI.Typography fontSize="10px" sx={{ opacity: 0.7, maxWidth: 100, minWidth: 100 }} noWrap>
                {nextTrack?.title ? `Next: ${nextTrack.title}` : ""}
              </MUI.Typography>
            </MUI.Box>
          </MUI.Box>
        </>
      )}
    </MUI.Box>
  );
}