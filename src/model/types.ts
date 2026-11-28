export type ComponentName = 'Navbar' | 'Heading' | 'Banner' | 'Button' | 'Badge' | 'Avatar' | 'Input' | 'Card';

export type TokenName = 'brand' | 'surface' | 'ink';

export interface ComponentStyle {
  background: string;
}

export interface Item {
  id: string;
  component: ComponentName;
  label: string;
}

export interface Storyboard {
  id: string;
  name: string;
  background: string | null;
  items: Item[];
}

export interface Doc {
  tokens: Record<TokenName, string>;
  components: Record<ComponentName, ComponentStyle>;
  storyboards: Storyboard[];
}

export type Change =
  | { type: 'component'; name: ComponentName }
  | { type: 'token'; name: TokenName }
  | { type: 'label'; storyboardId: string; itemId: string }
  | { type: 'background'; storyboardId: string }
  | { type: 'move'; itemId: string; from: string; to: string };
