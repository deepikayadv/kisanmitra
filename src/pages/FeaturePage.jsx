import { Link } from "react-router-dom";

export default function FeaturePage({ title, description }) {
  return (
    <section className="page-width feature-page">
      <p className="eyebrow dark">KISANMITRA MODULE</p>
      <h1>{title}</h1>
      <p className="feature-description">{description}</p>
      <div className="migration-note">
        <strong>Migration in progress</strong>
        <p>This page route is connected. Its original feature and data will be moved here in a later migration stage.</p>
      </div>
      <Link className="text-link" to="/">← Back to Home</Link>
    </section>
  );
}
