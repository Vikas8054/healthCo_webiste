import { useMemo, useState } from 'react';
import { Calculator, Sparkles, TrendingUp, CheckCircle2, ArrowRight } from 'lucide-react';
import './ROICalculatorSection.css';

// Formula from the HealthCo content handover (per site, per month):
// zeroTouch = apptsPerDay x 22 x 0.15
// hours = (zeroTouch x 5 + referrals x 10) / 60
// staffValue = hours x 21.63
// afterHoursAppts = zeroTouch x afterHoursShare ; afterHoursRev = afterHoursAppts x 45
// fee = 1,990 per location ; net = (staffValue + afterHoursRev - fee) x locations
// ratio = (staffValue + afterHoursRev) / fee
const WORKING_DAYS = 22;
const ONLINE_SHARE = 0.15;
const MIN_PER_BOOKING = 5;
const MIN_PER_REFERRAL = 10;
const STAFF_HOURLY_COST = 21.63;
const REVENUE_PER_APPT = 45;
const FEE_PER_LOCATION = 1990;

type SliderKey = 'sites' | 'apptsPerDay' | 'referrals' | 'afterHours';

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
  { key: 'sites', label: 'Clinic locations', min: 1, max: 15, default: 1, minLabel: '1', maxLabel: '15', suffix: (v) => (v === 1 ? '1 location' : `${v} locations`) },
  { key: 'apptsPerDay', label: 'Bookable appointments per day, per site (excl. walk-in X-ray)', min: 25, max: 250, default: 80, minLabel: '25', maxLabel: '250', suffix: (v) => `${v} / day` },
  { key: 'referrals', label: 'Faxed referrals per month, per site', min: 50, max: 1800, default: 400, minLabel: '50', maxLabel: '1,800', suffix: (v) => `${v.toLocaleString('en-CA')} / month` },
  { key: 'afterHours', label: 'Share of booking demand outside opening hours', min: 10, max: 40, default: 30, minLabel: '10%', maxLabel: '40%', suffix: (v) => `${v}%` },
];

function formatMoney(n: number) {
  const sign = n < 0 ? '-' : '';
  return `${sign}C$${Math.abs(Math.round(n)).toLocaleString('en-CA')}`;
}

export function ROICalculatorSection() {
  const [values, setValues] = useState<Record<SliderKey, number>>(() =>
    Object.fromEntries(SLIDERS.map((s) => [s.key, s.default])) as Record<SliderKey, number>
  );

  const results = useMemo(() => {
    const { sites, apptsPerDay, referrals, afterHours } = values;
    const zeroTouch = apptsPerDay * WORKING_DAYS * ONLINE_SHARE;
    const hoursPerSite = (zeroTouch * MIN_PER_BOOKING + referrals * MIN_PER_REFERRAL) / 60;
    const staffValuePerSite = hoursPerSite * STAFF_HOURLY_COST;
    const afterHoursApptsPerSite = zeroTouch * (afterHours / 100);
    const afterHoursRevPerSite = afterHoursApptsPerSite * REVENUE_PER_APPT;

    const hoursSaved = Math.round(hoursPerSite * sites);
    const staffLaborSavings = staffValuePerSite * sites;
    const reclaimedVisits = Math.round(afterHoursApptsPerSite * sites);
    const reclaimedRevenue = afterHoursRevPerSite * sites;
    const licensingCost = FEE_PER_LOCATION * sites;
    const netGain = staffLaborSavings + reclaimedRevenue - licensingCost;
    const roiYield = (staffValuePerSite + afterHoursRevPerSite) / FEE_PER_LOCATION;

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
              <h3>Value Calculator</h3>
              <p>Estimate staff time returned and after-hours bookings captured, using your own numbers.</p>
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
                  style={{ background: `linear-gradient(to right, #0f172a ${percent}%, #e2e8f0 ${percent}%)` }}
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
              Assumptions, from HealthCo data at a live Ontario clinic (Jan–Aug 2026): 5 minutes of staff time per booking taken without a call; 10 minutes saved per referral reviewed; C$21.63/hour loaded staff cost (C$45,000/year); C$45 average exam revenue per appointment; 15% of bookings moving to online, voice or link. Your fee schedule and staffing will differ — this is an estimate, not a guarantee.
            </p>
          </div>
        </div>

        <div className="roi-card roi-output">
          <div className="roi-output-header">
            <span className="roi-output-label">ESTIMATED MONTHLY VALUE</span>
            <span className="roi-ai-badge">
              <Sparkles size={11} /> YOUR INPUTS
            </span>
          </div>

          <p className="roi-gain-label">Estimated monthly value, net of HealthCo fees</p>
          <p className="roi-gain-value">
            {results.netGain < 0 ? 'Talk to us' : formatMoney(results.netGain)}
            {results.netGain >= 0 && <span>/mo</span>}
          </p>
          <p className="roi-gain-sub">
            <TrendingUp size={14} /> Returns about {results.hoursSaved.toLocaleString('en-CA')} staff hours a month
          </p>

          <div className="roi-breakdown">
            <div className="roi-breakdown-row">
              <span>Staff time value</span>
              <span>{formatMoney(results.staffLaborSavings)}/mo</span>
            </div>
            <div className="roi-breakdown-row roi-positive">
              <span>After-hours bookings captured ({results.reclaimedVisits} appointments)</span>
              <span>+{formatMoney(results.reclaimedRevenue)}/mo</span>
            </div>
            <div className="roi-breakdown-row">
              <span>HealthCo Pro Voice (C$1,990 × locations)</span>
              <span>-{formatMoney(results.licensingCost)}/mo</span>
            </div>
          </div>

          <div className="roi-guarantee">
            <div>
              <p className="roi-guarantee-label">VALUE-TO-FEE RATIO</p>
              <p className="roi-guarantee-sub">Estimate from your inputs</p>
            </div>
            <div className="roi-guarantee-value">
              <p>{results.roiYield.toFixed(1)}x</p>
              <span>ESTIMATE</span>
            </div>
          </div>

          <a href="/contact" className="roi-cta">
            Get my free Report Card <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
