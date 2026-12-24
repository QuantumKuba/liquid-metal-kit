import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import {
  floodPage, LIQUID_ACCENTS, LiquidAccordion, LiquidActionButton, LiquidBadge, LiquidBar, LiquidButton, LiquidButtonGroup, LiquidButtonGroupItem, LiquidButtonGroupSeparator, LiquidCard, LiquidCarousel,
  LiquidCheckbox, LiquidCounter, LiquidDateReel, LiquidDialog, LiquidDrops, LiquidInput, LiquidMark, LiquidMenu, liquidMetal, LiquidPopover, LiquidProgress, LiquidRing, LiquidSearch, LiquidSelect,
  LiquidSlider, LiquidSlideToConfirm, LiquidSwitch, LiquidTabBar, LiquidTabs, LiquidTheme, liquidToast, LiquidToaster, LiquidWave, ripplePage, type FloodFrom, type LiquidMaterialName, type LiquidWaveHandle, type LiquidWaveName,
} from '../src/liquid';
import type { LiquidMaterial } from '../src/liquid';
import { Effects } from './Effects';
import { Code, exampleOf, Start } from './Start';

const QUOTE = 'M4 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.5a3.5 3.5 0 0 1-4.5-5.2c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 4 16zM36 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.5a3.5 3.5 0 0 1-4.5-5.2c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 36 16z';
const VIDEOS = {
  long: [['What I got wrong about batteries', '42:10'], ['A year of living without a car', '28:36'], ['Answering your hardest questions', '1:04:52'], ['The prediction I made in 2023', '19:07'], ['Reading my old essays back', '33:20']],
  shorts: [['Three claims in 40 seconds', '0:41'], ['This number is not real', '0:58'], ['I said I would never do this', '0:33'], ['One chart, one minute', '1:00'], ['Correcting last week', '0:47']],
} as const;
const TOTAL = 48;
const QUOTES = [
  ['By next year every car sold will be electric.', 'What I got wrong about batteries', '12:04'],
  ['I never said the battery would last ten years.', 'Answering your hardest questions', '31:47'],
  ['You do not need a car. I sold mine and saved a fortune.', 'A year of living without a car', '2:15'],
  ['My prediction is that rents fall within six months.', 'The prediction I made in 2023', '4:39'],
  ['I was wrong about rents, and I should have said so sooner.', 'Correcting last week', '0:12'],
  ['Nobody will be using phones in five years.', 'Three claims in 40 seconds', '0:26'],
] as const;

function Hit({ text, find }: { text: string; find: string }) {
  const i = find ? text.toLowerCase().indexOf(find.toLowerCase()) : -1;
  return i < 0 ? <>{text}</> : <>{text.slice(0, i)}<mark>{text.slice(i, i + find.length)}</mark>{text.slice(i + find.length)}</>;
}

function Search() {
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState('');
  const [searching, setSearching] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const typing = useRef(0);
  const run = (q: string) => { setSearching(true); setTimeout(() => { setShown(q.trim()); setSearching(false); }, 1500); };
  // Search once typing pauses, as the app would.
  useEffect(() => {
    if (query.trim() === shown) return;
    const t = setTimeout(() => (query.trim() ? run(query) : setShown('')), 650);
    return () => clearTimeout(t);
  }, [query, shown]);
  const type = (word: string) => {
    clearInterval(typing.current);
    box.current?.querySelector('input')?.focus();
    let n = 0;
    setQuery('');
    typing.current = window.setInterval(() => { n++; setQuery(word.slice(0, n)); if (n >= word.length) clearInterval(typing.current); }, 95);
  };
  const hits = QUOTES.filter(([q]) => q.toLowerCase().includes(shown.toLowerCase()));
  return (
    <section className="search" ref={box}>
      <LiquidSearch className="bar" label="Search what they said" placeholder="Search what they said" value={query} searching={searching}
        onChange={(v) => { clearInterval(typing.current); setQuery(v); }} onSearch={(v) => v.trim() && run(v)} height={64} radius={14} />
      <div className="ctl"><span className="soft">Watch it type</span>
        {['battery', 'prediction', 'wrong about rents'].map((w) => <button key={w} type="button" className="btn" onClick={() => type(w)}>{w}</button>)}</div>
      <ul className={searching ? 'busy' : ''} aria-live="polite">
        {hits.slice(0, 3).map(([q, v, t]) => <li key={q}><span><Hit text={q} find={shown} /></span><span>{v}, {t}</span></li>)}
        {hits.length === 0 && <li><span>No one said that in these samples.</span><span>Try battery or rents</span></li>}
      </ul>
      <details><summary>Code</summary><Code label="Search example">{exampleOf('LiquidSearch') ?? ''}</Code></details>
    </section>
  );
}

