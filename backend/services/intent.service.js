import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const intentsPath = path.join(__dirname, '../data/intents.json');

const loadIntents = () => {
  const data = fs.readFileSync(intentsPath, 'utf-8');
  return JSON.parse(data);
};

const findIntent = (message) => {
  const intents = loadIntents();
  const msg = message.toLowerCase();

  return intents.find(intent =>
    intent.keywords.some(word => msg.includes(word))
  );
};

export { findIntent };
