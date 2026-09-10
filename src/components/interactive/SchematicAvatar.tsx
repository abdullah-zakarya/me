import React, { useState, useRef, useEffect, useCallback } from 'react';
import { HandCpu, HandShieldCheck, HandSparkles, HandCheckCircle, HandRotateCcw } from '../ui/WhiteboardIcons';
import { MaskingTape } from '../ui/WhiteboardDoodles';
import { playMarkerSqueak, playClickSound, playCommitSound } from '../../lib/audioSystem';

// Keyframe stroke waypoints specifically tailored to the Chibi portrait features:
// Hair bun, head contours, glasses, smile, beard, shirt, and stars
const drawingStrokeWaypoints: { x: number; y: number; radius: number }[] = [
  // 1. Hair Bun & Top Hair
  { x: 285, y: 110, radius: 45 },
  { x: 270, y: 80, radius: 45 },
  { x: 230, y: 55, radius: 50 },
  { x: 180, y: 65, radius: 50 },
  { x: 140, y: 100, radius: 45 },
  { x: 130, y: 140, radius: 45 },

  // 2. Right Hair Contours
  { x: 270, y: 150, radius: 50 },
  { x: 290, y: 200, radius: 50 },
  { x: 300, y: 250, radius: 50 },
  { x: 280, y: 280, radius: 50 },

  // 3. Forehead & Glasses
  { x: 180, y: 130, radius: 55 },
  { x: 220, y: 130, radius: 55 },
  { x: 150, y: 175, radius: 45 }, // Left lens
  { x: 195, y: 165, radius: 40 }, // Bridge
  { x: 245, y: 175, radius: 45 }, // Right lens
  { x: 160, y: 175, radius: 45 }, // Left eye
  { x: 235, y: 175, radius: 45 }, // Right eye

  // 4. Cheerful Smile & Beard
  { x: 180, y: 215, radius: 45 },
  { x: 220, y: 215, radius: 45 },
  { x: 200, y: 235, radius: 45 }, // Smile
  { x: 150, y: 240, radius: 50 }, // Left beard
  { x: 170, y: 270, radius: 55 },
  { x: 200, y: 285, radius: 60 }, // Chin beard
  { x: 235, y: 270, radius: 55 },
  { x: 250, y: 235, radius: 50 }, // Right beard

  // 5. Shirt & Shoulders
  { x: 180, y: 310, radius: 55 }, // Left collar
  { x: 200, y: 330, radius: 55 }, // Placket
  { x: 225, y: 310, radius: 55 }, // Right collar
  { x: 130, y: 340, radius: 60 },
  { x: 100, y: 380, radius: 65 }, // Left shoulder
  { x: 160, y: 380, radius: 65 },
  { x: 220, y: 380, radius: 65 },
  { x: 270, y: 360, radius: 65 },
  { x: 310, y: 380, radius: 65 }, // Right shoulder

  // 6. Accent Doodle Stars
  { x: 85, y: 130, radius: 35 }, // Blue star top-left
  { x: 80, y: 170, radius: 30 },
  { x: 325, y: 155, radius: 35 }, // Blue star top-right
  { x: 335, y: 180, radius: 30 },
  { x: 85, y: 275, radius: 35 }, // Red star bottom-left
  { x: 330, y: 260, radius: 35 }, // Blue star bottom-right
];