/** Parts whose example goes by another name than the title. */
const NAMES: Record<string, string> = { 'Range slider': 'LiquidSlider', 'Date and time reel': 'LiquidDateReel', 'Progress ring': 'LiquidProgress', 'Progress bar': 'LiquidBar', Rim: 'LiquidRing' };
const example = (name: string) => exampleOf(NAMES[name] ?? `Liquid${name.replace(/ (\w)/g, (_, c: string) => c.toUpperCase())}`);

function Part({ name, text, wide, full, tall, children, controls }: { name: string; text: string; wide?: boolean; full?: boolean; tall?: boolean; children: ReactNode; controls?: ReactNode }) {
  const code = example(name);
  return (
    <section className={`part${wide ? ' wide' : ''}${full ? ' full' : ''}${tall ? ' tall' : ''}`}>
      <div className="stage">{children}</div>
      <div><h3>{name}</h3><p>{text}</p></div>
      {controls && <div className="ctl">{controls}</div>}
      {code && <details><summary>Code</summary><Code label={`${name} example`}>{code}</Code></details>}
    </section>
  );
}


const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));
const I = ({ d }: { d: string }) => <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>;
const HOME = 'M3 8l6-5 6 5v7H3z', PEOPLE = 'M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 15.5c.6-3 2.6-4.5 5.5-4.5s4.900 1.500 5.500 4.500', LIST = 'M3 4.500h12M3 9h12M3 13.500h7', FLAG = 'M4 16V3h9l-2 3.500 2 3.500H4', COPY = 'M6 6h9v9H6zM3 12V3h9', SHARE = 'M9 11V2.500M5.500 6L9 2.500 12.500 6M3 11v4h12v-4', BIN = 'M3 5h12M7 5V3h4v2M5 5l.7 10h6.600L13 5';
const NEWS = [
  ['New video found', 'What I got wrong about batteries, 42:10', 'Open'], ['Transcript ready', '6,120 words, every line timed', 'Read'],
  ['Claim flagged', 'Two videos disagree about rents', 'Compare'], ['Weekly summary ready', '9 videos in one page', 'View'],
] as const;

function Lab({ metal, setMetal, accent, setAccent, amount, setAmount }: { metal: LiquidMaterialName; setMetal: (m: LiquidMaterialName) => void; accent: readonly [string, string] | null; setAccent: (a: readonly [string, string] | null) => void; amount: number; setAmount: (n: number) => void }) {
  const pair = accent ?? ['#19e6b1', '#5b6cff'];
  return (
    <section className="lab" aria-label="Mix the metal">
      <LiquidTabs label="Metal" value={metal} onChange={setMetal}
        options={[{ value: 'silver', label: 'Silver' }, { value: 'graphite', label: 'Graphite' }, { value: 'chromatic', label: 'Chromatic' }, { value: 'gold', label: 'Gold' }]} />
      <div className="swatches" role="group" aria-label="Accent colours">
        <button type="button" className="sw none" aria-label="No accent" aria-pressed={accent === null} onClick={() => setAccent(null)} />
        {Object.entries(LIQUID_ACCENTS).map(([name, c]) => <button key={name} type="button" className="sw" aria-label={name} aria-pressed={accent?.join() === c.join()} onClick={() => setAccent(c)} style={{ background: `linear-gradient(135deg,${c[0]} 20%,${c[1]} 80%)` }} />)}
        <label className="pick"><span>Your own</span>
          <input type="color" aria-label="First accent colour" value={pair[0]} onChange={(e) => setAccent([e.target.value, pair[1]])} />
          <input type="color" aria-label="Second accent colour" value={pair[1]} onChange={(e) => setAccent([pair[0], e.target.value])} /></label>
      </div>
      <LiquidSlider label="Accent strength" value={amount} onChange={setAmount} disabled={accent === null} className="amount" />
      <details><summary>Code for this metal</summary><Code label="Code for this metal">{`const metal = liquidMetal({ metal: '${metal}'${accent ? `, accent: ['${accent[0]}', '${accent[1]}'], accentAmount: ${amount / 100}` : ''} });\n\n<LiquidTheme.Provider value={metal}>…</LiquidTheme.Provider>`}</Code></details>
    </section>
  );
}

