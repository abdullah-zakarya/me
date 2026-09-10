import React from 'react';

export interface WhiteboardIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  size?: number | string;
}

/**
 * Hand-Drawn Whiteboard CPU Processor Chip
 * Features wobbly outer die, imperfect pin leads, and marker scribble silicon core
 */
export function HandCpu({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Hand-sketched Silicon Die with imperfect marker fill */}
      <path
        d="M 5.8 4.2 C 11.2 3.8, 16.8 4.3, 19.3 4.8 C 19.8 10.2, 19.4 15.6, 19.1 19.2 C 14.1 19.6, 8.2 19.2, 4.9 18.8 C 4.6 13.8, 5.1 8.8, 5.8 4.2 Z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      {/* Hand-drawn Core Quad */}
      <path
        d="M 8.8 8.4 C 11.5 8.1, 13.8 8.6, 15.2 8.9 C 15.4 11.8, 15.1 13.8, 14.8 15.1 C 12.2 15.4, 9.8 15.1, 8.6 14.8 C 8.4 12.6, 8.6 10.2, 8.8 8.4 Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      {/* Marker Scribble Diagonal in Core */}
      <path d="M 9.5 9.8 Q 12 11.8 14.2 13.8" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
      <path d="M 14.2 10.2 Q 11.8 12.2 9.8 14.4" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
      {/* Top Pins with Hand Overshoots */}
      <path d="M 8.2 4.2 L 7.9 1.6 M 12 3.9 L 12.2 1.4 M 15.8 4.4 L 16.1 1.7" />
      {/* Bottom Pins */}
      <path d="M 8.4 19 L 8.1 22.3 M 12.2 19.3 L 11.9 22.5 M 16 19.1 L 16.3 22.4" />
      {/* Left Pins */}
      <path d="M 5.2 8.1 L 1.8 8.3 M 4.8 12 L 1.5 11.8 M 5.1 15.9 L 1.9 16.2" />
      {/* Right Pins */}
      <path d="M 19.2 8.3 L 22.4 8 M 19.3 12.1 L 22.6 12.3 M 19 15.8 L 22.2 15.6" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Database Cylinder
 * Imperfect stacked storage rings with marker shading
 */
export function HandDatabase({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Top Ellipse */}
      <path
        d="M 4 6.2 C 4 3.9, 12 3.2, 20 6 C 20 8.2, 12 9.2, 4 6.2 Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
      {/* Top Ring Body */}
      <path d="M 4.1 6.5 Q 3.8 10 4 12 C 4 14.2, 12 15.2, 20 12 Q 20.2 9.5 20 6.5" />
      {/* Middle Marker Shadow */}
      <path d="M 6.5 9.5 Q 12 11.5 17.5 9.8" stroke="currentColor" strokeWidth="1.2" opacity="0.4" strokeDasharray="3 3" />
      {/* Bottom Ring Body */}
      <path
        d="M 4 12 Q 3.9 15.5 4.2 17.8 C 4.5 20.2, 12.5 21.2, 19.8 18 C 20.1 15.8, 20 13.8, 20 12"
        fill="currentColor"
        fillOpacity="0.15"
      />
      {/* Bottom Marker Scribble Fill */}
      <path d="M 7 15.5 Q 12 17.5 17 15.8" stroke="currentColor" strokeWidth="1.4" opacity="0.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Graduation Cap
 * Academic rigor / domain foundations
 */
export function HandGraduationCap({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Cap Diamond with uneven marker wash */}
      <path
        d="M 12 3.5 L 22.2 8.4 L 12 13.2 L 1.8 8.4 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Skullcap Underneath */}
      <path d="M 5.8 10.5 Q 5.5 16.5 12 18.5 Q 18.5 16.5 18.2 10.5" />
      {/* Tassel String & Hanging Pom doodle */}
      <path d="M 22 8.5 Q 21.5 13 21 16.5" />
      <circle cx="21" cy="18" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Hand-Drawn Whiteboard Checkmark in Sketch Circle
 */
export function HandCheckCircle({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Circle with slight overshoot */}
      <path
        d="M 12 3.2 C 17.2 2.8, 21.5 7.1, 21.2 12.4 C 20.8 17.8, 16.5 21.6, 11.5 21.2 C 6.2 20.8, 2.5 16.5, 2.9 11.2 C 3.3 5.9, 7.8 2.6, 13.2 2.9"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Bold Marker Check Stroke */}
      <path d="M 7.5 12.2 Q 9.8 14.5 11.2 16.8 Q 14.2 10.5 17.5 7.2" strokeWidth="2.6" />
    </svg>
  );
}

/**
 * Hand-Drawn Security Shield with Check
 */
export function HandShieldCheck({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Shield Outer with marker wash */}
      <path
        d="M 12 2.8 C 15.5 3.5, 19 2.9, 20.2 4.2 C 20.5 10.8, 18.2 17.2, 12 21.8 C 5.8 17.2, 3.5 10.8, 3.8 4.2 C 5 2.9, 8.5 3.5, 12 2.8 Z"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Sketched Checkmark */}
      <path d="M 8.5 11.8 Q 10.5 13.8 11.5 15.2 Q 13.5 11 16.2 8.5" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Hand-Drawn Padlock (Distributed Mutex)
 */
export function HandLock({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Shackle Loop */}
      <path d="M 7.8 10.5 Q 7.2 4.2 12 4.2 Q 16.8 4.2 16.2 10.5" />
      {/* Hand-drawn Lock Body with marker fill */}
      <path
        d="M 5 10.8 C 10.2 10.3, 15.2 10.4, 19.2 10.9 C 19.5 14.5, 19.3 18.5, 18.9 21.2 C 14.2 21.6, 9.2 21.4, 4.8 20.9 C 4.5 17.5, 4.6 13.8, 5 10.8 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Keyhole Doodle */}
      <circle cx="12" cy="14.8" r="1.5" fill="currentColor" />
      <path d="M 12 16.3 L 12 18.5" strokeWidth="2" />
    </svg>
  );
}

