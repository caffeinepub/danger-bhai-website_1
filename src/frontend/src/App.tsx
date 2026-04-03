import {
  ChevronRight,
  Code2,
  Cpu,
  Lock,
  Menu,
  Search,
  Shield,
  Wifi,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiInstagram, SiTelegram, SiWhatsapp } from "react-icons/si";

// Matrix Rain Canvas Component
function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const chars =
      "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF!@#$%^&*<>/\\|";
    const fontSize = 14;
    let columns = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(7, 11, 13, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      columns = Math.floor(canvas.width / fontSize);
      while (drops.length < columns) drops.push(Math.random() * -100);

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const isGreen = Math.random() > 0.85;
        ctx.fillStyle = isGreen
          ? "rgba(99, 255, 106, 0.9)"
          : "rgba(47, 243, 224, 0.7)";
        ctx.font = `${fontSize}px 'Share Tech Mono', monospace`;
        ctx.fillText(char, i * fontSize, (drops[i] as number) * fontSize);

        if (
          (drops[i] as number) * fontSize > canvas.height &&
          Math.random() > 0.975
        ) {
          drops[i] = 0;
        }
        drops[i] as number;
        drops[i] = (drops[i] as number) + 1;
      }
    };

    const interval = setInterval(draw, 50);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        opacity: 0.13,
        pointerEvents: "none",
      }}
    />
  );
}

// Blinking status dot
function StatusDot({ color }: { color: string }) {
  return (
    <span
      className="animate-blink inline-block w-2 h-2 rounded-full"
      style={{ backgroundColor: color, boxShadow: `0 0 6px ${color}` }}
    />
  );
}

