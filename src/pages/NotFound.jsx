import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="nf">
      <h1>404</h1>
      <h2>This page could not be found</h2>
      <p>The page you are looking for does not exist or has moved.</p>
      <Link className="text-link" to="/">Back to Home</Link>
    </section>
  );
}
