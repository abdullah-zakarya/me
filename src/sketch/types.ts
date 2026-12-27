export type Pt = [number, number];

/** A mark drawn on the front of a figure, in the figure's own x (right) and y (up) units. */
export interface Decal {
  k: 'poly' | 'line' | 'curve' | 'circ' | 'text';
  p?: Pt[];
  c?: Pt;
  r?: number;
  fill?: string;
  stroke?: string | null;
  w?: number;
  close?: boolean;
  /** text size and content */
  s?: number;
  t?: string;
  col?: string;
}

/** A shape cut from a sheet and given thickness. The outline runs counter-clockwise. */
export interface Prism {
  o: Pt[];
  d: number;
  ox?: number;
  oz?: number;
  color: string | null;
  decals?: Decal[];
}

/** A thing on the board: either a set of prisms or a drum (cylinder). */
export interface Fig {
  type?: 'fig' | 'cyl';
  w?: number;
  d?: number;
  h: number;
  r?: number;
  color?: string;
  fig?: Prism[];
  decals?: Decal[];
}

export interface SceneNode extends Fig {
  id: string;
  x: number;
  z: number;
  label: string;
  sub?: string;
  skills?: string[];
  i: number;
}

export interface SceneEdge {
  from: string;
  to: string;
  bend?: number;
  i: number;
}

export interface Theme {
  dark: boolean;
  board: string;
  ink: string;
  inkSoft: string;
  blue: string;
  red: string;
  green: string;
  slip: string;
  slipInk: string;
  fills: Record<string, [string, string]>;
  raw: (name: string) => string;
}

/** What a drawing file describes. It is plain data, so it can be sent to the browser as JSON. */
export interface DrawingNode {
  id: string;
  fig: string;
  args?: (string | number)[];
  label: string;
  sub?: string;
  skills: string[];
  /** position on the ground on a wide screen, and on a phone */
  wide: Pt;
  narrow: Pt;
}

export interface DrawingStep {
  /** the node that gets the red ring */
  at: string;
  /** edges an envelope travels along, in order, by index */
  move: number[];
  say: string;
}

export interface Drawing {
  id: string;
  project: string;
  /** a short line above the title, such as the state of the work */
  kicker?: string;
  title: string;
  intro: string;
  nodes: DrawingNode[];
  edges: { from: string; to: string; bend?: number }[];
  steps: DrawingStep[];
  notes: { big: string; text: string }[];
}
