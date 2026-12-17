import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import * as simpleIcons from 'simple-icons';
import { expect, test } from 'vitest';
import * as icons from '../dist/index.js';
import Github from '../dist/icons/github.js';

const container = await AstroContainer.create();
const render = (component: unknown, props: Record<string, unknown> = {}) =>
    container.renderToString(
        component as Parameters<typeof container.renderToString>[0],
        { props },
    );

test('exports a component for every simple icon', () => {
    const expected = Object.keys(simpleIcons).map((name) =>
        name.replace(/^si/, 'Si'),
    );
    expect(Object.keys(icons).sort()).toEqual(expected.sort());
});

test('renders an accessible icon by default', async () => {
    const html = await render(icons.SiGithub);
    expect(html).toContain(`d="${simpleIcons.siGithub.path}"`);
    expect(html).toContain('<title>GitHub</title>');
    expect(html).toContain('role="img"');
    expect(html).toContain('width="24" height="24" fill="currentColor"');
});

test('applies size, color and arbitrary attributes', async () => {
    const html = await render(icons.SiGithub, {
        size: 32,
        color: 'red',
        class: 'logo',
        'data-x': '1',
    });
    expect(html).toContain('width="32" height="32" fill="red"');
    expect(html).toContain('class="logo"');
    expect(html).toContain('data-x="1"');
});

test('supports the brand color', async () => {
    const html = await render(icons.SiGithub, { color: 'brand' });
    expect(html).toContain(`fill="#${simpleIcons.siGithub.hex}"`);
});

test('supports custom titles and decorative icons', async () => {
    expect(await render(icons.SiGithub, { title: 'Source code' })).toContain(
        '<title>Source code</title>',
    );

    const decorative = await render(icons.SiGithub, { title: false });
    expect(decorative).not.toContain('<title>');
    expect(decorative).not.toContain('role=');
    expect(decorative).toContain('aria-hidden="true"');
});

test('per-icon modules render the same output', async () => {
    expect(await render(Github)).toBe(await render(icons.SiGithub));
});