function PageEffects({ light, turn }: { light: boolean; turn: (change: () => void, from: FloodFrom) => Promise<void> }) {
  const [from, setFrom] = useState<'button' | 'top' | 'left' | 'bottom'>('button');
  const n = useRef(0), flip = () => document.documentElement.toggleAttribute('data-light');
  const notify = () => { const [title, description, label] = NEWS[n.current++ % NEWS.length]; liquidToast(title, { description, action: { label, onClick: () => {} } }); };
  return (
    <section className="page">
      <div>
        <h2>The whole page moves</h2>
        <p>A toast pulls the page in, then a crest of metal floods out across the screen, bending and blurring everything it passes. A page turn uses the same flood with the next view behind it.</p>
      </div>
      <div className="ctl">
        <LiquidButton size="lg" onClick={notify}>Send a toast</LiquidButton>
        <LiquidButton size="lg" variant="outline" onClick={(e) => { void turn(flip, from === 'button' ? e.currentTarget : from); }}>{light ? 'Flood to dark' : 'Flood to light'}</LiquidButton>
        <LiquidTabs label="Flood starts from" value={from} onChange={setFrom} options={[{ value: 'button', label: 'Button' }, { value: 'top', label: 'Top' }, { value: 'left', label: 'Left' }, { value: 'bottom', label: 'Bottom' }]} />
        <button type="button" className="btn" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); ripplePage({ x: r.left + r.width / 2, y: r.top + r.height / 2 }, { metal: 0 }); }}>Ripple without metal</button>
      </div>
      <details><summary>Code for these</summary><Code label="Code for toasts and page turns">{`liquidToast('Transcript ready', { description: '6,120 words' });\n\nfloodPage({ from: button, change: () => flushSync(() => setPage('next')) });`}</Code></details>
    </section>
  );
}

