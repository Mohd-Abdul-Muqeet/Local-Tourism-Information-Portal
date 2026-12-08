import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api, { errorText } from '../services/api';
import { useAuth } from '../context/Auth';
export default function Details() {
  const { id } = useParams(), { token } = useAuth();
  const [d, setD] = useState(), [msg, setMsg] = useState('');
  useEffect(() => { api.get(`/destinations/${id}`).then(r => setD(r.data)).catch(e => setMsg(errorText(e))); }, [id]);
  if (!d) return <p>{msg || 'Loading…'}</p>;
  const save = () => api.post('/favorites', { destinationId: id }).then(() => setMsg('Saved to favorites')).catch(e => setMsg(errorText(e)));
  return <div className="space-y-4"><h1 className="text-3xl font-bold">{d.name}</h1><p>{d.description}</p>
    <p>Location: {d.location}<br />Hours: {d.openingHours}<br />Entry fee: {d.entryFee}</p>
    {token && <button className="btn" onClick={save}>Save to favorites</button>}<p role="status">{msg}</p>
    <iframe title="Map" className="h-72 w-full rounded-xl" src={`https://maps.google.com/maps?q=${d.latitude},${d.longitude}&z=14&output=embed`} /></div>;
}
