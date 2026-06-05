import { KPICard, IntelligenceItem, ComparisonRow, ScorecardMetric, BenefitItem, RoadmapStep } from "./types";

export const COMPANY_INFO = {
  name: "Astrateq Gadgets",
  tagline: "Drive Safer. Drive Smarter.",
  corePositioning: [
    "Privacy-First Vehicle Intelligence",
    "Canadian Engineered",
    "Zero Cloud Architecture",
    "Edge Computing Powered",
    "No Subscription Required"
  ],
  reportTitle: "ASTRATEQ DIAGNOSTIC COMPATIBILITY REPORT",
  reportSubtitle: "Vehicle Intelligence Assessment",
  edition: "Founding Access Edition",
  hostedUrl: "reports.astrateqgadgets.com/diagnostics"
};

export const KPI_CARDS: KPICard[] = [
  {
    id: "kpi-1",
    title: "Vehicle Infrastructure",
    value: "98%",
    status: "EXCELLENT",
    iconName: "ShieldCheck",
    color: "cyan"
  },
  {
    id: "kpi-2",
    title: "Power Architecture",
    value: "99%",
    status: "OPTIMAL",
    iconName: "Zap",
    color: "mint"
  },
  {
    id: "kpi-3",
    title: "Privacy Readiness",
    value: "100%",
    status: "SECURE",
    iconName: "EyeOff",
    color: "mint"
  },
  {
    id: "kpi-4",
    title: "Camera Compatibility",
    value: "96%",
    status: "HIGHLY COMPATIBLE",
    iconName: "Camera",
    color: "cyan"
  }
];

export const VEHICLE_INTELLIGENCE: IntelligenceItem[] = [
  {
    id: "vi-1",
    title: "OBD-II Telemetry",
    score: 98,
    status: "OPTIMAL",
    description: "High-speed real-time data channel extraction via passive pin monitoring. Seamless response timing for continuous stream processing without engine control unit (ECU) latency.",
    details: [
      "Baud Rate: 500 kbps (CAN-C)",
      "Sampling Latency: <1.2ms",
      "Signal Integrity: 99.98% clean",
      "DTC Scanning: Active full-bracket diagnostics"
    ]
  },
  {
    id: "vi-2",
    title: "Engine Analytics",
    score: 97,
    status: "EXCELLENT",
    description: "Multi-parameter state analysis analyzing micro-fluctuations in combustion, fuel trim profiles, and air-charge density. Edge processors model thermal efficiency in real time.",
    details: [
      "Cylinder Power Balancing: Optimized",
      "Fuel Trim Coherence: ±1.8% deviation",
      "Dynamic Compression Tracking: Live",
      "ECU Over-Provision Safeguards: Active"
    ]
  },
  {
    id: "vi-3",
    title: "Battery Monitoring",
    score: 99,
    status: "OPTIMAL",
    description: "Advanced cell impedance and state-of-health (SoH) diagnostics designed for Canadian seasonal extremes. Rigorous power drain assessments during dormant diagnostic intervals.",
    details: [
      "Quiescent Current: <0.15mA (Ultra-low)",
      "State of Charge Coherence: 100%",
      "Cranking Voltage Drop: 10.8V optimal reserve",
      "Extreme Thermal Tolerance: Verified to -40°C"
    ]
  },
  {
    id: "vi-4",
    title: "CAN-Bus Communication",
    score: 98,
    status: "SECURE",
    description: "Full network packet monitoring utilizing passive listening modes. Zero interference with active safety mechanisms, drive-by-wire controls, or safety signal routines.",
    details: [
      "Collision Prevention Filters: Hardware-enforced",
      "Packet Overhead: 0.00% write-injection",
      "CAN-FD Support: Verified dynamic length",
      "Passive Loop Security: Optical-analog isolation"
    ]
  },
  {
    id: "vi-5",
    title: "Powertrain Insights",
    score: 96,
    status: "COMPATIBLE",
    description: "Translational torque and load-demand diagnostics. Analyzes speed adjustments and transmission transfer cases, establishing pre-fault patterns before dashboard warnings trigger.",
    details: [
      "Torque Request Coupling: Accurate track feedback",
      "Slip Differential Analysis: Edge-computed",
      "Gear Shift Profile Sync: Seamless integration",
      "Regenerative Braking Handshake: Validated"
    ]
  }
];

