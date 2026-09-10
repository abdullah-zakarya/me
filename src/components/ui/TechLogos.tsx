import React from 'react';

export interface TechLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official RabbitMQ Orange Bunny SVG Emblem
 */
export function RabbitMQLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <path
        d="M20.5 13.5c0-1.8-1.2-3.3-2.8-3.8.3-.9.5-1.9.5-2.9 0-3.2-2.1-5.8-4.7-5.8-.9 0-1.7.3-2.4.9-.7-.6-1.5-.9-2.4-.9-2.6 0-4.7 2.6-4.7 5.8 0 1 .2 2 .5 2.9C2.9 10.2 1.7 11.7 1.7 13.5c0 2.2 1.8 4 4 4h.3c.7 2.3 2.8 4 5.3 4 2.5 0 4.6-1.7 5.3-4h.4c2.2 0 4-1.8 4-4z"
        fill="#FF6600"
      />
      {/* Ear highlights */}
      <ellipse cx="8.7" cy="6.8" rx="1.1" ry="2.8" fill="#FFFFFF" opacity="0.3" />
      <ellipse cx="13.3" cy="6.8" rx="1.1" ry="2.8" fill="#FFFFFF" opacity="0.3" />
      {/* Whiskers / Eyes */}
      <circle cx="8" cy="13.5" r="1.2" fill="#FFFFFF" />
      <circle cx="14" cy="13.5" r="1.2" fill="#FFFFFF" />
      <circle cx="8.3" cy="13.3" r="0.5" fill="#000000" />
      <circle cx="14.3" cy="13.3" r="0.5" fill="#000000" />
      <path d="M11 15.5l-1.5 1.5M11 15.5l1.5 1.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Official PostgreSQL Slonik Elephant Emblem
 */
export function PostgreSQLLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <path
        d="M12 2C6.48 2 2 6.48 2 12c0 2.66 1.04 5.08 2.75 6.87.12-.4.32-.78.6-1.12.82-1 2.05-1.63 3.42-1.72.1-.01.21-.01.32-.01.96 0 1.87.31 2.61.85.25.18.47.4.67.64.44-.55.77-1.18.96-1.88.29-1.07.24-2.22-.16-3.26-.41-1.07-1.19-1.94-2.2-2.47-.5-.26-1.05-.44-1.62-.51-.18-.02-.36-.04-.54-.04-.84 0-1.64.24-2.32.67-.35.22-.66.5-.91.82-.04-.37-.06-.75-.06-1.14 0-4.04 3.28-7.32 7.32-7.32 3.84 0 6.99 2.96 7.29 6.74.01.19.03.39.03.58 0 1.25-.32 2.43-.88 3.46-.38.7-.91 1.3-1.54 1.76-.63.46-1.37.76-2.16.88-.34.05-.69.08-1.04.08-.6 0-1.19-.08-1.74-.24-.2-.06-.4-.14-.59-.22-.18.25-.39.48-.63.67-.74.6-1.66.93-2.63.93-.19 0-.38-.01-.57-.04-.79-.11-1.53-.43-2.14-.92C6.9 20.88 9.32 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"
        fill="#336791"
      />
      {/* Slonik Eye */}
      <circle cx="15.5" cy="8.5" r="1" fill="#FFFFFF" />
      <circle cx="15.7" cy="8.5" r="0.4" fill="#1e293b" />
      {/* Trunk Arc */}
      <path
        d="M17.5 10.5c.8 1.2 1 2.7.5 4.1-.4 1.1-1.3 2-2.4 2.4"
        stroke="#478bb8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Official Redis 3D Red Layered Cube Emblem
 */
export function RedisLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      {/* Bottom Layer */}
      <path d="M12 21.5L3.5 17l8.5-4.5 8.5 4.5-8.5 4.5z" fill="#A81F17" />
      <path d="M3.5 17v-3l8.5 4.5v3L3.5 17z" fill="#78140E" />
      <path d="M20.5 17v-3l-8.5 4.5v3l8.5-4.5z" fill="#911912" />

      {/* Middle Layer */}
      <path d="M12 15.5L3.5 11 12 6.5l8.5 4.5-8.5 4.5z" fill="#DC382D" />
      <path d="M3.5 11v-2.5L12 13v2.5L3.5 11z" fill="#A81F17" />
      <path d="M20.5 11v-2.5L12 13v2.5l8.5-4.5z" fill="#C2271E" />

      {/* Top Diamond Stack Indicator */}
      <path d="M12 9.5L5.5 6 12 2.5 18.5 6 12 9.5z" fill="#FF4438" />
      <circle cx="12" cy="6" r="1.5" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
}

