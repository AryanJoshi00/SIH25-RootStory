import { useEffect, useMemo, useRef, useState } from "react";

const WIDTH = 36; // keep in sync with .root-scrollbar in index.css
const GROUND = 40; // height of the sprout area above the soil
const FIRST_GROWTH = 18; // root already visible at the top of the page
const END_GAP = 22;

const clamp = (n) => Math.min(1, Math.max(0, n));

// Gentle, irregular wander so the root never looks like a sine wave
const rootX = (y) =>
  WIDTH / 2 + 3.6 * Math.sin(y / 41) + 2 * Math.sin(y / 17 + 1.3);

// Repeatable "random" number, so the soil looks the same on every render
const noise = (n) => {
  const x = Math.sin(n * 127.1) * 43758.5453;
  return x - Math.floor(x);
};

const buildRootlets = (height) => {
  const rootlets = [];
  for (let y = GROUND + 34, i = 0; y < height - 50; i += 1) {
    const side = i % 2 ? 1 : -1;
    const x = rootX(y);
    const endX = side > 0 ? WIDTH - 3 - noise(i) * 3 : 3 + noise(i) * 3;
    const drop = 16 + noise(i + 9) * 16;
    const midX = (x + endX) / 2;
    rootlets.push({
      y,
      d: `M${x},${y} Q${endX - side * 2},${y + 3} ${endX},${y + drop}`,
      hair: `M${midX + side * 2},${y + 4} q${-side * 1},7 ${-side * 3},${10 + noise(i + 4) * 5}`,
    });
    y += 30 + noise(i + 20) * 26;
  }
  return rootlets;
};

const buildPebbles = (height) =>
  Array.from({ length: Math.floor(height / 26) }, (_, i) => ({
    x: 3 + noise(i + 50) * (WIDTH - 6),
    y: GROUND + 14 + noise(i + 90) * (height - GROUND - 20),
    r: 0.7 + noise(i + 130) * 1.5,
    light: noise(i + 170) > 0.5,
  }));

// Outline of the main root: thick at the ground, thin at the tip
const rootOutline = (tipY, progress) => {
  const thickest = 1.8 + 2.2 * progress;
  const left = [];
  const right = [];
  for (let y = GROUND - 2; y < tipY; y += 5) {
    const half = Math.min(thickest, 0.32 * Math.sqrt(tipY - y));
    left.push(`${(rootX(y) - half).toFixed(1)},${y}`);
    right.unshift(`${(rootX(y) + half).toFixed(1)},${y}`);
  }
  return `M${left.join("L")}L${rootX(tipY).toFixed(1)},${tipY.toFixed(1)}L${right.join("L")}Z`;
};

const getProgress = () => {
  const { scrollHeight, clientHeight } = document.documentElement;
  const distance = scrollHeight - clientHeight;
  return distance > 0 ? clamp(window.scrollY / distance) : 0;
};

