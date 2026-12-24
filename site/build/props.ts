/** Reads the props of a component from its TypeScript source, so the tables in the docs cannot fall behind the code. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

export interface Prop { name: string; type: string; required: boolean; fallback: string; text: string }
export interface PropTable { props: Prop[]; rest: string | null }

/** Props that mean the same everywhere and are not explained at each one. */
const COMMON: Record<string, string> = {
  material: 'A metal of its own, in place of the one from the surrounding `LiquidTheme`.', className: 'Class of the outer element.', style: 'Style of the outer element.',
  size: 'Size of the part.', radius: 'Corner radius, CSS px.', thickness: 'Thickness of the metal, CSS px.', disabled: 'Turns it off.', label: 'Accessible name.', name: 'Submits the value in a form under this name.',
  children: 'What it holds.', value: 'The current value.', onChange: 'Called with the new value.', placeholder: 'Shown while it is empty.', track: 'Colour of the unfilled track.', height: 'Height, CSS px.', width: 'Width, CSS px.',
  icon: 'An icon beside the label.', min: 'Lowest value.', max: 'Highest value.', step: 'Distance between two values.', format: 'How the number is written, as options of `Intl.NumberFormat`.', locales: 'Language the number is written in.', locale: 'Language of the month names.',
  hideLabel: 'Keeps the label for screen readers only.', items: 'The entries.', options: 'The choices.', open: 'Whether it is open.', onClose: 'Called when it asks to close.', title: 'The heading.', checked: 'Whether it is on.',
  side: 'Which side it opens on, or comes from.', align: 'How it lines up with that side.', button: 'Props for the button that opens it.', iconPosition: 'Side of the label the icon is on.', orientation: 'Direction the actions run in.', indeterminate: 'Shows a dash, for a group that is partly on.',
  empty: 'Shown when the filter finds nothing.', end: 'Inside the field, after the text.', clearable: 'Offers a drop that clears the field.', clearLabel: 'Accessible name of that drop.', offset: 'Distance from the edges of the screen, CSS px.', labels: 'Wording of the toaster’s own buttons.', toast: 'A queue of its own, made with `createLiquidToast()`.',
  onActionError: 'Called with the error when the action fails.', onConfirmError: 'Called with the error when the action fails.', pendingLabel: 'Shown while it works.', successLabel: 'Shown once it is done.', errorLabel: 'Shown when it fails.',
  onFinish: 'Called when the wave has left the view.', offsetY: 'Moves the shape up or down, as a share of the box, -1..1.', offsetX: 'Moves the shape sideways, as a share of the box, -1..1.', viewBox: 'Width and height of the coordinate space of `path`.', shape: 'A ready shape to fill.', font: 'Font of `text`, as in CSS and without a size.', fit: 'How the shape sits in the box.', flowing: 'Whether the metal flows or rests.', colors: 'Colours it is made of.', onSelect: 'Called when it is chosen.',
};

const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(join(dir, f.name)) : /\.tsx?$/.test(f.name) ? [join(dir, f.name)] : []));
/** Props nobody described. The build fails on these. */
export const missing: string[] = [];
const interfaces = new Map<string, { node: ts.InterfaceDeclaration; src: ts.SourceFile }>();
const defaults = new Map<string, Map<string, string>>();
const home = new Map<string, string>();
/** Short names for a list of words, written out in the tables. */
const words = new Map<string, string>();
const keys = new Map<string, string[]>();

export function readSource(root: string): void {
  missing.length = 0; interfaces.clear(); words.clear(); keys.clear(); defaults.clear(); home.clear();
  for (const path of files(join(root, 'src/liquid'))) {
    const src = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    const where = path.slice(root.length + 1).replaceAll('\\', '/');
    const visit = (n: ts.Node): void => {
      if (ts.isTypeAliasDeclaration(n)) {
        const text = n.type.getText(src).replace(/\s+/g, ' ');
        if (/^('[\w-]+'( \| )?)+$/.test(text) || /^keyof typeof \w+$/.test(text)) words.set(n.name.text, text);
      }
      if (ts.isVariableDeclaration(n) && n.initializer) {
        let v: ts.Expression = n.initializer;
        while (ts.isAsExpression(v) || ts.isSatisfiesExpression(v)) v = v.expression;
        if (ts.isObjectLiteralExpression(v)) keys.set(n.name.getText(src), v.properties.map((p) => p.name?.getText(src) ?? '').filter(Boolean));
      }
      if (ts.isInterfaceDeclaration(n)) interfaces.set(n.name.text, { node: n, src });
      // Function components, `forwardRef(function Name(…))` included.
      if ((ts.isFunctionDeclaration(n) || ts.isFunctionExpression(n)) && n.name) {
        home.set(n.name.text, `${where}#L${src.getLineAndCharacterOfPosition(n.getStart()).line + 1}`);
        const first = n.parameters[0]?.name;
        if (first && ts.isObjectBindingPattern(first)) defaults.set(n.name.text, new Map(first.elements.filter((e) => e.initializer).map((e) => [(e.propertyName ?? e.name).getText(src), (e.initializer as ts.Expression).getText(src)])));
      }
      ts.forEachChild(n, visit);
    };
    visit(src);
  }
}
export const sourceOf = (name: string): string => home.get(name) ?? 'src/liquid';