export const PRIVACY_COMPARISON: ComparisonRow[] = [
  {
    feature: "Cloud Uploads",
    traditional: {
      status: "Continuous",
      description: "Constantly streams location coordinates, cabin audio cues, and physical speed profiles to centralized company databases.",
      isSafe: false
    },
    astrateq: {
      status: "Zero Transmissions",
      description: "100% local computation. No diagnostic metrics or raw data packets ever leave the physical borders of your private vehicle infrastructure.",
      isSafe: true
    }
  },
  {
    feature: "Third-Party Storage",
    traditional: {
      status: "Unrestricted",
      description: "Stored in dynamic remote public clouds prone to metadata profiling, data breaches, and ad-targeting exchanges.",
      isSafe: false
    },
    astrateq: {
      status: "Physical Encrypt",
      description: "Hardware encrypted directly inside the Astrateq module using bank-grade AES-256 protocols on integrated storage.",
      isSafe: true
    }
  },
  {
    feature: "Subscription Dependency",
    traditional: {
      status: "Mandatory ($15-$30/mo)",
      description: "Features are permanently locked behind digital recurring paywalls, disabling analytics if subscriptions expire.",
      isSafe: false
    },
    astrateq: {
      status: "No Subscription",
      description: "One-time hardware purchase. All present and future vehicle processing pipelines remain unconditionally active and free.",
      isSafe: true
    }
  },
  {
    feature: "Local Processing",
    traditional: {
      status: "Unused/Cloud-Relying",
      description: "In-car systems function merely as passive telemetry collectors, relying on remote cloud clusters to run analysis.",
      isSafe: false
    },
    astrateq: {
      status: "True Edge Compute",
      description: "Dual-core neural processing hardware compiles complex engine and cabin analytics in real time straight inside the dashcam and OBD.",
      isSafe: true
    }
  },
  {
    feature: "Local Storage",
    traditional: {
      status: "Temporary Cache Only",
      description: "Only caches limited packets locally during network outages, wiping them once cloud connectivity resumes.",
      isSafe: false
    },
    astrateq: {
      status: "Immutable Host Key",
      description: "Equipped with expansion-ready locked solid-state cache storage under complete physical control of the raw driver.",
      isSafe: true
    }
  },
  {
    feature: "Driver Ownership",
    traditional: {
      status: "Zero Claim",
      description: "EULA terms grant manufacturers permanent rights to leverage, sell, or disclose your driving routines.",
      isSafe: false
    },
    astrateq: {
      status: "Sovereign Ownership",
      description: "You hold the physical cryptographic key. Your data belongs exclusively to you and cannot be accessed without physical pairing.",
      isSafe: true
    }
  },
  {
    feature: "Zero Cloud Architecture",
    traditional: {
      status: "Cloud-Bound System",
      description: "Entire service drops if cellular connection degrades or if the company server experiences high latencies or sunset cycles.",
      isSafe: false
    },
    astrateq: {
      status: "Absolute Offline Resilience",
      description: "Engineered to function flawlessly without cell signals, SIM cards, cloud services, or internet uplinks.",
      isSafe: true
    }
  }
];

export const SCORECARD_METRICS: ScorecardMetric[] = [
  {
    id: "sc-1",
    category: "Hardware Diagnostics",
    metricName: "OBD Interface Sync",
    value: 99,
    status: "Optimal Handshake",
    indicator: "optimal"
  },
  {
    id: "sc-2",
    category: "Hardware Diagnostics",
    metricName: "Thermal Dissipation Profile",
    value: 97,
    status: "Passive Cooling Safe",
    indicator: "optimal"
  },
  {
    id: "sc-3",
    category: "Sensor Matrix",
    metricName: "AI Camera FOV Calibration",
    value: 96,
    status: "Precision Alignment",
    indicator: "optimal"
  },
  {
    id: "sc-4",
    category: "Sensor Matrix",
    metricName: "Dynamic Lux Response",
    value: 95,
    status: "Tested Low-Light Coherence",
    indicator: "optimal"
  },
  {
    id: "sc-5",
    category: "System Core",
    metricName: "Local Memory Read/Write",
    value: 99,
    status: "Non-volatile High I/O",
    indicator: "optimal"
  },
  {
    id: "sc-6",
    category: "System Core",
    metricName: "Cryptographic Coprocessor",
    value: 100,
    status: "AES-256 Lock Intact",
    indicator: "optimal"
  },
  {
    id: "sc-7",
    category: "Power Grid",
    metricName: "Standby Micro-Drain",
    value: 99,
    status: "Battery Protection Active",
    indicator: "optimal"
  }
];