/**
 * Official Docker Whale with Container Grid
 */
export function DockerLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      {/* Containers */}
      <rect x="5" y="8" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="7.8" y="8" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="10.6" y="8" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="7.8" y="5.2" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="10.6" y="5.2" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="13.4" y="5.2" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      <rect x="13.4" y="8" width="2.2" height="2.2" rx="0.3" fill="#2496ED" />
      {/* Whale Body */}
      <path
        d="M22.5 12.2c-.3-.2-1.4-.4-2.5.3-.2-.8-.7-1.5-1.5-1.9-.3-.2-.7-.3-1.1-.3H2.5c-.3 1.2 0 3.2 1 4.5 1.5 1.9 3.8 2.7 6.8 2.7 5.5 0 9.8-2.6 11.2-4.8.4-.2.8-.3 1-.5z"
        fill="#2496ED"
      />
      {/* Whale Eye */}
      <circle cx="17.5" cy="13" r="0.6" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * Official TypeScript Blue Shield / Badge
 */
export function TypeScriptLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M12.8 13.8c.4.8 1 1.3 1.9 1.3.8 0 1.3-.4 1.3-1 0-.6-.4-.9-1.5-1.4-1.4-.6-2.4-1.3-2.4-2.7 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.5 2.7 1.5l-1.4.9c-.3-.6-.7-.9-1.3-.9-.6 0-1 .4-1 1 0 .5.4.8 1.4 1.3 1.6.7 2.5 1.4 2.5 2.8 0 1.6-1.3 2.6-3 2.6-1.7 0-2.8-.8-3.4-2l1.4-.9zM4.5 9h6.4v1.8H8.8v7.2H6.9v-7.2H4.5V9z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official Node.js Green Hexagon Logo
 */
export function NodeJsLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <path
        d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2z"
        fill="#5FA04E"
      />
      {/* Stylized Node 'N' */}
      <path
        d="M12 6.5l5.5 3.2v6.4l-3-1.7v-3.8L12 9.2l-2.5 1.4v3.8l-3 1.7V9.7L12 6.5z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

/**
 * Official Python Blue & Yellow Intertwined Serpents
 */
export function PythonLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      {/* Top Blue Snake */}
      <path
        d="M11.9 2C8.8 2 9 3.3 9 3.3v2.8h3v.9H4.8s-2.8-.3-2.8 4.1c0 4.4 2.4 4.2 2.4 4.2h1.4v-2c0-2.3 2-2.3 2-2.3h4.8c1.9 0 1.9-1.8 1.9-1.8V5c0-1.8-2.6-3-2.6-3zm-1.8 1.7c.5 0 .9.4.9.9s-.4.9-.9.9-.9-.4-.9-.9.4-.9.9-.9z"
        fill="#3776AB"
      />
      {/* Bottom Yellow Snake */}
      <path
        d="M12.1 22c3.1 0 2.9-1.3 2.9-1.3v-2.8h-3v-.9h7.2s2.8.3 2.8-4.1c0-4.4-2.4-4.2-2.4-4.2h-1.4v2c0 2.3-2 2.3-2 2.3h-4.8c-1.9 0-1.9 1.8-1.9 1.8V19c0 1.8 2.6 3 2.6 3zm1.8-1.7c-.5 0-.9-.4-.9-.9s.4-.9.9-.9.9.4.9.9-.4.9-.9.9z"
        fill="#FFD43B"
      />
    </svg>
  );
}

/**
 * Official AWS S3 Storage Bucket Emblem
 */
