import { motion } from "framer-motion";
import { LucideIcon, Sparkles, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  actions,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
      <div>
        {eyebrow && (
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-orbit-neon/80 mb-2">
            <Sparkles className="h-3 w-3" /> {eyebrow}
          </div>
        )}
        <h1 className="font-display text-4xl md:text-5xl leading-tight tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2 text-orbit-muted max-w-2xl">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2 flex-wrap">{actions}</div>}
    </div>
  );
}

export function KpiCard({
  label,
  value,
  delta,
  icon: Icon,
  accent = "primary",
  note,
}: {
  label: string;
  value: string | number;
  delta?: { value: string; positive?: boolean };
  icon?: LucideIcon;
  accent?: "primary" | "cyan" | "emerald" | "amber" | "rose";
  note?: string;
}) {
  const accentClass = {
    primary: "from-indigo-500/30 to-violet-500/30 text-violet-300",
    cyan: "from-cyan-500/30 to-sky-500/30 text-cyan-300",
    emerald: "from-emerald-500/30 to-teal-500/30 text-emerald-300",
    amber: "from-amber-500/30 to-orange-500/30 text-amber-300",
    rose: "from-rose-500/30 to-pink-500/30 text-rose-300",
  }[accent];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="glass glass-hover relative overflow-hidden p-5"
    >
      <div className={cn("absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br blur-2xl opacity-60", accentClass)} />
      <div className="relative flex items-start justify-between">
        <div>
          <div className="text-xs uppercase tracking-wider text-orbit-muted">{label}</div>
          <div className="mt-2 font-display text-3xl tracking-tight text-white">
            {value}
          </div>
        </div>
        {Icon && (
          <div className={cn("h-10 w-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center bg-gradient-to-br", accentClass)}>
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
      <div className="relative mt-4 flex items-center gap-2 text-xs">
        {delta ? (
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium",
              delta.positive
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-rose-500/10 text-rose-400"
            )}
          >
            {delta.positive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            {delta.value}
          </span>
        ) : null}
        {note && <span className="text-orbit-muted">{note}</span>}
      </div>
    </motion.div>
  );
}

export function StatPill({
  label,
  value,
  tone = "accent",
}: {
  label: string;
  value: string | number;
  tone?: "accent" | "cyan" | "emerald" | "amber" | "rose";
}) {
  const t = {
    accent: "chip-accent",
    cyan: "chip-cyan",
    emerald: "chip-emerald",
    amber: "chip-amber",
    rose: "chip-rose",
  }[tone];
  return (
    <span className={cn("chip", t)}>
      <span className="text-white/70">{label}:</span>
      <span className="font-semibold">{value}</span>
    </span>
  );
}

export function Avatar({
  src,
  name,
  size = 40,
  ring,
}: {
  src: string;
  name: string;
  size?: number;
  ring?: boolean;
}) {
  return (
    <div
      style={{ width: size, height: size }}
      className={cn(
        "shrink-0 rounded-full overflow-hidden bg-white/5",
        ring && "ring-2 ring-orbit-violet/40"
      )}
      title={name}
    >
      <img src={src} alt={name} className="h-full w-full object-cover" />
    </div>
  );
}

export function SectionTitle({
  title,
  hint,
  action,
}: {
  title: string;
  hint?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h3 className="font-display text-xl text-white tracking-tight">{title}</h3>
        {hint && <p className="text-sm text-orbit-muted mt-0.5">{hint}</p>}
      </div>
      {action}
    </div>
  );
}

export function EmptyCard({
  title,
  description,
  icon: Icon,
}: {
  title: string;
  description?: string;
  icon?: LucideIcon;
}) {
  return (
    <div className="glass p-8 text-center">
      {Icon && (
        <div className="mx-auto h-12 w-12 rounded-2xl bg-grad-primary/20 border border-white/10 flex items-center justify-center mb-3">
          <Icon className="h-6 w-6 text-orbit-neon" />
        </div>
      )}
      <div className="font-medium text-white">{title}</div>
      {description && (
        <div className="mt-1 text-sm text-orbit-muted max-w-md mx-auto">
          {description}
        </div>
      )}
    </div>
  );
}

export function MatchBadge({ score }: { score: number }) {
  const tone =
    score >= 90
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-400/40"
      : score >= 80
      ? "bg-cyan-500/15 text-cyan-300 border-cyan-400/40"
      : score >= 70
      ? "bg-violet-500/15 text-violet-300 border-violet-400/40"
      : "bg-amber-500/15 text-amber-300 border-amber-400/40";
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
        tone
      )}
    >
      <Sparkles className="h-3 w-3" /> AI {score}% fit
    </div>
  );
}

export function Sparkline({
  data,
  color = "#22D3EE",
  height = 40,
  width = 120,
}: {
  data: number[];
  color?: string;
  height?: number;
  width?: number;
}) {
  if (!data.length) return null;
  const max = Math.max(...data, 1);
  const step = width / (data.length - 1 || 1);
  const points = data
    .map((v, i) => {
      const x = i * step;
      const y = height - (v / max) * (height - 4) - 2;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`sl-${color.replace("#", "")}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.4" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon
        fill={`url(#sl-${color.replace("#", "")})`}
        points={`0,${height} ${points} ${width},${height}`}
      />
      <polyline
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function AnimatedNumber({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const display = value.toLocaleString();
  return <span className={className}>{display}</span>;
}

export function Dot({
  tone = "emerald",
  pulse,
}: {
  tone?: "emerald" | "amber" | "rose" | "violet" | "cyan";
  pulse?: boolean;
}) {
  const cls = {
    emerald: "bg-emerald-400",
    amber: "bg-amber-400",
    rose: "bg-rose-400",
    violet: "bg-violet-400",
    cyan: "bg-cyan-400",
  }[tone];
  return (
    <span className="relative inline-flex h-2 w-2">
      {pulse && (
        <span
          className={cn(
            "animate-pulse-dot absolute inline-flex h-full w-full rounded-full",
            cls
          )}
        />
      )}
      <span className={cn("relative inline-flex h-2 w-2 rounded-full", cls)} />
    </span>
  );
}
