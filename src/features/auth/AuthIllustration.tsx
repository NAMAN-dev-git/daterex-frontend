import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, TrendingUp, Sparkles } from 'lucide-react';

// Static, decorative illustration for the auth right panel. Represents a
// preview of dashboard, floating KPI cards and AI visualisations.
export function AuthIllustration() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink text-white">
      {/* Background grid + glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden
        className="absolute -left-24 top-1/3 h-[420px] w-[420px] rounded-full bg-brand-600/40 blur-[110px]"
      />
      <div
        aria-hidden
        className="absolute -right-24 -bottom-24 h-[380px] w-[380px] rounded-full bg-accent/30 blur-[100px]"
      />

      {/* Copy */}
      <div className="relative z-10 flex h-full flex-col justify-between p-12">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-pill border border-white/15 bg-white/5 px-3 py-1 text-caption font-medium uppercase tracking-[0.12em] text-white/80 backdrop-blur">
            <Sparkles className="h-3 w-3 text-accent" />
            AI business intelligence
          </span>
          <h2 className="mt-6 max-w-md text-page-title font-semibold leading-tight tracking-tight">
            The command center your team has been waiting for.
          </h2>
          <p className="mt-3 max-w-md text-body text-white/70">
            Executive reports, forecasts and decisions — generated in seconds from your live
            business data.
          </p>
        </div>

        {/* Preview card cluster */}
        <div className="relative mx-auto mt-auto w-full max-w-md">
          <motion.div
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-caption font-semibold uppercase tracking-[0.14em] text-white/60">
                  Revenue forecast
                </div>
                <div className="mt-1 text-section-title font-semibold">$4.28M</div>
              </div>
              <span className="inline-flex items-center gap-1 rounded-pill bg-emerald-500/15 px-2.5 py-1 text-caption font-semibold text-emerald-400">
                <TrendingUp className="h-3 w-3" />
                +12.4%
              </span>
            </div>
            {/* Fake spark chart */}
            <div className="mt-5 flex items-end gap-1.5">
              {[24, 30, 22, 42, 38, 55, 48, 66, 60, 82, 75, 96].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-brand-600/70 to-brand-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <div className="mt-2 flex items-center justify-between text-caption text-white/50">
              <span>Jan</span>
              <span>Jun</span>
              <span>Dec</span>
            </div>
          </motion.div>

          {/* Floating KPI cards */}
          <motion.div
            initial={{ opacity: 0, y: 20, rotate: -3 }}
            animate={{ opacity: 1, y: 0, rotate: -6 }}
            transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -left-8 -top-8 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-pop backdrop-blur"
          >
            <div className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4 text-brand-400" />
              <span className="text-caption font-semibold uppercase tracking-[0.14em] text-white/60">
                AOV
              </span>
            </div>
            <div className="mt-1 text-card-title font-semibold">$248</div>
            <div className="text-caption text-emerald-400">+2.1%</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20, rotate: 3 }}
            animate={{ opacity: 1, y: 0, rotate: 5 }}
            transition={{ delay: 0.5, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -right-6 -bottom-6 rounded-2xl border border-white/10 bg-white/[0.06] p-4 shadow-pop backdrop-blur"
          >
            <div className="flex items-center gap-2">
              <ArrowUpRight className="h-4 w-4 text-accent" />
              <span className="text-caption font-semibold uppercase tracking-[0.14em] text-white/60">
                Confidence
              </span>
            </div>
            <div className="mt-1 text-card-title font-semibold">98.4%</div>
            <div className="text-caption text-white/60">Model v2.1</div>
          </motion.div>
        </div>

        {/* Trust chips */}
        <div className="relative z-10 mt-10 flex flex-wrap items-center gap-3 text-caption font-medium uppercase tracking-[0.12em] text-white/50">
          <span className="rounded-full border border-white/10 px-3 py-1">SOC 2</span>
          <span className="rounded-full border border-white/10 px-3 py-1">GDPR</span>
          <span className="rounded-full border border-white/10 px-3 py-1">HIPAA Ready</span>
          <span className="rounded-full border border-white/10 px-3 py-1">ISO 27001</span>
        </div>
      </div>
    </div>
  );
}
