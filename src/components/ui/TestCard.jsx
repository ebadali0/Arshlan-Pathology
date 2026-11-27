import { ArrowUpRight, Droplet, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TestCard({ test }) {
  return (
    <article className="test-card">
      <div className="test-card-top"><span className="test-icon"><Droplet size={20}/></span><span className="test-category">{test.category}</span></div>
      <h3>{test.name}</h3>
      <p>{test.description}</p>
      <div className="test-meta"><span><Clock3 size={15}/> {test.reportTime}</span><strong>{test.price}</strong></div>
      <Link to="/book-appointment" state={{ selectedTest: test.name }} className="text-link">Book this test <ArrowUpRight size={16}/></Link>
    </article>
  );
}
