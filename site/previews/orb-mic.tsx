import { useEffect, useState } from 'react';
import { LiquidButton, LiquidOrb, useLiquidLevel } from 'liquid-metal-kit';

// Your own voice: the microphone is asked for only when you press the button, and nothing is recorded or sent.
export default function Microphone() {
  const [stream, setStream] = useState<MediaStream | null>(null), [refused, setRefused] = useState(false);
  const level = useLiquidLevel(stream);
  useEffect(() => () => stream?.getTracks().forEach((t) => t.stop()), [stream]);
  const listen = async () => {
    if (stream) { setStream(null); return; }
    try { setStream(await navigator.mediaDevices.getUserMedia({ audio: true })); setRefused(false); } catch { setRefused(true); }
  };
  return (
    <div className="col" style={{ alignItems: 'center', gap: 16 }}>
      <LiquidOrb state={stream ? 'listening' : 'idle'} level={level} size={200} />
      <LiquidButton variant="outline" onClick={listen}>{stream ? 'Stop listening' : 'Listen to my microphone'}</LiquidButton>
      {refused && <span className="soft" role="status">The browser did not allow the microphone.</span>}
    </div>
  );
}