/**
 * Hand-Drawn Lightning Bolt (Pulse / Concurrency / Zap)
 */
export function HandZap({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Dynamic Hand-Drawn Bolt with uneven dry-erase fill */}
      <path
        d="M 13.2 2.5 L 4.8 12.8 L 11.5 13.2 L 9.8 21.8 L 19.2 10.5 L 12.8 10.2 Z"
        fill="currentColor"
        fillOpacity="0.28"
      />
      {/* Inner scribble line */}
      <path d="M 10.8 7.5 L 8.5 12.2 L 13.5 12.5 L 12 17.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
    </svg>
  );
}

/**
 * Hand-Drawn Layers (Blueprints / Stacks)
 */
export function HandLayers({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Top Diamond Sheet */}
      <path
        d="M 12 2.8 L 21.5 7.2 L 12 11.8 L 2.5 7.2 Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      {/* Middle Layer */}
      <path d="M 3 11.5 L 12 16 L 21 11.5" />
      {/* Bottom Layer */}
      <path d="M 3 16 L 12 20.8 L 21 16" />
    </svg>
  );
}

/**
 * Hand-Drawn Network Topology
 */
export function HandNetwork({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Top Node */}
      <circle cx="12" cy="5" r="2.8" fill="currentColor" fillOpacity="0.25" />
      {/* Bottom Left Node */}
      <circle cx="5" cy="18" r="2.8" fill="currentColor" fillOpacity="0.25" />
      {/* Bottom Right Node */}
      <circle cx="19" cy="18" r="2.8" fill="currentColor" fillOpacity="0.25" />
      {/* Center Bus Connector */}
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      {/* Sketched Connection Links */}
      <path d="M 12 7.8 L 12 10.5 M 12 13.5 L 12 18 M 12 12 L 6.8 16.5 M 12 12 L 17.2 16.5" />
      <path d="M 7.8 18 L 16.2 18" strokeDasharray="3 2" />
    </svg>
  );
}

/**
 * Hand-Drawn Sparkles / Magic Stars
 */
