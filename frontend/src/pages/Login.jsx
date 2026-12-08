import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { errorText } from '../services/api';
import { useAuth } from '../context/Auth';
export default function Login() {
  const [isNew, setNew] = useState(false), [f, setF] = useState({}), [error, setError] = useState('');
  const { signIn } = useAuth(), go = useNavigate();
  const input = (k, label, type = 'text') => <input required className="field" type={type} placeholder={label} onChange={e => setF({ ...f, [k]: e.target.value })} />;
  async function submit(e) {
    e.preventDefault();
    if (isNew && f.password !== f.confirm) return setError('Passwords do not match');
    try { signIn((await api.post(`/auth/${isNew ? 'register' : 'login'}`, f)).data.token); go('/'); } catch (err) { setError(errorText(err)); }
  }
  return <form onSubmit={submit} className="mx-auto max-w-sm space-y-3 py-8"><h1 className="text-2xl font-bold">{isNew ? 'Create account' : 'Log in'}</h1>
    {isNew && input('name', 'Full name')}{input('email', 'Email', 'email')}{input('password', 'Password', 'password')}{isNew && input('confirm', 'Confirm password', 'password')}
    <p role="alert" className="text-red-700">{error}</p><button className="btn w-full">{isNew ? 'Register' : 'Log in'}</button>
    <button type="button" className="underline" onClick={() => setNew(!isNew)}>{isNew ? 'I have an account' : 'Create an account'}</button></form>;
}
