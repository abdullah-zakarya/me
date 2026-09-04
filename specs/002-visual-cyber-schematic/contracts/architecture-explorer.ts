/**
 * Contract: ArchitectureExplorer Component Interface
 * Location: specs/002-visual-cyber-schematic/contracts/architecture-explorer.ts
 */

export interface ArchitectureNodeProps {
  id: string;
  label: string;
  sublabel: string;
  iconName: string;
  type: 'gateway' | 'queue' | 'worker' | 'database' | 'cache' | 'storage' | 'external';
  x: number; // 0-100 percentage
  y: number; // 0-100 percentage
  isActive: boolean;
  status: 'nominal' | 'active' | 'warning' | 'standby';
  onClick?: (id: string) => void;
}

export interface CircuitBusProps {
  id: string;
  from: { x: number; y: number };
  to: { x: number; y: number };
  protocol: string;
  label?: string;
  isActive: boolean;
  isAnimated: boolean;
}

export interface ArchitectureExplorerProps {
  blueprint: {
    projectId: string;
    title: string;
    overview: string;
    nodes: Omit<ArchitectureNodeProps, 'isActive'>[];
    buses: Array<{
      id: string;
      fromNodeId: string;
      toNodeId: string;
      protocol: string;
      label?: string;
    }>;
    stages: Array<{
      stepNumber: number;
      title: string;
      description: string;
      activeNodeIds: string[];
      activeBusIds: string[];
      telemetryCallout: {
        metric: string;
        value: string;
        status: 'optimal' | 'info' | 'warning';
      };
    }>;
  };
  className?: string;
}
