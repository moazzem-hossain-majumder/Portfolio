"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { useReelTyper } from "@/hooks/useReelTyper";

const QWERTY_ROWS = [
  ["esc", "1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "[", "]"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";", "'"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
];

export default function ContactTypingHero({
  basics,
  heading = "GET IN TOUCH",
  subtitle = "Available for Data Engineer, Data Analyst, and Analytics Engineering roles. Reach out directly via email, connect on LinkedIn, or download my verified resume.",
}) {
  const {
    phase,
    typedHeading,
    typedSub,
    activeKey,
    replay,
    isTyping,
    isScrambling,
    isIdle,
  } = useReelTyper({
    heading,
    subtitle,
    headingSpeedMs: 42,
    subtitleSpeedMs: 15,
    initialDelayMs: 180,
    startActive: true,
    enableAudioOnUserReplay: true,
  });

  const stageRef = useRef(null);
  const headingCaretRef = useRef(null);
  const subCaretRef = useRef(null);
  const promptCaretRef = useRef(null);
  const targetReticleRef = useRef(null);

  const [tetherCoords, setTetherCoords] = useState(null);
  const [normCoords, setNormCoords] = useState({ x: "0.24", y: "0.31" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const updateTether = useCallback(() => {
    const stageEl = stageRef.current;
    const reticleEl = targetReticleRef.current;
    if (!stageEl || !reticleEl) return;

    const activeCaret =
      phase === "typing_heading"
        ? headingCaretRef.current
        : phase === "typing_sub"
        ? subCaretRef.current
        : promptCaretRef.current;

    if (!activeCaret) {
      setTetherCoords(null);
      return;
    }

    const sRect = stageEl.getBoundingClientRect();
    const rRect = reticleEl.getBoundingClientRect();
    const cRect = activeCaret.getBoundingClientRect();

    if (sRect.width === 0 || cRect.width === 0) return;

    const x1 = rRect.left + rRect.width * 0.5 - sRect.left;
    const y1 = rRect.top + rRect.height * 0.5 - sRect.top;
    const x2 = cRect.left + cRect.width * 0.5 - sRect.left;
    const y2 = cRect.top + cRect.height * 0.5 - sRect.top;

    const relX = Math.min(0.99, Math.max(0.01, (cRect.left - sRect.left) / sRect.width));
    const relY = Math.min(0.99, Math.max(0.01, (cRect.top - sRect.top) / sRect.height));

    setTetherCoords({ x1, y1, x2, y2 });
    setNormCoords({
      x: relX.toFixed(3),
      y: relY.toFixed(3),
    });
  }, [phase]);

  useEffect(() => {
    const raf = requestAnimationFrame(updateTether);
    return () => cancelAnimationFrame(raf);
  }, [typedHeading, typedSub, phase, updateTether]);

  useEffect(() => {
    window.addEventListener("resize", updateTether);
    return () => window.removeEventListener("resize", updateTether);
  }, [updateTether]);

  const handleCopyEmail = async () => {
    if (!basics?.email) return;
    try {
      await navigator.clipboard.writeText(basics.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const modeBadge = isScrambling ? "SCRAMBLE" : isTyping ? "INSERT" : "NORMAL";
  const lineColLabel =
    phase === "typing_heading"
      ? `04:${String(typedHeading.length + 1).padStart(2, "0")}`
      : phase === "typing_sub"
      ? `05:${String(typedSub.length + 1).padStart(2, "0")}`
      : `08:01`;

  const quickChannels = [
    basics?.email && { label: "email", href: `mailto:${basics.email}` },
    basics?.linkedinUrl && { label: "linkedin", href: basics.linkedinUrl, external: true },
    basics?.githubUrl && { label: "github", href: basics.githubUrl, external: true },
    basics?.credlyUrl && { label: "credly", href: basics.credlyUrl, external: true },
    basics?.resumeUrl && { label: "resume", href: basics.resumeUrl, external: true },
  ].filter(Boolean);

  return (
    <section className="page-dossier-header-section reel-contact-header-section">
      <div className="container">
        {/* Stamped Dossier Badges */}
        <div className="dossier-header-badge-row">
          <span className="dossier-index-badge">COMMUNICATION</span>
          <span className="chip dossier-status-chip">OPEN TO OPPORTUNITIES</span>
          <button
            type="button"
            className="reel-replay-trigger"
            onClick={replay}
            title="Replay Neovim typing sequence"
          >
            <span aria-hidden="true">↻</span> REPLAY SEQUENCE
          </button>
        </div>

        {/* Neovim / Terminal Tactile Dossier Stage (face skipped) */}
        <div className="reel-editor-shell" ref={stageRef}>
          {/* Signature Dashed Vector Tether SVG */}
          {tetherCoords && (
            <svg className="reel-tether-svg" aria-hidden="true">
              <line
                x1={tetherCoords.x1}
                y1={tetherCoords.y1}
                x2={tetherCoords.x2}
                y2={tetherCoords.y2}
                className={`reel-tether-line ${isTyping ? "is-tracking" : "is-idle"}`}
              />
            </svg>
          )}

          {/* Top Bar Inside Editor */}
          <div className="reel-editor-topbar">
            <div className="reel-topbar-left">
              <span className="reel-brand-chip">MH</span>
              <span className="reel-filepath">~/portfolio/contact/dispatch.tsx</span>
            </div>

            {/* Pure Geometric Reticle Node (no face) */}
            <div className="reel-reticle-telemetry">
              <span className="reel-reticle-coords">
                [{normCoords.x}, {normCoords.y}]
              </span>
              <div
                ref={targetReticleRef}
                className={`reel-corner-reticle ${isTyping ? "is-locked" : ""}`}
                aria-hidden="true"
                title="Caret Lock Reticle"
              >
                <span className="reticle-bracket tl" />
                <span className="reticle-bracket tr" />
                <span className="reticle-bracket bl" />
                <span className="reticle-bracket br" />
                <span className="reticle-core" />
              </div>
            </div>
          </div>

          {/* Code Buffer Body with Line Gutter & Dimmed Context */}
          <div className="reel-code-buffer">
            {/* Dimmed Context Lines 01..03 */}
            <div className="reel-code-line is-dimmed" aria-hidden="true">
              <span className="reel-ln">01</span>
              <span className="reel-code-txt">
                import &#123; Pipeline, MLModel, Dispatch &#125; from &quot;@moazzem/core&quot;
              </span>
            </div>
            <div className="reel-code-line is-dimmed" aria-hidden="true">
              <span className="reel-ln">02</span>
              <span className="reel-code-txt">
                export const availability = &quot;OPEN_TO_OPPORTUNITIES&quot;
              </span>
            </div>
            <div className="reel-code-line is-dimmed" aria-hidden="true">
              <span className="reel-ln">03</span>
              <span className="reel-code-txt">return (</span>
            </div>

            {/* Line 04: HEADING (Spotlight Active Line) */}
            <div
              className={`reel-code-line is-active-row ${
                phase === "typing_heading" ? "is-spotlight" : ""
              }`}
            >
              <span className="reel-ln is-current">04</span>
              <div className="reel-overlay-stack">
                {/* Invisible Sizer Layer: guarantees 0 layout shift while typing */}
                <h1 className="dossier-main-title reel-typed-title reel-sizer" aria-hidden="true">
                  <span className="reel-comment-slash">{"// "}</span>
                  {heading}
                </h1>
                {/* Live Visible Animated Layer */}
                <h1
                  className={`dossier-main-title reel-typed-title reel-live ${
                    isScrambling ? "is-scrambling" : ""
                  }`}
                >
                  <span className="reel-comment-slash" aria-hidden="true">
                    {"// "}
                  </span>
                  <span>{typedHeading}</span>
                  {phase === "typing_heading" && (
                    <span
                      ref={headingCaretRef}
                      className="reel-reticle-caret"
                      aria-hidden="true"
                    >
                      <span className="caret-bar" />
                    </span>
                  )}
                </h1>
              </div>
            </div>

            {/* Line 05: SUBTITLE (Spotlight Active Line) */}
            <div
              className={`reel-code-line is-active-row reel-sub-row ${
                phase === "typing_sub" ? "is-spotlight" : ""
              }`}
            >
              <span className="reel-ln is-current">05</span>
              <div className="reel-overlay-stack">
                {/* Invisible Sizer Layer */}
                <p className="dossier-sub-text reel-typed-sub reel-sizer" aria-hidden="true">
                  <span className="reel-comment-slash">{"// "}</span>
                  {subtitle}
                </p>
                {/* Live Visible Animated Layer */}
                <p
                  className={`dossier-sub-text reel-typed-sub reel-live ${
                    isScrambling ? "is-scrambling" : ""
                  }`}
                >
                  {(typedSub.length > 0 || phase === "typing_sub" || isIdle || isScrambling) && (
                    <span className="reel-comment-slash" aria-hidden="true">
                      {"// "}
                    </span>
                  )}
                  <span>{typedSub}</span>
                  {phase === "typing_sub" && (
                    <span ref={subCaretRef} className="reel-reticle-caret" aria-hidden="true">
                      <span className="caret-bar" />
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Dimmed Context Lines 06..07 */}
            <div className="reel-code-line is-dimmed" aria-hidden="true">
              <span className="reel-ln">06</span>
              <span className="reel-code-txt">
                &nbsp;&nbsp;&lt;Channels email=&quot;{basics?.email || "direct"}&quot; status=&quot;ready&quot; /&gt;
              </span>
            </div>
            <div className="reel-code-line is-dimmed" aria-hidden="true">
              <span className="reel-ln">07</span>
              <span className="reel-code-txt">)</span>
            </div>
          </div>

          {/* Vim Statusline Bar (matches cream/yellow INSERT / NORMAL pill) */}
          <div className="reel-statusline-bar">
            <div className="reel-statusline-left">
              <span className={`reel-mode-pill mode-${modeBadge.toLowerCase()}`}>
                {modeBadge}
              </span>
              <span className="reel-status-file">dispatch.tsx</span>
              <span className="reel-status-scheme">:colorscheme dossier</span>
            </div>
            <div className="reel-statusline-right">
              <div className="reel-telemetry-item">
                <span className="reel-tel-k">RETICLE</span>
                <span className="reel-tel-v">{isTyping ? "locked" : "standby"}</span>
              </div>
              <div className="reel-telemetry-item">
                <span className="reel-tel-k">GHOST</span>
                <span className="reel-tel-v">{isTyping ? "typing" : "idle"}</span>
              </div>
              <div className="reel-telemetry-item">
                <span className="reel-tel-k">POS</span>
                <span className="reel-tel-v">{lineColLabel}</span>
              </div>
            </div>
          </div>

          {/* Bottom Interactive Prompt (`> ls channels/` inspired by reel links bar) */}
          <div className="reel-terminal-footer">
            <div className="reel-prompt-row">
              <span className="reel-prompt-user">moazzem@portfolio ~/contact &gt;</span>
              <span className="reel-prompt-cmd">ls channels/</span>
              {basics?.email && (
                <button
                  type="button"
                  className="reel-copy-chip"
                  onClick={handleCopyEmail}
                >
                  {copiedEmail ? "copied ✓" : "copy email"}
                </button>
              )}
            </div>

            <div className="reel-links-line">
              {quickChannels.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.external ? "_blank" : undefined}
                  rel={ch.external ? "noreferrer" : undefined}
                  className="reel-channel-link"
                >
                  {ch.label}
                </a>
              ))}
              <span
                ref={promptCaretRef}
                className={`reel-idle-caret ${isIdle ? "is-solid-block" : "is-hollow-block"}`}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Synchronized Minimal Wireframe QWERTY Keybed (highlights pressed letters live) */}
          <div className="reel-keybed-wrap" aria-hidden="true">
            {QWERTY_ROWS.map((row, rIdx) => (
              <div key={rIdx} className="reel-keybed-row">
                {row.map((keyLabel) => {
                  const isLit = activeKey === keyLabel;
                  return (
                    <span
                      key={keyLabel}
                      className={`reel-keybed-key ${isLit ? "is-lit" : ""} ${
                        keyLabel === "esc" ? "is-wide-key" : ""
                      }`}
                    >
                      {keyLabel}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
