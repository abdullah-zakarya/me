import React from 'react';

export interface TechLogoProps {
  className?: string;
  size?: number | string;
}

/**
 * Hand-Drawn Whiteboard RabbitMQ Orange Bunny
 * Floppy wobbly ears, orange marker scribble fill, hand-dotted whiskers
 */
export function RabbitMQLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Hand-drawn Head & Cheeks with imperfect orange dry-erase marker wash */}
      <path
        d="M 23.5 15.2 C 23.8 17.5 22 20.2 19.5 21.2 C 16.8 22.2 11.2 22.1 8.5 21 C 6 20 4.2 17.5 4.5 15 C 4.8 12.8 6.5 11 8.8 10.8 C 9.5 9.8 10 7.8 10.2 4.8 C 10.4 2.8 12.2 2.5 13 4.2 C 13.8 6 13.5 9 13.8 10.2 C 14.5 9.2 15.2 6.5 15.8 4.2 C 16.4 2.2 18.2 2.5 18.8 4.5 C 19.2 7.2 18.8 9.5 19.2 10.8 C 21.8 11.2 23.2 13 23.5 15.2 Z"
        fill="#FF6600"
        fillOpacity="0.82"
        stroke="#E65100"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Marker scribble shading across bunny body */}
      <path
        d="M 9.5 13 Q 14 14.5 18.5 13"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      <path
        d="M 8.5 17 Q 14 18.8 19.5 17"
        stroke="#C93B00"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Ear inner white sketch strokes */}
      <path d="M 11.8 5.2 Q 12 7.5 12.2 9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />
      <path d="M 17.2 5.2 Q 17 7.5 16.8 9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.8" />

      {/* Hand-dotted Bunny Eyes with slight asymmetry */}
      <circle cx="10.5" cy="14.8" r="1.4" fill="#FFFFFF" />
      <circle cx="10.8" cy="14.8" r="0.7" fill="#1E293B" />
      <circle cx="17.2" cy="14.6" r="1.4" fill="#FFFFFF" />
      <circle cx="17.0" cy="14.6" r="0.7" fill="#1E293B" />

      {/* Sketched Nose & Whisker lines */}
      <path d="M 13.8 17.2 L 14.2 18.2" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 14 18.2 L 11.5 19.5 M 14 18.2 L 16.5 19.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M 6.8 15.5 L 3.5 15 M 6.8 17.2 L 3.8 17.8" stroke="#E65100" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M 21.2 15.5 L 24.5 15 M 21.2 17.2 L 24.2 17.8" stroke="#E65100" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard PostgreSQL Slonik Elephant
 * Wobbly trunk curl, blue marker hatch fill, hand-sketched ear and tusks
 */
export function PostgreSQLLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Slonik Head & Body outline with rich marker wash */}
      <path
        d="M 14 3.5 C 8.5 3.2 4.2 7.2 4.2 13 C 4.2 16.2 5.5 19 8.2 21 C 8.5 19.5 9.2 18.2 10.5 17.5 C 11.5 17 12.8 17.2 13.8 17.8 C 15 15.8 17.2 14.8 19.2 15.2 C 20.2 15.5 21.8 16.8 22.5 18.2 C 23.5 16 23.8 13.5 23.5 11.5 C 23 6.8 19 3.8 14 3.5 Z"
        fill="#336791"
        fillOpacity="0.85"
        stroke="#1E4466"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Slonik Curled Trunk with hand-drawn marker wobble */}
      <path
        d="M 19 14.8 C 21.2 15.2 23.5 17 23.2 20.2 C 23 22.8 20.5 23.8 18.5 23.2 C 17.2 22.8 16.8 21.5 17.2 20.2 C 17.8 19 19.2 19.2 19.5 20.2"
        stroke="#336791"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 19 14.8 C 21.2 15.2 23.5 17 23.2 20.2"
        stroke="#1E4466"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Marker hatching across Slonik Forehead */}
      <path d="M 8.5 8 Q 12 6.5 15.5 8" stroke="#68A5D6" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M 7.8 11 Q 11 9.5 14.5 11" stroke="#68A5D6" strokeWidth="1.3" strokeLinecap="round" />

      {/* Hand-drawn Slonik Eye */}
      <circle cx="16.5" cy="9.5" r="1.4" fill="#FFFFFF" />
      <circle cx="16.7" cy="9.5" r="0.6" fill="#0F172A" />

      {/* Sketched White Tusk */}
      <path
        d="M 17 15.5 Q 18.5 18.5 16 19.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Redis Stack
 * Sketched 3D isometric tiered blocks with red marker hatching
 */
