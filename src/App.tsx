import { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import * as Icons from "lucide-react";
import { 
  COMPANY_INFO, 
  KPI_CARDS, 
  VEHICLE_INTELLIGENCE, 
  PRIVACY_COMPARISON, 
  SCORECARD_METRICS, 
  FOUNDING_BENEFITS, 
  ROADMAP_STEPS 
} from "./data";

export default function App() {
  // Navigation active section tracking
  const [activeTab, setActiveTab] = useState("hero");

  // Scroll to top visibility & handler
  const [showScrollTop, setShowScrollTop] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };
  
  // Interactive Simulator State
  const [isSimulating, setIsSimulating] = useState(false);
  const [simStep, setSimStep] = useState(0);
  const [simLogs, setSimLogs] = useState<string[]>([]);
  const [simResultsScore, setSimResultsScore] = useState<number>(98);
  
  // Search & Filter state for Founding Benefits
  const [selectedBenefitTier, setSelectedBenefitTier] = useState<string>("All Tiers");
  const [selectedVIItem, setSelectedVIItem] = useState<string>("vi-1");
  
  // Selected hotspot state for the Product Render interactive diagram
  const [selectedHotspot, setSelectedHotspot] = useState<string>("hotspot-obd");

  // Notifications or toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Triggering visual feedbacks
  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Run dynamic simulation simulation logic
  const simInterval = useRef<NodeJS.Timeout | null>(null);

  const startSimulation = () => {
    if (isSimulating) return;
    setIsSimulating(true);
    setSimStep(0);
    setSimLogs([
      "> [INIT] Mounting Astrateq secure cryptographic pairing sequence...",
      "> [HARDWARE] Detecting passive OBD-II telemetry interface on pin 6 & 14...",
    ]);
    
    let step = 0;
    const scripts = [
      () => {
        setSimLogs(prev => [
          ...prev,
          "> [CAN-BUS] Baud rate verified at 500 kbps (CAN-C standard compliance).",
          "> [CAN-BUS] Optical-analog loop isolation safe. Passive broadcast mode active."
        ]);
        setSimStep(1);
      },
      () => {
        setSimLogs(prev => [
          ...prev,
          "> [POWER] Standing battery drain measured: 0.12mA. Threshold limits verified <0.15mA.",
          "> [POWER] Dynamic reserve assessment: Cranking voltage drop held at 10.9V."
        ]);
        setSimStep(2);
      },
      () => {
        setSimLogs(prev => [
          ...prev,
          "> [ENCRYPTION] Accessing dual-core secure enclave co-processor...",
          "> [ENCRYPTION] Active hardware AES-256 handshake. Local host key signature verified."
        ]);
        setSimStep(3);
      },
      () => {
        setSimLogs(prev => [
          ...prev,
          "> [CAMERA] AI Smart Camera lens calibration: wide angle overlay synced at 96% match.",
          "> [CAMERA] HDR lux response testing complete. Dynamic low-light coherence active."
        ]);
        setSimStep(4);
      },
      () => {
        setSimLogs(prev => [
          ...prev,
          "> [DIAGNOSTIC] All active engine parameters parsed: Air flow, compression ratios: OPTIMAL.",
          "> [STATUS] VEHICLE INTELLIGENCE ASSESSMENT RATING ESTABLISHED."
        ]);
        setSimStep(5);
        // Randomize slight variance to show interactive reactivity to simulations
        const randomizedScore = Math.floor(Math.random() * 3) + 97; // 97, 98, or 99
        setSimResultsScore(randomizedScore);
        setIsSimulating(false);
        showToast(`Simulation complete! Vehicle score resolved at ${randomizedScore}/100.`);
      }
    ];

    simInterval.current = setInterval(() => {
      if (step < scripts.length) {
        scripts[step]();
        step++;
      } else {
        if (simInterval.current) clearInterval(simInterval.current);
      }
    }, 1500);
  };

  useEffect(() => {
    return () => {
      if (simInterval.current) clearInterval(simInterval.current);
    };
  }, []);

  // Hotspots definitions
  const hotspots = [
    {
      id: "hotspot-obd",
      title: "OBD-II Intelligence Module",
      x: "42%",
      y: "48%",
      techLabel: "EDGE COMPUTE & AES-256",
      desc: "Plugs seamlessly into your vehicle diagnostic harness. Features hardware-based passive tracking protection and isolated cryptographic processors."
    },
    {
      id: "hotspot-cam",
      title: "Premium AI Dash Camera",
      x: "15%",
      y: "22%",
      techLabel: "ZERO CLOUD VIDEO PROCESSING",
      desc: "Wide-span field of view optimized for high resolution computer vision algorithms running entirely on local neural cores."
    },
    {
      id: "hotspot-interior",
      title: "Luxury Cabin Interface",
      x: "72%",
      y: "65%",
      techLabel: "CANADIAN SECURE DESIGN",
      desc: "Configured specifically to match advanced luxury car networks (such as Porsche and Tesla series CAN-FD configurations)."
    },
    {
      id: "hotspot-canada",
      title: "Regional Shielding",
      x: "85%",
      y: "28%",
      techLabel: "CANADA READY SPECIFICATIONS",
      desc: "Engineered inside Canada. Includes cold-climate military grade solid-state backup cells certified down to -40°C."
    }
  ];

  // Helper function to render icons dynamically
  const IconRenderer = ({ name, className = "w-5 h-5" }: { name: string; className?: string }) => {
    const Component = (Icons as any)[name];
    if (!Component) return <Icons.HelpCircle className={className} />;
    return <Component className={className} />;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://reports.astrateqgadgets.com/diagnostics?id=AST-DG-0982-F");
    showToast("Cryptographic access link copied to your clipboard!");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: COMPANY_INFO.reportTitle,
        text: `Check out the private vehicle intelligence audit for Astrateq's revolutionary platform. Compatibility rating: ${simResultsScore}/100.`,
        url: window.location.href,
      }).catch((err) => {
        showToast("Error sharing report. Encrypted fallback mode active.");
      });
    } else {
      const summaryText = `[ASTRATEQ DIAGNOSTIC DISPATCH]\nVerified Score: ${simResultsScore}/100\nZero Cloud Encryption: Active\nAccess Link: https://reports.astrateqgadgets.com/diagnostics`;
      navigator.clipboard.writeText(summaryText);
      showToast("Share summary generated & copied to clipboard!");
    }
  };

  // Filter benefit cards
  const filteredBenefits = useMemo(() => {
    if (selectedBenefitTier === "All Tiers") return FOUNDING_BENEFITS;
    return FOUNDING_BENEFITS.filter(b => b.tier === selectedBenefitTier);
  }, [selectedBenefitTier]);

  return (
    <div className="bg-mesh min-h-screen relative selection:bg-brand-primary selection:text-[#0A0A0B] flex flex-col font-sans">
      
      {/* GLOWING AMBIENT CORNER BACKDROP LIGHTS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-primary/5 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute top-[40%] right-1/4 w-[400px] h-[400px] bg-brand-secondary/3 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/3 w-[600px] h-[600px] bg-brand-primary/2 rounded-full blur-[180px] pointer-events-none -z-10" />

      {/* TOAST SYSTEM */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 glass-panel md:max-w-md px-5 py-4 rounded-sm shadow-2xl border-brand-primary/20 flex gap-3 items-start backdrop-blur-xl"
            id="notification-toast"
          >
            <div className="text-brand-primary mt-1">
              <Icons.ShieldCheck className="w-5 h-5 animate-pulse text-brand-primary" />
            </div>
            <div>
              <p className="font-display font-medium text-sm text-white tracking-wider">System Handshake SECURE</p>
              <p className="text-gray-400 text-xs mt-0.5 leading-relaxed">{toastMessage}</p>
            </div>
            <button 
              onClick={() => setToastMessage(null)}
              className="text-gray-500 hover:text-white transition-colors ml-auto"
            >
              <Icons.X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HIGH-END HEADER PROTOCOL */}
      <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 backdrop-blur-md no-print" id="main-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-tr from-brand-primary to-brand-secondary rounded-sm blur opacity-30 group-hover:opacity-65 transition duration-500" />
              <div className="relative bg-[#1F1E1B] text-white p-2 rounded-sm border border-white/10 flex items-center justify-center">
                <div className="w-5 h-5 bg-gradient-to-tr from-[#C5A059] to-[#FAF9F6] rounded-sm flex items-center justify-center text-[#1F1E1B]">
                  <Icons.Activity className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-light text-xl tracking-[0.3em] text-[#1F1E1B] uppercase">ASTRATEQ</span>
                <span className="text-[9px] font-mono tracking-widest text-[#C5A059] bg-[#C5A059]/10 px-1.5 py-0.5 rounded-sm border border-[#C5A059]/30 uppercase font-semibold">
                  ACTIVE
                </span>
              </div>
              <p className="text-[9px] font-mono text-gray-500 tracking-widest">SECURE TELEMETRY AUTOMOTIVE PROTOCOL</p>
            </div>
          </div>

          {/* Quick Stats Banner (Desktop) */}
          <div className="hidden lg:flex items-center gap-6 text-[10px] font-mono ml-8 border-l border-white/10 pl-8 tracking-wider">
            <div>
              <span className="text-gray-500">HOST INTEGRITY: </span>
              <span className="text-brand-primary">ACTIVE</span>
            </div>
            <div>
              <span className="text-gray-500">SYSTEM ARCH: </span>
              <span className="text-white">EDGE CRYPTO 256</span>
            </div>
            <div>
              <span className="text-gray-500">CANADIAN PORT: </span>
              <span className="text-brand-secondary">SECURE DEPLOY</span>
            </div>
          </div>

          {/* Functional Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 active:bg-white/20 text-white px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-widest font-medium border border-white/20 hover:border-white/30 transition-all cursor-pointer"
              title="Print entire report to paper or PDF"
              id="header-btn-print"
            >
              <Icons.Printer className="w-3.5 h-3.5 text-gray-300" />
              <span className="hidden sm:inline">Print Report</span>
            </button>
            <button
              onClick={handleShare}
              className="flex items-center gap-2 bg-white/5 hover:bg-white/10 active:bg-white/20 text-white px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-widest font-medium border border-white/20 hover:border-white/30 transition-all cursor-pointer"
              title="Share decrypted vehicle intelligence summary"
              id="header-btn-share"
            >
              <Icons.Share2 className="w-3.5 h-3.5 text-gray-300" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              onClick={handleCopyLink}
              className="bg-brand-primary hover:bg-[#D4AF37]/90 text-black font-semibold px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-widest transition-all shadow-lg hover:shadow-brand-primary/20 cursor-pointer flex items-center gap-1.5 border border-[#D4AF37]/50"
              id="header-btn-copylink"
            >
              <Icons.Link className="w-3.5 h-3.5" />
              <span>Copy Link</span>
            </button>
          </div>
        </div>
      </header>

      {/* SECURE SUBNAVIGATION BAR (DESKTOP RAIL) */}
      <nav className="no-print bg-[#FAF9F6]/85 backdrop-blur-md border-b border-brand-primary/20 sticky top-20 z-30 hidden md:block" id="sub-navigation">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-1 h-12">
            {[
              { id: "hero", label: "01. Hero & Concept" },
              { id: "overview", label: "02. Executive KPI" },
              { id: "telemetry", label: "03. Vehicle Intelligence" },
              { id: "privacy", label: "04. Privacy Assessment" },
              { id: "scorecard", label: "05. Scorecard Core" },
              { id: "membership", label: "06. Founding Benefits" },
              { id: "roadmap", label: "07. Roadmap Lifecycle" },
              { id: "conclusion", label: "08. Brand Outlays" }
            ].map(tab => (
              <a
                key={tab.id}
                href={`#${tab.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab(tab.id);
                  document.getElementById(tab.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase tracking-[0.15em] transition-all ${
                  activeTab === tab.id 
                    ? "text-brand-secondary bg-brand-primary/10 border border-brand-primary/35 font-semibold" 
                    : "text-gray-500 hover:text-brand-secondary hover:bg-brand-primary/5 border border-transparent"
                }`}
              >
                {tab.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* INTENSITY PORTAL HEADER NOTIFICATION */}
      <section className="bg-gradient-to-r from-brand-primary/2 via-brand-secondary/2 to-brand-primary/2 border-b border-white/5 no-print py-2.5 text-center text-[10px] font-mono tracking-widest">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-center gap-2 flex-wrap text-white/50">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-primary animate-ping" />
          <span className="text-brand-primary font-bold uppercase">PROACTIVE DEPLOYMENT NOTICE:</span>
          <span>Founding hardware batch allocated to registered Canadian addresses in current queue cycle.</span>
          <a href="#membership" className="text-brand-secondary underline hover:text-neutral-200 font-bold ml-1 transition-all">Review Allocations</a>
        </div>
      </section>

      {/* CORE DISPLAY WORKSPACE */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-16 space-y-16 sm:space-y-24 md:space-y-32 flex-grow">
        
        {/* =======================================
            SECTION 1: HERO CONTAINER
           ======================================= */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 items-center">
          
          {/* Left Hero Details */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full text-[9px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                  COMPATIBILITY CERTIFIED
                </span>
                <span className="px-3 py-1 rounded-sm text-[9px] font-mono tracking-widest bg-white/5 text-gray-400 border border-white/10 uppercase">
                  Founding Edition
                </span>
              </div>
              
              <h1 className="font-display text-4.5xl sm:text-5.5xl md:text-7xl font-light tracking-tighter text-white leading-[0.95] mb-6 italic">
                Your Vehicle Is <br className="hidden sm:inline" />
                <span className="not-italic font-sans text-white/30 tracking-normal text-3xl sm:text-4xl md:text-5xl block mt-2">
                  Ready For The Future.
                </span>
              </h1>
            </div>

            <p className="text-white/60 text-sm sm:text-base leading-relaxed tracking-wide max-w-xl font-light">
              A private intelligence assessment designed to evaluate compatibility with Astrateq's upcoming <strong className="text-white hover:text-brand-primary transition-colors">Edge Sentinel</strong> platform. Tailored in Canada to serve drivers demanding absolute physical data sovereignty and premium quality control.
            </p>

            {/* Micro Score Block - Luxury Glass Rectangular style */}
            <div className="flex items-center gap-6 glass-panel p-5 rounded-sm border-white/10 max-w-md relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/5 rounded-full blur-2xl group-hover:scale-110 transition duration-500 pointer-events-none" />
              {/* Spinning gauge circle in gold */}
              <div className="relative w-18 h-18 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="36" cy="36" r="30" className="stroke-white/5" strokeWidth="3" fill="transparent" />
                  <circle cx="36" cy="36" r="30" className="stroke-[#D4AF37]" strokeWidth="3.5" fill="transparent"
                    strokeDasharray={188.4}
                    strokeDashoffset={188.4 * (1 - simResultsScore / 100)}
                    strokeLinecap="square"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-mono font-bold text-white tracking-tighter">{simResultsScore}</span>
                  <span className="text-[7px] font-mono text-gray-500 uppercase">SCORE</span>
                </div>
              </div>
              <div>
                <p className="text-[10px] font-mono text-brand-primary tracking-[0.2em] font-bold uppercase">COMPATIBILITY PROFILE</p>
                <p className="text-sm font-semibold text-white mt-1">Excellent Vehicle Infrastructure</p>
                <p className="text-xs text-white/40 mt-0.5 leading-normal">Top 2% of assessed physical platforms in Ontario series registries.</p>
              </div>
            </div>

            {/* Action Group with luxury thin configuration outline button styling */}
            <div className="flex flex-col sm:flex-row gap-4 max-w-md no-print">
              <button 
                onClick={handlePrint}
                className="flex-[2] py-4 px-6 border border-brand-primary/30 text-[11px] uppercase tracking-[0.25em] font-semibold bg-brand-primary text-black hover:bg-neutral-100 hover:border-white transition-all rounded-sm flex items-center justify-center gap-2.5 cursor-pointer"
                id="hero-download-pdf-btn"
              >
                <Icons.FileText className="w-4 h-4 text-black" />
                <span>Export Official Document</span>
              </button>
              
              <button 
                onClick={startSimulation}
                className={`flex-[1.2] py-4 px-5 rounded-sm font-mono text-[10px] uppercase tracking-wider border transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isSimulating 
                    ? "bg-[#D4AF37]/10 text-brand-primary border-brand-primary/40" 
                    : "bg-white/5 hover:bg-white/10 text-brand-secondary border-white/10"
                }`}
                id="hero-simulate-btn"
              >
                <Icons.RefreshCw className={`w-3.5 h-3.5 ${isSimulating ? 'animate-spin' : ''}`} />
                <span>{isSimulating ? 'Testing...' : 'Live Recal'}</span>
              </button>
            </div>
          </div>

          {/* Right Hero: Hardware Interactive Schematic & Product Render */}
          <div className="lg:col-span-6 relative">
            
            {/* Tech styling decoration with Gold Aura */}
            <div className="absolute -inset-2 bg-gradient-to-r from-brand-primary via-transparent to-brand-secondary rounded-sm blur opacity-10 pointer-events-none -z-10" />
            
            {/* Embedded Render Block - Rounded-sm border matching high luxury */}
            <div className="glass-panel p-4 rounded-sm border-white/5 overflow-hidden relative">
              
              {/* Product render image */}
              <div className="relative w-full aspect-video rounded-sm overflow-hidden bg-black/40 border border-white/5 flex items-center justify-center">
                <img
                  src="/src/assets/images/astrateq_render_1780677150450.png"
                  alt="Astrateq OBD-II Module and Premium AI Smart Dash Camera sitting in a luxury car cabin cockpit."
                  className="w-full h-full object-cover transition duration-700 ease-out hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Cyberpunk dark overlay mapped to #0A0A0B */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent opacity-60" />

                {/* Physical Interactive Hotspots in premium Gold system keys */}
                <div className="absolute inset-0 z-10">
                  {hotspots.map((hotspot) => (
                    <button
                      key={hotspot.id}
                      onClick={() => setSelectedHotspot(hotspot.id)}
                      className="absolute p-2 group pointer-events-auto transform -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                      style={{ left: hotspot.x, top: hotspot.y }}
                      title={`Inspect ${hotspot.title}`}
                    >
                      <span className="relative flex h-6 w-6 items-center justify-center">
                        <span className={`absolute inline-flex h-full w-full rounded-full opacity-60 animate-ping ${
                          selectedHotspot === hotspot.id ? 'bg-brand-primary' : 'bg-white'
                        }`} />
                        <span className={`relative inline-flex rounded-full h-3.5 w-3.5 ${
                          selectedHotspot === hotspot.id 
                            ? 'bg-brand-primary shadow-lg shadow-brand-primary/50' 
                            : 'bg-white/90 group-hover:bg-brand-primary transition duration-300'
                        }`} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardware Labels Grid in Gold format */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4 text-center border-t border-white/5 pt-4">
                {[
                  { value: "EDGE COMPUTE", desc: "Dual Neural Core" },
                  { value: "ZERO CLOUD", desc: "Host-Level Logic" },
                  { value: "AES-256", desc: "Silicon Enclave" },
                  { value: "CANADA READY", desc: "Extreme Weather Check" }
                ].map((l, index) => (
                  <div key={index} className="bg-white/[0.01] border border-white/5 py-2.5 px-2 rounded-sm">
                    <p className="text-[9px] font-mono tracking-widest text-[#D4AF37] font-bold uppercase">{l.value}</p>
                    <p className="text-[8px] font-mono text-gray-500 uppercase mt-0.5">{l.desc}</p>
                  </div>
                ))}
              </div>

              {/* Dynamic hotspot detail presentation */}
              <AnimatePresence mode="wait">
                {selectedHotspot && (
                  <motion.div
                    key={selectedHotspot}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="mt-4 p-4 rounded-sm bg-brand-primary/[0.01] border border-brand-primary/15 relative text-left"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[8px] font-mono text-brand-secondary tracking-[0.2em] uppercase font-bold">
                        {hotspots.find(h => h.id === selectedHotspot)?.techLabel}
                      </span>
                      <span className="text-[8px] font-mono text-gray-500 uppercase">INSPECTOR LIVE</span>
                    </div>
                    <h3 className="font-display font-bold text-sm text-white">
                      {hotspots.find(h => h.id === selectedHotspot)?.title}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1.5 leading-relaxed font-light">
                      {hotspots.find(h => h.id === selectedHotspot)?.desc}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =======================================
            LIVE SIMULATOR TERMINAL MODULE (CYBERSECURITY DECORATION)
           ======================================= */}
        <section className="no-print glass-panel p-6 sm:p-8 rounded-sm border-white/10 overflow-hidden relative" id="terminal-section">
          <div className="absolute top-0 right-0 w-[300px] h-full bg-brand-primary/2 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-stretch justify-between">
            
            <div className="lg:max-w-md flex flex-col justify-between space-y-4 text-left">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-brand-primary">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
                  <span>LIVE CRYPTOGRAPHIC HARDWARE PROBE</span>
                </div>
                <h2 className="text-2xl font-display font-light text-white mt-1.5">
                  Dynamic On-Device Telemetry Auditing
                </h2>
                <p className="text-white/60 text-xs mt-3 leading-relaxed font-light tracking-wide">
                  Interact with Astrateq's local processing capability. This emulator demonstrates how signals are captured, filtered via memory buffers, and paired dynamically without dispatching telemetry records to public cloud endpoints.
                </p>
              </div>

              {/* Big Simulator status gauge */}
              <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">OBD SAMPLING STATE</p>
                  <p className="font-mono text-base font-bold text-white mt-0.5 uppercase flex items-center gap-1.5">
                    {isSimulating ? (
                      <>
                        <span className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
                        <span className="text-brand-primary">MONITORING</span>
                      </>
                    ) : (
                      <>
                        <span className="w-2 h-2 rounded-full bg-brand-secondary" />
                        <span className="text-brand-secondary">ACTIVE HOLD</span>
                      </>
                    )}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase">ENCLAVE HOST STATUS</p>
                  <p className="font-mono text-base font-bold text-white mt-0.5 uppercase text-brand-secondary flex items-center gap-1">
                    <Icons.Lock className="w-3.5 h-3.5 text-brand-secondary" />
                    <span className="tracking-widest">VERIFIED</span>
                  </p>
                </div>
              </div>

              <button
                onClick={startSimulation}
                disabled={isSimulating}
                className="w-full py-4 px-5 bg-brand-primary hover:bg-neutral-100 disabled:bg-neutral-900/50 disabled:text-white/20 text-black rounded-sm font-display font-semibold text-[10px] uppercase tracking-[0.25em] transition-all cursor-pointer flex items-center justify-center gap-2 border border-brand-primary/40 shadow-lg hover:shadow-brand-primary/10"
                id="cta-sim-trigger"
              >
                <Icons.Activity className="w-4 h-4 text-black" />
                <span>{isSimulating ? "Executing Dynamic Sweep..." : "Run Live Diagnostic Test Suite"}</span>
              </button>
            </div>

            {/* Dynamic Scrolling Terminal */}
            <div className="flex-1 min-h-[220px] bg-black/85 border border-white/5 rounded-sm p-5 font-mono text-xs flex flex-col justify-between overflow-hidden relative shadow-inner">
              <div className="absolute top-3 right-3 text-[9px] text-[#D4AF37]/65 tracking-widest uppercase font-bold">
                AST-SHELL-PROMPT v2.4
              </div>
              
              {/* Dynamic scroll lines */}
              <div className="space-y-2 max-h-[170px] overflow-y-auto no-scrollbar scroll-smooth flex flex-col justify-end text-left h-full">
                {simLogs.map((log, index) => {
                  let logClass = "text-gray-400";
                  if (log.includes("[INIT]")) logClass = "text-brand-primary";
                  if (log.includes("[CAN-BUS]")) logClass = "text-brand-secondary";
                  if (log.includes("[POWER]")) logClass = "text-[#F2E2B0]";
                  if (log.includes("[ENCRYPTION]")) logClass = "text-neutral-400";
                  if (log.includes("[STATUS]")) logClass = "text-white font-bold tracking-wider";
                  
                  return (
                     <div key={index} className={`${logClass} text-[11px] leading-relaxed tracking-wide`}>
                       {log}
                     </div>
                  );
                })}
                {isSimulating && (
                  <div className="text-brand-primary text-[10px] tracking-widest animate-pulse">
                    &gt; [SECURE SWEEP] CALIBRATING ONBOARD CACHE SYSTEM...
                  </div>
                )}
              </div>

              {/* Progress bars visual sync */}
              <div className="border-t border-white/5 pt-4 mt-4 flex items-center justify-between text-[10px] text-gray-500">
                <div className="flex gap-2 items-center w-full">
                  <span>SWEEP STAGE:</span>
                  <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden flex">
                    <div 
                      className="bg-brand-primary tracking-wide transition-all duration-500"
                      style={{ width: `${(simStep / 5) * 100}%` }}
                    />
                  </div>
                  <span className="text-white font-bold">{simStep * 20}%</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================
            SECTION 2: EXECUTIVE OVERVIEW
           ======================================= */}
        <section id="overview" className="space-y-8 scroll-mt-24 print-page-break">
          <div className="border-b border-white/10 pb-4">
            <p className="text-[10px] font-mono text-brand-primary tracking-widest uppercase font-bold">SECTION 02 // PERFORMANCE OUTLINES</p>
            <h2 className="text-3xl font-display font-medium text-white tracking-tight mt-1.5">Executive Overview</h2>
          </div>

          {/* KPI GRID CONTAINER */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" id="kpi-cards-grid">
            {KPI_CARDS.map((card) => (
              <div 
                key={card.id}
                className="glass-panel glass-panel-hover p-6 rounded-2xl relative group overflow-hidden"
              >
                {/* Glow details on hover */}
                <div className={`absolute -right-8 -top-8 w-24 h-24 rounded-full blur-2xl transition duration-500 opacity-20 pointer-events-none ${
                  card.color === 'cyan' ? 'bg-brand-primary group-hover:scale-125' : 'bg-brand-secondary group-hover:scale-125'
                }`} />

                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-gray-400 tracking-wider">
                    {card.title}
                  </span>
                  <div className={`p-2.5 rounded-lg border ${
                    card.color === 'cyan' 
                      ? 'bg-brand-primary/10 border-brand-primary/20 text-brand-primary' 
                      : 'bg-brand-secondary/10 border-brand-secondary/20 text-brand-secondary'
                  }`}>
                    <IconRenderer name={card.iconName} className="w-4 h-4" />
                  </div>
                </div>

                <div className="space-y-1">
                  <p className="text-4xl font-display font-bold text-white tracking-tight">
                    {card.title === "Vehicle Infrastructure" && simResultsScore !== 98 
                      ? `${simResultsScore}%` 
                      : card.value}
                  </p>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className={`inline-block w-1.5 h-1.5 rounded-full ${
                      card.color === 'cyan' ? 'bg-brand-primary glow-cyan' : 'bg-brand-secondary glow-mint'
                    }`} />
                    <span className={`text-[10px] font-mono tracking-wider font-bold ${
                      card.color === 'cyan' ? 'text-brand-primary' : 'text-brand-secondary'
                    }`}>
                      {card.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Porsche-style dynamic Overall Assessment: EXCELLENT Certificate block */}
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border-brand-secondary/20 relative overflow-hidden bg-gradient-to-r from-brand-secondary/[0.03] to-transparent">
            {/* Stamp Detail */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-5 hidden md:block select-none transform rotate-12 pointer-events-none">
              <span className="font-display font-black text-white text-8xl tracking-widest uppercase">
                CERTIFIED
              </span>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[10px] font-mono text-brand-secondary">
                  <Icons.ShieldCheck className="w-4 h-4 text-brand-secondary" />
                  <span className="font-bold tracking-widest uppercase">OFFICIAL SYSTEM CLASSIFICATION</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-display font-medium text-white">
                  Overall System Assessment: <span className="text-[#00C9A7] font-semibold glow-text-mint">EXCELLENT</span>
                </h3>
                <p className="text-gray-400 text-xs sm:text-sm max-w-2xl leading-relaxed">
                  Vehicle electronic architecture shows maximum alignment for physical signal reception. Secure CAN isolation protocols successfully safeguard onboard operations against external intercept hazards.
                </p>
              </div>

              <div className="bg-[#071120] border border-white/10 px-6 py-4 rounded-xl font-mono text-center shrink-0 w-full md:w-auto">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest block">SECURED HASH CLOUD REF</span>
                <span className="text-white font-medium text-xs tracking-wider block mt-1">SHA-256//ASTRATEQ:98.42.FF</span>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================
            SECTION 3: VEHICLE INTELLIGENCE READINESS
           ======================================= */}
        <section id="telemetry" className="space-y-8 scroll-mt-24 print-page-break">
          <div className="border-b border-white/10 pb-4">
            <p className="text-[10px] font-mono text-brand-primary tracking-widest uppercase font-bold">SECTION 03 // DIAGNOSTIC ENVELOPE</p>
            <h2 className="text-3xl font-display font-medium text-white tracking-tight mt-1.5">Vehicle Intelligence Readiness</h2>
          </div>

          {/* INTERACTIVE COMPONENT: Expansion Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Nav (All elements with Score & Status) */}
            <div className="lg:col-span-5 space-y-4">
              <p className="text-[10px] font-mono text-gray-500 tracking-wider">SELECT A SYSTEM COMPONENT TO PROBE:</p>
              
              <div className="space-y-3">
                {VEHICLE_INTELLIGENCE.map((item) => {
                  const isActive = selectedVIItem === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setSelectedVIItem(item.id)}
                      className={`w-full text-left p-4 rounded-xl border transition-all cursor-pointer block relative transition flex items-center justify-between ${
                        isActive 
                          ? "bg-brand-primary/[0.05] border-brand-primary/40 shadow-md shadow-brand-primary/5" 
                          : "bg-[#0c182e]/50 border-white/5 hover:border-white/10 hover:bg-white/[0.02]"
                      }`}
                    >
                      <div className="space-y-1">
                        <p className="font-display font-bold text-sm text-white">
                          {item.title}
                        </p>
                        <div className="flex items-center gap-2">
                          <span className={`inline-block w-1.5 h-1.5 rounded-full ${
                            item.score >= 98 ? 'bg-brand-secondary' : 'bg-brand-primary'
                          }`} />
                          <span className="text-[10px] font-mono text-gray-400 capitalize">{item.status} Status</span>
                        </div>
                      </div>

                      {/* Display Score Badge */}
                      <div className="text-right flex items-center gap-3">
                        <div>
                          <span className="block font-mono text-lg font-bold text-white tracking-tighter">
                            {item.title === "OBD-II Telemetry" && selectedVIItem === "vi-1" && simResultsScore !== 98 
                              ? `${simResultsScore}%` 
                              : `${item.score}%`}
                          </span>
                          <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-widest">STABILITY</span>
                        </div>
                        <Icons.ChevronRight className={`w-4 h-4 text-gray-500 transition-transform ${isActive ? 'translate-x-1 text-[#00D4FF]' : ''}`} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Display (Expanded Component Information Card) */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                {selectedVIItem && (
                  (() => {
                    const item = VEHICLE_INTELLIGENCE.find(vi => vi.id === selectedVIItem)!;
                    return (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        className="glass-panel p-6 sm:p-8 rounded-2xl relative h-full flex flex-col justify-between"
                      >
                        <div className="space-y-6">
                          <div className="flex items-center justify-between border-b border-white/5 pb-4">
                            <div>
                              <span className="text-[9px] font-mono text-brand-primary tracking-widest uppercase">COMPONENT READINESS INSIGHTS</span>
                              <h3 className="text-xl font-display font-bold text-white mt-0.5">{item.title}</h3>
                            </div>
                            
                            {/* Dial layout */}
                            <div className="bg-brand-primary/10 border border-brand-primary/20 px-3 py-1.5 rounded-lg font-mono text-center">
                              <span className="block text-xs font-bold text-brand-primary">
                                {item.title === "OBD-II Telemetry" && simResultsScore !== 98 
                                  ? `${simResultsScore}/100` 
                                  : `${item.score}/100`}
                              </span>
                              <span className="block text-[8px] text-gray-400 uppercase tracking-widest">RATING</span>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <p className="text-gray-300 text-sm leading-relaxed font-light">
                              {item.description}
                            </p>

                            {/* Signal profile specs list */}
                            <div className="space-y-3 pt-2">
                              <h4 className="text-[10px] font-mono tracking-widest text-[#00C9A7] font-bold uppercase">PHYSICAL METRICS PARSING:</h4>
                              
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {item.details.map((detail, index) => (
                                  <div key={index} className="bg-white/[0.01] border border-white/5 p-3 rounded-xl flex items-center gap-3">
                                    <Icons.CornerDownRight className="w-3.5 h-3.5 text-brand-primary shrink-0" />
                                    <span className="font-mono text-xs text-gray-300">{detail}</span>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Security check confirmation seal */}
                        <div className="mt-8 border-t border-white/5 pt-4 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-2">
                            <Icons.ShieldCheck className="w-5 h-5 text-brand-secondary glow-mint" />
                            <span className="font-mono text-xs text-gray-400">Firmware integrity validation approved // Astrateq Secure Edge OS v1.50</span>
                          </div>
                          <span className="text-[9px] font-mono text-gray-500 uppercase">CALIBRATION STANDARD: CAN-FD</span>
                        </div>
                      </motion.div>
                    );
                  })()
                )}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* =======================================
            SECTION 4: PRIVACY & SECURITY ASSESSMENT
           ======================================= */}
          <section id="privacy" className="space-y-8 scroll-mt-24 print-page-break">
            <div className="border-b border-white/10 pb-4 text-left">
              <p className="text-[10px] font-mono text-brand-primary tracking-[0.25em] uppercase font-bold">SECTION 04 // PROTOCOL COMPARISONS</p>
              <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight mt-1.5">Privacy & Security Assessment</h2>
            </div>

            {/* Side-by-side luxurious layout structure */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-stretch">
              
              {/* Comparative Matrix table card */}
              <div className="xl:col-span-8 glass-panel rounded-sm overflow-hidden relative">
                
                {/* Visual Header */}
                <div className="grid grid-cols-12 bg-[#121214] text-[9px] font-mono tracking-widest text-[#F8F9FA]/40 py-4 px-6 border-b border-white/5 uppercase font-bold text-left">
                  <div className="col-span-4">DATA TELEMETRY DIRECTIVE</div>
                  <div className="col-span-4">TRADITIONAL BUILT-IN SEALS</div>
                  <div className="col-span-4 text-brand-primary">ASTRATEQ EDGE DEPLOYMENT</div>
                </div>

                {/* Rows mapping */}
                <div className="divide-y divide-white/5 text-left">
                  {PRIVACY_COMPARISON.map((row, index) => (
                    <div 
                      key={index} 
                      className="grid grid-cols-1 md:grid-cols-12 items-center py-4 px-6 hover:bg-white/[0.01] transition-all gap-4"
                    >
                      {/* Metric Category */}
                      <div className="col-span-12 md:col-span-4 pr-4">
                        <span className="text-white font-display font-semibold text-sm tracking-tight">{row.feature}</span>
                      </div>

                      {/* Traditional Competitor */}
                      <div className="col-span-12 md:col-span-4 space-y-1">
                        <span className="inline-block px-2 py-0.5 rounded-sm text-[8px] font-mono bg-red-950/20 text-red-400 border border-red-950/40 uppercase tracking-wider">
                          {row.traditional.status}
                        </span>
                        <p className="text-white/40 text-xs font-light leading-relaxed">
                          {row.traditional.description}
                        </p>
                      </div>

                      {/* Astrateq Shield */}
                      <div className="col-span-12 md:col-span-4 space-y-1 bg-brand-primary/2 border border-brand-primary/10 p-3 rounded-sm">
                        <div className="flex items-center gap-1.5">
                          <Icons.ShieldCheck className="w-3.5 h-3.5 text-brand-secondary" />
                          <span className="inline-block text-[9px] font-mono text-brand-secondary font-bold uppercase tracking-widest">
                            {row.astrateq.status}
                          </span>
                        </div>
                        <p className="text-gray-300 text-xs font-light leading-relaxed">
                          {row.astrateq.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Large Status Badge Stamp display */}
              <div className="xl:col-span-4 flex flex-col justify-between glass-panel p-6 sm:p-8 rounded-sm border-white/10 bg-gradient-to-t from-[#121214] to-transparent relative group text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="space-y-4">
                  <div className="p-3 bg-brand-primary/10 border border-brand-primary/20 text-brand-primary rounded-sm inline-block">
                    <Icons.Lock className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl font-display font-light text-white tracking-tight">Zero Cloud Architecture</h3>
                  <p className="text-white/50 text-xs sm:text-sm leading-relaxed font-light tracking-wide">
                    Unlike standard automotive setups, Astrateq enforces offline local microprocessors. Driver profiling is physically impossible because credentials and data keys remain on your person inside your vehicle.
                  </p>
                </div>

                {/* Stamped visual badge */}
                <div className="mt-8 pt-6 border-t border-white/5 shrink-0">
                  <div className="relative border border-dashed border-brand-primary/30 rounded-sm p-6 text-center transform -rotate-2 select-none">
                    <div className="absolute top-2 right-2 flex items-center justify-center">
                      <Icons.Check className="w-4 h-4 text-brand-primary" />
                    </div>
                    <span className="block text-[8px] font-mono text-gray-500 uppercase tracking-widest">ASTRATEQ OFF-GRID CERTIFICATE</span>
                    <span className="block text-xl font-display font-light text-brand-primary tracking-widest mt-1 uppercase">
                      PRIVACY VERIFIED
                    </span>
                    <span className="block text-[8px] font-mono text-gray-500 mt-2 uppercase">NO THIRD PARTY HOSTING SIGNATURES RECORDED</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

        {/* =======================================
            SECTION 5: COMPATIBILITY SCORECARD INTERACTIVE DASHBOARD
           ======================================= */}
        <section id="scorecard" className="space-y-8 scroll-mt-24 print-page-break">
          <div className="border-b border-white/10 pb-4 text-left">
            <p className="text-[10px] font-mono text-brand-primary tracking-[0.25em] uppercase font-bold">SECTION 05 // COMPREHENSIVE RATING SYSTEM</p>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight mt-1.5">Compatibility Scorecard</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Left circular gauge panel & core display */}
            <div className="lg:col-span-4 glass-panel p-6 sm:p-8 rounded-sm border-white/10 flex flex-col justify-between items-center text-center relative overflow-hidden bg-gradient-to-b from-[#121214] to-transparent">
              <p className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">PRIMARY ACCREDITATION RATING</p>
              
              {/* Massive circular gauge */}
              <div className="relative w-48 h-48 my-8 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  {/* Outer glow shadow ring */}
                  <circle cx="96" cy="96" r="82" className="stroke-white/5" strokeWidth="8" fill="transparent" />
                  <circle cx="96" cy="96" r="82" className="stroke-brand-primary glow-cyan" strokeWidth="9" fill="transparent"
                    strokeDasharray={515.2}
                    strokeDashoffset={515.2 * (1 - simResultsScore / 100)}
                    strokeLinecap="square"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-5xl font-display font-light text-white leading-none tracking-tight">
                    {simResultsScore}
                  </span>
                  <span className="text-brand-primary font-mono text-[9px] uppercase font-bold tracking-widest mt-1.5">OUT OF 100</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="inline-block px-4 py-1.5 bg-brand-primary/10 border border-brand-primary/30 text-brand-primary text-[9px] font-mono tracking-widest rounded-sm font-bold uppercase">
                  DEPLOYMENT READY
                </div>
                <p className="text-white/50 text-xs leading-relaxed max-w-xs font-light tracking-wide">
                  Hardware modules pre-commissioned. Signals and CAN isolations match maximum vehicle tolerances.
                </p>
              </div>
            </div>

            {/* Right progress bars and interactive hardware grid list */}
            <div className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-sm border-white/10 space-y-6 text-left">
              <div>
                <h3 className="font-display font-semibold text-white tracking-tight">Advanced Telemetry Subscale Performance</h3>
                <p className="text-white/40 text-xs mt-1">Real-time parameters verified across custom physical vehicle integration boards.</p>
              </div>

              {/* Progress Rows list */}
              <div className="space-y-5">
                {SCORECARD_METRICS.map((metric) => (
                  <div key={metric.id} className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 uppercase tracking-widest block text-[9px] md:inline">{metric.category}:</span>
                        <span className="text-white font-medium">{metric.metricName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[#D4AF37] font-bold">{metric.value}%</span>
                        <span className="text-white/40">({metric.status})</span>
                      </div>
                    </div>

                    {/* Progress tracking bar */}
                    <div className="h-1.5 bg-white/5 rounded-sm overflow-hidden">
                      <div 
                        className="h-full bg-brand-primary rounded-sm"
                        style={{ width: `${metric.value}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Hardware Heat Map visualization */}
              <div className="mt-8 border-t border-white/5 pt-6">
                <h4 className="text-[9px] font-mono tracking-widest text-[#F2E2B0] font-bold uppercase mb-4">ON-DEVICE PHYSICAL CELL SECTOR MAP:</h4>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                  {[...Array(16)].map((_, idx) => {
                    // Make some sectors fluctuate elegantly
                    const isOptimal = idx !== 7 && idx !== 13;
                    return (
                      <div 
                        key={idx} 
                        className={`py-3 px-1 rounded-sm border text-center transition-all ${
                          isOptimal 
                            ? 'bg-brand-primary/5 border-brand-primary/20 hover:bg-brand-primary/20 text-brand-primary' 
                            : 'bg-white/5 border-white/10 hover:bg-white/15 text-white/50'
                        }`}
                        title={`SRAM Cell Segment ST-${idx + 10} integrity optimal`}
                      >
                        <span className="block text-[9px] font-mono font-bold">C{idx+1}</span>
                        <span className={`block w-1.5 h-1.5 rounded-sm mx-auto mt-1 ${isOptimal ? 'bg-brand-primary animate-pulse' : 'bg-white/40'}`} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================
            SECTION 6: FOUNDING MEMBER BENEFITS
           ======================================= */}
        <section id="membership" className="space-y-8 scroll-mt-24 print-page-break">
          <div className="border-b border-white/10 pb-4 text-left">
            <p className="text-[10px] font-mono text-brand-primary tracking-[0.25em] uppercase font-bold">SECTION 06 // RESERVATION PRIVILEGES</p>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight mt-1.5">Founding Member Benefits</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Matte aluminum physical membership card mockup */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="w-full max-w-sm aspect-[1.586/1] bg-gradient-to-br from-[#1E1E1F] via-[#0A0A0B] to-[#161617] border border-[#D4AF37]/25 rounded-sm p-6 relative shadow-2xl glass-panel overflow-hidden group hover:border-[#D4AF37]/50 transition duration-500 text-left">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-full blur-2xl" />
                
                {/* Silicon Chip design asset */}
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono tracking-widest text-[#D4AF37] uppercase font-bold">ASTRATEQ SOVEREIGN DISPATCH</span>
                    <span className="block font-display font-light text-xl text-white tracking-wider">FOUNDING MEMBER</span>
                  </div>
                  <div className="relative w-10 h-8 rounded-sm bg-gradient-to-br from-[#D4AF37]/30 to-[#D4AF37]/5 border border-[#D4AF37]/20 flex items-center justify-center overflow-hidden">
                    <div className="grid grid-cols-3 gap-0.5 w-6 h-5">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="border border-white/10 rounded-sm bg-[#D4AF37]/20" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* NFC Wifi symbol indicator */}
                <div className="mt-8 flex justify-between items-end">
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono text-gray-500 uppercase">CRYPTOGRAPHIC CERTIFICATE KEY</span>
                    <span className="block font-mono text-xs sm:text-sm text-gray-300 tracking-widest font-bold">AST-0982-FND-1</span>
                  </div>
                  <div className="text-[#D4AF37]">
                    <Icons.Activity className="w-5 h-5 text-brand-primary" />
                  </div>
                </div>

                {/* Signature and region info */}
                <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center text-[9px] font-mono text-gray-500 uppercase">
                  <span>CANADIAN ENGINEERING</span>
                  <span className="text-[#D4AF37] tracking-wider">PROVEN COMPATIBILITY</span>
                </div>
              </div>
            </div>

            {/* Filterable catalogs of perks / benefits */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              
              {/* Category selector pill tabs */}
              <div className="flex flex-wrap items-center gap-2">
                {["All Tiers", "Elite", "Founding Exclusive", "Direct Access"].map((tier) => (
                  <button
                    key={tier}
                    onClick={() => setSelectedBenefitTier(tier)}
                    className={`px-4 py-2 rounded-sm text-[10px] uppercase tracking-wider font-mono transition-all border cursor-pointer ${
                      selectedBenefitTier === tier 
                        ? "bg-brand-primary/10 text-brand-primary border-brand-primary/30" 
                        : "bg-white/5 hover:bg-white/10 text-gray-400 border-transparent hover:border-white/5"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              {/* Grid of benefit cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                {filteredBenefits.map((benefit) => (
                  <div 
                    key={benefit.id} 
                    className="p-5 rounded-sm glass-panel glass-panel-hover border-white/5 relative flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <div className="p-2 rounded-sm bg-brand-primary/10 border border-brand-primary/15 text-brand-primary">
                          <IconRenderer name={benefit.iconName} className="w-4 h-4" />
                        </div>
                        <span className="font-mono text-[8px] px-2 py-0.5 bg-white/5 text-gray-400 border border-white/10 rounded-sm uppercase tracking-wider">
                          {benefit.tier}
                        </span>
                      </div>
                      
                      <h4 className="font-display font-semibold text-sm text-white">
                        {benefit.title}
                      </h4>
                      <p className="text-white/50 text-xs leading-relaxed font-light">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom priority alert notice badge */}
              <div className="p-4 rounded-sm bg-brand-primary/5 border border-brand-primary/15 flex items-center justify-start gap-3 text-left">
                <Icons.Sparkles className="w-5 h-5 text-brand-primary shrink-0" />
                <span className="text-xs font-sans text-gray-300">
                  <strong className="text-white">Active Registry Status Locked:</strong> Founding pricing tier is permanently registered under ID <code className="bg-black/50 px-1 py-0.5 rounded-sm font-mono text-brand-primary">AST-FND-0982</code>.
                </span>
              </div>
            </div>
          </div>
        </section>
        {/* =======================================
            SECTION 7: PRODUCT ROADMAP TIMELINE
           ======================================= */}
        <section id="roadmap" className="space-y-8 scroll-mt-24 print-page-break">
          <div className="border-b border-white/10 pb-4 text-left">
            <p className="text-[10px] font-mono text-brand-primary tracking-[0.25em] uppercase font-bold">SECTION 07 // PRODUCT ROADMAP</p>
            <h2 className="text-3xl sm:text-4xl font-display font-light text-white tracking-tight mt-1.5">Astrateq Architecture Delivery Timeline</h2>
          </div>

          <div className="relative">
            {/* Center glowing line for the timeline (Desktop) */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-brand-primary via-brand-primary to-transparent opacity-20 transform -translate-x-1/2 pointer-events-none" />

            {/* Stages cards */}
            <div className="space-y-12">
              {ROADMAP_STEPS.map((step, index) => {
                const isEven = index % 2 === 0;
                const isCompleted = step.status === "Completed";
                const isInProgress = step.status === "In Progress";
                
                return (
                  <div key={index} className={`flex flex-col md:flex-row relative items-start ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    {/* Glowing circular node indicator in high-tech line */}
                    <div className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full transform -translate-x-1/2 top-2 z-10 flex items-center justify-center">
                      {isCompleted ? (
                        <div className="w-3.5 h-3.5 rounded-sm bg-brand-primary ring-4 ring-[#0A0A0B]" />
                      ) : isInProgress ? (
                        <div className="w-3.5 h-3.5 rounded-sm bg-brand-primary animate-ping" />
                      ) : (
                        <div className="w-3 h-3 rounded-sm bg-neutral-800 ring-4 ring-[#0A0A0B]" />
                      )}
                    </div>

                    {/* Timeline card space block wrapper */}
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:px-12">
                      <div className="p-6 rounded-sm glass-panel relative group hover:border-brand-primary/25 transition text-left">
                        
                        {/* Milestone Badge label */}
                        <div className="flex items-center justify-between gap-4 mb-2.5">
                          <span className="text-[10px] font-mono text-gray-500 tracking-wider">
                            {step.estimatedWindow}
                          </span>
                          <span className={`px-2.5 py-0.5 rounded-sm text-[9px] font-mono font-bold tracking-widest ${
                            isCompleted 
                              ? 'bg-brand-primary/10 text-brand-primary border border-brand-primary/20 uppercase' 
                              : isInProgress 
                                ? 'bg-brand-primary/20 text-brand-primary border border-brand-primary/30 uppercase' 
                                : 'bg-gray-850/40 text-gray-500 border border-transparent'
                          }`}>
                            {step.milestoneBadge}
                          </span>
                        </div>

                        <h4 className="font-display font-semibold text-lg text-white">
                          {step.stage}
                        </h4>
                        
                        <p className="text-white/50 text-xs sm:text-sm leading-relaxed mt-2 font-light">
                          {step.description}
                        </p>

                        <div className="mt-4 pt-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500">
                          <span>STAGE REGISTER {index + 1}/5</span>
                          <span>{step.status}</span>
                        </div>
                      </div>
                    </div>

                    {/* Empty opposite-side spaceholder spacer */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =======================================
            SECTION 8: CONCLUSION CINEMATIC DESIGN
           ======================================= */}
        <section id="conclusion" className="relative rounded-sm overflow-hidden glass-panel border-white/10 min-h-[450px] flex flex-col justify-end p-8 sm:p-12 md:p-16 print-page-break">
          {/* Panoramic Backdrops */}
          <div className="absolute inset-0 z-0">
            <img 
              src="/src/assets/images/luxury_suv_dusk_1780677165885.png" 
              alt="Luxury modern electric SUV cruising down winding roads in mountainous Canadian terrain." 
              className="w-full h-full object-cover transition duration-1000 select-none brightness-[0.6] contrast-[1.05]"
              referrerPolicy="no-referrer"
            />
            {/* Gradient heavy shadows block integration to maintain typography readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/80 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B]/90 via-[#0A0A0B]/35 to-transparent" />
          </div>

          {/* Foreground outlays */}
          <div className="relative z-10 max-w-2xl space-y-6 text-left">
            <div className="space-y-2">
              <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] bg-[#D4AF37]/10 px-3 py-1 rounded-sm border border-[#D4AF37]/25 inline-block uppercase font-bold">
                SYSTEM CONCLUSION
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-light text-white tracking-tight leading-tight">
                The Future Of Vehicle Intelligence Begins Here.
              </h2>
            </div>

            <div className="space-y-2 text-white/70 text-sm font-light leading-relaxed">
              <p className="font-semibold tracking-wide text-brand-secondary">
                Privacy First. Intelligence Local. Control Yours.
              </p>
              <p className="text-white/50 text-xs tracking-wide">
                With Canadian engineering at our core and hardware-isolated digital cryptographic enclaves, Astrateq delivers genuine physical sovereignty over the data signals your vehicle constantly generates. Welcome to the edge intelligence revolution.
              </p>
            </div>

            <div className="pt-6 flex flex-wrap items-center gap-6 border-t border-white/10">
              {/* Astrateq official seal design */}
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-sm bg-white/5 border border-white/10">
                  <Icons.Activity className="w-5 h-5 text-brand-primary" />
                </div>
                <div>
                  <p className="text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-none">SIGNATURE OF COMPATIBILITY</p>
                  <p className="text-xs font-display font-medium text-white tracking-wider mt-1">Astrateq Hardware Validation Labs</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER AREA */}
      <footer className="glass-panel border-t border-white/5 mt-16 sm:mt-24 py-12 md:py-16 no-print bg-[#0A0A0B]/80 text-left" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start justify-between">
            
            <div className="md:col-span-4 space-y-4">
              <div className="flex items-center gap-2">
                <Icons.Activity className="w-5 h-5 text-brand-primary" />
                <span className="font-display font-semibold text-lg text-white uppercase tracking-wider">Astrateq Gadgets</span>
              </div>
              <p className="text-white/40 text-xs leading-relaxed max-w-sm font-light">
                Sovereign offline-first diagnostic systems, delivering high-speed cybersecurity integrations and local edge intelligence frameworks directly to luxury automobile configurations.
              </p>
              <p className="text-brand-primary text-[10px] font-mono uppercase tracking-[0.2em]">
                Drive Safer. Drive Smarter.
              </p>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-[10px] font-mono text-[#F2E2B0] tracking-widest uppercase font-bold">CORE POSITIONING STATIONS</h4>
              <ul className="space-y-2 text-xs text-white/50 font-light">
                {COMPANY_INFO.corePositioning.map((item, id) => (
                  <li key={id} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-sm bg-brand-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <h4 className="text-[10px] font-mono text-[#F2E2B0] tracking-widest uppercase font-bold">DECRYPTED REPORT METADATA</h4>
              <div className="bg-neutral-900/60 border border-white/5 p-4 rounded-sm text-[11px] font-mono text-white/40 space-y-2 max-w-sm">
                <div>
                  <span className="text-gray-600 uppercase">DOCUMENT ID:</span> <span className="text-white">AST-DG-0982-FND</span>
                </div>
                <div>
                  <span className="text-gray-600 uppercase">DECRYPT KEYS:</span> <span className="text-brand-primary">ACTIVE STATE SHA-256</span>
                </div>
                <div>
                  <span className="text-gray-600 uppercase">OFFICIAL DOMAIN:</span> <a href="https://reports.astrateqgadgets.com/diagnostics" className="text-brand-secondary hover:underline">{COMPANY_INFO.hostedUrl}</a>
                </div>
                <div className="pt-2 text-[10px] text-gray-500 italic leading-relaxed border-t border-white/5">
                  * Certified compliant with Toronto-Area hardware security protocols in edge testing frameworks.
                </div>
              </div>
            </div>

          </div>

          <div className="border-t border-white/5 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-gray-500 gap-4">
            <p>© 2026 Astrateq Gadgets Inc. Sovereign Drive Protocol. All rights reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition">Privacy Matrix</a>
              <a href="#" className="hover:text-white transition">Canadian Licensing</a>
              <a href="#" className="hover:text-white transition">Edge Protocols</a>
            </div>
          </div>
        </div>
      </footer>

      {/* SCROLL TO TOP FLOATING BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 p-3 rounded-sm bg-brand-primary text-[#030C24] shadow-lg border border-brand-primary/45 hover:bg-[#FAF9F6] hover:text-[#030C24] transition-all duration-300 z-50 cursor-pointer flex items-center justify-center glow-cyan"
            aria-label="Scroll to top"
            id="scroll-to-top-btn"
          >
            <Icons.ChevronUp className="w-5 h-5 stroke-[2.5]" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