// Service Card
function ServiceCard({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <div
      className="card-dark p-6 group cursor-pointer"
      data-ocid={`services.item.${index}`}
    >
      <div
        className="text-3xl mb-3"
        style={{ filter: "drop-shadow(0 0 8px #2FF3E0)" }}
      >
        {icon}
      </div>
      <h3
        className="font-orbitron text-sm font-bold mb-2 uppercase tracking-wider"
        style={{ color: "#2FF3E0" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed mb-4" style={{ color: "#8FA4A7" }}>
        {description}
      </p>
      <button
        type="button"
        className="btn-neon-cyan text-xs py-1.5 px-3 flex items-center gap-1 group-hover:gap-2 transition-all"
      >
        LEARN MORE <ChevronRight size={12} />
      </button>
    </div>
  );
}

// Tech Card
function TechCard({
  icon,
  title,
  description,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <div className="card-dark p-6 circuit-bg" data-ocid={`tech.item.${index}`}>
      <div
        className="text-4xl mb-3"
        style={{ filter: "drop-shadow(0 0 10px #63FF6A)" }}
      >
        {icon}
      </div>
      <h3
        className="font-orbitron text-sm font-bold mb-2 uppercase tracking-wider"
        style={{ color: "#63FF6A" }}
      >
        {title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "#8FA4A7" }}>
        {description}
      </p>
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navLinks = [
    { label: "SERVICES", id: "services" },
    { label: "FF PANEL", id: "free-fire-panel" },
    { label: "CONTACT", id: "contact" },
  ];

  return (
    <div
      style={{
        backgroundColor: "#070B0D",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      {/* Matrix Rain Background */}
      <MatrixRain />

      {/* Dark vignette overlay */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "radial-gradient(ellipse at center, transparent 30%, rgba(7,11,13,0.7) 100%)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      {/* Content wrapper */}
      <div style={{ position: "relative", zIndex: 2 }}>
        {/* ===== NAVIGATION ===== */}
        <nav
          data-ocid="nav.panel"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 100,
            backgroundColor: "rgba(7, 11, 13, 0.95)",
            borderBottom: "1px solid rgba(47, 243, 224, 0.25)",
            backdropFilter: "blur(12px)",
            boxShadow: "0 0 30px rgba(47, 243, 224, 0.05)",
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Brand */}
              <div className="flex items-center gap-3">
                <span
                  className="text-2xl"
                  style={{ filter: "drop-shadow(0 0 8px #63FF6A)" }}
                >
                  💀
                </span>
                <span className="font-orbitron font-black text-lg md:text-xl tracking-widest glow-green text-neon-green">
                  DANGER BHAI
                </span>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    data-ocid={`nav.${link.id}.link`}
                    className="font-orbitron text-xs font-bold tracking-widest transition-all duration-300"
                    style={{ color: "#8FA4A7" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#2FF3E0";
                      (e.target as HTMLElement).style.textShadow =
                        "0 0 10px #2FF3E0, 0 0 20px #2FF3E0";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#8FA4A7";
                      (e.target as HTMLElement).style.textShadow = "none";
                    }}
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="https://t.me/Dangerbhaiiiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="nav.contact.button"
                  className="btn-neon-cyan text-xs py-2 px-4"
                >
                  JOIN NOW
                </a>
              </div>

              {/* Mobile menu button */}
              <button
                type="button"
                className="md:hidden p-2"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-ocid="nav.menu.toggle"
                style={{ color: "#2FF3E0" }}
                aria-label="Toggle mobile menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
              <div
                className="md:hidden py-4 border-t"
                style={{ borderColor: "rgba(47, 243, 224, 0.2)" }}
              >
                {navLinks.map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="block w-full text-left font-orbitron text-xs font-bold tracking-widest py-3 px-2"
                    style={{ color: "#2FF3E0" }}
                  >
                    {link.label}
                  </button>
                ))}
                <a
                  href="https://t.me/Dangerbhaiiiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-neon-cyan inline-block mt-3 text-xs py-2 px-4"
                >
                  JOIN NOW
                </a>
              </div>
            )}
          </div>
        </nav>

        {/* ===== HERO SECTION ===== */}
        <section
          className="min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-8 pb-16"
          style={{
            background:
              "radial-gradient(ellipse at top left, rgba(47,243,224,0.05) 0%, transparent 50%), radial-gradient(ellipse at bottom right, rgba(99,255,106,0.04) 0%, transparent 50%)",
          }}
        >
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left: Hero Text */}
              <div className="space-y-6">
                {/* Badge */}
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-mono-tech"
                  style={{
                    border: "1px solid rgba(47, 243, 224, 0.4)",
                    color: "#2FF3E0",
                    backgroundColor: "rgba(47, 243, 224, 0.05)",
                  }}
                >
                  <StatusDot color="#2FF3E0" />
                  SYSTEM ONLINE &nbsp;|&nbsp; 💀 EST. 2024 | INDIA
                </div>

                {/* H1 */}
                <div>
                  <h1
                    className="font-orbitron font-black leading-tight"
                    style={{
                      fontSize: "clamp(2rem, 5vw, 3.5rem)",
                      color: "#2FF3E0",
                      textShadow:
                        "0 0 20px #2FF3E0, 0 0 40px rgba(47, 243, 224, 0.5)",
                    }}
                  >
                    HELLO GUYS.
                  </h1>
                  <h2
                    className="font-orbitron font-black animate-glitch leading-tight"
                    style={{
                      fontSize: "clamp(2.5rem, 7vw, 5rem)",
                      color: "#63FF6A",
                    }}
                  >
                    DANGER BHAI
                  </h2>
                </div>

                {/* Tagline */}
                <p
                  className="font-orbitron font-medium tracking-widest text-sm md:text-base"
                  style={{
                    color: "#2FF3E0",
                    textShadow: "0 0 10px rgba(47, 243, 224, 0.5)",
                  }}
                >
                  ETHICAL HACKING. SECURING. DOMINATING.
                </p>

                {/* Description */}
                <p
                  className="text-base leading-relaxed max-w-lg"
                  style={{ color: "#8FA4A7" }}
                >
                  India's #1 ethical hacking community. We provide professional
                  cybersecurity services, Free Fire gaming tools, and
                  educational hacking content. Join thousands of hackers in our
                  community.
                </p>

                {/* CTA Buttons */}
                <div className="flex flex-wrap gap-4">
                  <button
                    type="button"
                    onClick={() => scrollTo("services")}
                    className="btn-neon-green"
                    data-ocid="hero.services.button"
                  >
                    EXPLORE SERVICES
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollTo("free-fire-panel")}
                    className="btn-neon-red"
                    data-ocid="hero.panel.button"
                  >
                    🎮 FF PANEL
                  </button>
                </div>

                {/* Stats row */}
                <div className="flex gap-8 pt-4">
                  {[
                    { val: "5K+", label: "Community Members" },
                    { val: "100+", label: "Clients Served" },
                    { val: "24/7", label: "Support" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div
                        className="font-orbitron font-black text-xl"
                        style={{
                          color: "#63FF6A",
                          textShadow: "0 0 10px #63FF6A",
                        }}
                      >
                        {stat.val}
                      </div>
                      <div className="text-xs" style={{ color: "#8FA4A7" }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Panel Card */}
              <div className="animate-float">
                <div className="panel-card p-6 md:p-8 scanline-overlay relative overflow-hidden">
                  {/* Hacker image */}
                  <div className="flex justify-center mb-6">
                    <div
                      className="relative w-48 h-48 rounded-full overflow-hidden"
                      style={{
                        border: "2px solid rgba(47, 243, 224, 0.4)",
                        boxShadow: "0 0 30px rgba(47, 243, 224, 0.2)",
                      }}
                    >
                      <img
                        src="/assets/generated/hacker-hero.dim_600x700.png"
                        alt="Hacker"
                        className="w-full h-full object-cover object-top"
                      />
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          background:
                            "radial-gradient(ellipse at bottom, rgba(7,11,13,0.8) 0%, transparent 60%)",
                        }}
                      />
                    </div>
                  </div>

                  {/* Panel Title */}
                  <div className="text-center mb-6">
                    <h3
                      className="font-orbitron font-black text-2xl tracking-widest"
                      style={{
                        color: "#FF3B3B",
                        textShadow: "0 0 20px #FF3B3B",
                      }}
                    >
                      FREE FIRE PANEL
                    </h3>
                    <p
                      className="text-xs mt-1 font-tech"
                      style={{ color: "#8FA4A7" }}
                    >
                      EXCLUSIVE GAMING TOOLS & MODIFICATIONS
                    </p>
                  </div>

                  {/* Status Indicators */}
                  <div className="space-y-3 mb-6">
                    {[
                      { label: "AIMBOT", status: "ACTIVE", color: "#2FF3E0" },
                      {
                        label: "WALLHACK",
                        status: "ENABLED",
                        color: "#63FF6A",
                      },
                      {
                        label: "ANTI-BAN",
                        status: "PROTECTED",
                        color: "#FF3B3B",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between px-4 py-3 rounded-lg"
                        style={{
                          backgroundColor: "rgba(0,0,0,0.3)",
                          border: `1px solid ${item.color}40`,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <StatusDot color={item.color} />
                          <span
                            className="font-orbitron text-xs font-bold tracking-wider"
                            style={{ color: item.color }}
                          >
                            {item.label}
                          </span>
                        </div>
                        <span
                          className="font-tech text-xs px-2 py-1 rounded"
                          style={{
                            color: item.color,
                            border: `1px solid ${item.color}60`,
                            backgroundColor: `${item.color}10`,
                            boxShadow: `0 0 10px ${item.color}30`,
                          }}
                        >
                          [{item.status}]
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Social row */}
                  <div
                    className="flex justify-center gap-6 py-4 border-y"
                    style={{ borderColor: "rgba(47, 243, 224, 0.15)" }}
                  >
                    <a
                      href="https://whatsapp.com/channel/0029VbCVs9w23n3b73EpLr0q"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#25D366" }}
                      className="transition-all hover:scale-125"
                      aria-label="WhatsApp Channel"
                    >
                      <SiWhatsapp size={22} />
                    </a>
                    <a
                      href="https://www.instagram.com/dangerbhaiiiiii?igsh=MXVweGZnb2V0cXk5Yw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#E1306C" }}
                      className="transition-all hover:scale-125"
                      aria-label="Instagram"
                    >
                      <SiInstagram size={22} />
                    </a>
                    <a
                      href="https://t.me/hacks999999"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#2AABEE" }}
                      className="transition-all hover:scale-125"
                      aria-label="Telegram Channel"
                    >
                      <SiTelegram size={22} />
                    </a>
                    <a
                      href="https://t.me/Dangerbhaiiiii"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: "#2FF3E0" }}
                      className="transition-all hover:scale-125"
                      aria-label="Contact Telegram"
                    >
                      <SiTelegram size={22} />
                    </a>
                  </div>

                  {/* Trust Badges mini */}
                  <div className="flex flex-wrap justify-center gap-2 pt-4">
                    {[
                      { text: "✅ OFFICIAL", color: "#63FF6A" },
                      { text: "💯 REAL", color: "#2FF3E0" },
                      { text: "🔐 TRUSTED", color: "#FF3B3B" },
                    ].map((badge) => (
                      <span
                        key={badge.text}
                        className="trust-badge text-xs"
                        style={{
                          color: badge.color,
                          borderColor: badge.color,
                          boxShadow: `0 0 8px ${badge.color}40`,
                          backgroundColor: `${badge.color}08`,
                        }}
                      >
                        {badge.text}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ===== ETHICAL HACKING SERVICES ===== */}
        <section
          id="services"
          className="py-20 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(18,26,28,0.5) 50%, transparent 100%)",
          }}
        >
          <div className="max-w-7xl mx-auto">
            {/* Section Header */}
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, #2FF3E0)",
                  }}
                />
                <Shield
                  size={24}
                  style={{
                    color: "#2FF3E0",
                    filter: "drop-shadow(0 0 8px #2FF3E0)",
                  }}
                />
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, #2FF3E0, transparent)",
                  }}
                />
              </div>
              <h2
                className="font-orbitron font-black text-2xl md:text-3xl tracking-widest mb-4"
                style={{ color: "#2FF3E0", textShadow: "0 0 20px #2FF3E0" }}
              >
                WHAT IS ETHICAL HACKING?
              </h2>
              <p
                className="max-w-2xl mx-auto text-sm leading-relaxed"
                style={{ color: "#8FA4A7" }}
              >
                Ethical hacking involves legally breaking into computers and
                devices to test an organization's defenses. Unlike malicious
                hackers, ethical hackers have permission to probe the network —
                and help companies improve security before attackers find
                vulnerabilities.
              </p>
            </div>

            {/* Service Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <ServiceCard
                index={1}
                icon={<Lock size={32} style={{ color: "#2FF3E0" }} />}
                title="PENETRATION TESTING"
                description="Simulate real-world attacks on your systems to identify vulnerabilities before malicious hackers exploit them."
              />
              <ServiceCard
                index={2}
                icon={<Shield size={32} style={{ color: "#63FF6A" }} />}
                title="VULNERABILITY ASSESSMENT"
                description="Comprehensive scanning and analysis of your infrastructure to discover and prioritize security weaknesses."
              />
              <ServiceCard
                index={3}
                icon={<Wifi size={32} style={{ color: "#2FF3E0" }} />}
                title="NETWORK SECURITY"
                description="Analyze network traffic, firewall configurations, and identify unauthorized access points in your network."
              />
              <ServiceCard
                index={4}
                icon={<Search size={32} style={{ color: "#63FF6A" }} />}
                title="REVERSE ENGINEERING"
                description="Decompile and analyze software, malware, and APKs to understand behavior and extract intelligence."
              />
            </div>
          </div>
        </section>

        {/* ===== FREE FIRE PANEL ===== */}
        <section id="free-fire-panel" className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, #FF3B3B)",
                  }}
                />
                <Zap
                  size={24}
                  style={{
                    color: "#FF3B3B",
                    filter: "drop-shadow(0 0 8px #FF3B3B)",
                  }}
                />
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, #FF3B3B, transparent)",
                  }}
                />
              </div>
              <h2
                className="font-orbitron font-black text-2xl md:text-3xl tracking-widest mb-2"
                style={{ color: "#FF3B3B", textShadow: "0 0 20px #FF3B3B" }}
              >
                FREE FIRE PANEL
              </h2>
              <p className="text-sm font-tech" style={{ color: "#8FA4A7" }}>
                EXCLUSIVE GAMING TOOLS & MODIFICATIONS
              </p>
            </div>

            <div className="panel-card p-8 md:p-12" data-ocid="ff-panel.card">
              {/* Status indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {[
                  {
                    label: "AIMBOT",
                    status: "ACTIVE",
                    color: "#2FF3E0",
                    desc: "Auto-aim assistance",
                  },
                  {
                    label: "WALLHACK",
                    status: "ENABLED",
                    color: "#63FF6A",
                    desc: "See through walls",
                  },
                  {
                    label: "ANTI-BAN",
                    status: "PROTECTED",
                    color: "#FF3B3B",
                    desc: "100% safe usage",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="text-center p-4 rounded-xl"
                    style={{
                      background: `radial-gradient(ellipse at center, ${item.color}08 0%, transparent 70%)`,
                      border: `2px solid ${item.color}50`,
                      boxShadow: `0 0 20px ${item.color}20`,
                    }}
                  >
                    <div className="flex justify-center mb-3">
                      <StatusDot color={item.color} />
                    </div>
                    <div
                      className="font-orbitron font-black text-lg tracking-widest mb-1"
                      style={{
                        color: item.color,
                        textShadow: `0 0 15px ${item.color}`,
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      className="font-tech text-xs px-3 py-1 rounded-full inline-block mb-2"
                      style={{
                        color: item.color,
                        border: `1px solid ${item.color}60`,
                        backgroundColor: `${item.color}15`,
                      }}
                    >
                      [{item.status}]
                    </div>
                    <p className="text-xs" style={{ color: "#8FA4A7" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Warning */}
              <div
                className="flex items-center gap-3 px-4 py-3 rounded-lg mb-8 text-sm"
                style={{
                  border: "1px solid rgba(255, 200, 0, 0.3)",
                  backgroundColor: "rgba(255, 200, 0, 0.05)",
                  color: "#FFC800",
                }}
              >
                <span className="text-lg">⚠️</span>
                <span className="font-tech text-xs">
                  EDUCATIONAL PURPOSES ONLY — FOR LEARNING AND RESEARCH
                </span>
              </div>

              {/* Access button */}
              <div className="text-center">
                <a
                  href="https://t.me/Dangerbhaiiiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="ff-panel.access.button"
                  className="btn-neon-red inline-block text-sm py-3 px-8"
                  style={{ fontSize: "0.85rem" }}
                >
                  🎮 ACCESS PANEL
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== PRICING SECTION ===== */}
        <section
          id="contact"
          className="py-20 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(18,26,28,0.4) 50%, transparent 100%)",
          }}
        >
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, #63FF6A)",
                  }}
                />
                <Cpu
                  size={24}
                  style={{
                    color: "#63FF6A",
                    filter: "drop-shadow(0 0 8px #63FF6A)",
                  }}
                />
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, #63FF6A, transparent)",
                  }}
                />
              </div>
              <h2
                className="font-orbitron font-black text-2xl md:text-3xl tracking-widest mb-2"
                style={{ color: "#63FF6A", textShadow: "0 0 20px #63FF6A" }}
              >
                HACKING SERVICES
              </h2>
              <p className="text-sm font-tech" style={{ color: "#8FA4A7" }}>
                PROFESSIONAL ETHICAL HACKING AT COMPETITIVE RATES
              </p>
            </div>

            <div
              className="panel-card p-8 md:p-10 text-center relative overflow-hidden"
              data-ocid="pricing.card"
            >
              {/* Glow background */}
              <div
                style={{
                  position: "absolute",
                  top: "-50%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  width: "200px",
                  height: "200px",
                  background:
                    "radial-gradient(circle, rgba(99,255,106,0.1) 0%, transparent 70%)",
                  pointerEvents: "none",
                }}
              />

              <div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-orbitron font-bold mb-6"
                style={{
                  border: "1px solid rgba(99, 255, 106, 0.4)",
                  color: "#63FF6A",
                  backgroundColor: "rgba(99, 255, 106, 0.08)",
                }}
              >
                ⭐ PREMIUM PACKAGE
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-start justify-center gap-1">
                  <span
                    className="font-orbitron font-black text-2xl mt-2"
                    style={{ color: "#63FF6A" }}
                  >
                    ₹
                  </span>
                  <span
                    className="font-orbitron font-black"
                    style={{
                      fontSize: "clamp(3rem, 10vw, 5rem)",
                      color: "#63FF6A",
                      textShadow:
                        "0 0 30px #63FF6A, 0 0 60px rgba(99,255,106,0.4)",
                      lineHeight: 1,
                    }}
                  >
                    1000
                  </span>
                </div>
                <p
                  className="font-tech text-xs mt-2"
                  style={{ color: "#8FA4A7" }}
                >
                  PER SERVICE / ONE-TIME
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8 text-left max-w-sm mx-auto">
                {[
                  "Account Recovery",
                  "Social Media Hacking (Educational)",
                  "Network Penetration Testing",
                  "Custom Tools & Scripts",
                  "24/7 Support via Telegram",
                ].map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm font-tech"
                    style={{ color: "#C9D4D6" }}
                  >
                    <span style={{ color: "#63FF6A", flexShrink: 0 }}>▶</span>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="https://t.me/Dangerbhaiiiii"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="pricing.contact.button"
                className="btn-neon-green inline-block text-sm py-3 px-10 animate-neon-pulse-green"
              >
                📞 CONTACT NOW
              </a>
            </div>
          </div>
        </section>

        {/* ===== TECH ARSENAL ===== */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 circuit-bg">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center gap-3 mb-4">
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, transparent, #2FF3E0)",
                  }}
                />
                <Code2
                  size={24}
                  style={{
                    color: "#2FF3E0",
                    filter: "drop-shadow(0 0 8px #2FF3E0)",
                  }}
                />
                <div
                  className="flex-1 h-px"
                  style={{
                    background: "linear-gradient(90deg, #2FF3E0, transparent)",
                  }}
                />
              </div>
              <h2
                className="font-orbitron font-black text-2xl md:text-3xl tracking-widest mb-2"
                style={{ color: "#2FF3E0", textShadow: "0 0 20px #2FF3E0" }}
              >
                TECH ARSENAL
              </h2>
              <p className="text-sm font-tech" style={{ color: "#8FA4A7" }}>
                ADVANCED CAPABILITIES & TOOLS
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <TechCard
                index={1}
                icon="⚙️"
                title="REVERSE ENGINEERING"
                description="APK/EXE decompilation, binary analysis, and code extraction for security research."
              />
              <TechCard
                index={2}
                icon="💻"
                title="EXPLOIT DEVELOPMENT"
                description="Custom exploit scripts, buffer overflow attacks, and zero-day vulnerability research."
              />
              <TechCard
                index={3}
                icon="🔐"
                title="CRYPTOGRAPHY"
                description="Advanced encryption/decryption algorithms, hash cracking, and cipher analysis."
              />
              <TechCard
                index={4}
                icon="📡"
                title="NETWORK ANALYSIS"
                description="Deep packet inspection, traffic analysis, and network topology mapping."
              />
            </div>
          </div>
        </section>

        {/* ===== SOCIAL MEDIA LINKS ===== */}
        <section
          className="py-20 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, rgba(18,26,28,0.6) 50%, transparent 100%)",
          }}
        >
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2
                className="font-orbitron font-black text-2xl md:text-3xl tracking-widest mb-2"
                style={{ color: "#2FF3E0", textShadow: "0 0 20px #2FF3E0" }}
              >
                CONNECT WITH DANGER BHAI
              </h2>
              <p
                className="font-orbitron text-xs tracking-widest"
                style={{ color: "#8FA4A7" }}
              >
                JOIN THE COMMUNITY
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp */}
              <a
                href="https://whatsapp.com/channel/0029VbCVs9w23n3b73EpLr0q"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="social.whatsapp.button"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-orbitron font-bold text-sm tracking-wider transition-all duration-300 group"
                style={{
                  backgroundColor: "rgba(37, 211, 102, 0.08)",
                  border: "2px solid rgba(37, 211, 102, 0.4)",
                  color: "#25D366",
                  boxShadow: "0 0 15px rgba(37, 211, 102, 0.1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(37, 211, 102, 0.15)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 25px rgba(37, 211, 102, 0.4)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(37, 211, 102, 0.08)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 15px rgba(37, 211, 102, 0.1)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <SiWhatsapp size={24} />
                <span>WHATSAPP CHANNEL</span>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/dangerbhaiiiiii?igsh=MXVweGZnb2V0cXk5Yw=="
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="social.instagram.button"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-orbitron font-bold text-sm tracking-wider transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(225, 48, 108, 0.08), rgba(131, 58, 180, 0.08))",
                  border: "2px solid rgba(225, 48, 108, 0.4)",
                  color: "#E1306C",
                  boxShadow: "0 0 15px rgba(225, 48, 108, 0.1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 25px rgba(225, 48, 108, 0.4)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 15px rgba(225, 48, 108, 0.1)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <SiInstagram size={24} />
                <span>INSTAGRAM</span>
              </a>

              {/* Telegram Channel */}
              <a
                href="https://t.me/hacks999999"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="social.telegram-channel.button"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-orbitron font-bold text-sm tracking-wider transition-all duration-300"
                style={{
                  backgroundColor: "rgba(42, 171, 238, 0.08)",
                  border: "2px solid rgba(42, 171, 238, 0.4)",
                  color: "#2AABEE",
                  boxShadow: "0 0 15px rgba(42, 171, 238, 0.1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(42, 171, 238, 0.15)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 25px rgba(42, 171, 238, 0.4)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(42, 171, 238, 0.08)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 15px rgba(42, 171, 238, 0.1)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <SiTelegram size={24} />
                <span>TELEGRAM CHANNEL</span>
              </a>

              {/* Contact Telegram */}
              <a
                href="https://t.me/Dangerbhaiiiii"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="social.contact-telegram.button"
                className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl font-orbitron font-bold text-sm tracking-wider transition-all duration-300"
                style={{
                  backgroundColor: "rgba(47, 243, 224, 0.08)",
                  border: "2px solid rgba(47, 243, 224, 0.4)",
                  color: "#2FF3E0",
                  boxShadow: "0 0 15px rgba(47, 243, 224, 0.1)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(47, 243, 224, 0.15)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 25px rgba(47, 243, 224, 0.4)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.backgroundColor =
                    "rgba(47, 243, 224, 0.08)";
                  (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 0 15px rgba(47, 243, 224, 0.1)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(0)";
                }}
              >
                <SiTelegram size={24} />
                <span>CONTACT DANGER BHAI</span>
              </a>
            </div>
          </div>
        </section>

        {/* ===== TRUST BADGES ===== */}
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {[
                { text: "✅ OFFICIAL PLATFORM", color: "#63FF6A" },
                { text: "💯 ORIGINAL & REAL", color: "#2FF3E0" },
                { text: "🔐 100% TRUSTED", color: "#FF3B3B" },
              ].map((badge) => (
                <div
                  key={badge.text}
                  data-ocid="trust.badge"
                  className="trust-badge text-xs animate-neon-pulse-cyan"
                  style={{
                    color: badge.color,
                    borderColor: badge.color,
                    boxShadow: `0 0 15px ${badge.color}30`,
                    backgroundColor: `${badge.color}08`,
                    animation: "none",
                  }}
                >
                  {badge.text}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FOOTER ===== */}
        <footer
          className="py-8 px-4 sm:px-6 lg:px-8 mt-8"
          style={{
            borderTop: "1px solid rgba(47, 243, 224, 0.2)",
            boxShadow: "0 -5px 30px rgba(47, 243, 224, 0.05)",
            backgroundColor: "rgba(7, 11, 13, 0.8)",
          }}
        >
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {/* Left: Copyright */}
              <div className="flex items-center gap-2">
                <span
                  style={{ filter: "drop-shadow(0 0 6px #63FF6A)" }}
                  className="text-xl"
                >
                  💀
                </span>
                <span
                  className="font-orbitron font-bold text-sm"
                  style={{ color: "#63FF6A" }}
                >
                  DANGER BHAI © {new Date().getFullYear()}
                </span>
              </div>

              {/* Center: Quick links */}
              <div className="flex gap-6">
                {[
                  { label: "SERVICES", id: "services" },
                  { label: "FF PANEL", id: "free-fire-panel" },
                  { label: "CONTACT", id: "contact" },
                ].map((link) => (
                  <button
                    type="button"
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="font-tech text-xs transition-colors duration-300"
                    style={{ color: "#8FA4A7" }}
                    onMouseEnter={(e) => {
                      (e.target as HTMLElement).style.color = "#2FF3E0";
                    }}
                    onMouseLeave={(e) => {
                      (e.target as HTMLElement).style.color = "#8FA4A7";
                    }}
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Right: Social icons */}
              <div className="flex items-center gap-4">
                <a
                  href="https://whatsapp.com/channel/0029VbCVs9w23n3b73EpLr0q"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#25D366" }}
                  className="transition-all hover:scale-125"
                  aria-label="WhatsApp"
                >
                  <SiWhatsapp size={18} />
                </a>
                <a
                  href="https://www.instagram.com/dangerbhaiiiiii?igsh=MXVweGZnb2V0cXk5Yw=="
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#E1306C" }}
                  className="transition-all hover:scale-125"
                  aria-label="Instagram"
                >
                  <SiInstagram size={18} />
                </a>
                <a
                  href="https://t.me/Dangerbhaiiiii"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#2AABEE" }}
                  className="transition-all hover:scale-125"
                  aria-label="Telegram"
                >
                  <SiTelegram size={18} />
                </a>
              </div>
            </div>

            {/* Caffeine attribution */}
            <div className="text-center mt-6">
              <p
                className="font-tech text-xs"
                style={{ color: "rgba(143, 164, 167, 0.5)" }}
              >
                © {new Date().getFullYear()} Built with ❤️ using{" "}
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors"
                  style={{ color: "rgba(47, 243, 224, 0.5)" }}
                  onMouseEnter={(e) => {
                    (e.target as HTMLElement).style.color = "#2FF3E0";
                  }}
                  onMouseLeave={(e) => {
                    (e.target as HTMLElement).style.color =
                      "rgba(47, 243, 224, 0.5)";
                  }}
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