const WAVES: Record<LiquidWaveName, string> = {
  tide: 'A heavy swell rises from below, throws drops ahead and drains away.', pour: 'Metal runs over the edge. Fingers stretch, beads pinch off and fall.',
  sweep: 'A smooth blade glides across and leaves ribbons that snap into beads.', crown: 'A drop lands where you press and bursts into a crown.',
  drops: 'Beads gather, join, and open like lenses onto the next view.', flood: 'A rope of metal runs out from where you press.',
};
function Waves() {
  const [wave, setWave] = useState<LiquidWaveName>('tide'), [open, setOpen] = useState(false), [drag, setDrag] = useState<number | null>(null);
  const [side, setSide] = useState(false), pulse = useRef<LiquidWaveHandle>(null);
  const flip = () => { setDrag(null); setOpen(!open); };
  return (
    <div className="parts waves" id="waves">
      <h2>Waves</h2>
      <p>One view carries in the next. The view leans in to where you press, bends and blurs as the metal passes, and keeps some of it on its edges for a moment. Press again on the way and it turns back.</p>
      <div className="ctl">
        <LiquidTabs label="Wave" value={wave} onChange={(w) => { setWave(w); setDrag(null); setOpen((o) => !o); }}
          options={(Object.keys(WAVES) as LiquidWaveName[]).map((w) => ({ value: w, label: w[0].toUpperCase() + w.slice(1) }))} />
      </div>
      <LiquidWave className="wave" wave={wave} open={open} scrub={drag === null ? undefined : drag / 100}
        next={<div className="view answer"><div className="eyebrow">Two videos disagree</div><blockquote>“I was wrong about rents, and I should have said so sooner.”</blockquote>
          <div className="pair"><div><b>12 March</b><span>Rents fall within six months.</span></div><div><b>4 June</b><span>They went up. I misread the data.</span></div></div>
          <LiquidButton size="lg" onClick={flip}>Back to the question</LiquidButton></div>}>
        <div className="view"><div className="eyebrow">48 videos read</div><blockquote>Did they change their mind about rents?</blockquote>
          <div className="pair"><div><b>Long-form</b><span>31 videos, every line timed</span></div><div><b>Shorts</b><span>17 videos, kept apart</span></div></div>
          <LiquidButton size="lg" onClick={flip}>Show the answer</LiquidButton></div>
      </LiquidWave>
      <div className="ctl under"><span className="soft">{WAVES[wave]}</span>
        <LiquidSlider label="Drag through the wave" className="amount" value={drag ?? (open ? 100 : 0)} onChange={(v) => { setDrag(v); setOpen(v >= 50); }} /></div>
      <details><summary>Code for this wave</summary><Code label="Code for this wave">{`<LiquidWave wave="${wave}" open={open} next={<Answer />} style={{ height: 420 }}>\n  <Question onAsk={() => setOpen(true)} />\n</LiquidWave>`}</Code></details>
      <div className="duo">
        <LiquidWave className="wave small" wave="sweep" from="left" open={side}
          next={<div className="view answer"><div className="big">Saved to Battery claims</div><p>14 quotes, newest first.</p><LiquidButton variant="outline" onClick={() => setSide(false)}>Undo</LiquidButton></div>}>
          <div className="view"><div className="big">Save this quote?</div><p>It joins the other 13 in Battery claims.</p><LiquidButton onClick={() => setSide(true)}>Save</LiquidButton></div>
        </LiquidWave>
        <LiquidWave ref={pulse} className="wave small" wave="crown" from="press">
          <div className="view"><div className="big">Follow Sample creator</div><p>A wave can also pass over a card and change nothing.</p><LiquidButton onClick={() => pulse.current?.pulse()}>Follow</LiquidButton></div>
        </LiquidWave>
      </div>
    </div>
  );
}

