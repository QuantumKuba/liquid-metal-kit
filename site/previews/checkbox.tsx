import { useState } from 'react';
import { LiquidCheckbox } from 'liquid-metal-kit';

export default function Updates() {
  const [mail, setMail] = useState(true);
  const [phone, setPhone] = useState(false);
  const all = mail && phone;
  return (
    <div className="col">
      <LiquidCheckbox checked={all} indeterminate={!all && (mail || phone)} onChange={(on) => { setMail(on); setPhone(on); }}>All updates</LiquidCheckbox>
      <LiquidCheckbox checked={mail} onChange={setMail} style={{ marginLeft: 34 }}>By email</LiquidCheckbox>
      <LiquidCheckbox checked={phone} onChange={setPhone} style={{ marginLeft: 34 }}>By phone</LiquidCheckbox>
    </div>
  );
}
