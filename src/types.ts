export interface KPICard {
  id: string;
  title: string;
  value: string | number;
  status: string;
  iconName: string;
  color: string;
}

export interface IntelligenceItem {
  id: string;
  title: string;
  score: number;
  status: "OPTIMAL" | "EXCELLENT" | "SECURE" | "COMPATIBLE";
  description: string;
  details: string[];
}

export interface ComparisonRow {
  feature: string;
  traditional: {
    status: string;
    description: string;
    isSafe: boolean;
  };
  astrateq: {
    status: string;
    description: string;
    isSafe: boolean;
  };
}

export interface ScorecardMetric {
  id: string;
  category: string;
  metricName: string;
  value: number;
  status: string;
  indicator: "optimal" | "warning" | "error";
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  tier: "Elite" | "Founding Exclusive" | "Direct Access";
  iconName: string;
}

export interface RoadmapStep {
  stage: string;
  status: "Completed" | "In Progress" | "Upcoming" | "Active";
  estimatedWindow: string;
  milestoneBadge: string;
  description: string;
}
