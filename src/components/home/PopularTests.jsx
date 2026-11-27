import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading.jsx';
import TestCard from '../ui/TestCard.jsx';
import { tests } from '../../data/tests.js';

export default function PopularTests() {
  return <section className="section"><div className="container"><div className="section-row"><SectionHeading eyebrow="POPULAR TESTS" title="Start with the tests people ask about most" description="A quick look at selected tests and health packages."/><Link to="/tests" className="text-link section-more">View all tests <ArrowUpRight size={16}/></Link></div><div className="tests-grid">{tests.filter(t=>t.popular).slice(0,3).map(test=><TestCard key={test.id} test={test}/>)}</div></div></section>;
}