const spelled = (type: string): string => type.replace(/\bLiquidMaterialProp\b/g, 'LiquidMaterialName | LiquidMaterial').replace(/\b[A-Z]\w+\b/g, (name) => {
  const text = words.get(name), of = /^keyof typeof (\w+)$/.exec(text ?? '')?.[1];
  return (of ? keys.get(of)?.map((k) => `'${k}'`).join(' | ') : text) ?? name;
});

const ELEMENTS: Record<string, string> = { HTMLDivElement: 'div', HTMLSpanElement: 'span', HTMLElement: 'element', HTMLButtonElement: 'button', HTMLInputElement: 'input', HTMLFormElement: 'form' };

function collect(name: string, skip: ReadonlySet<string>, into: Map<string, Prop>): string | null {
  const found = interfaces.get(name);
  if (!found) return null;
  const { node, src } = found;
  let rest: string | null = null;
  for (const m of node.members) {
    if (!ts.isPropertySignature(m) || !m.type) continue;
    const key = m.name.getText(src);
    if (skip.has(key) || into.has(key)) continue;
    const doc = ts.getJSDocCommentsAndTags(m).map((d) => (ts.isJSDoc(d) ? ts.getTextOfJSDocComment(d.comment) ?? '' : '')).join(' ').replace(/\s+/g, ' ').trim();
    const text: string | undefined = doc || COMMON[key];
    if (!text) missing.push(`${name}.${key}`);
    into.set(key, { name: key, type: spelled(m.type.getText(src).replace(/\s+/g, ' ')), required: !m.questionToken, fallback: '', text: text ?? '' });
  }
  for (const clause of node.heritageClauses ?? []) for (const t of clause.types) {
    const base = t.expression.getText(src), args = t.typeArguments ?? [];
    const inner = args[0] && ts.isTypeReferenceNode(args[0]) ? args[0] : null;
    if (interfaces.has(base)) rest = collect(base, skip, into) ?? rest;
    else if ((base === 'Omit' || base === 'Partial') && inner) {
      const of = inner.typeName.getText(src);
      if (interfaces.has(of)) {
        const dropped = args[1]?.getText(src).match(/'([^']+)'/g)?.map((s) => s.slice(1, -1)) ?? [];
        rest = collect(of, new Set([...skip, ...dropped]), into) ?? rest;
      } else rest = inner.typeArguments?.[0]?.getText(src) ?? null;
    } else if (/Attributes$/.test(base)) rest = args[0]?.getText(src) ?? null;
  }
  return rest;
}

export function propsOf(component: string): PropTable {
  // A card takes the props of a ring and nothing of its own.
  const type = interfaces.has(`${component}Props`) ? `${component}Props` : component === 'LiquidCard' ? 'LiquidRingProps' : component;
  if (!interfaces.has(type)) throw new Error(`No props found for ${component}`);
  const into = new Map<string, Prop>(), rest = collect(type, new Set(), into), own = defaults.get(component);
  // What every effect shares gets its defaults in one place.
  const shared = interfaces.get(type)?.node.heritageClauses?.some((c) => c.getText(interfaces.get(type)?.src).includes('EffectBaseProps')) ? defaults.get('EffectView') : undefined;
  for (const p of into.values()) {
    const v = own?.get(p.name) ?? shared?.get(p.name) ?? '';
    p.fallback = v === "''" || v.length > 40 || v === 'liquidToast' ? '' : v;
  }
  const last = ['material', 'className', 'style'];
  const props = [...into.values()].sort((a, b) => Number(last.includes(a.name)) - Number(last.includes(b.name)) || Number(b.required) - Number(a.required));
  return { props, rest: rest && (ELEMENTS[rest] ?? null) };
}
export const known = (name: string): boolean => interfaces.has(`${name}Props`) || home.has(name);
