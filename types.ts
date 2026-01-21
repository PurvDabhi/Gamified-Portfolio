
export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  date: string;
  tags: string[];
  xp: number;
  worldX?: number;
  worldY?: number;
  link?: {
    url: string;
    type: 'github' | 'figma' | 'external' | 'live';
  };
}

export interface Skill {
  name: string;
  level: number;
  category: 'Tech' | 'Design' | 'Tool';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  link?: string;
}
