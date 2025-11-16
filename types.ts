
export interface DownloadLink {
  quality: string;
  format: string;
  size: string;
  url: string;
}

export interface VideoData {
  thumbnailUrl: string;
  title: string;
  duration: string;
  links: DownloadLink[];
}
