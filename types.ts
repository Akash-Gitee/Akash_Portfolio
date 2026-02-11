export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image?: string;
  video?: string;
}

export interface UIState {
  wireframe: boolean;
  setWireframe: (value: boolean) => void;
  accentColor: string;
  toggleAccent: () => void;
}

export type SceneProps = {
  wireframe: boolean;
  accentColor: string;
  toggleAccent: () => void;
};

export enum ColorPalette {
  CYAN = 'CYAN',
  VIOLET = 'VIOLET',
  GOLD = 'GOLD',
  CRIMSON = 'CRIMSON'
}
