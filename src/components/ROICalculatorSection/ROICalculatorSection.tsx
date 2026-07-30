import { useMemo, useState } from 'react';
import { Calculator, Sparkles, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import './ROICalculatorSection.css';

// Constants reverse-engineered from the live calculator's outputs at two
// known slider positions — both scenarios solve exactly against these:
// hoursSaved = sites*hoursPerSite*0.775 + referrals*0.25
// reclaimedVisits = referrals*(noShow/100)*0.78 (the stated "78% vacancy recovery rate")
// $24/hr coordinator payroll, $45/reclaimed visit, $1,450/site licensing.
const HOURS_PER_SITE_FACTOR = 0.775;
const FAX_HOURS_PER_REFERRAL = 0.25; // "faxes take 15 mins to process"
const VACANCY_RECOVERY_RATE = 0.78;
const COORDINATOR_HOURLY_RATE = 24;
const REVENUE_PER_VISIT = 45;
const LICENSING_RATE_PER_SITE = 1450;

type SliderKey = 'sites' | 'hoursPerSite' | 'referrals' | 'noShow';

const SLIDERS: {
  key: SliderKey;
  label: string;
  min: number;
  max: number;
  default: number;
  minLabel: string;
  maxLabel: string;
  suffix: (v: number) => string;
}[] = [
  { key: 'sites', label: 'Active Practice Sites', min: 1, max: 15, default: 6, minLabel: '1 site', maxLabel: '15 sites', suffix: (v) => `${v} Locations` },
  { key: 'hoursPerSite', label: 'Weekly Schedulers Administrative Hours (per site)', min: 10, max: 80, default: 10, minLabel: '10 hours', maxLabel: '80 hours', suffix: (v) => `${v} hrs / week` },
  { key: 'referrals', label: 'Monthly Inbound Referrals (faxes & orders)', min: 50, max: 1800, default: 50, minLabel: '50 faxes', maxLabel: '1,800 faxes', suffix: (v) => `${v} / month` },
  { key: 'noShow', label: 'Current Slot Cancellation / No-Show Rate', min: 3, max: 30, default: 3, minLabel: '3% (low)', maxLabel: '30% (high)', suffix: (v) => `${v}%` },
];

function formatMoney(n: number) {
  const sign = n < 0 ? '-' : '';
  return `${sign}$${Math.abs(Math.round(n)).toLocaleString()}`;
}

export function ROICalculatorSection() {
  const [values, setValues] = useState<Record<SliderKey, number>>(() =>
    Object.fromEntries(SLIDERS.map((s) => [s.key, s.default])) as Record<SliderKey, number>
  );

  const results = useMemo(() => {
    const { sites, hoursPerSite, referrals, noShow } = values;
    const hoursSaved = Math.round(sites * hoursPerSite * HOURS_PER_SITE_FACTOR + referrals * FAX_HOURS_PER_REFERRAL);
    const staffLaborSavings = hoursSaved * COORDINATOR_HOURLY_RATE;
    const reclaimedVisits = Math.round(referrals * (noShow / 100) * VACANCY_RECOVERY_RATE);
    const reclaimedRevenue = reclaimedVisits * REVENUE_PER_VISIT;
    const licensingCost = sites * LICENSING_RATE_PER_SITE;
    const netGain = staffLaborSavings + reclaimedRevenue - licensingCost;
    const roiYield = licensingCost > 0 ? (staffLaborSavings + reclaimedRevenue) / licensingCost : 0;

    return { hoursSaved, staffLaborSavings, reclaimedVisits, reclaimedRevenue, licensingCost, netGain, roiYield };
  }, [values]);

  const handleChange = (key: SliderKey, val: number) => {
    setValues((prev) => ({ ...prev, [key]: val }));
  };

  return (
    <section className="roi-section">
      <div className="container-sm roi-grid">
        <div className="roi-card roi-inputs">
          <div className="roi-inputs-header">
            <div className="roi-calc-icon">
              <Calculator size={20} />
            </div>
            <div>
              <h3>HealthCo Yield &amp; ROI Calculator</h3>
              <p>Benchmark potential hours saved and reclaimed diagnostic capacity instantly.</p>
            </div>
          </div>

          <div className="roi-sliders">
            {SLIDERS.map((s) => {
              const percent = ((values[s.key] - s.min) / (s.max - s.min)) * 100;
              return (
              <div className="roi-slider-field" key={s.key}>
                <div className="roi-slider-label-row">
                  <span className="roi-slider-label">{s.label}</span>
                  <span className="roi-slider-value">{s.suffix(values[s.key])}</span>
                </div>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  value={values[s.key]}
                  onChange={(e) => handleChange(s.key, Number(e.target.value))}
                  className="roi-slider"
                  style={{ background: `linear-gradient(to right, #0f172a ${percent}%, var(--border) ${percent}%)` }}
                />
                <div className="roi-slider-range-labels">
                  <span>{s.minLabel}</span>
                  <span>{s.maxLabel}</span>
                </div>
              </div>
              );
            })}
          </div>

          <div className="roi-note">
            <CheckCircle2 size={16} className="roi-note-icon" />
            <p>
              Projections are computed using real partner benchmarks: faxes take 15 mins to process, 70%
              scheduling phone loop reduction, 78% vacancy recovery rate, and standard $24/hr coordinator payroll.
            </p>
          </div>
        </div>

        <div className="roi-card roi-output">
          <div className="roi-output-header">
            <span className="roi-output-label">ESTIMATED MONTHLY YIELD</span>
            <span className="roi-ai-badge">
              <Sparkles size={11} /> AI-OPTIMIZED
            </span>
          </div>

          <p className="roi-gain-label">Total Net Practice Gain</p>
          <p className="roi-gain-value">
            {formatMoney(results.netGain)}
            <span>/mo</span>
          </p>
          <p className="roi-gain-sub">
            <TrendingUp size={14} /> Saves {results.hoursSaved} staff hours monthly
          </p>

          <div className="roi-breakdown">
            <div className="roi-breakdown-row">
              <span>Staff labor savings value</span>
              <span>{formatMoney(results.staffLaborSavings)}/mo</span>
            </div>
            <div className="roi-breakdown-row roi-positive">
              <span>Reclaimed slot revenue ({results.reclaimedVisits} visits)</span>
              <span>+{formatMoney(results.reclaimedRevenue)}/mo</span>
            </div>
            <div className="roi-breakdown-row">
              <span>Software Licensing cost</span>
              <span>-{formatMoney(results.licensingCost)}/mo</span>
            </div>
          </div>

          <div className="roi-guarantee">
            <div>
              <p className="roi-guarantee-label">ROI GUARANTEE</p>
              <p className="roi-guarantee-sub">Based on licensed value</p>
            </div>
            <div className="roi-guarantee-value">
              <p>{results.roiYield.toFixed(1)}x</p>
              <span>ROI YIELD</span>
            </div>
          </div>

          <button className="roi-cta">
            Secure your {results.roiYield.toFixed(1)}x ROI Guarantee <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
