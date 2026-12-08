import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/Auth';
import Home from './pages/Home';
import Details from './pages/Details';
import Login from './pages/Login';
import Favorites from './pages/Favorites';
import './index.css';
function App() {
  const { token, signOut } = useAuth();
  return <>
    <nav className="sticky top-0 flex gap-4 bg-white p-4 shadow"><Link to="/" className="mr-auto font-bold text-blue-800">Local Tourism Portal</Link>
      {token ? <><Link to="/favorites">Favorites</Link><button onClick={signOut}>Log out</button></> : <Link to="/login">Log in</Link>}</nav>
    <main className="mx-auto max-w-5xl p-4"><Routes>
      <Route path="/" element={<Home />} /><Route path="/destinations/:id" element={<Details />} />
      <Route path="/login" element={<Login />} /><Route path="/favorites" element={<Favorites />} />
      <Route path="*" element={<p>Page not found. <Link to="/">Go home</Link></p>} />
    </Routes></main>
  </>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><AuthProvider><App /></AuthProvider></BrowserRouter>);
