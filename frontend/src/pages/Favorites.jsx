import { useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import api, { errorText } from '../services/api';
import { useAuth } from '../context/Auth';
export default function Favorites() {
  const { token } = useAuth(), [list, setList] = useState(null), [error, setError] = useState('');
  const fail = e => setError(errorText(e));
  const load = () => api.get('/favorites').then(r => setList(r.data)).catch(fail);
  useEffect(() => { if (token) load(); }, [token]);
  if (!token) return <Navigate to="/login" />;
  if (error || !list) return <p>{error || 'Loading…'}</p>;
  if (!list.length) return <p>No favorites yet. Save a destination to see it here.</p>;
  return <ul className="space-y-3">{list.filter(x => x.destinationId).map(x => <li key={x._id} className="flex justify-between rounded bg-white p-3 shadow"><Link to={`/destinations/${x.destinationId._id}`}>{x.destinationId.name}</Link>
    <button className="text-red-700" onClick={() => api.delete(`/favorites/${x.destinationId._id}`).then(load).catch(fail)}>Remove</button></li>)}</ul>;
}