export function S3Logo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      {/* Storage Bucket Top Rim */}
      <ellipse cx="12" cy="6" rx="9" ry="3.5" fill="#E25444" />
      <ellipse cx="12" cy="6" rx="7" ry="2.3" fill="#BA3224" />
      {/* Bucket Body */}
      <path
        d="M3 6v9c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5V6"
        stroke="#E25444"
        strokeWidth="2"
        fill="#E25444"
        fillOpacity="0.25"
      />
      {/* Reinforcement Ribs */}
      <path d="M3 11c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke="#E25444" strokeWidth="1.5" />
      <path d="M3 15c0 1.9 4 3.5 9 3.5s9-1.6 9-3.5" stroke="#E25444" strokeWidth="1.5" />
      {/* Encryption Keyhole Badge */}
      <circle cx="12" cy="13.5" r="1.5" fill="#FFFFFF" />
      <path d="M12 15v2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Official Prisma ORM Geometric Prism Logo
 */
export function PrismaLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <path
        d="M4.5 19.5L12 3l7.5 16.5-6.5 1.5-8.5-1.5z"
        stroke="#00F2FE"
        strokeWidth="1.5"
        fill="#0D1F2D"
      />
      <path d="M12 3v18" stroke="#00F2FE" strokeWidth="1.2" />
      <path d="M12 3l-4 17" stroke="#38BDF8" strokeWidth="1" strokeDasharray="2 2" />
    </svg>
  );
}

/**
 * Gateway / Ingress Radar Globe
 */
export function GatewayLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <circle cx="12" cy="12" r="9" stroke="#00F2FE" strokeWidth="1.8" />
      <ellipse cx="12" cy="12" rx="4" ry="9" stroke="#00F2FE" strokeWidth="1.2" />
      <line x1="3" y1="12" x2="21" y2="12" stroke="#00F2FE" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="2.5" fill="#00F2FE" />
    </svg>
  );
}

/**
 * High-Security Distributed Mutex Padlock
 */
export function MutexLockLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <rect x="4" y="10" width="16" height="12" rx="3" fill="#06090E" stroke="#F59E0B" strokeWidth="1.8" />
      <path
        d="M8 10V6.5a4 4 0 018 0V10"
        stroke="#F59E0B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="15" r="1.8" fill="#F59E0B" />
      <line x1="12" y1="16.8" x2="12" y2="19" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Dead-Letter Queue (DLQ) Hazard Vessel
 */
export function DlqLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <path
        d="M12 2L2 20h20L12 2z"
        fill="#3F1218"
        stroke="#F43F5E"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line x1="12" y1="9" x2="12" y2="14" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * WebSockets Signal Beacon
 */
export function WebSocketsLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <circle cx="12" cy="12" r="2.5" fill="#38BDF8" />
      <path d="M7 7a7 7 0 0110 0M5 5a10 10 0 0114 0" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 17a7 7 0 01-10 0M19 19a10 10 0 01-14 0" stroke="#38BDF8" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * 8-Stage Polymorphic State Machine Cycle
 */
export function StateMachineLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <circle cx="12" cy="12" r="8" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="3 3" />
      <circle cx="12" cy="4" r="2" fill="#A855F7" />
      <circle cx="20" cy="12" r="2" fill="#00F2FE" />
      <circle cx="12" cy="20" r="2" fill="#22C55E" />
      <circle cx="4" cy="12" r="2" fill="#F59E0B" />
      <path d="M12 9l2 3h-4l2-3z" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * pgvector Multidimensional Dense Vector Lattice
 */
export function VectorDbLogo({ className = 'w-8 h-8', size }: TechLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      width={size}
      height={size}
    >
      <rect x="3" y="3" width="18" height="18" rx="2" fill="#0B132B" stroke="#00F2FE" strokeWidth="1.5" />
      <circle cx="7" cy="7" r="1.5" fill="#38BDF8" />
      <circle cx="17" cy="7" r="1.5" fill="#38BDF8" />
      <circle cx="7" cy="17" r="1.5" fill="#38BDF8" />
      <circle cx="17" cy="17" r="1.5" fill="#38BDF8" />
      <circle cx="12" cy="12" r="2.5" fill="#00F2FE" />
      <line x1="7" y1="7" x2="12" y2="12" stroke="#00F2FE" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="17" y1="7" x2="12" y2="12" stroke="#00F2FE" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="7" y1="17" x2="12" y2="12" stroke="#00F2FE" strokeWidth="1" strokeDasharray="2 2" />
      <line x1="17" y1="17" x2="12" y2="12" stroke="#00F2FE" strokeWidth="1" strokeDasharray="2 2" />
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