export function RedisLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Bottom Tier Diamond */}
      <path
        d="M 14 25.2 L 3.8 19.8 L 14 14.5 L 24.2 19.8 Z"
        fill="#A81F17"
        fillOpacity="0.9"
        stroke="#7A150F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Bottom Side Facets */}
      <path d="M 3.8 19.8 L 3.8 21.8 L 14 26.8 L 14 25.2" fill="#78140E" />
      <path d="M 24.2 19.8 L 24.2 21.8 L 14 26.8 L 14 25.2" fill="#911912" />

      {/* Middle Tier Diamond */}
      <path
        d="M 14 18.5 L 4.5 13.5 L 14 8.5 L 23.5 13.5 Z"
        fill="#DC382D"
        fillOpacity="0.9"
        stroke="#9E2219"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Middle Side Facets */}
      <path d="M 4.5 13.5 L 4.5 15.2 L 14 19.8 L 14 18.5" fill="#A81F17" />
      <path d="M 23.5 13.5 L 23.5 15.2 L 14 19.8 L 14 18.5" fill="#C2271E" />

      {/* Top Tier Diamond */}
      <path
        d="M 14 11.5 L 6.2 7.2 L 14 2.8 L 21.8 7.2 Z"
        fill="#FF4438"
        fillOpacity="0.95"
        stroke="#DC382D"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Top Marker Scribble Shading */}
      <path d="M 10 6.5 L 17 6.2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
      {/* Whiteboard Center Node Dot */}
      <circle cx="14" cy="7.2" r="1.6" fill="#FFFFFF" />
      <circle cx="14" cy="7.2" r="0.7" fill="#7A150F" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Docker Whale
 * Whale silhouette with uneven stacked shipping containers and blowhole spout
 */
export function DockerLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Spout Water Drops */}
      <path d="M 20.5 4.5 Q 21.2 2.8 22.5 3.5" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 22.8 5 Q 24.2 3.8 24.5 5.2" stroke="#38BDF8" strokeWidth="1.4" strokeLinecap="round" />

      {/* Hand-drawn Stacked Container Boxes with blue marker wash */}
      {/* Row 1 (Top) */}
      <rect x="9.5" y="6.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      <rect x="12.8" y="6.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      <rect x="16.1" y="6.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      {/* Row 2 (Bottom) */}
      <rect x="6.2" y="9.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      <rect x="9.5" y="9.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      <rect x="12.8" y="9.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />
      <rect x="16.1" y="9.8" width="2.6" height="2.4" rx="0.4" fill="#2496ED" stroke="#0C5E9C" strokeWidth="1" />

      {/* Hand-drawn Whale Body with marker wash & outline */}
      <path
        d="M 25.5 14.5 C 24.5 14 23 14.2 21.8 15 C 21.5 13.8 20.8 13.2 19.5 13 L 4.5 13 C 3.8 15 4.5 17.5 5.8 19 C 8 21.5 11.5 22.5 15.5 22.5 C 20.8 22.5 24.5 19.8 25.2 17.2 C 25.8 16.5 26.2 15.5 25.5 14.5 Z"
        fill="#2496ED"
        fillOpacity="0.88"
        stroke="#0C5E9C"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sketched Belly Lines */}
      <path d="M 8.5 19 Q 13 20.5 18 19" stroke="#60A5FA" strokeWidth="1.2" strokeLinecap="round" />

      {/* Whale Eye */}
      <circle cx="20.8" cy="16.5" r="0.9" fill="#FFFFFF" />
      <circle cx="21" cy="16.5" r="0.4" fill="#0C5E9C" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard TypeScript Badge
 * Wobbly square, dry-erase blue wash, and hand-sketched 'TS' letters
 */
