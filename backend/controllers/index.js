import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Destination, Favorite } from '../models/index.js';
const session = u => ({ token: jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' }), user: { id: u._id, name: u.name } });
const fail = (res, code, message) => res.status(code).json({ message });
export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || String(password || '').length < 8) return fail(res, 400, 'Name, valid email and 8+ character password required');
  res.status(201).json(session(await User.create({ name, email, password: await bcrypt.hash(String(password), 10) })));
}
export async function login(req, res) {
  const u = await User.findOne({ email: String(req.body.email).toLowerCase() }).select('+password');
  if (!u || !await bcrypt.compare(String(req.body.password), u.password)) return fail(res, 401, 'Invalid credentials');
  res.json(session(u));
}
export async function list(req, res) {
  const s = String(req.query.search || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const q = { $or: [{ name: new RegExp(s, 'i') }, { location: new RegExp(s, 'i') }] };
  if (req.query.category) q.category = String(req.query.category);
  res.json(await Destination.find(q).sort('name'));
}
export async function one(req, res) {
  const d = await Destination.findById(req.params.id);
  d ? res.json(d) : fail(res, 404, 'Destination not found');
}
export const favorites = {
  list: async (req, res) => res.json(await Favorite.find({ userId: req.user._id }).populate('destinationId')),
  add: async (req, res) => {
    if (!await Destination.exists({ _id: String(req.body.destinationId) })) return fail(res, 404, 'Destination not found');
    res.status(201).json(await Favorite.create({ userId: req.user._id, destinationId: req.body.destinationId }));
  },
  remove: async (req, res) => { await Favorite.deleteOne({ userId: req.user._id, destinationId: req.params.id }); res.status(204).end(); }
};
