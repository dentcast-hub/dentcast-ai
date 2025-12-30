
export interface ArticleSection {
  title: string;
  content: string[];
  type: 'intro' | 'positive' | 'negative' | 'summary';
}

export interface AudioState {
  isPlaying: boolean;
  isLoading: boolean;
  error: string | null;
}
