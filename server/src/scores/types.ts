export interface Score {
  id: string;
  name: string;
  score: number;
  createdAt: string;
}

export interface NewScore {
  name: string;
  score: number;
}
