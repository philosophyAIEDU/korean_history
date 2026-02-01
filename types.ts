export interface Era {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  iconName: string;
  progress: number;
  isStarted: boolean;
}

export interface User {
  name: string;
  avatarUrl: string;
  overallMastery: number;
}