export default function SchematicAvatar() {
  const [mousePos, setMousePos] = useState({ x: 200, y: 200 });
  const [isHovered, setIsHovered] = useState(false);
  const [busPulsing, setBusPulsing] = useState(false);
  const [pulseOrigin, setPulseOrigin] = useState<string>('SYS');

  // Drawing state
  const [isDrawing, setIsDrawing] = useState(true);
  const [penPos, setPenPos] = useState({ x: 285, y: 110 });
  const [penAngle, setPenAngle] = useState(-25);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Preload chibi whiteboard image
  useEffect(() => {
    const img = new Image();
    img.src = '/me-whiteboard.jpg';
    img.onload = () => {
      imageRef.current = img;
      // Start drawing once image is ready
      startDrawingAnimation();
    };
  }, []);

  // Listen to global bus pulse events
  useEffect(() => {
    const handleBusPulse = (e: Event) => {
      const customEvent = e as CustomEvent<{ skillId?: string; source?: string }>;
      setPulseOrigin(customEvent.detail?.skillId || customEvent.detail?.source || 'CANVAS');
      setBusPulsing(true);
      const timer = setTimeout(() => setBusPulsing(false), 1400);
      return () => clearTimeout(timer);
    };

    window.addEventListener('bus:pulse', handleBusPulse);
    return () => window.removeEventListener('bus:pulse', handleBusPulse);
  }, []);

  // Real stroke-by-stroke progressive painting on HTML5 canvas
  const startDrawingAnimation = useCallback(() => {
    if (!canvasRef.current || !imageRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Reset to clean whiteboard
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    setIsDrawing(true);
    playClickSound();

    const img = imageRef.current;
    const totalWaypoints = drawingStrokeWaypoints.length;
    const durationPerWaypoint = 85; // ms per stroke segment
    const totalDuration = totalWaypoints * durationPerWaypoint;
    const startTime = performance.now();

    let lastSqueakTime = 0;
    let lastPoint = drawingStrokeWaypoints[0];

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / totalDuration, 1);

      // Current waypoint index with fractional interpolation
      const exactIndex = progress * (totalWaypoints - 1);
      const currentIndex = Math.floor(exactIndex);
      const nextIndex = Math.min(currentIndex + 1, totalWaypoints - 1);
      const segmentFraction = exactIndex - currentIndex;

      const p1 = drawingStrokeWaypoints[currentIndex];
      const p2 = drawingStrokeWaypoints[nextIndex];

      // Interpolate current pen tip position
      const curX = p1.x + (p2.x - p1.x) * segmentFraction;
      const curY = p1.y + (p2.y - p1.y) * segmentFraction;
      const curRadius = p1.radius + (p2.radius - p1.radius) * segmentFraction;

      // Calculate pen angle based on direction of stroke
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      const strokeAngle = Math.atan2(dy, dx) * (180 / Math.PI);
      const dynamicPenAngle = -30 + Math.sin(progress * Math.PI * 10) * 12;

      setPenPos({ x: Math.round(curX), y: Math.round(curY) });
      setPenAngle(dynamicPenAngle);

      // REVEAL STROKE UNDER THE PEN TIP:
      // Paint pixels from chibi image directly onto the visible canvas where pen touches
      ctx.save();
      // Draw smooth interpolated path between last point and current point
      ctx.beginPath();
      ctx.arc(curX, curY, curRadius, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      // Trigger tactile dry-erase marker squeak sounds
      if (currentTime - lastSqueakTime > 280 && progress < 0.95) {
        playMarkerSqueak();
        lastSqueakTime = currentTime;
      }

      if (progress < 1) {
        animFrameRef.current = requestAnimationFrame(animate);
      } else {
        // Final flourish: ensure 100% full coverage
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        setIsDrawing(false);
        playCommitSound();
        // Dock pen neatly to bottom-right resting place
        setPenPos({ x: 340, y: 375 });
        setPenAngle(-15);
      }
    };

    animFrameRef.current = requestAnimationFrame(animate);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    setMousePos({ x, y });

    // When drawing is finished and user moves over the board, pen follows cursor
    if (!isDrawing) {
      setPenPos({ x, y });
      setPenAngle(-25 + ((x * 7) % 15) - 7);
    }
  };

  return (
    <div className="relative flex flex-col items-center select-none group/avatar">
      {/* Hand-Drawn Whiteboard Outer Conduits */}
      <svg
        className="hidden lg:block absolute -inset-16 w-[calc(100%+128px)] h-[calc(100%+128px)] pointer-events-none z-0 overflow-visible"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M 120 180 Q 50 170 0 240 T -40 440"
          fill="none"
          stroke={busPulsing ? '#2563eb' : '#94a3b8'}
          strokeWidth={busPulsing ? '3' : '2'}
          strokeDasharray="6 6"
          className={busPulsing ? 'marker-flow-active' : ''}
        />
        <path
          d="M 220 380 Q 210 440 120 500 T -60 520"
          fill="none"
          stroke={busPulsing ? '#15803d' : '#94a3b8'}
          strokeWidth={busPulsing ? '3' : '2'}
          strokeDasharray="6 6"
          className={busPulsing ? 'marker-flow-active' : ''}
        />
        <circle cx="0" cy="240" r="4" fill="#2563eb" />
        <circle cx="120" cy="500" r="4" fill="#15803d" />
      </svg>

      {/* Primary Whiteboard Canvas Frame with Hand-Drawn Shadow */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          if (!isDrawing) {
            setPenPos({ x: 340, y: 375 });
            setPenAngle(-15);
          }
        }}
        className={`relative w-80 h-96 sm:w-96 sm:h-[430px] rounded-2xl overflow-hidden bg-white cursor-crosshair transition-all duration-300 border-2 border-slate-800 shadow-sketch-lg hover-sketch ${
          busPulsing ? 'scale-[1.02] shadow-sketch-blue ring-2 ring-marker-blue' : 'hover:-translate-y-1'
        }`}
      >
        {/* Realistic Masking Tape on Corners */}
        <MaskingTape className="-top-2 left-6" rotate="-3deg" />
        <MaskingTape className="-top-2 right-6" rotate="3deg" />

        {/* Top Header Ribbon & Re-draw Action */}
        <div className="absolute top-3 left-3 right-3 z-30 flex items-center justify-between font-display text-xs">
          <div className="bg-white/95 text-marker-blue px-2.5 py-0.5 border border-slate-700 rounded-lg flex items-center gap-1.5 shadow-sm font-bold">
            <span className="w-2 h-2 rounded-full bg-marker-blue animate-pulse"></span>
            <span>CHIBI WHITEBOARD // NODE_0</span>
          </div>

          <button
            onClick={startDrawingAnimation}
            disabled={isDrawing}
            className="flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-white/95 hover:bg-blue-50 px-2.5 py-1 border border-slate-700 rounded-lg shadow-sm cursor-pointer transition-all active:scale-95 disabled:opacity-50"
            title="Replay real marker pen drawing animation"
          >
            {isDrawing ? (
              <>
                <span className="w-2 h-2 rounded-full bg-marker-blue animate-spin"></span>
                <span className="text-marker-blue font-hand text-sm">DRAWING STROKES...</span>
              </>
            ) : (
              <>
                <HandRotateCcw className="w-3.5 h-3.5 text-marker-blue" />
                <span className="font-hand text-sm">RE-DRAW WITH PEN</span>
              </>
            )}
          </button>
        </div>

        {/* Real Progressive HTML5 Whiteboard Drawing Canvas */}
        <div className="absolute inset-0 w-full h-full bg-white flex items-center justify-center">
          <canvas
            ref={canvasRef}
            width={400}
            height={430}
            className="w-full h-full object-cover block"
          />
        </div>

        {/* Realistic SVG Dry-Erase Marker Pen that draws out the portrait */}
        <div
          className="absolute pointer-events-none z-40 transition-transform duration-75 ease-out"
          style={{
            left: `${penPos.x}px`,
            top: `${penPos.y}px`,
            transform: `translate(-12px, -76px) rotate(${penAngle}deg)`,
            transformOrigin: '12px 76px',
          }}
        >
          {/* Detailed Expo-style Dry Erase Marker */}
          <svg width="42" height="96" viewBox="0 0 42 96" className="filter drop-shadow-md">
            {/* Barrel */}
            <rect x="13" y="16" width="16" height="56" rx="4" fill="#ffffff" stroke="#1e293b" strokeWidth="1.5" />
            <rect x="13" y="26" width="16" height="14" fill="#1d4ed8" />
            <text x="21" y="36" fontSize="6" fontWeight="bold" fontFamily="sans-serif" fill="#ffffff" textAnchor="middle">
              EXPO
            </text>

            {/* Chisel marker tip touching exactly (21, 86) */}
            <polygon points="17,76 25,76 21,86" fill="#18181b" />
            <rect x="15.5" y="72" width="11" height="5" fill="#334155" />

            {/* Back cap */}
            <rect x="11" y="2" width="20" height="16" rx="3" fill="#18181b" />
            <rect x="15" y="0" width="12" height="3" rx="1" fill="#475569" />

            {/* Live Ink Vibration Ripple at tip while drawing */}
            {isDrawing && (
              <circle cx="21" cy="86" r="5" fill="#2563eb" opacity="0.6" className="animate-ping" />
            )}
          </svg>
        </div>

        {/* Pinned Post-It Note Callouts */}
        <div className="absolute left-3 bottom-12 z-30 space-y-2 pointer-events-none">
          <div className="px-2.5 py-1 rounded-lg bg-yellow-100/95 border-2 border-yellow-400 text-yellow-950 font-hand font-bold text-xs shadow-sm transform -rotate-2">
            ✏️ High-Concurrency Logic
          </div>
          <div className="px-2.5 py-1 rounded-lg bg-blue-100/95 border-2 border-blue-300 text-blue-950 font-hand font-bold text-xs shadow-sm transform rotate-1">
            ⚡ Transactional Outbox
          </div>
        </div>

        {/* Interactive Mouse Coordinate Stamp */}
        {isHovered && !isDrawing && (
          <div
            className="absolute pointer-events-none z-30 font-display text-[10px] text-white bg-marker-black px-1.5 py-0.5 rounded shadow whitespace-nowrap"
            style={{
              left: `${mousePos.x + 15}px`,
              top: `${mousePos.y - 15}px`,
            }}
          >
            PEN: [{mousePos.x}, {mousePos.y}]
          </div>
        )}

        {/* Bottom Whiteboard Bar */}
        <div className="absolute bottom-0 inset-x-0 bg-white/95 backdrop-blur-sm p-2 z-30 flex items-center justify-between font-display text-xs border-t-2 border-slate-800">
          <div className="flex items-center gap-1.5 text-marker-blue font-bold">
            <HandSparkles className="w-3.5 h-3.5 text-marker-blue" />
            <span>CHIBI WHITEBOARD DOODLE</span>
          </div>
          <div className="flex items-center gap-1 text-emerald-700 font-bold">
            <HandCheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isDrawing ? 'DRAWING LIVE...' : 'DRAWING COMPLETE'}</span>
          </div>
        </div>
      </div>

      {/* Auxiliary Post-it Badges */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-3 font-display font-bold text-xs text-slate-800">
        <span className="flex items-center gap-1.5 bg-yellow-100 px-3 py-1 rounded-lg border-2 border-yellow-400 shadow-sm transform -rotate-1 hover:rotate-1 transition-transform">
          <HandCpu className="w-3.5 h-3.5 text-yellow-800" />
          <span>CAS_VERIFIED</span>
        </span>
        <span className="text-slate-300 hidden sm:inline">|</span>
        <span className="flex items-center gap-1.5 bg-emerald-100 px-3 py-1 rounded-lg border-2 border-emerald-400 shadow-sm transform rotate-1 hover:-rotate-1 transition-transform text-emerald-950">
          <HandShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
          <span>ACID_GUARANTEED</span>
        </span>
      </div>
    </div>
  );
}
