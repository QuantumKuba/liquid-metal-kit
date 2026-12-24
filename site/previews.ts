import type { ComponentType } from 'react';

const files = import.meta.glob<{ default: ComponentType }>('./previews/*.tsx', { eager: true });
/** The live examples, by file name. The code shown beside each is the very file that runs. */
export const PREVIEWS: Readonly<Record<string, ComponentType>> = Object.fromEntries(Object.entries(files).map(([path, m]) => [path.slice('./previews/'.length, -'.tsx'.length), m.default]));