export function HandSparkles({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Big 4-point Star */}
      <path
        d="M 11.8 2.2 C 12.1 6.5, 13.5 8, 17.8 8.2 C 13.5 8.5, 12.1 10, 11.8 14.2 C 11.5 10, 10.1 8.5, 5.8 8.2 C 10.1 8, 11.5 6.5, 11.8 2.2 Z"
        fill="currentColor"
        fillOpacity="0.25"
      />
      {/* Small Star Top-Right */}
      <path
        d="M 19 13.5 C 19.2 15.2, 19.8 15.8, 21.5 16 C 19.8 16.2, 19.2 16.8, 19 18.5 C 18.8 16.8, 18.2 16.2, 16.5 16 C 18.2 15.8, 18.8 15.2, 19 13.5 Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      {/* Tiny Doodle Star Bottom-Left */}
      <path d="M 5 18 L 5 21 M 3.5 19.5 L 6.5 19.5" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Hand-Drawn Terminal Console Prompt `>_`
 */
export function HandTerminal({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Window Box */}
      <path
        d="M 3.8 4.2 C 9.2 3.8, 15.2 4.1, 20.2 4.5 C 20.6 9.5, 20.4 14.5, 20.1 19.5 C 14.8 19.8, 9.5 19.6, 3.8 19.2 C 3.5 14.2, 3.4 9.2, 3.8 4.2 Z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      {/* Prompt Arrow `>` */}
      <path d="M 7.5 9.2 L 10.8 12 L 7.5 14.8" strokeWidth="2.4" />
      {/* Cursor `_` */}
      <path d="M 13.5 15.2 L 17 15.2" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Hand-Drawn Activity / Heartbeat Wave
 */
export function HandActivity({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 2.5 12.2 L 6.2 12.2 L 9.2 4.5 L 13.5 19.5 L 16.8 9.8 L 18.8 12.2 L 21.8 12.2" />
    </svg>
  );
}

/**
 * Hand-Drawn Copy (Two Overlapping Sheets)
 */
export function HandCopy({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Back Paper */}
      <path d="M 8.2 4.5 C 12.2 4.2, 16.2 4.3, 19.2 4.8 C 19.5 8.8, 19.4 12.8, 19.1 16.8" />
      {/* Front Paper with marker wash */}
      <path
        d="M 4.5 8.2 C 9.5 7.8, 12.8 7.9, 15.8 8.4 C 16.2 12.5, 16.1 16.5, 15.8 20.2 C 11.8 20.6, 7.8 20.4, 4.5 19.9 C 4.2 16 4.3 12 4.5 8.2 Z"
        fill="currentColor"
        fillOpacity="0.18"
      />
      {/* Little scribbles on front page */}
      <path d="M 7.5 12 Q 10 11.8 12.8 12" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
      <path d="M 7.5 15.5 Q 9.8 15.3 11.8 15.5" stroke="currentColor" strokeWidth="1.3" opacity="0.6" />
    </svg>
  );
}

/**
 * Hand-Drawn Download (Marker Arrow into Tray)
 */
export function HandDownload({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Arrow Shaft & Head */}
      <path d="M 12 3.5 L 12 15.2" strokeWidth="2.4" />
      <path d="M 7.5 11 L 12 15.5 L 16.5 11" strokeWidth="2.4" />
      {/* Paper Tray with slight marker fill */}
      <path
        d="M 4.2 15.5 L 4.5 19.5 Q 12 20.8 19.5 19.5 L 19.8 15.5"
        fill="currentColor"
        fillOpacity="0.1"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Marker Arrow Right `➔`
 */
export function HandArrowRight({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 4.2 12 Q 11.5 11.6 19.2 12" />
      <path d="M 14.5 6.8 L 19.8 12 L 14.8 17.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Marker Arrow Left
 */
export function HandArrowLeft({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 19.8 12 Q 12.5 12.4 4.8 12" />
      <path d="M 9.5 6.8 L 4.2 12 L 9.2 17.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Marker Arrow Up
 */
export function HandArrowUp({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 12 19.8 Q 12.4 12.5 12 4.8" />
      <path d="M 6.8 9.5 L 12 4.2 L 17.5 9.2" />
    </svg>
  );
}

/**
 * Hand-Drawn Marker Diagonal Arrow Up-Right
 */
export function HandArrowUpRight({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 6.5 17.5 Q 12 12 17.5 6.5" />
      <path d="M 9.5 6.2 L 17.8 6.5 L 17.5 14.8" />
    </svg>
  );
}

/**
 * Hand-Drawn External Link
 */
export function HandExternalLink({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Box with open top-right corner */}
      <path d="M 12.5 5.5 L 5.5 5.5 C 4.5 5.5, 4.5 6.5, 4.5 7.5 L 4.5 18.5 C 4.5 19.5, 5.5 19.5, 6.5 19.5 L 17.5 19.5 C 18.5 19.5, 18.5 18.5, 18.5 17.5 L 18.5 11.5" />
      {/* Leaping Arrow */}
      <path d="M 13.5 4.5 L 19.5 4.5 L 19.5 10.5" strokeWidth="2.2" />
      <path d="M 10.5 13.5 L 19.2 4.8" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Hand-Drawn Mail Envelope
 */
export function HandMail({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Envelope Outline with marker wash */}
      <path
        d="M 3.8 5.8 C 9.2 5.4, 15.2 5.5, 20.2 6 C 20.5 10.5, 20.4 14.5, 20.1 18.5 C 14.8 18.8, 9.5 18.7, 3.8 18.2 C 3.5 13.8, 3.5 9.8, 3.8 5.8 Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      {/* V Fold line */}
      <path d="M 4.2 6.5 L 12 13 L 19.8 6.5" strokeWidth="2.1" />
    </svg>
  );
}

/**
 * Hand-Drawn Phone Handset
 */
export function HandPhone({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 6.5 4.5 C 7.2 3.8, 8.5 4.2, 9.2 5.2 L 10.8 7.5 C 11.4 8.4, 11 9.5, 10.2 10.2 L 9.2 11.2 C 10.5 13.5, 12.5 15.5, 14.8 16.8 L 15.8 15.8 C 16.5 15, 17.6 14.6, 18.5 15.2 L 20.8 16.8 C 21.8 17.5, 22.2 18.8, 21.5 19.5 C 19.5 21.8, 16.5 21.5, 12.5 19.2 C 8.5 16.8, 5.2 13.5, 4.2 9.5 C 3.8 6.5, 5.5 5.2, 6.5 4.5 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Sound Volume High
 */
export function HandVolume2({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Speaker Body with marker fill */}
      <path
        d="M 4 9.5 L 7.5 9.5 L 12.5 5.5 L 12.5 18.5 L 7.5 14.5 L 4 14.5 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Small wave */}
      <path d="M 16 9 Q 17.5 12 16 15" strokeWidth="2.2" />
      {/* Big wave */}
      <path d="M 19 6.5 Q 21.8 12 19 17.5" strokeWidth="2.2" />
    </svg>
  );
}

/**
 * Hand-Drawn Sound Volume Mute
 */
export function HandVolumeX({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 4 9.5 L 7.5 9.5 L 12.5 5.5 L 12.5 18.5 L 7.5 14.5 L 4 14.5 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      {/* Marker Cross X */}
      <path d="M 16.5 10 L 21.5 15 M 21.5 10 L 16.5 15" strokeWidth="2.4" />
    </svg>
  );
}

/**
 * Hand-Drawn Hamburger Menu (Three Wavy Marker Strokes)
 */
export function HandMenu({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 4 6.5 Q 12 5.5 20 6.8" />
      <path d="M 4.5 12 Q 12 13 19.5 11.8" />
      <path d="M 4 17.5 Q 12 16.5 20 17.2" />
    </svg>
  );
}

/**
 * Hand-Drawn File / Document Note with Scribble Text
 */
export function HandFileText({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Paper Outline with folded dog-ear */}
      <path
        d="M 4.8 4.2 L 14.5 4 C 15 4, 19.2 8, 19.2 8.8 L 19.2 19.8 C 14.8 20.2, 9.5 19.9, 4.8 19.5 Z"
        fill="currentColor"
        fillOpacity="0.15"
      />
      <path d="M 14 4 L 14 9 L 19 9" />
      {/* Scribbled text lines */}
      <path d="M 8 12 Q 11 11.5 15.5 12" strokeWidth="1.6" opacity="0.7" />
      <path d="M 8 15.5 Q 11 15.8 13.5 15.5" strokeWidth="1.6" opacity="0.7" />
    </svg>
  );
}

/**
 * Hand-Drawn Alert Circle (Warning with exclamation point)
 */
export function HandAlertCircle({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Circle */}
      <circle cx="12" cy="12" r="9" fill="currentColor" fillOpacity="0.15" />
      {/* Exclamation Marker stroke */}
      <path d="M 12 7.5 L 12 13" strokeWidth="2.6" />
      <circle cx="12" cy="16.5" r="1.3" fill="currentColor" />
    </svg>
  );
}

/**
 * Hand-Drawn Media Play Button
 */
export function HandPlay({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 6.5 4.8 L 19.2 12 L 6.5 19.2 Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Stop / Pause Square
 */
export function HandSquare({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <rect x="5.5" y="5.5" width="13" height="13" rx="2" fill="currentColor" fillOpacity="0.3" />
    </svg>
  );
}

/**
 * Hand-Drawn Chevron Right
 */
export function HandChevronRight({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 9.5 5.5 L 15.8 12 L 9.5 18.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Chevron Left
 */
export function HandChevronLeft({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 14.5 5.5 L 8.2 12 L 14.5 18.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Paper Airplane / Dispatch Send
 */
export function HandSend({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 21.8 2.2 L 2.5 10.5 L 11.2 12.8 L 13.5 21.5 Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <path d="M 11.2 12.8 L 21.8 2.2" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Hand-Drawn Funnel / Filter
 */
export function HandFilter({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 3.5 4.5 L 20.5 4.5 L 14 12.5 L 14 18.5 L 10 20.5 L 10 12.5 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
    </svg>
  );
}

/**
 * Hand-Drawn Rotate / Re-run Loop
 */
export function HandRotateCcw({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 3.8 8.5 L 3.5 3.8 M 3.8 8.5 L 8.5 8.5" />
      <path d="M 3.8 8.5 C 5.5 5 9.5 2.8 14 3.5 C 18.5 4.2 21.5 8.5 21 13 C 20.5 17.5 16.5 21 12 21 C 8.5 21 5.5 19 4.2 16" />
    </svg>
  );
}

/**
 * Hand-Drawn Close X Mark
 */
export function HandClose({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 5.5 5.5 L 18.5 18.5" />
      <path d="M 18.5 5.5 L 5.5 18.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Return Key / Enter Arrow
 */
export function HandReturn({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 19.5 6 L 19.5 13 C 19.5 14.5, 18.5 15.5, 17 15.5 L 5.5 15.5" />
      <path d="M 9.5 11.5 L 4.8 15.5 L 9.5 19.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Marker Pencil / Edit
 */
export function HandEdit({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M 16.5 3.5 L 20.5 7.5 L 8.5 19.5 L 3.8 20.2 L 4.5 15.5 Z"
        fill="currentColor"
        fillOpacity="0.2"
      />
      <path d="M 14.5 5.5 L 18.5 9.5" />
    </svg>
  );
}

/**
 * Hand-Drawn Code Brackets `< / >`
 */
export function HandCode({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M 7.5 8 L 3.5 12 L 7.5 16" />
      <path d="M 16.5 8 L 20.5 12 L 16.5 16" />
      <path d="M 14.5 4.5 L 9.5 19.5" strokeWidth="1.8" />
    </svg>
  );
}

/**
 * Hand-Drawn Map Pin
 */
export function HandMapPin({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Wobbly Pin Head with marker wash */}
      <path
        d="M 12 2.8 C 7.8 2.5, 4.5 5.8, 4.8 10 C 5.1 14.5, 12 21.8, 12 21.8 C 12 21.8, 18.9 14.5, 19.2 10 C 19.5 5.8, 16.2 2.5, 12 2.8 Z"
        fill="currentColor"
        fillOpacity="0.22"
      />
      {/* Inner Dot */}
      <circle cx="12" cy="9.5" r="2.2" fill="currentColor" />
    </svg>
  );
}

/**
 * Hand-Drawn GitHub Octocat Doodle
 */
export function HandGithub({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path
        d="M12 2.2C6.6 2.2 2.2 6.6 2.2 12c0 4.3 2.8 8 6.7 9.3.5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1 0.8-.2 1.7-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.7.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.8v2.7c0 .3.2.6.7.5 3.9-1.3 6.7-5 6.7-9.3 0-5.4-4.4-9.8-9.8-9.8z"
        fillOpacity="0.85"
      />
    </svg>
  );
}

/**
 * Hand-Drawn LinkedIn "in" Doodle
 */
export function HandLinkedin({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

/**
 * Hand-Drawn LeetCode Algorithm Benchmark Doodle
 */
export function HandLeetcode({ className = 'w-5 h-5', size, ...props }: WhiteboardIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon-sketch ${className}`}
      width={size}
      height={size}
      {...props}
    >
      {/* Orange/Pink bracket bend doodle */}
      <path d="M 16.5 4.5 Q 7.5 4.2 5.5 12 Q 7.5 19.8 16.5 19.5" />
      {/* Algorithm horizontal step divider */}
      <path d="M 9.5 12 L 18.5 12" strokeWidth="2.5" />
    </svg>
  );
}
