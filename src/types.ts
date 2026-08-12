export interface QuoteItem {
  id: string;
  text: string;
  author: string;
  year: string;
  tag: string;
}

export interface DesktopApp {
  id: string;
  title: string;
  icon: string;
  badge?: string;
  isOpen: boolean;
}

export interface TrackInfo {
  id: string;
  title: string;
  artist: string;
  duration: string;
  youtubeId?: string;
}