export const FOUNDING_BENEFITS: BenefitItem[] = [
  {
    id: "fb-1",
    title: "Priority Allocation",
    description: "Exclusive queue placement for our upcoming custom hardware rollout. Your device will be individually numbered and among the first to ship directly from our production runs.",
    tier: "Elite",
    iconName: "Truck"
  },
  {
    id: "fb-2",
    title: "Founding Pricing Protection",
    description: "Locks in early-adopter pricing permanently. Rest assured you will never pay any subscription, platform fee, or upgrade tariff for our Edge Sentinel core suite, guaranteed.",
    tier: "Founding Exclusive",
    iconName: "Lock"
  },
  {
    id: "fb-3",
    title: "Early Product Updates",
    description: "Become a crucial part of our closed beta circle. Get direct access to experimental edge networks and pilot releases before public drops occur.",
    tier: "Elite",
    iconName: "Sparkles"
  },
  {
    id: "fb-4",
    title: "Compatibility Notifications",
    description: "Custom proactive notifications regarding specialized car platforms, firmware additions, and aftermarket integrations tuned directly to your OBD-II telemetry profile.",
    tier: "Direct Access",
    iconName: "Bell"
  },
  {
    id: "fb-5",
    title: "Private Technical Briefings",
    description: "Invitations to direct-to-developer briefings with Astrateq's Chief Hardware Architects. Review early schematics, roadmaps, and hardware updates.",
    tier: "Founding Exclusive",
    iconName: "Key"
  },
  {
    id: "fb-6",
    title: "Future Firmware Access",
    description: "Lifetime cryptographic authorization tags for free edge firmware updates, allowing you to flash and upgrade your neural compute models on-device.",
    tier: "Direct Access",
    iconName: "Cpu"
  }
];

export const ROADMAP_STEPS: RoadmapStep[] = [
  {
    stage: "Reservation Confirmed",
    status: "Completed",
    estimatedWindow: "Q2 2026 • Immediate",
    milestoneBadge: "SECURED",
    description: "Early validation slot and priority registry confirmed on our global Founding list. Hardware manufacturing resources allocated for your private batch."
  },
  {
    stage: "Compatibility Verified",
    status: "Completed",
    estimatedWindow: "Q2 2026 • Certified",
    milestoneBadge: "VERIFIED",
    description: "Comprehensive signal evaluation completed. Passive OBD-II patterns, camera vision thresholds, and power efficiency metrics are certified compatible."
  },
  {
    stage: "Manufacturing Allocation",
    status: "In Progress",
    estimatedWindow: "Q3 2026 • Active",
    milestoneBadge: "ALLOCATED",
    description: "Premium materials, including aerospace aluminum housing and physical AES-256 secure enclave elements, queued for factory floor fabrication in Canada."
  },
  {
    stage: "Production Release",
    status: "Upcoming",
    estimatedWindow: "Q4 2026 • Scheduled",
    milestoneBadge: "PIPELINE",
    description: "Precision automated robotic assembly, multi-stage firmware flashing, and individual dynamic thermal cycle testing in controlled labs."
  },
  {
    stage: "Shipment & Activation",
    status: "Upcoming",
    estimatedWindow: "Q1 2027 • Delivery",
    milestoneBadge: "DELIVERY",
    description: "Insured express carbon-neutral dispatch in modular premium eco-sustainable packaging. Secure physical pairing keys and edge firmware dashboard link activates."
  }
];
