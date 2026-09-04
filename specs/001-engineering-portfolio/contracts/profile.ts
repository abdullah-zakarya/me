/**
 * Contract: Profile Telemetry & Contact Coordinates
 * Target: src/components/Header.astro, src/components/Hero.astro, src/components/ContactFooter.astro
 */

export interface ContactLink {
  readonly id: 'phone' | 'email' | 'github' | 'linkedin' | 'leetcode';
  readonly label: string;
  readonly value: string;
  readonly href: string;
  readonly external: boolean;
  readonly iconName: string;
}

export interface SystemTelemetry {
  readonly status: 'OPERATIONAL' | 'DEGRADED';
  readonly uptime: string;
  readonly region: string;
  readonly architectureFocus: string;
  readonly primaryStack: readonly string[];
}

export interface EngineerProfileData {
  readonly fullName: string;
  readonly roleTitle: string;
  readonly location: string;
  readonly remoteReady: boolean;
  readonly bioSummary: string;
  readonly cvDownloadUrl: string;
  readonly cvFilename: string;
  readonly telemetry: SystemTelemetry;
  readonly contactLinks: readonly ContactLink[];
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  readonly isPrimaryAction?: boolean;
}
