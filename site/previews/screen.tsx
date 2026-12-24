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
