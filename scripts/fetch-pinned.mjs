// Lê os repositórios fixados no perfil do GitHub e salva em src/data/pinned.json.
// Roda antes do dev e do build (ver scripts em package.json), então cada deploy usa os fixados atuais.
//
// A API REST pública não informa os fixados e a GraphQL exige token, por isso a leitura é feita
// na página pública do perfil. Se algo falhar (sem internet, HTML do GitHub mudou), o arquivo
// existente é mantido e o build segue normalmente.

import { readFile, writeFile } from 'node:fs/promises';

const CONFIG_PATH = new URL('../src/config.ts', import.meta.url);
const OUTPUT_PATH = new URL('../src/data/pinned.json', import.meta.url);

const readUsername = async () => {
  const config = await readFile(CONFIG_PATH, 'utf8');
  const match = config.match(/GITHUB_USERNAME\s*=\s*['"]([^'"]+)['"]/);
  if (!match) throw new Error('GITHUB_USERNAME não encontrado em src/config.ts');
  return match[1];
};

const extractPinned = html => {
  const items = html.split('pinned-item-list-item-content').slice(1);
  return items
    .map(item => item.match(/<span class="repo"[^>]*>\s*([^<\s]+)\s*</)?.[1])
    .filter(Boolean);
};

const main = async () => {
  const username = await readUsername();
  const res = await fetch(`https://github.com/${username}`, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`GitHub respondeu ${res.status}`);

  const repos = extractPinned(await res.text());
  if (repos.length === 0) throw new Error('nenhum repositório fixado encontrado na página');

  await writeFile(OUTPUT_PATH, `${JSON.stringify({ username, repos }, null, 2)}\n`);
  console.log(`[pinned] ${repos.length} fixados: ${repos.join(', ')}`);
};

main().catch(err => {
  console.warn(`[pinned] Mantendo a lista anterior (${err.message}).`);
});
