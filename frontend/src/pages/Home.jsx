import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api, { errorText } from '../services/api';
export default function Home() {
  const [search, setSearch] = useState(''), [category, setCategory] = useState('');
  const [list, setList] = useState(null), [error, setError] = useState('');
  useEffect(() => {
    let live = true;
    api.get('/destinations', { params: { search, category } }).then(r => { if (live) { setList(r.data); setError(''); } }).catch(e => live && setError(errorText(e)));
    return () => { live = false; };
  }, [search, category]);
  return <>
    <header className="rounded-2xl bg-gradient-to-br from-blue-900 to-emerald-700 px-6 py-14 text-white"><h1 className="text-3xl font-bold md:text-5xl">Discover Beautiful Destinations Near You</h1></header>
    <div className="my-5 grid gap-3 sm:grid-cols-2">
      <input className="field" placeholder="Search name or location" value={search} onChange={e => setSearch(e.target.value)} />
      <select className="field" value={category} onChange={e => setCategory(e.target.value)}><option value="">All categories</option>{['Historical','Nature','Religious','Museum','Entertainment'].map(c => <option key={c}>{c}</option>)}</select>
    </div>
    {error ? <p>{error}</p> : !list ? <p>Loading…</p> : !list.length ? <p>No destinations match. Try another search.</p> :
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{list.map(d => <Link key={d._id} to={`/destinations/${d._id}`} className="rounded-xl border-t-4 border-emerald-600 bg-white p-4 shadow"><h2 className="font-semibold">{d.name}</h2><p className="text-sm text-slate-500">{d.location}</p><p>{d.description}</p></Link>)}</div>}
  </>;
}
