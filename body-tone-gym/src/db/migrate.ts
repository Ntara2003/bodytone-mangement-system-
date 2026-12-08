import { sqlite } from './index';
import fs from 'node:fs';
import path from 'node:path';
const schema = fs.readFileSync(path.join(process.cwd(), 'src/db/schema.sql'), 'utf8');
sqlite.exec(schema);
console.log('Database schema applied.');