const RootScrollbar = () => {
  const [height, setHeight] = useState(0);
  const trackRef = useRef(null);
  const rootRef = useRef(null);
  const tipRef = useRef(null);
  const sproutRef = useRef(null);
  const flowerRef = useRef(null);
  const rootletRefs = useRef([]);
  const shownRef = useRef(0); // growth currently drawn, eases towards the scroll position

  const rootlets = useMemo(() => buildRootlets(height), [height]);
  const pebbles = useMemo(() => buildPebbles(height), [height]);

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) =>
      setHeight(Math.round(entry.contentRect.height))
    );
    observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!height) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = (progress) => {
      const start = GROUND + FIRST_GROWTH;
      const tipY = start + progress * (height - END_GAP - start);

      rootRef.current.setAttribute("d", rootOutline(tipY, progress));
      tipRef.current.setAttribute(
        "transform",
        `translate(${rootX(tipY)} ${tipY})`
      );
      rootlets.forEach(({ y }, i) => {
        const grown = clamp((tipY - y - 6) / 90);
        const group = rootletRefs.current[i];
        group.style.opacity = grown > 0 ? 1 : 0;
        group.children[0].style.strokeDashoffset = 1 - grown;
        group.children[1].style.strokeDashoffset = 1 - clamp(grown * 2 - 1);
      });
      sproutRef.current.setAttribute(
        "transform",
        `translate(${rootX(GROUND)} ${GROUND}) scale(${0.72 + 0.28 * progress})`
      );
      flowerRef.current.setAttribute(
        "transform",
        `translate(0 -25) scale(${clamp((progress - 0.88) / 0.12)})`
      );
    };

    const step = () => {
      const target = getProgress();
      const gap = target - shownRef.current;
      const done = reducedMotion.matches || Math.abs(gap) < 0.0005;
      shownRef.current = done ? target : shownRef.current + gap * 0.16;
      draw(shownRef.current);
      frame = done ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };

    wake();
    window.addEventListener("scroll", wake, { passive: true });
    // The page can change length without a scroll event (new page, open FAQ)
    const observer = new ResizeObserver(wake);
    observer.observe(document.body);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      observer.disconnect();
    };
  }, [height, rootlets]);

  // Click or drag anywhere on the soil, like a normal scrollbar
  const scrollToPointer = (e) => {
    const { top } = trackRef.current.getBoundingClientRect();
    const start = GROUND + FIRST_GROWTH;
    const progress = clamp((e.clientY - top - start) / (height - END_GAP - start));
    const { scrollHeight, clientHeight } = document.documentElement;
    window.scrollTo(0, progress * (scrollHeight - clientHeight));
  };

  const handlePointerDown = (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    scrollToPointer(e);
  };

  const handlePointerMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) scrollToPointer(e);
  };

  return (
    <div
      ref={trackRef}
      className="root-scrollbar"
      aria-hidden="true"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
    >
      <svg width={WIDTH} height={height}>
        <defs>
          <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8A5E3B" />
            <stop offset="0.45" stopColor="#6B452A" />
            <stop offset="1" stopColor="#432A1A" />
          </linearGradient>
          <linearGradient id="rootSkin" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FBF3D9" />
            <stop offset="1" stopColor="#DDBB84" />
          </linearGradient>
          <radialGradient id="tipGlow">
            <stop offset="0" stopColor="#D4F1C4" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#80D061" stopOpacity="0.5" />
            <stop offset="1" stopColor="#80D061" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Air, soil and grass */}
        <rect width={WIDTH} height={GROUND + 4} fill="#E7F6E0" />
        <path
          d={`M0,${GROUND + 1} Q9,${GROUND - 3} 18,${GROUND} T${WIDTH},${GROUND} V${height} H0 Z`}
          fill="url(#soil)"
        />
        <path
          d={`M0,${GROUND + 1} Q9,${GROUND - 3} 18,${GROUND} T${WIDTH},${GROUND}`}
          fill="none"
          stroke="#32B768"
          strokeWidth="3"
        />
        {pebbles.map(({ x, y, r, light }, i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={r * 1.3}
            ry={r}
            fill={light ? "#C79A6B" : "#2C1A0F"}
            opacity="0.35"
          />
        ))}

        {/* Side roots, each growing once the tip has passed it */}
        {rootlets.map(({ y, d, hair }, i) => (
          <g
            key={y}
            ref={(el) => {
              rootletRefs.current[i] = el;
            }}
            className="rootlet"
          >
            <path d={d} pathLength="1" strokeWidth="1.5" />
            <path d={hair} pathLength="1" strokeWidth="0.8" />
          </g>
        ))}

        <path ref={rootRef} fill="url(#rootSkin)" />
        <g ref={tipRef}>
          <circle r="10" fill="url(#tipGlow)" className="root-tip-glow" />
          <circle r="1.8" fill="#F4FCEB" />
        </g>

        {/* Sprout: grows with the root and flowers at the end of the page */}
        <g ref={sproutRef}>
          <path
            d="M0,1 C-1,-8 1,-15 0,-25"
            fill="none"
            stroke="#228344"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M0,-11 C-4,-19 -12,-19 -14,-16 C-12,-9 -5,-7 0,-11Z" fill="#32B768" />
          <path d="M0,-15 C3,-24 11,-25 14,-22 C13,-14 6,-11 0,-15Z" fill="#4CC47A" />
          <g ref={flowerRef}>
            {[0, 72, 144, 216, 288].map((angle) => (
              <ellipse
                key={angle}
                cy="-4"
                rx="2.6"
                ry="4"
                fill="#FFC857"
                transform={`rotate(${angle})`}
              />
            ))}
            <circle r="2.2" fill="#B45309" />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default RootScrollbar;
