
export interface ChapterData {
  id: string;
  title: string;
  subtitle: string;
  content: string;
  theme: {
    bg: string;
    text: string;
    accent: string;
  };
  layout: 'center' | 'split' | 'flow';
}

export interface AnimationProps {
  progress: number;
}
