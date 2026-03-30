import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import GIT_DATA from '../src/data/git-data';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const AnkiExport = require('anki-apkg-export').default;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generateAnki() {
  const apkg = new AnkiExport('Git Mastery');

  GIT_DATA.forEach((item: any) => {
    apkg.addCard(item.description, `<code>${item.syntax}</code>`);
  });

  try {
    const zip = await apkg.save();
    const publicDir = path.join(__dirname, '..', 'public');
    const outputPath = path.join(publicDir, 'git-mastery.apkg');
    fs.writeFileSync(outputPath, zip, 'binary');
    console.log(`Anki deck generated successfully at: ${outputPath}`);
  } catch (err) {
    console.error('Error generating Anki deck:', err);
    process.exit(1);
  }
}

generateAnki();