import {
    createComponent,
    render,
    renderComponent,
} from 'astro/runtime/server/index.js';
import Icon from './Icon.astro';
import type { IconComponent, IconData } from './types.js';

export function createIcon(icon: IconData): IconComponent {
    return createComponent(
        (result, props, slots) =>
            render`${renderComponent(result, 'Icon', Icon, { ...props, icon }, slots)}`,
    ) as unknown as IconComponent;
}