export function TypeScriptLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Hand-drawn Rounded Square with blue dry-erase marker wash */}
      <path
        d="M 4.5 5.5 C 10.2 4.8 17.8 5.2 23.5 5.8 C 24.2 11.2 23.8 17.2 23.2 22.8 C 17.5 23.4 10.5 23.2 4.8 22.5 C 4.2 16.8 4 11.2 4.5 5.5 Z"
        fill="#3178C6"
        fillOpacity="0.9"
        stroke="#1E4C80"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Diagonal Marker Hatching in Background */}
      <path d="M 7 9 L 21 20" stroke="#60A5FA" strokeWidth="1.2" strokeLinecap="round" opacity="0.35" strokeDasharray="3 4" />

      {/* Hand-drawn 'T' */}
      <path d="M 7.2 10.8 L 13.8 10.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M 10.5 11 L 10.5 19.8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />

      {/* Hand-drawn 'S' */}
      <path
        d="M 20.2 12.2 C 19.5 11.2 18.2 10.5 16.5 10.8 C 15 11.2 14.5 12.5 14.8 13.8 C 15.2 15.2 17.8 15.5 18.8 16.5 C 19.8 17.5 19.2 19.5 17.5 19.8 C 15.5 20.1 14.2 19 13.8 17.8"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Node.js Hexagon
 * Wobbly green marker hexagon with sketchy internal 'N' strokes
 */
export function NodeJsLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Hand-sketched Hexagon with green marker fill */}
      <path
        d="M 14 3.5 L 23.8 8.8 L 23.5 20.2 L 14 25.5 L 4.2 20.2 L 4.5 8.8 Z"
        fill="#5FA04E"
        fillOpacity="0.88"
        stroke="#3D6B30"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Marker Hatch Texture */}
      <path d="M 8 10 L 20 20" stroke="#86EFAC" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" strokeDasharray="3 3" />

      {/* Hand-drawn 'N' Contour in Center */}
      <path
        d="M 9.5 19 L 9.5 11.5 L 18.5 17.8 L 18.5 10.2"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Python Serpents
 * Intertwined blue & yellow serpents with imperfect marker shading
 */
export function PythonLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Top Blue Snake with wobbly marker contours */}
      <path
        d="M 13.8 3.5 C 9.5 3.5 10.2 5.5 10.2 5.5 L 10.2 8.5 L 14.5 8.5 L 14.5 10 L 6.2 10 C 6.2 10 3.5 9.8 3.5 14.5 C 3.5 19.2 6.5 19 6.5 19 L 8.2 19 L 8.2 16.5 C 8.2 14.2 10.5 14.2 10.5 14.2 L 15.5 14.2 C 17.5 14.2 17.5 12.2 17.5 12.2 L 17.5 6.8 C 17.5 5 15.2 3.5 13.8 3.5 Z"
        fill="#3776AB"
        fillOpacity="0.88"
        stroke="#1E4466"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Top Snake Eye */}
      <circle cx="12" cy="6" r="1.1" fill="#FFFFFF" />
      <circle cx="12" cy="6" r="0.5" fill="#0F172A" />

      {/* Bottom Yellow Snake with wobbly contours */}
      <path
        d="M 14.2 24.5 C 18.5 24.5 17.8 22.5 17.8 22.5 L 17.8 19.5 L 13.5 19.5 L 13.5 18 L 21.8 18 C 21.8 18 24.5 18.2 24.5 13.5 C 24.5 8.8 21.5 9 21.5 9 L 19.8 9 L 19.8 11.5 C 19.8 13.8 17.5 13.8 17.5 13.8 L 12.5 13.8 C 10.5 13.8 10.5 15.8 10.5 15.8 L 10.5 21.2 C 10.5 23 12.8 24.5 14.2 24.5 Z"
        fill="#FFD43B"
        fillOpacity="0.9"
        stroke="#C79805"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Bottom Snake Eye */}
      <circle cx="16" cy="22" r="1.1" fill="#0F172A" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard AWS S3 Storage Bucket
 * Sketched cylinder bucket with uneven rims and keyhole doodle
 */
