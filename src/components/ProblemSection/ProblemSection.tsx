import { useLayoutEffect, useRef, useState } from 'react';
import { FileText, Table2, XCircle, Mail, AlertTriangle, Phone, Users, Clock, CalendarX } from 'lucide-react';
import './ProblemSection.css';

const PROBLEMS = [
  {
    icon: FileText,
    title: 'Manual Referrals & Paperwork',
    desc: 'Faxed documents and scanned intake forms require slow, error-prone manual triage and entry.',
  },
  {
    icon: Table2,
    title: 'Scheduling Resource Gaps',
    desc: 'Managing provider schedules, equipment, and room matches manually leads to slots under-utilization.',
  },
  {
    icon: XCircle,
    title: 'No-Shows & Empty Slots',
    desc: 'Inability to proactively fill cancelled appointments leads to lost clinical capacity and revenue leakage.',
  },
  {
    icon: Mail,
    title: 'Disconnected Channels',
    desc: 'Patient updates are split across portals, SMS, unstructured emails, and phone calls.',
  },
  {
    icon: AlertTriangle,
    title: 'Zero Process Insights',
    desc: 'No real-time tracking of operational delays makes identifying workflow bottlenecks impossible.',
  },
];

// Each entry connects a left source card index to a right target card index.
const CONNECTIONS = [
  { from: 0, to: 0 }, // Patient Referrals -> Staff Overloading
  { from: 1, to: 0 }, // Inbound Inquiries -> Staff Overloading
  { from: 2, to: 1 }, // Patient Hotline -> Patient on Hold
  { from: 3, to: 2 }, // Schedules & Logs -> Appointment Miss
];

type Line = { x1: number; y1: number; x2: number; y2: number };

