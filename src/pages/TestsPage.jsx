import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import TestCard from '../components/ui/TestCard.jsx';
import { tests, testCategories } from '../data/tests.js';

export default function TestsPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All Tests');
  const filtered = useMemo(() => tests.filter(test =>
    (category === 'All Tests' || test.category === category) &&
    `${test.name} ${test.description}`.toLowerCase().includes(query.toLowerCase())
  ), [query, category]);

  return <section className="page-section"><div className="container"><SectionHeading eyebrow="TEST DIRECTORY" title="Find the test you need" description="Search our demo test directory or browse by category. Confirm test details with the laboratory before booking." centered/>
    <div className="test-tools"><label className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tests, profiles..." /></label><div className="category-filter"><SlidersHorizontal size={17}/>{testCategories.map(item=><button key={item} className={category===item?'filter-chip active':'filter-chip'} onClick={()=>setCategory(item)}>{item}</button>)}</div></div>
    <p className="results-count">{filtered.length} tests shown</p>
    {filtered.length ? <div className="tests-grid">{filtered.map(test=><TestCard key={test.id} test={test}/>)}</div> : <div className="empty-state"><Search size={28}/><h3>No tests found</h3><p>Try another test name or category.</p></div>}
  </div></section>;
}
