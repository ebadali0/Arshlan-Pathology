import { Link } from 'react-router-dom';
export default function NotFoundPage() {
  return <section className="page-section"><div className="container not-found"><span className="eyebrow">404 ERROR</span><h1>Page not found</h1><p>The page you are looking for may have moved.</p><Link to="/" className="button button-primary">Back to home</Link></div></section>;
}
