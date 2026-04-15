const features = [
  "React 18 app bundled with Vite for fast production builds",
  "Multi-stage Docker image with Node builder and Nginx runtime",
  "Nginx configured for gzip, caching, and SPA route fallback",
  "GitHub Actions workflow for tests, build, Docker image, GHCR push, and Slack notifications"
];

export default function App() {
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
  const appTitle = import.meta.env.VITE_APP_TITLE || __APP_TITLE__;

  return (
    <main className="app-shell">
      <section className="hero-card">
        <p className="eyebrow">Production Ready Deployment Starter</p>
        <h1>{appTitle}</h1>
        <p className="lead">
          This standalone React project is prepared for containerized production delivery with
          environment-aware builds and CI/CD automation.
        </p>

        <div className="info-grid">
          <article>
            <span className="label">Runtime</span>
            <strong>React 18 + Vite</strong>
          </article>
          <article>
            <span className="label">Container Port</span>
            <strong>8080</strong>
          </article>
          <article>
            <span className="label">API Base URL</span>
            <strong>{apiBaseUrl}</strong>
          </article>
        </div>
      </section>

      <section className="feature-grid">
        {features.map((feature) => (
          <article key={feature} className="feature-card">
            <h2>Included</h2>
            <p>{feature}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