export function S3Logo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Top Rim Ellipse */}
      <path
        d="M 4.5 7.5 C 4.5 4.5 14 3.8 23.5 7.5 C 23.5 10.5 14 11.5 4.5 7.5 Z"
        fill="#E25444"
        fillOpacity="0.9"
        stroke="#B03022"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <ellipse cx="14" cy="7.5" rx="7" ry="2.2" fill="#BA3224" />

      {/* Bucket Body with Terracotta Marker Wash */}
      <path
        d="M 4.5 7.8 L 5.5 18.5 C 6 22.5 14 24.2 22.5 18.5 L 23.5 7.8"
        fill="#E25444"
        fillOpacity="0.4"
        stroke="#E25444"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Reinforcement Ribs */}
      <path d="M 5 13 Q 14 16.5 23 13" stroke="#B03022" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M 5.5 17 Q 14 20.5 22.5 17" stroke="#B03022" strokeWidth="1.4" strokeLinecap="round" />

      {/* Encryption Keyhole Badge */}
      <circle cx="14" cy="14.5" r="1.6" fill="#FFFFFF" />
      <path d="M 14 16.1 L 14 18.5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Prisma ORM Prism
 * Triangular 3D prism with cyan marker wash and dashed depth lines
 */
export function PrismaLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* 3D Prism Base with dry-erase dark slate & cyan wash */}
      <path
        d="M 5.5 22.8 L 14 3.5 L 22.5 22.8 L 14 24.5 Z"
        fill="#0D1F2D"
        fillOpacity="0.85"
        stroke="#00F2FE"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Front Center Ridge */}
      <path d="M 14 3.5 L 14 24.5" stroke="#00F2FE" strokeWidth="1.6" strokeLinecap="round" />
      {/* Inner Sketched Ray */}
      <path d="M 14 3.5 L 9.5 23.5" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="3 2" />
      {/* Cyan marker wash facet */}
      <path d="M 14 3.5 L 22.5 22.8 L 14 24.5 Z" fill="#00F2FE" fillOpacity="0.2" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Gateway / Ingress Radar Globe
 */
export function GatewayLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Wobbly Outer Ring with cyan marker wash */}
      <circle cx="14" cy="14" r="10.5" stroke="#0284C7" strokeWidth="2" fill="#E0F2FE" fillOpacity="0.4" />
      {/* Longitude Ellipse */}
      <ellipse cx="14" cy="14" rx="4.8" ry="10.5" stroke="#0284C7" strokeWidth="1.4" />
      {/* Latitude Equator */}
      <path d="M 3.8 14 Q 14 15 24.2 14" stroke="#0284C7" strokeWidth="1.6" strokeLinecap="round" />
      {/* Central Ingress Signal Node */}
      <circle cx="14" cy="14" r="2.8" fill="#0284C7" />
      <circle cx="14" cy="14" r="1" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Distributed Mutex Padlock
 */
export function MutexLockLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Chunky Wobbly Shackle */}
      <path d="M 9.5 12 L 9.5 7.5 C 9.5 4.5 18.5 4.5 18.5 7.5 L 18.5 12" stroke="#D97706" strokeWidth="2.4" strokeLinecap="round" />
      {/* Lock Body with Gold Marker Fill */}
      <path
        d="M 5 12 C 11 11.2 17 11.5 23 12 C 23.5 16 23.2 20.5 22.8 23.5 C 17.2 24.2 10.8 24 5.2 23.5 C 4.8 19.5 4.6 15.5 5 12 Z"
        fill="#F59E0B"
        fillOpacity="0.85"
        stroke="#B45309"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Keyhole with Hand-Drawn Detailing */}
      <circle cx="14" cy="16.5" r="2.2" fill="#78350F" />
      <path d="M 14 18.5 L 14 21.5" stroke="#78350F" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Dead-Letter Queue (DLQ) Quarantine Vault
 * Architectural resilience symbol: Safe isolated quarantine container with retry buffer
 */
