import { LiquidButton, LiquidPopover } from 'liquid-metal-kit';

export default function Invite() {
  return (
    <LiquidPopover trigger="Invite" label="Invite people">
      {(close) => (
        <>
          <strong>Invite people</strong>
          <p>Anyone with the link can read along.</p>
          <LiquidButton onClick={close} style={{ marginTop: 14 }}>Copy link</LiquidButton>
        </>
      )}
    </LiquidPopover>
  );
}
