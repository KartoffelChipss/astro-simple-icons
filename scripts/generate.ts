import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import * as simpleIcons from 'simple-icons';

const dist = new URL('../dist/', import.meta.url);
const iconsDir = new URL('icons/', dist);

await rm(iconsDir, { recursive: true, force: true });
await mkdir(iconsDir, { recursive: true });
await copyFile(
    new URL('../src/Icon.astro', import.meta.url),
    new URL('Icon.astro', dist),
);

const js = [`import { createIcon } from './create-icon.js';`];
const dts = [
    `import type { IconComponent } from './types.js';`,
    `export type { IconComponent, IconProps } from './types.js';`,
];
const files: Promise<void>[] = [];

for (const [exportName, { title, slug, hex, path }] of Object.entries(
    simpleIcons,
)) {
    const name = exportName.replace(/^si/, 'Si');
    const create = `/* @__PURE__ */ createIcon(${JSON.stringify({ title, hex, path })})`;
    const doc = `/** ${title.replaceAll('*/', '*\\/')} (\`#${hex}\`) */`;

    js.push(`export const ${name} = ${create};`);
    dts.push(doc, `export declare const ${name}: IconComponent;`);

    files.push(
        writeFile(
            new URL(`${slug}.js`, iconsDir),
            `import { createIcon } from '../create-icon.js';\nexport default ${create};\n`,
        ),
        writeFile(
            new URL(`${slug}.d.ts`, iconsDir),
            `import type { IconComponent } from '../types.js';\n${doc}\ndeclare const ${name}: IconComponent;\nexport default ${name};\n`,
        ),
    );
}

await Promise.all([
    ...files,
    writeFile(new URL('index.js', dist), js.join('\n') + '\n'),
    writeFile(new URL('index.d.ts', dist), dts.join('\n') + '\n'),
]);

console.log(`Generated ${files.length / 2} icons`);
