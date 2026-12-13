import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page-width not-found">
      <p className="eyebrow dark">ERROR 404</p>
      <h1>Page not found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link className="button button-primary" to="/">Go to Home</Link>
    </section>
  );
}
