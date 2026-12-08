import 'dotenv/config';
import mongoose from 'mongoose';
import connect from '../config/db.js';
import { Destination } from '../models/index.js';
await connect();
const data = [
 ['Charminar','Historical','Hyderabad',17.3616,78.4747,'Four-minaret monument built in 1591.'],
 ['Golconda Fort','Historical','Hyderabad',17.3833,78.4011,'Hill fort known for its acoustics.'],
 ['Hussain Sagar Lake','Nature','Hyderabad',17.4239,78.4738,'City lake with a Buddha statue.'],
 ['Chowmahalla Palace','Historical','Hyderabad',17.3578,78.4717,'Palace complex of the Nizams.'],
 ['Salar Jung Museum','Museum','Hyderabad',17.3713,78.4804,'Large art and antiques collection.'],
 ['Ramoji Film City','Entertainment','Hyderabad',17.2543,78.6808,'Film studio complex open to visitors.'],
 ['Birla Mandir','Religious','Hyderabad',17.4062,78.4691,'White marble hilltop temple.'],
 ['Warangal Fort','Historical','Warangal',17.9557,79.6149,'Kakatiya-era fort with carved gateways.'],
 ['Ramappa Temple','Religious','Mulugu',18.2592,79.9432,'UNESCO-listed Kakatiya temple.'],
 ['Laknavaram Lake','Nature','Mulugu',18.1508,80.07,'Lake with a suspension bridge.']];
for (const [name, category, location, latitude, longitude, description] of data)
  await Destination.updateOne({ name }, { name, category, location, latitude, longitude, description, openingHours: 'Check official source', entryFee: 'Check official source' }, { upsert: true });
console.log('Seeded'); await mongoose.disconnect();