export function DlqLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Resilient Quarantine Chamber / Inbox Box with indigo wash */}
      <rect
        x="3.5"
        y="6"
        width="21"
        height="16"
        rx="3"
        fill="#6366F1"
        fillOpacity="0.85"
        stroke="#4338CA"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Envelope Flap / Queue Tray Ingress */}
      <path
        d="M 4.5 7.5 L 14 15 L 23.5 7.5"
        stroke="#E0E7FF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Retry / Shield Loop Cue */}
      <path
        d="M 10 18.5 Q 14 20.5 18 18.5"
        stroke="#FFFFFF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="14" cy="12" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Circuit Breaker Switch
 * Architectural resilience symbol: Automatic isolation switch contact
 */
export function CircuitBreakerLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Protective Shield Base */}
      <path
        d="M 14 3.5 L 23 7.5 C 23 15 19 21.5 14 24.5 C 9 21.5 5 15 5 7.5 Z"
        fill="#0284C7"
        fillOpacity="0.85"
        stroke="#0369A1"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Circuit Switch Contacts (Open/Trip State) */}
      <circle cx="10" cy="14" r="1.8" fill="#FFFFFF" />
      <circle cx="18" cy="14" r="1.8" fill="#FFFFFF" />
      <path
        d="M 10 14 L 17 9.5"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Fast-fail signal indicator */}
      <path
        d="M 13 18 L 15 18"
        stroke="#BAE6FD"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard BullMQ Bull Horns Queue Symbol
 */
export function BullMQLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Crimson Bull Horns & Head contour */}
      <path
        d="M 4 8 C 6 12 9 12 11 11 C 9.5 14 9 17 10 20 C 11.5 22 16.5 22 18 20 C 19 17 18.5 14 17 11 C 19 12 22 12 24 8 C 21 7 18 9 16 11 C 14.8 10 13.2 10 12 11 C 10 9 7 7 4 8 Z"
        fill="#DC2626"
        fillOpacity="0.88"
        stroke="#991B1B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Horn Highlights */}
      <path d="M 6.5 9 Q 8.5 11 10.5 10.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
      <path d="M 21.5 9 Q 19.5 11 17.5 10.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
      {/* Bull Eyes */}
      <circle cx="12" cy="15.5" r="1.1" fill="#FFFFFF" />
      <circle cx="16" cy="15.5" r="1.1" fill="#FFFFFF" />
      {/* Queue fast-lane arrow */}
      <path d="M 11.5 19 L 14 17.5 L 16.5 19" stroke="#FEE2E2" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Cloudinary Cloud Symbol
 */
export function CloudinaryLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Cloudinary Blue Cloud Outline & Wash */}
      <path
        d="M 8.5 19 C 5.5 19 4 16.5 5 14 C 5.5 11.8 8 11.5 9.5 12 C 10.5 8.5 15.5 8 17.5 11 C 19.5 10.5 22.5 12 22.5 15 C 23.5 17.5 21.5 19 19.5 19 Z"
        fill="#3448C5"
        fillOpacity="0.85"
        stroke="#1E2B7B"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Marker Shading Lines */}
      <path d="M 9 16 Q 14 17.5 19 16" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
      <path d="M 12 11 Q 14 10 16 11" stroke="#93C5FD" strokeWidth="1.2" strokeLinecap="round" opacity="0.8" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard WebSockets Signal Beacon
 */
