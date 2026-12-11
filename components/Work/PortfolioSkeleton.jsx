const CARDS = 6;
const TAGS = ["56px", "72px", "48px"];

// Placeholder grid shown while projects load, so the layout is already in place when cards arrive.
export default function PortfolioSkeleton() {
  return (
    <div
      className="row row-cols-lg-3 row-cols-md-2 row-cols-1 mb-n6 mt-6"
      role="status"
      aria-live="polite"
      aria-label="Loading projects"
    >
      {Array.from({ length: CARDS }, (_, i) => (
        <div key={i} className="col mb-6">
          <div className="pf-skel-card" style={{ "--i": i }} aria-hidden="true">
            <div className="pf-skel-bar pf-skel-banner" />
            <div className="pf-skel-bar pf-skel-line" style={{ width: "100%" }} />
            <div className="pf-skel-bar pf-skel-line" style={{ width: "92%" }} />
            <div className="pf-skel-bar pf-skel-line" style={{ width: "68%" }} />
            <div className="pf-skel-tags">
              {TAGS.map((w, t) => (
                <span key={t} className="pf-skel-bar pf-skel-tag" style={{ width: w }} />
              ))}
            </div>
            <div className="pf-skel-bar pf-skel-btn" />
          </div>
        </div>
      ))}
      <span className="visually-hidden">Loading projects</span>
    </div>
  );
}
