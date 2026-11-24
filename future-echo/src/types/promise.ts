export interface PromiseData {
  text: string;
  future: string;
  createdAt: string;
  reminderDate: string;
  sourceDream: string;
  sourceFear: string;
}

export interface PromiseStar {
  id: string;
  promise: string;
  brightness: number;
  color: string;
  createdAt: string;
}

export interface TimeCapsule {
  promise: string;
  future: string;
  createdAt: string;
  reminderDate: string;
  letter: string;
}