import { X, Activity, ArrowRight } from 'lucide-react';
import './AdapterSpecDrawer.css';

export type Adapter = {
  code: string;
  title: string;
  subtitle: string;
  desc: string;
  specs: string;
  category: string;
};

type AdapterSpecDrawerProps = {
  adapter: Adapter | null;
  onClose: () => void;
};

export function AdapterSpecDrawer({ adapter, onClose }: AdapterSpecDrawerProps) {
  return (
    <div className={`adapter-drawer-overlay ${adapter ? 'open' : ''}`} onClick={onClose}>
      <div className="adapter-drawer" onClick={(e) => e.stopPropagation()}>
        {adapter && (
          <>
            <div className="adapter-drawer-header">
              <span className="adapter-drawer-tag">{adapter.category.toUpperCase()}</span>
              <button className="adapter-drawer-close" onClick={onClose} aria-label="Close">
                <X size={18} />
              </button>
            </div>

            <div className="adapter-drawer-title-row">
              <span className="adapter-drawer-code">{adapter.code}</span>
              <div>
                <h3>{adapter.title}</h3>
                <p className="adapter-drawer-subtitle">{adapter.subtitle}</p>
              </div>
            </div>

            <span className="adapter-drawer-label">Description</span>
            <p className="adapter-drawer-desc">{adapter.desc}</p>

            <div className="adapter-drawer-specs-box">
              <span className="adapter-drawer-specs-label"><Activity size={13} /> Technical Specifications</span>
              <p>{adapter.specs}</p>
            </div>

            <a href="/contact" className="adapter-drawer-cta">
              Request Adapter Integration <ArrowRight size={16} />
            </a>
          </>
        )}
      </div>
    </div>
  );
}