export function ProblemSection() {
  const diagramRef = useRef<HTMLDivElement>(null);
  const leftCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const rightCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [box, setBox] = useState({ width: 0, height: 0 });
  const [lines, setLines] = useState<Line[]>([]);

  useLayoutEffect(() => {
    const diagramEl = diagramRef.current;
    if (!diagramEl) return;

    const measure = () => {
      const containerRect = diagramEl.getBoundingClientRect();
      setBox({ width: containerRect.width, height: containerRect.height });

      const nextLines = CONNECTIONS.map(({ from, to }) => {
        const fromEl = leftCardRefs.current[from];
        const toEl = rightCardRefs.current[to];
        if (!fromEl || !toEl) return null;

        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();

        return {
          x1: fromRect.right - containerRect.left,
          y1: fromRect.top + fromRect.height / 2 - containerRect.top,
          x2: toRect.left - containerRect.left,
          y2: toRect.top + toRect.height / 2 - containerRect.top,
        };
      }).filter((l): l is Line => l !== null);

      setLines(nextLines);
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(diagramEl);
    leftCardRefs.current.forEach((el) => el && resizeObserver.observe(el));
    rightCardRefs.current.forEach((el) => el && resizeObserver.observe(el));

    return () => resizeObserver.disconnect();
  }, []);

  return (
    <section className="problem-section">
      <div className="container">
        <span className="problem-tag">THE PROBLEM</span>
        <h2>Healthcare Operations Are Too Complex</h2>
        <p className="problem-desc">
          Healthcare teams are overwhelmed with disconnected systems, manual processes, and communication gaps
          that lead to inefficiencies and poor patient experiences.
        </p>

        <div className="problem-layout">
          <div className="problem-list">
            {PROBLEMS.map((p) => (
              <div className="problem-card" key={p.title}>
                <div className="problem-icon">
                  <p.icon size={18} />
                </div>
                <div>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="problem-diagram" ref={diagramRef}>
            {box.width > 0 && (
              <svg
                className="problem-connectors"
                width={box.width}
                height={box.height}
                viewBox={`0 0 ${box.width} ${box.height}`}
              >
                <defs>
                  <marker id="arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                    <path d="M0,0 L6,3 L0,6 Z" fill="#f56b6bff" />
                  </marker>
                </defs>
                {lines.map((l, i) => {
                  const midX = (l.x1 + l.x2) / 2;
                  return (
                    <path
                      key={i}
                      d={`M${l.x1},${l.y1} C${midX},${l.y1} ${midX},${l.y2} ${l.x2},${l.y2}`}
                      className="connector-line"
                      markerEnd="url(#arrow)"
                    />
                  );
                })}
              </svg>
            )}  

            <div className="diagram-col diagram-col-left">
              <div className="diagram-card" ref={(el) => { leftCardRefs.current[0] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-red"><FileText size={14} /></div>
                  <div>
                    <p className="diagram-title">Patient Referrals</p>
                    <p className="diagram-sub">Fax &amp; Scanned PDFs</p>
                  </div>
                  <span className="diagram-badge badge-red">Manual</span>
                </div>
                <div className="skeleton-lines">
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="diagram-card" ref={(el) => { leftCardRefs.current[1] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-blue"><Mail size={14} /></div>
                  <div>
                    <p className="diagram-title">Inbound Inquiries</p>
                    <p className="diagram-sub">Unstructured Emails</p>
                  </div>
                  <span className="diagram-badge badge-blue">Sorting</span>
                </div>
                <div className="skeleton-lines">
                  <span></span>
                </div>
              </div>

              <div className="diagram-card" ref={(el) => { leftCardRefs.current[2] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-blue"><Phone size={14} /></div>
                  <div>
                    <p className="diagram-title">Patient Hotline</p>
                    <p className="diagram-sub">Calls &amp; Voicemails</p>
                  </div>
                  <span className="diagram-badge badge-slate">Untracked</span>
                </div>
                <div className="waveform">
                  {[4, 9, 14, 8, 5, 11, 6].map((h, i) => (
                    <span key={i} style={{ height: `${h}px` }}></span>
                  ))}
                </div>
              </div>

              <div className="diagram-card" ref={(el) => { leftCardRefs.current[3] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-green"><Table2 size={14} /></div>
                  <div>
                    <p className="diagram-title">Schedules &amp; Logs</p>
                    <p className="diagram-sub">Excel &amp; Sheets</p>
                  </div>
                  <span className="diagram-badge badge-green">Out of Sync</span>
                </div>
                <table className="mini-table">
                  <thead>
                    <tr><th>Name</th><th>Time</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Sarah M.</td><td>09:30 AM</td><td className="status-delayed">Delayed</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="diagram-col diagram-col-right">
              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[0] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-red"><Users size={14} /></div>
                  <div>
                    <p className="diagram-title">Staff Overloading</p>
                    <p className="diagram-sub">Manual Intake Triage</p>
                  </div>
                  <span className="diagram-badge badge-red">94% Burnout</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">Triage Load</p>
                    <p className="stat-value stat-red">High Risk</p>
                  </div>
                  <div>
                    <p className="stat-label">Avg. Manual time</p>
                    <p className="stat-value stat-red">6.5 hrs/day</p>
                  </div>
                </div>
              </div>

              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[1] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-amber"><Clock size={14} /></div>
                  <div>
                    <p className="diagram-title">Patient on Hold</p>
                    <p className="diagram-sub">Busy Hotline Queues</p>
                  </div>
                  <span className="diagram-badge badge-amber">On Call</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">Hold Duration</p>
                    <p className="stat-value">12.4 mins</p>
                  </div>
                  <div>
                    <p className="stat-label">Dropped Calls</p>
                    <p className="stat-value stat-red">35.2%</p>
                  </div>
                </div>
              </div>

              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[2] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-red"><CalendarX size={14} /></div>
                  <div>
                    <p className="diagram-title">Appointment Miss</p>
                    <p className="diagram-sub">No-Shows &amp; Empty Slots</p>
                  </div>
                  <span className="diagram-badge badge-red">Revenue Loss</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">No-Show Rate</p>
                    <p className="stat-value">22% Avg</p>
                  </div>
                  <div>
                    <p className="stat-label">Unfilled Slots</p>
                    <p className="stat-value stat-amber">18 / week</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