function Kit({ turn }: { turn: (change: () => void, from: FloodFrom) => Promise<void> }) {
  const [n, setN] = useState(1284), [checks, setChecks] = useState([true, false, true]), [vol, setVol] = useState(62), [order, setOrder] = useState(0);
  const [text, setText] = useState('samplecreator'), [tried, setTried] = useState(false), [tab, setTab] = useState('home'), [lang, setLang] = useState<string | null>('en');
  const [sort, setSort] = useState('new'), [auto, setAuto] = useState(true), [when, setWhen] = useState('2026-12-24T09:30'), [dialog, setDialog] = useState<'' | 'edit' | 'delete'>(''), [name, setName] = useState('Battery claims');
  const all = checks.slice(1).every(Boolean), some = checks.slice(1).some(Boolean);
  const bad = tried && !/^[\w.]{3,}$/.test(text) ? 'Use at least 3 letters or numbers, no spaces.' : undefined;
  return (
    <div className="parts" id="parts">
      <h2>The full set</h2>
      <p>Each one works with a keyboard, a finger and a screen reader, and takes the metal chosen at the top. Open Code under a part to copy it.</p>
      <div className="grid">
        <Part wide name="Button" text="Press it, or hold and drag: the metal stretches after you. A bead runs round it while it works.">
          <div className="row"><LiquidButton size="lg" onClick={() => wait(2200)}>Read videos</LiquidButton><LiquidButton size="lg" variant="outline">Later</LiquidButton><LiquidButton size="lg" variant="outline" aria-label="Share" icon={<I d={SHARE} />} /></div>
        </Part>
        <Part wide name="Action button" text="The arrow floats as its own drop and melts in when pressed.">
          <div className="row"><LiquidActionButton onAction={() => wait(1600)} pendingLabel="Reading" successLabel="All read">Read all</LiquidActionButton>
            <LiquidActionButton onAction={() => wait(900)} pendingLabel="Opening" successLabel="Open" resetKey={order} flood={{ change: () => flushSync(() => { setOrder(order + 1); document.documentElement.toggleAttribute('data-light'); }) }}>Turn the page</LiquidActionButton></div>
        </Part>
        <Part name="Button group" text="Related actions in one body that swells under the pointer.">
          <LiquidButtonGroup label="Edit"><LiquidButtonGroupItem>Copy</LiquidButtonGroupItem><LiquidButtonGroupSeparator /><LiquidButtonGroupItem>Share</LiquidButtonGroupItem><LiquidButtonGroupSeparator /><LiquidButtonGroupItem aria-label="Delete"><I d={BIN} /></LiquidButtonGroupItem></LiquidButtonGroup>
        </Part>
        <Part name="Menu" text="Checks, choices and submenus. It wells out of its button.">
          <LiquidMenu trigger="Options" label="Options" items={[
            { label: 'Copy link', icon: <I d={COPY} />, hint: '⌘C' }, { label: 'Share', icon: <I d={SHARE} />, items: [{ label: 'As a page' }, { label: 'As a file' }, { label: 'To an agent' }] },
            'separator', { label: 'Read new videos', checked: auto, onSelect: () => setAuto(!auto) }, 'separator', { heading: 'Sort by' },
            { label: 'Newest', radio: true, checked: sort === 'new', onSelect: () => setSort('new') }, { label: 'Longest', radio: true, checked: sort === 'long', onSelect: () => setSort('long') },
            'separator', { label: 'Delete', icon: <I d={BIN} />, danger: true, onSelect: () => setDialog('delete') }]} />
        </Part>
        <Part name="Popover" text="A small surface that grows from its button.">
          <LiquidPopover trigger="Add a note" label="Add a note">{(close) => <><strong>Note on this claim</strong><p>Only you can see it.</p><LiquidButton onClick={close} style={{ marginTop: 14 }}>Save note</LiquidButton></>}</LiquidPopover>
        </Part>
        <Part wide name="Select" text="A list that wells out of its field. Type to filter.">
          <LiquidSelect label="Language" style={{ width: 260 }} value={lang} onChange={setLang} search="Search languages" options={[['en', 'English'], ['pl', 'Polish'], ['de', 'German'], ['es', 'Spanish'], ['fr', 'French'], ['ja', 'Japanese'], ['pt', 'Portuguese'], ['uk', 'Ukrainian']].map(([value, label]) => ({ value, label }))} />
        </Part>
        <Part wide name="Input" text="While it holds text, a drop pinches off its end. A failed check shakes it."
          controls={<button type="button" className="btn" onClick={() => { setTried(false); requestAnimationFrame(() => setTried(true)); }}>Check it</button>}>
          <LiquidInput label="Creator" style={{ width: 300 }} start="@" value={text} error={bad} onChange={(v) => { setText(v); setTried(false); }} />
        </Part>
        <Part name="Checkbox" text="Metal wells up and fills the box.">
          <div className="col"><LiquidCheckbox checked={all} indeterminate={some && !all} onChange={(v) => setChecks([v, v, v])}>Everything</LiquidCheckbox>
            <LiquidCheckbox checked={checks[1]} onChange={(v) => setChecks([v, v, checks[2]])}>Long-form</LiquidCheckbox><LiquidCheckbox checked={checks[2]} onChange={(v) => setChecks([v, checks[1], v])}>Shorts</LiquidCheckbox></div>
        </Part>
        <Part name="Range slider" text="The thumb is the bulging end of the metal."><LiquidSlider label="Volume" value={vol} onChange={setVol} style={{ width: 240 }} /></Part>
        <Part name="Counter" text="Digits roll to the new number." controls={<><button type="button" className="btn" onClick={() => setN(n + 137)}>Add 137</button><button type="button" className="btn" onClick={() => setN(Math.max(0, n - 48))}>Take 48</button></>}>
          <LiquidCounter value={n} style={{ fontSize: 52, fontWeight: 600, letterSpacing: '-.03em' }} /></Part>
        <Part wide name="Slide to confirm" text="Pull the drop across. Let go early and it runs back."><LiquidSlideToConfirm style={{ width: 340 }} pendingLabel="Deleting" successLabel="Deleted" onConfirm={() => wait(1400)}>Slide to delete all</LiquidSlideToConfirm></Part>
        <Part wide name="Dialog" text="A pane that wells up from what you pressed."><div className="row"><LiquidButton size="lg" variant="outline" onClick={() => setDialog('edit')}>Rename topic</LiquidButton><LiquidButton size="lg" variant="outline" onClick={() => setDialog('delete')}>Delete topic</LiquidButton></div></Part>
        <Part wide tall name="Accordion" text="Rows share one body. The one you open pulls free, and the necks let go.">
          <LiquidAccordion style={{ width: '100%', alignSelf: 'start' }} defaultOpen={[1]} items={[{ title: 'What gets read', content: 'Every public video on the channel, with Shorts kept apart from long-form.' }, { title: 'How a claim is found', content: 'Each line keeps its time, so a quote opens the video at the moment it was said.' }, { title: 'Who can see it', content: 'Only you, until you share a page.' }]} />
        </Part>
        <Part wide tall name="Date and time reel" text="Wheels that turn like a drum. The band swells with their speed."><LiquidDateReel label="Read again on" mode="datetime" value={when} onChange={setWhen} years={[2020, 2032]} style={{ fontSize: 17 }} /></Part>
        <Part full name="Carousel" text="Drag, flick or step. The marker stretches from dot to dot.">
          <LiquidCarousel label="Quotes" interval={3500} style={{ width: '100%' }} slideSize="min(78%, 380px)">
            {QUOTES.map(([q, v, t]) => <LiquidCard key={q} style={{ height: 170 }}><div className="big">{q}</div><p>{v}, {t}</p></LiquidCard>)}
          </LiquidCarousel>
        </Part>
        <Part wide name="Tab bar" text="A slug of metal carries the current section.">
          <LiquidTabBar label="Main" value={tab} onChange={setTab} style={{ width: 340 }} items={[{ value: 'home', label: 'Home', icon: <I d={HOME} /> }, { value: 'people', label: 'Creators', icon: <I d={PEOPLE} /> }, { value: 'text', label: 'Transcripts', icon: <I d={LIST} /> }, { value: 'claims', label: 'Claims', icon: <I d={FLAG} /> }]} />
        </Part>
        <Part wide name="Badge" text="Small labels. Longer news can run through one."><div className="row"><LiquidBadge>New</LiquidBadge><LiquidBadge variant="solid">Verified</LiquidBadge><LiquidBadge run>48 videos read, 3 claims flagged</LiquidBadge></div></Part>
        <Part full name="Card" text="The rim leans to the pointer and a light follows it."><LiquidCard style={{ width: 380 }}><div className="big">I was wrong about rents, and I should have said so sooner.</div><p style={{ marginTop: 10 }}>Correcting last week, 0:12</p></LiquidCard></Part>
      </div>
      <LiquidDialog open={dialog === 'edit'} onClose={() => setDialog('')} title="Rename topic">{(close) => <><p style={{ marginBottom: 18 }}>Everyone with the page sees the new name.</p><LiquidInput label="Name" value={name} onChange={setName} /><div className="row end"><LiquidButton variant="outline" onClick={close}>Cancel</LiquidButton><LiquidButton onClick={() => { close(); liquidToast('Topic renamed', { description: name }); }}>Save name</LiquidButton></div></>}</LiquidDialog>
      <LiquidDialog alert open={dialog === 'delete'} onClose={() => setDialog('')} title="Delete this topic?">{(close) => <><p>Its 14 saved quotes go with it. This is a demo, so nothing is really deleted.</p><div className="row end"><LiquidButton variant="outline" onClick={close}>Keep it</LiquidButton><LiquidButton onClick={() => { close(); liquidToast('Topic deleted', { action: { label: 'Undo', onClick: () => {} } }); }}>Delete topic</LiquidButton></div></>}</LiquidDialog>
    </div>
  );
}

