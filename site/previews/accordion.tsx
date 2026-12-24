import { LiquidAccordion } from 'liquid-metal-kit';

export default function Questions() {
  return (
    <LiquidAccordion style={{ width: 'min(480px, 100%)' }} items={[
      { title: 'When does it arrive?', content: 'Two to four working days after you order.' },
      { title: 'Can I send it back?', content: 'Yes, for 30 days, in the box it came in.' },
      { title: 'Where do you ship?', content: 'Anywhere in the European Union.' },
    ]} />
  );
}
