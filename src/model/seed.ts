import type { ComponentName, Doc, Item, Storyboard } from './types';

const FLOWS = ['Onboarding', 'Checkout', 'Profile', 'Search', 'Billing', 'Inbox', 'Settings', 'Reports', 'Team', 'Help'];
const SCREENS = ['Start', 'Details', 'Review', 'Confirm', 'Empty', 'Error', 'Loading', 'Success', 'Edit', 'Summary'];

const LABELS: Record<ComponentName, string[]> = {
  Navbar: ['Storydeck', 'Workspace', 'Acme'],
  Heading: ['Welcome back', 'Order summary', 'Your team', 'Recent activity'],
  Banner: ['Trial ends in 3 days', 'New: shared boards', 'Payment failed'],
  Button: ['Continue', 'Save', 'Pay now', 'Invite', 'Try again'],
  Badge: ['New', 'Beta', 'Pro', '3'],
  Avatar: ['PG', 'KL', 'AM'],
  Input: ['Email', 'Search', 'Card number'],
  Card: ['Starter plan', 'Team plan', 'Usage this month'],
};

function generator(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MIX: [ComponentName, number][] = [
  ['Heading', 0.7],
  ['Input', 0.45],
  ['Avatar', 0.3],
  ['Banner', 0.2],
  ['Badge', 0.18],
  ['Button', 0.16],
  ['Card', 0.1],
  ['Navbar', 0.08],
];

export function seedDoc(): Doc {
  const random = generator(20261128);
  const storyboards: Storyboard[] = [];
  for (let index = 0; index < 100; index += 1) {
    const id = `sb-${String(index + 1).padStart(3, '0')}`;
    const items: Item[] = [];
    for (const [component, chance] of MIX) {
      if (random() >= chance) continue;
      const labels = LABELS[component];
      items.push({ id: `${id}-${component.toLowerCase()}`, component, label: labels[Math.floor(random() * labels.length)] });
    }
    if (items.length === 0) items.push({ id: `${id}-heading`, component: 'Heading', label: LABELS.Heading[index % LABELS.Heading.length] });
    items.sort((a, b) => Number(b.component === 'Navbar') - Number(a.component === 'Navbar'));
    storyboards.push({
      id,
      name: `${FLOWS[Math.floor(index / 10)]} / ${SCREENS[index % 10]}`,
      background: random() < 0.15 ? '#FFF8E6' : null,
      items,
    });
  }
  return {
    tokens: { brand: '#5B5BD6', surface: '#FFFFFF', ink: '#1F2328' },
    components: {
      Navbar: { background: '#1F2328' },
      Heading: { background: '#00000000' },
      Banner: { background: '#EEF0FF' },
      Button: { background: '#2DA44E' },
      Badge: { background: '#00000000' },
      Avatar: { background: '#FB8F44' },
      Input: { background: '#F6F8FA' },
      Card: { background: '#F6F8FA' },
    },
    storyboards,
  };
}

export const STARRED_COUNT = 49;

export function starredIds(doc: Doc): string[] {
  return doc.storyboards.filter((_, index) => index % 2 === 0).slice(0, STARRED_COUNT).map((storyboard) => storyboard.id);
}
