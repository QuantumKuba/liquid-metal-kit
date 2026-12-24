# Building a screen

How the parts fit together in a real form, and the few habits that keep it calm.

```tsx
import { useState } from 'react';
import { LiquidButton, LiquidCard, LiquidInput, LiquidSelect, LiquidSwitch, liquidToast } from 'liquid-metal-kit';

const ROLES = [{ value: 'read', label: 'Can read' }, { value: 'edit', label: 'Can edit' }];

export default function InvitePeople() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<string | null>('read');
  const [notify, setNotify] = useState(true);
  return (
    <LiquidCard style={{ width: 'min(400px, 100%)' }}>
      <form className="col" onSubmit={(e) => { e.preventDefault(); liquidToast('Invite sent', { description: email }); setEmail(''); }}>
        <h3>Invite someone</h3>
        <LiquidInput label="Email" type="email" required value={email} onChange={setEmail} />
        <LiquidSelect label="Role" options={ROLES} value={role} onChange={setRole} />
        <div className="row apart">
          <span aria-hidden="true">Send them a message</span>
          <LiquidSwitch label="Send them a message" checked={notify} onChange={setNotify} />
        </div>
        <LiquidButton size="lg" type="submit">Send invite</LiquidButton>
      </form>
    </LiquidCard>
  );
}
```

## Fields are controlled

Pass the value and a function that receives the new one. You get the value itself, not an event.

```tsx
const [email, setEmail] = useState('');

<LiquidInput label="Email" value={email} onChange={setEmail} />
```

## Labels are required

Where a part has a `label`, TypeScript asks you for it. It is the name a screen reader says. A button with only an icon needs an `aria-label`.

## Let buttons do the waiting

Return a promise from `onClick`, `onAction` or `onConfirm`. The part stays busy and ignores further presses until it settles, so you need no loading state of your own.

## Give big surfaces a height

[Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md), [Drops](https://quantumkuba.github.io/liquid-metal-kit/docs/drops.md) and the effects fill the box you give them. Without a height there is nothing to fill.

## Which part to use

| Need | Use |
| --- | --- |
| Press to do something | [Button](https://quantumkuba.github.io/liquid-metal-kit/docs/button.md) |
| One important action that takes time | [Action button](https://quantumkuba.github.io/liquid-metal-kit/docs/action-button.md) |
| A dangerous action | [Slide to confirm](https://quantumkuba.github.io/liquid-metal-kit/docs/slide-to-confirm.md), or a [Dialog](https://quantumkuba.github.io/liquid-metal-kit/docs/dialog.md) with `alert` |
| A few related actions | [Button group](https://quantumkuba.github.io/liquid-metal-kit/docs/button-group.md) |
| Many actions, or settings behind a button | [Menu](https://quantumkuba.github.io/liquid-metal-kit/docs/menu.md) |
| Pick one of 2 to 5 | [Tabs](https://quantumkuba.github.io/liquid-metal-kit/docs/tabs.md) |
| Pick one from a longer list | [Select](https://quantumkuba.github.io/liquid-metal-kit/docs/select.md) |
| The main sections of an app | [Tab bar](https://quantumkuba.github.io/liquid-metal-kit/docs/tab-bar.md) |
| Say that something happened | [Toast](https://quantumkuba.github.io/liquid-metal-kit/docs/toast.md) |
| Show how far along it is | [Progress ring](https://quantumkuba.github.io/liquid-metal-kit/docs/progress.md) or [Progress bar](https://quantumkuba.github.io/liquid-metal-kit/docs/bar.md) |
| Change one view into another | [Wave](https://quantumkuba.github.io/liquid-metal-kit/docs/wave.md) |
| Change the whole page | [Page turn](https://quantumkuba.github.io/liquid-metal-kit/docs/page-turn.md) |
