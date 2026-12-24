declare module 'virtual:docs' {
  import type { Block, Meta, Page } from './build/content';
  /** The first example, which the home page shows too. */
  export const QUICK: Extract<Block, { kind: 'code' }>;
  export const PAGES: Meta[];
  export const load: Record<string, () => Promise<{ default: Page }>>;
}
declare module 'virtual:docs/-index' {
  import type { Entry } from './build/content';
  const entries: Entry[];
  export default entries;
}