export function WebSocketsLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Center Transmitter Bulb */}
      <circle cx="14" cy="14" r="3.2" fill="#0284C7" stroke="#0369A1" strokeWidth="1.5" />
      {/* Inner Waves */}
      <path d="M 8.5 8.5 C 5.5 11.5 5.5 16.5 8.5 19.5" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 19.5 8.5 C 22.5 11.5 22.5 16.5 19.5 19.5" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
      {/* Outer Waves */}
      <path d="M 5.8 5.8 C 1.8 9.8 1.8 18.2 5.8 22.2" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M 22.2 5.8 C 26.2 9.8 26.2 18.2 22.2 22.2" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard State Machine Cycle
 */
export function StateMachineLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Cycle Ring with dashed marker stroke */}
      <circle cx="14" cy="14" r="9.5" stroke="#9333EA" strokeWidth="1.8" strokeDasharray="4 3" />
      {/* 4 State Nodes with distinct marker colors */}
      <circle cx="14" cy="4.5" r="2.5" fill="#9333EA" stroke="#6B21A8" strokeWidth="1.2" />
      <circle cx="23.5" cy="14" r="2.5" fill="#0284C7" stroke="#0369A1" strokeWidth="1.2" />
      <circle cx="14" cy="23.5" r="2.5" fill="#16A34A" stroke="#15803D" strokeWidth="1.2" />
      <circle cx="4.5" cy="14" r="2.5" fill="#EA580C" stroke="#C2410C" strokeWidth="1.2" />
      {/* Center Arrow Pointer */}
      <path d="M 14 10.5 L 16.5 14 L 11.5 14 Z" fill="#9333EA" stroke="#6B21A8" strokeWidth="1" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard pgvector Multi-Dimensional Vector Matrix
 */
export function VectorDbLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
    >
      {/* Wobbly Boundary Box */}
      <rect x="3.8" y="3.8" width="20.4" height="20.4" rx="3" fill="#0F172A" fillOpacity="0.85" stroke="#00F2FE" strokeWidth="1.8" />
      {/* Nodes */}
      <circle cx="8.5" cy="8.5" r="2" fill="#38BDF8" />
      <circle cx="19.5" cy="8.5" r="2" fill="#38BDF8" />
      <circle cx="8.5" cy="19.5" r="2" fill="#38BDF8" />
      <circle cx="19.5" cy="19.5" r="2" fill="#38BDF8" />
      {/* Center Vector Core */}
      <circle cx="14" cy="14" r="2.8" fill="#00F2FE" />
      {/* Sketched Vector Links */}
      <path d="M 8.5 8.5 L 14 14 M 19.5 8.5 L 14 14 M 8.5 19.5 L 14 14 M 19.5 19.5 L 14 14" stroke="#00F2FE" strokeWidth="1.2" strokeDasharray="3 2" />
    </svg>
  );
}

/**
 * Global Registry Resolver for Tech Symbols
 */
export const techLogoRegistry: Record<string, React.FC<TechLogoProps>> = {
  rabbitmq: RabbitMQLogo,
  postgres: PostgreSQLLogo,
  postgresql: PostgreSQLLogo,
  redis: RedisLogo,
  docker: DockerLogo,
  typescript: TypeScriptLogo,
  nodejs: NodeJsLogo,
  python: PythonLogo,
  s3: S3Logo,
  storage: S3Logo,
  prisma: PrismaLogo,
  gateway: GatewayLogo,
  client: GatewayLogo,
  mutex: MutexLockLogo,
  dlq: DlqLogo,
  circuitbreaker: CircuitBreakerLogo,
  circuit: CircuitBreakerLogo,
  bullmq: BullMQLogo,
  cloudinary: CloudinaryLogo,
  websockets: WebSocketsLogo,
  fsm: StateMachineLogo,
  vector: VectorDbLogo,
  pgvector: VectorDbLogo,
};

export function getTechLogo(symbolKey: string): React.FC<TechLogoProps> {
  const key = symbolKey.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const [regKey, Comp] of Object.entries(techLogoRegistry)) {
    if (key.includes(regKey) || regKey.includes(key)) {
      return Comp;
    }
  }
  return GatewayLogo;
}
