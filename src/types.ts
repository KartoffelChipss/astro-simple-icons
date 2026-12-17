import type { HTMLAttributes } from 'astro/types';

export interface IconData {
    title: string;
    /** Brand color as a hex value, without the leading `#`. */
    hex: string;
    path: string;
}

export interface IconProps extends Omit<
    HTMLAttributes<'svg'>,
    'title' | 'color'
> {
    /** Width and height of the icon. Defaults to `24`. */
    size?: number | string | undefined;
    /** Any CSS color, or `"brand"` for the official brand color. Defaults to `currentColor`. */
    color?: 'brand' | (string & {}) | undefined;
    /**
     * Accessible name. Defaults to the brand name.
     * Pass `false` for decorative icons to hide them from assistive technology.
     */
    title?: string | false | undefined;
}

export type IconComponent = (props: IconProps) => unknown;
