import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connect from './config/db.js';
import routes from './routes/index.js';
if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET missing');
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }), express.json({ limit: '100kb' }));
app.use((req, res, next) => { req.body ||= {}; next(); });
app.use('/api', routes);
app.use((e, req, res, next) => {
  const code = e.code === 11000 ? 409 : ['ValidationError', 'CastError'].includes(e.name) ? 400 : 500;
  res.status(code).json({ message: { 409: 'Already exists', 400: 'Invalid input', 500: 'Server error' }[code] });
});
await connect();
app.listen(process.env.PORT || 5000, () => console.log('API running'));
