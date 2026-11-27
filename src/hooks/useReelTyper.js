"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { getAudioEngine } from "@/utils/audio";

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789▓░#/%+@=\\";

function scrambleString(text, intensity = 0.72) {
  let out = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === " " || ch === "\n") {
      out += ch;
    } else if (Math.random() < intensity) {
      out += SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
    } else {
      out += ch;
    }
  }
  return out;
}

/**
 * Shared hook implementing the Neovim character-by-character typing sequence,
 * optional replay scramble decay wave, active key telemetry, and audio ticks.
 */
export function useReelTyper({
  heading,
  subtitle = "",
  headingSpeedMs = 42,
  subtitleSpeedMs = 16,
  initialDelayMs = 180,
  startActive = true,
  enableAudioOnUserReplay = true,
}) {
  const [phase, setPhase] = useState(startActive ? "typing_heading" : "waiting"); // 'waiting' | 'scramble' | 'typing_heading' | 'typing_sub' | 'idle'
  const [typedHeading, setTypedHeading] = useState("");
  const [typedSub, setTypedSub] = useState("");
  const [activeKey, setActiveKey] = useState(null);
  const [runNonce, setRunNonce] = useState(0);

  const userInitiatedRef = useRef(false);
  const keyTimeoutRef = useRef(null);

  const playKeystroke = useCallback(() => {
    if (!enableAudioOnUserReplay || !userInitiatedRef.current) return;
    try {
      const engine = getAudioEngine();
      if (engine && !engine.muted && engine.ctx && engine.ctx.state === "running") {
        engine.setSwitchType("graphite");
        engine.playDown();
      }
    } catch {
      // Audio context unavailable or muted
    }
  }, [enableAudioOnUserReplay]);

  const pulseKey = useCallback((ch) => {
    if (!ch) return;
    const normalized = ch === " " ? "space" : ch.toLowerCase();
    setActiveKey(normalized);
    if (keyTimeoutRef.current) clearTimeout(keyTimeoutRef.current);
    keyTimeoutRef.current = setTimeout(() => {
      setActiveKey(null);
    }, 110);
  }, []);

  useEffect(() => {
    if (!startActive) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setTypedHeading(heading);
      setTypedSub(subtitle);
      setPhase("idle");
      setActiveKey(null);
      return;
    }

    let cancelled = false;
    const timers = [];

    const runTypingSequence = () => {
      let hIdx = 0;
      let sIdx = 0;
      setPhase("typing_heading");
      setTypedHeading("");
      setTypedSub("");

      const stepHeading = () => {
        if (cancelled) return;
        if (hIdx < heading.length) {
          hIdx += 1;
          const next = heading.slice(0, hIdx);
          const ch = heading[hIdx - 1];
          setTypedHeading(next);
          pulseKey(ch);
          if (hIdx % 2 === 1) playKeystroke();
          timers.push(setTimeout(stepHeading, headingSpeedMs));
        } else if (subtitle) {
          setPhase("typing_sub");
          timers.push(setTimeout(stepSub, 140));
        } else {
          setPhase("idle");
          setActiveKey(null);
        }
      };

      const stepSub = () => {
        if (cancelled) return;
        if (sIdx < subtitle.length) {
          // Advance 1 char cleanly (brisk Neovim cadence matching reel)
          sIdx += 1;
          const next = subtitle.slice(0, sIdx);
          const ch = subtitle[sIdx - 1];
          setTypedSub(next);
          pulseKey(ch);
          if (sIdx % 3 === 1) playKeystroke();
          timers.push(setTimeout(stepSub, subtitleSpeedMs));
        } else {
          setPhase("idle");
          setActiveKey(null);
        }
      };

      timers.push(setTimeout(stepHeading, initialDelayMs));
    };

    if (userInitiatedRef.current && runNonce > 0) {
      // Post-typing ASCII/glyph scramble wave (faithful to reel ~5.5s-6.5s) before re-typing
      setPhase("scramble");
      let frame = 0;
      const totalFrames = 6;
      const tickScramble = () => {
        if (cancelled) return;
        frame += 1;
        setTypedHeading(scrambleString(heading, 0.85));
        if (subtitle) {
          setTypedSub(scrambleString(subtitle, 0.78));
        }
        if (frame < totalFrames) {
          timers.push(setTimeout(tickScramble, 46));
        } else {
          runTypingSequence();
        }
      };
      tickScramble();
    } else {
      runTypingSequence();
    }

    return () => {
      cancelled = true;
      timers.forEach((t) => clearTimeout(t));
      if (keyTimeoutRef.current) clearTimeout(keyTimeoutRef.current);
    };
  }, [
    heading,
    subtitle,
    headingSpeedMs,
    subtitleSpeedMs,
    initialDelayMs,
    startActive,
    runNonce,
    pulseKey,
    playKeystroke,
  ]);

  const replay = useCallback(() => {
    userInitiatedRef.current = true;
    try {
      const engine = getAudioEngine();
      engine.init();
      engine.setSwitchType("graphite");
      engine.playDown();
    } catch {
      // Safe fallback
    }
    setRunNonce((n) => n + 1);
  }, []);

  return {
    phase,
    typedHeading,
    typedSub,
    activeKey,
    replay,
    isTyping: phase === "typing_heading" || phase === "typing_sub",
    isScrambling: phase === "scramble",
    isIdle: phase === "idle",
  };
}
