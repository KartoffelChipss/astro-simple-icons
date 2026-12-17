import { readFile, writeFile } from 'node:fs/promises';

const file = new URL('../package.json', import.meta.url);
const pkg = JSON.parse(await readFile(file, 'utf8'));

const parse = (version: string): [number, number, number] => {
    const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
    if (!match) throw new Error(`Expected an exact version, got "${version}"`);
    return [Number(match[1]), Number(match[2]), Number(match[3])];
};

const [major, minor] = parse(pkg.devDependencies['simple-icons']);
const [ownMajor, ownMinor, ownPatch] = parse(pkg.version);
const patch = major === ownMajor && minor === ownMinor ? ownPatch + 1 : 0;

pkg.version = `${major}.${minor}.${patch}`;
await writeFile(file, JSON.stringify(pkg, null, 4) + '\n');

console.log(pkg.version);
