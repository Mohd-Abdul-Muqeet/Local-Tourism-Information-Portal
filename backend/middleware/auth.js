import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
export const wrap = fn => (req, res, next) => fn(req, res, next).catch(next);
export const protect = wrap(async (req, res, next) => {
  try { req.user = await User.findById(jwt.verify((req.headers.authorization || '').split(' ')[1], process.env.JWT_SECRET).id); } catch {}
  req.user ? next() : res.status(401).json({ message: 'Please log in' });
});
