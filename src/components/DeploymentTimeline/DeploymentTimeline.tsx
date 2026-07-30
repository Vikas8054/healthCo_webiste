import './DeploymentTimeline.css';

type DeploymentTimelineProps = {
  heading?: string;
  steps: string[];
};

export function DeploymentTimeline({ heading = 'How We Deploy This Model', steps }: DeploymentTimelineProps) {
  return (
    <section className="deploy-timeline-section">
      <div className="container">
        <span className="deploy-timeline-heading">{heading}</span>

        <div className="deploy-timeline">
          {steps.map((step, i) => (
            <div className="deploy-timeline-item" key={i}>
              <div className="deploy-timeline-marker">
                <span className="deploy-timeline-dot"></span>
                {i < steps.length - 1 && <span className="deploy-timeline-line"></span>}
              </div>
              <div className="deploy-timeline-content">
                <span className="deploy-timeline-step">Step {String(i + 1).padStart(2, '0')}</span>
                <p>{step}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
