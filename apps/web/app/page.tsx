const routes = [
  "/api/tools/calendar/availability",
  "/api/tools/calendar/book",
  "/api/webhooks/voice"
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <section className="hero">
        <span className="eyebrow">Everlast Voice Agent</span>
        <h1>Voice qualification, real booking, measurable outcomes.</h1>
        <p>
          This application provides the foundation for inbound qualification,
          live scheduling, and structured post-call analytics.
        </p>

        <div className="hero-grid">
          <article className="card">
            <h2>Core routes</h2>
            <p>
              Calendar availability, booking, and voice webhook handlers define
              the primary integration surface.
            </p>
          </article>

          <article className="card">
            <h2>Shared contracts</h2>
            <p>
              Qualification rules, scoring weights, and persistence contracts are
              centralized in shared packages.
            </p>
          </article>
        </div>

        <div className="status-grid">
          <article className="card">
            <h3>Conversation set</h3>
            <span className="status-value">3</span>
            <p>Reference call flows cover booking, objections, and no-availability handling.</p>
          </article>

          <article className="card">
            <h3>API routes</h3>
            <span className="status-value">3</span>
            <p>Availability, booking, and voice webhook handlers are in place.</p>
          </article>

          <article className="card">
            <h3>Scoring model</h3>
            <span className="status-value">A/B/C</span>
            <p>Lead evaluation uses explicit weighted qualification criteria.</p>
          </article>
        </div>

        <article className="card">
          <h2>Application routes</h2>
          <ul className="route-list">
            {routes.map((route) => (
              <li key={route}>{route}</li>
            ))}
          </ul>
        </article>
      </section>
    </main>
  );
}
