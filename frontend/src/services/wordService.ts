export interface Word {
  term: string;
  category: string;
  date: string;
  status: 'Mastered' | 'Learning' | 'New';
  origin: string;
  pos?: string;
  tags?: string[];
  definition?: string;
  color?: string;
}

export interface ProgressItem {
  label: string;
  value: number;
}

class WordService {
  private recentAcquisitions: Word[] = [
    { term: 'Parrhesia', category: 'Rhetoric', date: 'Oct 12, 2023', status: 'Mastered', origin: 'Greek: "Free Speech"' },
    { term: 'Obfuscate', category: 'General', date: 'Oct 11, 2023', status: 'Learning', origin: 'Latin: "To Darken"' },
    { term: 'Quixotic', category: 'Literature', date: 'Oct 10, 2023', status: 'New', origin: 'Origin: Don Quixote' },
  ];

  private progressItems: ProgressItem[] = [
    { label: 'Linguistic Etymology', value: 92 },
    { label: 'Renaissance Literature', value: 64 },
    { label: 'Modern Rhetoric', value: 38 },
  ];

  private biologyWords: Word[] = [
    { 
      term: 'Mitochondria', 
      category: 'Biology',
      date: 'Oct 12, 2023',
      status: 'Mastered',
      pos: 'Noun • Organelle', 
      tags: ['CORE CURRICULUM', 'LEVEL 4'], 
      definition: 'An organelle found in large numbers in most cells, in which the biochemical processes of respiration and energy production occur. It has a double membrane, the inner layer being folded inward to form cristae.',
      color: 'border-primary',
      origin: 'Greek: "Thread-like granule"'
    },
    { 
      term: 'Endoplasmic Reticulum', 
      category: 'Biology',
      date: 'Oct 11, 2023',
      status: 'Learning',
      pos: 'Noun • Structural', 
      tags: ['SESSION 1', 'LEVEL 5'], 
      definition: 'A network of membranous tubules within the cytoplasm of a eukaryotic cell, continuous with the nuclear membrane. It usually has ribosomes attached and is involved in protein and lipid synthesis.',
      color: 'border-secondary',
      origin: 'Latin: "Within the plasma network"'
    },
    { 
      term: 'Cytoskeleton', 
      category: 'Biology',
      date: 'Oct 10, 2023',
      status: 'New',
      pos: 'Noun • Mechanics', 
      tags: ['CORE', 'LEVEL 3'], 
      definition: 'A microscopic network of protein filaments and tubules in the cytoplasm of many living cells, giving them shape and coherence.',
      color: 'border-tertiary',
      origin: 'Greek: "Cell skeleton"'
    },
  ];

  getRecentAcquisitions(): Word[] {
    return this.recentAcquisitions;
  }

  getProgressItems(): ProgressItem[] {
    return this.progressItems;
  }

  getBiologyWords(): Word[] {
    return this.biologyWords;
  }

  addWord(word: Word) {
    this.recentAcquisitions = [word, ...this.recentAcquisitions];
  }
}

export const wordService = new WordService();