function App() {
  const [metal, setMetal] = useState<LiquidMaterialName>('silver');
  const [accent, setAccent] = useState<readonly [string, string] | null>(LIQUID_ACCENTS.aurora);
  const [amount, setAmount] = useState(45), [light, setLight] = useState(false);
  const [worn, setWorn] = useState<LiquidMaterial | null>(null);
  const mixed = useMemo(() => liquidMetal({ metal, accent: accent ?? undefined, accentAmount: amount / 100 }), [metal, accent, amount]);
  const material = worn ?? mixed;
  useEffect(() => {
    const root = document.documentElement, read = () => setLight(root.hasAttribute('data-light')), mo = new MutationObserver(read);
    mo.observe(root, { attributes: true, attributeFilter: ['data-light'] });
    return () => mo.disconnect();
  }, []);
  const turn = (change: () => void, from: FloodFrom) => floodPage({ change: () => flushSync(change), from, material });
  const [read, setRead] = useState(17);
  const [kind, setKind] = useState<'long' | 'shorts'>('long');
  const [flow, setFlow] = useState(true);
  const [value, setValue] = useState<number | null>(0.35);
  const [bar, setBar] = useState(0.3);
  const [on, setOn] = useState(true);
  const [gather, setGather] = useState(false);
  const done = read >= TOTAL;
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setRead((r) => Math.min(TOTAL, r + 1 + Math.floor(Math.random() * 3))), 900);
    return () => clearTimeout(t);
  }, [read, done]);

  return (
    <LiquidTheme.Provider value={material}>
    <main>
      <nav aria-label="On this page">
        <a href="#install">Install</a><a href="#agents">Agents</a><a href="#effects">Effects</a><a href="#waves">Waves</a><a href="#parts">Parts</a>
        <a href="https://github.com/QuantumKuba/liquid-metal-kit">GitHub</a>
      </nav>
      <header>
        <div>
          <h1>Liquid metal kit</h1>
          <p>React components with weight. They join, pinch off, stretch and come to rest, in any metal and any colours you like.</p>
          <div className="ctl">
            <LiquidButton size="lg" href="#install">Install it</LiquidButton>
            <LiquidButton size="lg" variant="outline" href="#agents">Give it to your AI agent</LiquidButton>
          </div>
        </div>
        <LiquidDrops className="hero" active style={{ touchAction: 'pan-y' }} />
      </header>
      <Lab metal={metal} setMetal={(m) => { setWorn(null); setMetal(m); }} accent={accent} setAccent={(a) => { setWorn(null); setAccent(a); }} amount={amount} setAmount={(n) => { setWorn(null); setAmount(n); }} />
      <Start />
      <PageEffects light={light} turn={turn} />
      <Effects wearing={worn !== null} wear={setWorn} />
      <Waves />
      <div className="parts"><h2>Search</h2><p>The glass sheds a drop that becomes the caret, and curls into a spinner while it looks.</p></div>
      <Search />
      <Kit turn={turn} />
      <div className="parts"><h2>Together</h2><p>The same parts in a working view.</p></div>
      <LiquidRing className="app" flowing={!done} radius={8} thickness={1.5}>
        <div className="who">
          <div className="top">
            <LiquidMark path={QUOTE} viewBox={[64, 48]} size={34} flowing={!done} />
            <div><div className="big">Sample creator</div><div className="soft">@samplecreator</div></div>
          </div>
          <div className="mid">
            <LiquidProgress label="Videos read" value={read / TOTAL} size={132} thickness={8}>
              <span className="num">{Math.round((read / TOTAL) * 100)}%</span>
            </LiquidProgress>
            <div><div className="big">{done ? 'All videos read' : 'Reading videos'}</div><div className="soft">{read} of {TOTAL}</div></div>
          </div>
          <div><button type="button" className="btn" onClick={() => setRead(done ? 0 : TOTAL)}>{done ? 'Read again' : 'Skip to finished'}</button></div>
        </div>
        <div className="vids">
          <LiquidTabs label="Video type" value={kind} onChange={setKind}
            options={[{ value: 'long', label: 'Long-form' }, { value: 'shorts', label: 'Shorts' }]} />
          <ul>{VIDEOS[kind].map(([t, d]) => <li key={t}><span>{t}</span><span>{d}</span></li>)}</ul>
        </div>
      </LiquidRing>
      <p className="note">An example view. The creator, videos and quotes are made up.</p>
<div className="parts">
        <h2>For waiting and progress</h2>
        <p>Metal that shows something is happening, and rests when it is done.</p>
        <div className="grid">
          <Part wide name="Drops" text="Loose metal that wanders, joins and splits. Move over it to gather it, press to scatter it."
            controls={<button type="button" className="btn" onClick={() => setGather(!gather)}>{gather ? 'Let them roam' : 'Gather into one'}</button>}>
            <LiquidDrops active={!gather} style={{ width: '100%', height: 210, touchAction: 'pan-y' }} />
          </Part>
          <Part wide name="Mark" text="Any logo or icon cast in metal from its SVG path. Drag across it to push the surface.">
            <LiquidMark path={QUOTE} viewBox={[64, 48]} size={150} label="Quotation mark" />
          </Part>
          <Part name="Progress ring" text="A bead leads the arc. At 100% the ring closes and settles."
            controls={<>
              <button type="button" className="btn" onClick={() => setValue(value === null || value >= 1 ? 0.1 : Math.min(1, value + 0.3))}>Add 30%</button>
              <button type="button" className="btn" onClick={() => setValue(null)}>Unknown</button>
            </>}>
            <LiquidProgress label="Example progress" value={value} size={120} thickness={9} />
          </Part>
          <Part name="Progress bar" text="Jumps throw a droplet ahead, and the bar catches up."
            controls={<button type="button" className="btn" onClick={() => setBar(bar >= 1 ? 0.05 : Math.min(1, bar + 0.32))}>Jump ahead</button>}>
            <LiquidBar label="Example bar" value={bar} height={12} style={{ width: '100%' }} />
          </Part>
          <Part name="Switch" text="The knob stretches as it crosses, then pulls back into a drop.">
            <LiquidSwitch label="Example switch" checked={on} onChange={setOn} size={56} />
          </Part>
          <Part wide name="Rim" text="Flows while something is happening, then slows to a stop. The edge leans towards the pointer."
            controls={<button type="button" className="btn" onClick={() => setFlow(!flow)}>{flow ? 'Let it settle' : 'Set it flowing'}</button>}>
            <LiquidRing className="field" flowing={flow} radius={8} thickness={2}>{flow ? 'Reading transcript' : 'Transcript ready'}</LiquidRing>
          </Part>
          <Part wide name="Tabs" text="The frame stretches and pulls itself across. Arrow keys work too.">
            <TabsDemo />
          </Part>
        </div>
      </div>
      <footer>
        <a href="https://github.com/QuantumKuba/liquid-metal-kit">Liquid metal kit</a> by Jakub Wojdan (Apache 2.0). Built on <a href="https://github.com/Jakubantalik/metal-fx">metal-fx</a> by Jakub Antalik (MIT). The metal look is adapted from <a href="https://github.com/paper-design/shaders">Paper Shaders</a> by Paper Design, Inc. (<a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>), with changes, and so are the three effects. The set of parts and the page ripple follow <a href="https://github.com/bilalgursen/liquid-glass">liquid-glass</a> by Bilal Abdullah Gürşen (MIT). The waves are our own take on the idea of <a href="https://libraries.dev/waves">Distortion Waves</a> by Jakub Antalik. Powered by Paper Shaders: <a href="https://shaders.paper.design">shaders.paper.design</a>
      </footer>
      <LiquidToaster />
    </main>
    </LiquidTheme.Provider>
  );
}

function TabsDemo() {
  const [v, setV] = useState<'all' | 'claims' | 'changed'>('all');
  return <LiquidTabs label="Example tabs" value={v} onChange={setV} thickness={2}
    options={[{ value: 'all', label: 'All' }, { value: 'claims', label: 'Claims' }, { value: 'changed', label: 'Changed' }]} />;
}

const root = document.getElementById('root');
if (root) createRoot(root).render(<App />);
