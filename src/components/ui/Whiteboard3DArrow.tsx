import React from 'react';

interface Point {
  x: number;
  y: number;
}

interface Whiteboard3DArrowProps {
  id: string;
  from: Point;
  to: Point;
  isActive: boolean;
  protocol?: string;
  projectId: string;
}

/**
 * Hand-Drawn 3D Arched Whiteboard Arrow with realistic cross-hatching and 3D arrowhead
 * Directly matching the human-drawn whiteboard style in user reference photo.
 */
export function Whiteboard3DArrow({
  id,
  from,
  to,
  isActive,
  protocol,
  projectId,
}: Whiteboard3DArrowProps) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const dist = Math.hypot(dx, dy);

  if (dist < 10) return null;

  const ux = dx / dist;
  const uy = dy / dist;
  const nx = -uy;
  const ny = ux;

  // Trim start and end so arrow doesn't overlap the large icon nodes (radius ~44px)
  const padStart = 44;
  const padEnd = 44;

  const startX = from.x + ux * padStart;
  const startY = from.y + uy * padStart;
  const endX = to.x - ux * padEnd;
  const endY = to.y - uy * padEnd;

  // Midpoint
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2;

  // Calculate natural arching curvature for the 3D arrow
  let archOffset = -22; // Default upward arch
  if (Math.abs(dx) < 40 && dy > 40) {
    // Vertical flow (e.g. Worker -> Vault)
    archOffset = 24;
  } else if (dy > 30) {
    // Going down-right
    archOffset = 18;
  } else if (dy < -30) {
    // Going up-right
    archOffset = -22;
  }

  // Control point for the curved spine
  const cpX = midX + nx * archOffset;
  const cpY = midY + ny * archOffset;

  // Quadratic Bezier evaluation: B(t)
  const getPointOnCurve = (t: number): Point => {
    const it = 1 - t;
    return {
      x: it * it * startX + 2 * it * t * cpX + t * t * endX,
      y: it * it * startY + 2 * it * t * cpY + t * t * endY,
    };
  };

  // Tangent vector on curve
  const getTangentOnCurve = (t: number): Point => {
    const it = 1 - t;
    const tx = 2 * it * (cpX - startX) + 2 * t * (endX - cpX);
    const ty = 2 * it * (cpY - startY) + 2 * t * (endY - cpY);
    const len = Math.hypot(tx, ty) || 1;
    return { x: tx / len, y: ty / len };
  };

  // Build the 3D Arrow Shaft
  // Shaft ends at t = 0.88 to leave room for the 3D arrowhead
  const shaftEndT = 0.86;
  const shaftSteps = 16;
  const shaftWidth = 9; // Width between upper and lower edge

  const topPoints: Point[] = [];
  const bottomPoints: Point[] = [];
  const hatchLines: { x1: number; y1: number; x2: number; y2: number }[] = [];

  for (let i = 0; i <= shaftSteps; i++) {
    const t = (i / shaftSteps) * shaftEndT;
    const p = getPointOnCurve(t);
    const tan = getTangentOnCurve(t);
    const norm = { x: -tan.y, y: tan.x };

    // Upper rail (smooth curved stroke)
    const topPt = {
      x: p.x + norm.x * (shaftWidth / 2),
      y: p.y + norm.y * (shaftWidth / 2),
    };
    // Lower rail (offset with 3D depth thickness)
    const botPt = {
      x: p.x - norm.x * (shaftWidth / 2) + 1.5,
      y: p.y - norm.y * (shaftWidth / 2) + 3.5,
    };

    topPoints.push(topPt);
    bottomPoints.push(botPt);
  }

  // Generate 3D diagonal hatch lines (like in reference photo: / / / / / /)
  for (let i = 1; i < topPoints.length - 1; i++) {
    // Diagonal slant: connect top at (i) to bottom at (i - 1)
    const topPt = topPoints[i];
    const botPt = bottomPoints[Math.max(0, i - 1)];
    hatchLines.push({
      x1: topPt.x,
      y1: topPt.y,
      x2: botPt.x,
      y2: botPt.y,
    });
  }

  // Convert points to SVG smooth path strings
  const buildSmoothPath = (pts: Point[]) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
    }
    return d;
  };

  const topRailD = buildSmoothPath(topPoints);
  const bottomRailD = buildSmoothPath(bottomPoints);

  // 3D Arrowhead geometry at (endX, endY)
  const endTan = getTangentOnCurve(shaftEndT);
  const endNorm = { x: -endTan.y, y: endTan.x };

  const tip = { x: endX, y: endY };
  const headLen = 20;
  const headHalfWidth = 12;

  const headBaseCenter = {
    x: tip.x - endTan.x * headLen,
    y: tip.y - endTan.y * headLen,
  };

  const topBarb = {
    x: headBaseCenter.x + endNorm.x * headHalfWidth,
    y: headBaseCenter.y + endNorm.y * headHalfWidth,
  };

  const botBarb = {
    x: headBaseCenter.x - endNorm.x * headHalfWidth + 1.5,
    y: headBaseCenter.y - endNorm.y * headHalfWidth + 4,
  };

  const notch = {
    x: headBaseCenter.x + endTan.x * 4,
    y: headBaseCenter.y + endTan.y * 4,
  };

  // 3D Arrowhead paths
  // Main face
  const arrowMainFaceD = `M ${tip.x.toFixed(1)} ${tip.y.toFixed(1)} L ${topBarb.x.toFixed(1)} ${topBarb.y.toFixed(1)} L ${notch.x.toFixed(1)} ${notch.y.toFixed(1)} L ${botBarb.x.toFixed(1)} ${botBarb.y.toFixed(1)} Z`;
  
  // 3D Underside bevel edge on arrowhead
  const arrow3DUndersideD = `M ${notch.x.toFixed(1)} ${notch.y.toFixed(1)} L ${botBarb.x.toFixed(1)} ${botBarb.y.toFixed(1)} L ${(botBarb.x + 3).toFixed(1)} ${(botBarb.y + 5).toFixed(1)} L ${(tip.x + 1).toFixed(1)} ${(tip.y + 3).toFixed(1)} Z`;

  // Color scheme
  const strokeColor = isActive ? '#18181b' : '#64748b';
  const hatchColor = isActive ? '#1d4ed8' : '#94a3b8';
  const headFill = isActive ? '#ffffff' : '#f8fafc';

  return (
    <g id={`3d-arrow-${id}`} className="transition-all duration-300">
      {/* 1. Subtle Whiteboard Paper Shadow */}
      <path
        d={topRailD}
        fill="none"
        stroke="rgba(0,0,0,0.06)"
        strokeWidth="10"
        strokeLinecap="round"
        transform="translate(2, 3)"
      />

      {/* 2. Hand-Drawn Diagonal Hatch Lines Creating 3D Depth (///) */}
      <g className={isActive ? 'marker-flow-active' : ''}>
        {hatchLines.map((line, idx) => (
          <line
            key={idx}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke={hatchColor}
            strokeWidth={isActive ? '2.2' : '1.8'}
            strokeLinecap="round"
            opacity={isActive ? 0.9 : 0.6}
          />
        ))}
      </g>

      {/* 3. Upper Curved Rail (Marker Contour) */}
      <path
        d={topRailD}
        fill="none"
        stroke={strokeColor}
        strokeWidth={isActive ? '2.8' : '2.2'}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={isActive ? 'filter drop-shadow-sm' : ''}
      />

      {/* 4. Lower Curved Rail (3D Underside Contour) */}
      <path
        d={bottomRailD}
        fill="none"
        stroke={strokeColor}
        strokeWidth={isActive ? '2.4' : '1.8'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 5. 3D Arrowhead Underside Bevel & Hatch */}
      <path
        d={arrow3DUndersideD}
        fill={isActive ? '#dbeafe' : '#e2e8f0'}
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Tiny hatch lines inside 3D arrowhead underside */}
      <line
        x1={botBarb.x}
        y1={botBarb.y}
        x2={botBarb.x + 3}
        y2={botBarb.y + 5}
        stroke={strokeColor}
        strokeWidth="1.5"
      />

      {/* 6. Main 3D Arrowhead Triangle */}
      <path
        d={arrowMainFaceD}
        fill={headFill}
        stroke={strokeColor}
        strokeWidth={isActive ? '2.8' : '2.2'}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="filter drop-shadow-sm"
      />
      {/* Arrowhead interior ridge line for 3D marker look */}
      <line
        x1={tip.x}
        y1={tip.y}
        x2={notch.x}
        y2={notch.y}
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="3 2"
      />

      {/* 7. Active State: Animated Traveling Marker Ink Packet */}
      {isActive && (
        <g>
          <circle r="5" fill="#2563eb" filter={`url(#glow-${projectId})`}>
            <animateMotion dur="1.4s" repeatCount="indefinite" path={topRailD} />
          </circle>
          <circle r="2.5" fill="#ffffff">
            <animateMotion dur="1.4s" repeatCount="indefinite" path={topRailD} />
          </circle>
        </g>
      )}

      {/* 8. Protocol Annotation Capsule Pill */}
      {protocol && (
        <g transform={`translate(${midX}, ${midY + (archOffset < 0 ? -16 : 16)})`}>
          <rect
            x="-42"
            y="-11"
            width="84"
            height="22"
            rx="11"
            fill="#ffffff"
            stroke={isActive ? '#1d4ed8' : '#64748b'}
            strokeWidth={isActive ? '2' : '1.5'}
            className="filter drop-shadow-sm"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fill={isActive ? '#1d4ed8' : '#334155'}
            fontSize="9.5"
            fontFamily="sans-serif"
            fontWeight="bold"
          >
            {protocol}
          </text>
        </g>
      )}
    </g>
  );
}
