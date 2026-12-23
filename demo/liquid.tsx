import { useEffect, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { LiquidBar, LiquidDrops, LiquidMark, LiquidProgress, LiquidRing, LiquidSwitch, LiquidTabs, type LiquidMaterialName } from '../src/liquid';

const QUOTE = 'M4 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.5a3.5 3.5 0 0 1-4.5-5.2c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 4 16zM36 16a12 12 0 0 1 24 0v3c0 12-6 20-14 24.5a3.5 3.5 0 0 1-4.5-5.2c4-3 6.8-6.3 7.7-10.4A12 12 0 0 1 36 16z';
const VIDEOS = {
  long: [['What I got wrong about batteries', '42:10'], ['A year of living without a car', '28:36'], ['Answering your hardest questions', '1:04:52'], ['The prediction I made in 2023', '19:07'], ['Reading my old essays back', '33:20']],
  shorts: [['Three claims in 40 seconds', '0:41'], ['This number is not real', '0:58'], ['I said I would never do this', '0:33'], ['One chart, one minute', '1:00'], ['Correcting last week', '0:47']],
} as const;
const TOTAL = 48;

function Part({ name, text, wide, children, controls }: { name: string; text: string; wide?: boolean; children: ReactNode; controls?: ReactNode }) {
  return (
    <section className={wide ? 'part wide' : 'part'}>
      <div className="stage">{children}</div>
      <div><h3>{name}</h3><p>{text}</p></div>
      {controls && <div className="ctl">{controls}</div>}
    </section>
  );
}

function App() {
  const [material, setMaterial] = useState<LiquidMaterialName>('silver');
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
    <main>
      <header>
        <div>
          <h1>Liquid metal kit</h1>
          <p>Seven new parts built on top of Metal FX. Hover, press and switch things: the metal has weight, joins up and comes to rest.</p>
        </div>
        <LiquidTabs label="Metal" value={material} onChange={setMaterial} material={material}
          options={[{ value: 'silver', label: 'Silver' }, { value: 'graphite', label: 'Graphite' }, { value: 'chromatic', label: 'Chromatic' }, { value: 'gold', label: 'Gold' }]} />
      </header>

      <LiquidRing className="app" flowing={!done} material={material} radius={8} thickness={1.5}>
        <div className="who">
          <div className="top">
            <LiquidMark path={QUOTE} viewBox={[64, 48]} size={34} material={material} flowing={!done} />
            <div><div className="big">Sample creator</div><div className="soft">@samplecreator</div></div>
          </div>
          <div className="mid">
            <LiquidProgress label="Videos read" value={read / TOTAL} size={132} thickness={8} material={material}>
              <span className="num">{Math.round((read / TOTAL) * 100)}%</span>
            </LiquidProgress>
            <div><div className="big">{done ? 'All videos read' : 'Reading videos'}</div><div className="soft">{read} of {TOTAL}</div></div>
          </div>
          <div><button type="button" className="btn" onClick={() => setRead(done ? 0 : TOTAL)}>{done ? 'Read again' : 'Skip to finished'}</button></div>
        </div>
        <div className="vids">
          <LiquidTabs label="Video type" value={kind} onChange={setKind} material={material}
            options={[{ value: 'long', label: 'Long-form' }, { value: 'shorts', label: 'Shorts' }]} />
          <ul>{VIDEOS[kind].map(([t, d]) => <li key={t}><span>{t}</span><span>{d}</span></li>)}</ul>
        </div>
      </LiquidRing>
      <p className="note">An example of the parts inside the app. The creator and videos are made up.</p>

      <div className="parts">
        <h2>Each part on its own</h2>
        <p>Every part takes any of the four metals, or one you define.</p>
        <div className="grid">
          <Part wide name="Drops" text="Loose metal that wanders, joins and splits. Move over it to gather it, press to scatter it."
            controls={<button type="button" className="btn" onClick={() => setGather(!gather)}>{gather ? 'Let them roam' : 'Gather into one'}</button>}>
            <LiquidDrops active={!gather} material={material} style={{ width: '100%', height: 210, touchAction: 'pan-y' }} />
          </Part>
          <Part wide name="Mark" text="Any logo or icon cast in metal from its SVG path. Drag across it to push the surface.">
            <LiquidMark path={QUOTE} viewBox={[64, 48]} size={150} material={material} label="Quotation mark" />
          </Part>
          <Part name="Progress ring" text="A bead leads the arc. At 100% the ring closes and settles."
            controls={<>
              <button type="button" className="btn" onClick={() => setValue(value === null || value >= 1 ? 0.1 : Math.min(1, value + 0.3))}>Add 30%</button>
              <button type="button" className="btn" onClick={() => setValue(null)}>Unknown</button>
            </>}>
            <LiquidProgress label="Example progress" value={value} size={120} thickness={9} material={material} />
          </Part>
          <Part name="Progress bar" text="Jumps throw a droplet ahead, and the bar catches up."
            controls={<button type="button" className="btn" onClick={() => setBar(bar >= 1 ? 0.05 : Math.min(1, bar + 0.32))}>Jump ahead</button>}>
            <LiquidBar label="Example bar" value={bar} height={12} material={material} style={{ width: '100%' }} />
          </Part>
          <Part name="Switch" text="The knob stretches as it crosses, then pulls back into a drop.">
            <LiquidSwitch label="Example switch" checked={on} onChange={setOn} size={56} material={material} />
          </Part>
          <Part wide name="Rim" text="Flows while something is happening, then slows to a stop. The edge leans towards the pointer."
            controls={<button type="button" className="btn" onClick={() => setFlow(!flow)}>{flow ? 'Let it settle' : 'Set it flowing'}</button>}>
            <LiquidRing className="field" flowing={flow} material={material} radius={8} thickness={2}>{flow ? 'Reading transcript' : 'Transcript ready'}</LiquidRing>
          </Part>
          <Part wide name="Tabs" text="The frame stretches and pulls itself across. Arrow keys work too.">
            <TabsDemo material={material} />
          </Part>
        </div>
      </div>
      <footer>
        Built on <a href="https://github.com/Jakubantalik/metal-fx">metal-fx</a> by Jakub Antalik (MIT). The metal look is adapted from <a href="https://github.com/paper-design/shaders">Paper Shaders</a> by Paper Design, Inc. (<a href="https://www.apache.org/licenses/LICENSE-2.0">Apache 2.0</a>), with changes. Powered by Paper Shaders: <a href="https://shaders.paper.design">shaders.paper.design</a>
      </footer>
    </main>
  );
}

function TabsDemo({ material }: { material: LiquidMaterialName }) {
  const [v, setV] = useState<'all' | 'claims' | 'changed'>('all');
  return <LiquidTabs label="Example tabs" value={v} onChange={setV} material={material} thickness={2}
    options={[{ value: 'all', label: 'All' }, { value: 'claims', label: 'Claims' }, { value: 'changed', label: 'Changed' }]} />;
}

const root = document.getElementById('root');
if (root) createRoot(root).render(<App />);
