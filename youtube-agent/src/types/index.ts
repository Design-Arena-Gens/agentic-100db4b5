export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  channelTitle: string;
  channelId: string;
  publishedAt: string;
  viewCount?: string;
  likeCount?: string;
  duration?: string;
  tags?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  videos?: Video[];
  isLoading?: boolean;
}

export interface SearchFilters {
  order: 'relevance' | 'date' | 'viewCount' | 'rating';
  duration: 'any' | 'short' | 'medium' | 'long';
  type: 'video' | 'channel' | 'playlist';
}

export interface AgentAction {
  type: 'search' | 'analyze' | 'recommend' | 'summarize' | 'trending' | 'help';
  query?: string;
  videoId?: string;
}
