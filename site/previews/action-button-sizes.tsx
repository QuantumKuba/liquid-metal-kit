import { LiquidActionButton } from 'liquid-metal-kit';

const wait = () => new Promise((done) => setTimeout(done, 1200));
const up = <svg aria-hidden="true" width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M8 13V3M4 7l4-4 4 4" /></svg>;

// Three sizes, three metals, and a drop with an icon of its own.
export default function Sizes() {
  return (
    <div className="row" style={{ gap: 28 }}>
      <LiquidActionButton size="md" material="graphite" onAction={wait} pendingLabel="Sending" successLabel="Sent">Send</LiquidActionButton>
      <LiquidActionButton size="lg" icon={up} onAction={wait} pendingLabel="Uploading" successLabel="Uploaded">Upload</LiquidActionButton>
      <LiquidActionButton size="xl" material="chromatic" onAction={wait} pendingLabel="Launching" successLabel="Launched">Launch</LiquidActionButton>
    </div>
  );
}
