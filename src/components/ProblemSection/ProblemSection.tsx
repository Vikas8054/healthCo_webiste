import { useLayoutEffect, useRef, useState } from 'react';
import { FileText, Table2, XCircle, Mail, AlertTriangle, Phone, Users, Clock, CalendarX } from 'lucide-react';
import './ProblemSection.css';

const PROBLEMS = [
  {
    icon: FileText,
    title: 'Referrals stuck in the fax queue',
    desc: 'Requisitions arrive by fax, often handwritten. Someone has to read each one, key it in, pick the modality and room, then phone the patient — typically a day to a day and a half from fax to booked.',
  },
  {
    icon: Table2,
    title: 'Rules only your staff know',
    desc: "Exam lengths by modality, sonographer competencies, rooms, prep windows and multi-exam sequencing live in people's heads. That is why patients have never been able to book imaging themselves.",
  },
  {
    icon: XCircle,
    title: 'Unprepared patients and no-shows',
    desc: 'A patient who ate before a fasting ultrasound, or forgot the appointment, becomes an empty room and a reschedule.',
  },
  {
    icon: Phone,
    title: 'The 7:40am phone peak',
    desc: "Two staff, three lines, forty callers. The overflow isn't recorded anywhere — the caller simply hangs up.",
  },
  {
    icon: AlertTriangle,
    title: 'After hours goes to voicemail',
    desc: 'Every patient who tries to book between 5pm and 8am leaves a message, calls back, or calls another clinic. Nobody counts the third group.',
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
        <h2>The bookings you lose never show up on your P&amp;L</h2>
        <p className="problem-desc">
          Nobody counts the patient who hung up at 7:40am, the referral that sat in the fax tray overnight, or the caller who reached voicemail at 7pm and booked somewhere else. Imaging scheduling is genuinely hard — modality rules, prep windows, rooms, staff and requisitions — so it has always needed a person on the phone.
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
                    <p className="diagram-title">Referrals</p>
                    <p className="diagram-sub">Faxed requisitions</p>
                  </div>
                  <span className="diagram-badge badge-red">Waiting</span>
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
                    <p className="diagram-title">Prep questions</p>
                    <p className="diagram-sub">Calls &amp; emails</p>
                  </div>
                  <span className="diagram-badge badge-blue">Repeated</span>
                </div>
                <div className="skeleton-lines">
                  <span></span>
                </div>
              </div>

              <div className="diagram-card" ref={(el) => { leftCardRefs.current[2] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-blue"><Phone size={14} /></div>
                  <div>
                    <p className="diagram-title">Phone lines</p>
                    <p className="diagram-sub">Peak 8:30–9:30am</p>
                  </div>
                  <span className="diagram-badge badge-slate">Saturated</span>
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
                    <p className="diagram-title">Rules &amp; rosters</p>
                    <p className="diagram-sub">Staff memory</p>
                  </div>
                  <span className="diagram-badge badge-green">Not written down</span>
                </div>
                <div className="skeleton-lines">
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>

            <div className="diagram-col diagram-col-right">
              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[0] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-red"><Users size={14} /></div>
                  <div>
                    <p className="diagram-title">Front desk</p>
                    <p className="diagram-sub">Manual work</p>
                  </div>
                  <span className="diagram-badge badge-red">High load</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">Manual keying</p>
                    <p className="stat-value stat-red">Every referral</p>
                  </div>
                  <div>
                    <p className="stat-label">Hold time</p>
                    <p className="stat-value">Unmeasured</p>
                  </div>
                </div>
              </div>

              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[1] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-amber"><Clock size={14} /></div>
                  <div>
                    <p className="diagram-title">Overflow</p>
                    <p className="diagram-sub">Callers who give up</p>
                  </div>
                  <span className="diagram-badge badge-amber">Saturated</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">Dropped calls</p>
                    <p className="stat-value stat-red">Never recorded</p>
                  </div>
                </div>
              </div>

              <div className="diagram-card diagram-card-impact" ref={(el) => { rightCardRefs.current[2] = el; }}>
                <div className="diagram-card-head">
                  <div className="diagram-icon diagram-icon-red"><CalendarX size={14} /></div>
                  <div>
                    <p className="diagram-title">Schedule</p>
                    <p className="diagram-sub">Lost capacity</p>
                  </div>
                  <span className="diagram-badge badge-red">High load</span>
                </div>
                <div className="impact-stats">
                  <div>
                    <p className="stat-label">No-shows</p>
                    <p className="stat-value">Written off</p>
                  </div>
                  <div>
                    <p className="stat-label">Empty slots</p>
                    <p className="stat-value stat-amber">Every week</p>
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
