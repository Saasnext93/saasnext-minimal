
import { ChapterData } from './types';

export const CHAPTERS: ChapterData[] = [
  {
    id: 'intro',
    title: 'VERBUM',
    subtitle: 'THE ARCHITECTURE OF SILENCE',
    content: 'In the beginning, there was nothing but a breath. A thought unformed. A void waiting for the first vibration of a letter.',
    theme: {
      bg: 'bg-zinc-950',
      text: 'text-zinc-100',
      accent: 'text-yellow-400'
    },
    layout: 'center'
  },
  {
    id: 'ch1',
    title: 'THE SPARK',
    subtitle: 'Chapter I: Genesis of Thought',
    content: 'Ink is the blood of the soul. We bleed on paper so we don\'t have to bleed in life. Every stroke is a heartbeat, every comma a breath taken in the dark.',
    theme: {
      bg: 'bg-zinc-100',
      text: 'text-zinc-900',
      accent: 'text-rose-600'
    },
    layout: 'split'
  },
  {
    id: 'ch2',
    title: 'TENSION',
    subtitle: 'Chapter II: The Friction of Words',
    content: 'Language is a cage we build to hold the infinite. Sometimes the bars break. Sometimes the silence screams louder than the shouting.',
    theme: {
      bg: 'bg-rose-900',
      text: 'text-rose-50',
      accent: 'text-zinc-900'
    },
    layout: 'flow'
  },
  {
    id: 'ch3',
    title: 'THE ECHO',
    subtitle: 'Chapter III: Resonance',
    content: 'What remains when the story ends? A ghost of a feeling. A shadow on the wall of the mind. We are made of the stories we tell ourselves at 3 AM.',
    theme: {
      bg: 'bg-indigo-950',
      text: 'text-indigo-100',
      accent: 'text-emerald-400'
    },
    layout: 'center'
  },
  {
    id: 'contact',
    title: 'FINIS',
    subtitle: 'The Story Continues With You',
    content: 'The last page is always blank. Write your own ending. Let us speak in volumes.',
    theme: {
      bg: 'bg-zinc-900',
      text: 'text-zinc-300',
      accent: 'text-yellow-400'
    },
    layout: 'split'
  }
];
